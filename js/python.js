/* L'atelier : un vrai Python (MicroPython) dans un travailleur séparé, un éditeur, des tests. */
'use strict';
{
  const PRE = `
import sys, io, json
_DESSIN = '''
import json as _json
def points(x, y): print(chr(1) + _json.dumps({"t": "p", "x": list(x), "y": list(y)}))
def courbe(x, y): print(chr(1) + _json.dumps({"t": "c", "x": list(x), "y": list(y)}))
def image(m): print(chr(1) + _json.dumps({"t": "i", "m": [list(l) for l in m]}))
'''
def _egal(a, b, t):
    if b is None or a is None: return a is b
    if isinstance(b, str) or isinstance(a, str): return a == b
    if isinstance(b, (int, float)): return isinstance(a, (int, float)) and abs(a - b) <= max(t, t * abs(b)) + 1e-12
    if isinstance(b, (list, tuple)): return isinstance(a, (list, tuple)) and len(a) == len(b) and all([_egal(x, y, t) for x, y in zip(a, b)])
    if isinstance(b, dict): return isinstance(a, dict) and len(a) == len(b) and all([k in a and _egal(a[k], b[k], t) for k in b])
    return a == b
def _faute(e):
    f = io.StringIO()
    sys.print_exception(e, f)
    return f.getvalue()
def _lance(code, plus):
    global _g
    _g = {'__name__': '__main__'}
    exec(_DESSIN, _g)
    try:
        exec(code, _g)
        if plus: exec(plus, _g)
        return ''
    except BaseException as e:
        return _faute(e)
def _test(expr, att, tol):
    try:
        r = eval(expr, _g)
        return json.dumps([1 if _egal(r, eval(att), tol) else 0, repr(r)[:140]])
    except BaseException as e:
        return json.dumps([0, _faute(e).strip().split(chr(10))[-1]])
`;
  /* ce programme tourne dans le travailleur (ou, à défaut, dans la page) */
  const COLLE = `
globalThis.__wasm = (imp, ok) => { WebAssembly.instantiate(globalThis.__octets, imp).then(r => ok(r.instance, r.module)); return {}; };
globalThis.__python = envoie => { let mp = null, n = 0; const dit = l => { if (n++ < 1500) envoie({ s: l }); else if (n === 1502) envoie({ s: '… (trop de lignes, la suite est coupée)' }); };
  return async d => { try { if (!mp) { globalThis.__octets = d.wasm || globalThis.__octets; mp = await loadMicroPython({ stdout: dit, stderr: dit, heapsize: 24 * 1024 * 1024, pystack: 16384 }); mp.runPython(d.pre); envoie({ pret: 1 }); } if (d.code == null) return; n = 0; const t0 = Date.now(), G = mp.globals; G.set('_code', d.code); G.set('_plus', d.plus || ''); mp.runPython('_err = _lance(_code, _plus)'); const err = G.get('_err'); const T = []; if (!err) for (const e of d.tests || []) { G.set('_a', e[0]); G.set('_b', e[1]); G.set('_c', e[2] || 0); mp.runPython('_r = _test(_a, _b, _c)'); T.push(JSON.parse(G.get('_r'))); } mp.runPython('print()'); envoie({ fin: 1, id: d.id, err, tests: T, ms: Date.now() - t0 }); } catch (x) { envoie({ fin: 1, id: d.id, err: 'Moteur : ' + (x && x.message || x), tests: [] }); } }; };`;
  let W = null, local = null, cour = null, n = 0, pret = null; const recoit = m => { if (!cour) return; if (m.s != null) cour.sortie(m.s); if (m.pret && cour.pret) cour.pret(); if (m.fin && m.id === cour.id) { const c = cour; cour = null; clearTimeout(c.tps); c.ok(m); } };
  const source = () => window.D_PY.js + COLLE, enPage = () => { if (local) return; const s = document.createElement('script'); s.textContent = '{const loadMicroPythonSrc=0;' + source().replace('async function loadMicroPython', 'globalThis.loadMicroPython=async function loadMicroPython') + '}'; document.head.append(s); local = globalThis.__python(recoit); };
  const demarre = async () => { await O.charge('data/python.js'); if (W || local) return; const oct = O.octets(window.D_PY.wasm); try { W = new Worker(URL.createObjectURL(new Blob([source() + '\nconst f = __python(m => postMessage(m)); onmessage = e => f(e.data);'], { type: 'text/javascript' }))); const w = W; await new Promise((ok, ko) => { const t = setTimeout(() => ko(new Error('muet')), 9000); w.onmessage = e => { if (e.data.pret) { clearTimeout(t); w.onmessage = q => recoit(q.data); ok(); } else if (e.data.fin) { clearTimeout(t); ko(new Error(e.data.err)); } }; w.onerror = e => { clearTimeout(t); ko(e); }; w.postMessage({ wasm: oct, pre: PRE }); }); } catch (e) { if (W) W.terminate(); W = null; globalThis.__octets = oct; enPage(); O.pySecours = true; } };
  O.python = {
    pret: () => pret = pret || demarre(), arrete: () => { if (W) { W.terminate(); W = null; pret = null; } if (cour) { const c = cour; cour = null; clearTimeout(c.tps); c.ok({ err: 'ARRET', tests: [] }); } },
    lance: async (code, o = {}) => { await O.python.pret(); if (cour) O.python.arrete(), await O.python.pret(); return new Promise(ok => { const id = ++n; cour = { id, ok, sortie: o.sortie || (() => { }), tps: W ? setTimeout(() => { const c = cour; if (!c || c.id !== id) return; O.python.arrete(); }, o.max || 12000) : 0 }; const d = { id, code, plus: o.plus, tests: o.tests, pre: PRE }; if (W) W.postMessage(d); else setTimeout(() => local(d), 20); }); }
  };
  /* message d'erreur traduit */
  const enClair = err => { if (err === 'ARRET') return ['', 'Programme arrêté. S’il tournait sans fin, vérifie que la condition du while devient fausse un jour.']; const L = err.trim().split('\n'), d = L[L.length - 1], ln = (err.match(/line (\d+)/g) || []).pop(), l = ln ? 'Ligne ' + ln.slice(5) + '. ' : ''; let m; const T = [[/NameError: name '(.+?)'/, x => 'Python ne connaît pas « ' + x[1] + ' ». Faute de frappe, ou variable pas encore créée ?'], [/IndentationError|unindent|unexpected indent/, () => 'Problème de décalage : les lignes d’un même bloc commencent toutes au même endroit, quatre espaces après les deux-points.'], [/SyntaxError/, () => 'Phrase mal écrite. Cherche des deux-points oubliés après if, for ou def, une parenthèse ou un guillemet non fermé.'], [/ZeroDivisionError/, () => 'Division par zéro.'], [/IndexError/, () => 'Tu demandes un élément qui n’existe pas : une liste de n éléments va de 0 à n − 1.'], [/KeyError: (.*)/, x => 'La clé ' + x[1] + ' n’est pas dans le dictionnaire. Pense à .get(clé, 0).'], [/TypeError: (.*)/, x => 'Mélange de types impossible (' + x[1] + '). Un texte et un nombre ? Un argument de trop ou en moins ? Un return oublié ?'], [/AttributeError: (.*)/, x => 'Cet objet n’a pas cette fonction (' + x[1] + ').'], [/ValueError: (.*)/, x => 'Valeur impossible ici (' + x[1] + ').'], [/RecursionError|maximum recursion/, () => 'La fonction s’appelle elle-même sans fin.'], [/MemoryError/, () => 'Mémoire pleine : ta liste grandit sans fin ?'], [/ImportError|no module/, () => 'Ce module n’existe pas ici. Tu as math, random, json et time.'], [/OverflowError|math domain/, () => 'Nombre trop grand ou calcul impossible.']]; for (const [r, f] of T) if ((m = d.match(r))) return [l, f(m), d]; return [l, d]; };
  O.pyClair = enClair;
  /* coloration */
  const RE = /(#.*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|\b(\d+\.?\d*(?:e[+-]?\d+)?)\b|\b(def|return|if|elif|else|for|while|in|not|and|or|import|from|as|class|pass|break|continue|lambda|None|True|False|try|except|with|global|nonlocal|is|del|raise|yield|assert)\b|\b(print|range|len|sum|min|max|abs|sorted|list|dict|set|str|int|float|round|zip|enumerate|chr|ord|map|type|reversed|tuple|bool|points|courbe|image|repr|id)\b(?=\s*\()/g, CO = ['', '#8fa0cf', '#ffe48f', '#9fc9ff', '#ff8ea0', '#62e2c6'];
  const colore = t => { let r = '', i = 0; t.replace(RE, (...a) => { const m = a[0], p = a[a.length - 2], k = a.slice(1, 6).findIndex(x => x !== undefined) + 1; r += O.ech(t.slice(i, p)) + '<span style="color:' + CO[k] + '">' + O.ech(m) + '</span>'; i = p + m.length; return m; }); return r + O.ech(t.slice(i)); }; O.pyColore = colore;
  /* l'éditeur : un texte transparent posé sur sa version colorée */
  O.editeur = (P, code, o = {}) => {
    const st = 'margin:0;padding:14px 14px 14px 54px;font:16px/1.55 var(--code);tab-size:4;white-space:pre;border:0;letter-spacing:0;', pre = el('pre', { 'aria-hidden': 'true', style: st + 'position:absolute;left:0;top:0;background:none;border-radius:0;pointer-events:none;overflow:visible;min-width:100%' }), num = el('div', { 'aria-hidden': 'true', style: 'position:absolute;left:0;top:0;width:42px;padding:14px 8px 14px 0;font:16px/1.55 var(--code);color:#56639a;text-align:right;background:#070b17;pointer-events:none;white-space:pre;min-height:100%;z-index:2' }), t = el('textarea', { spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', wrap: 'off', 'aria-label': 'Ton programme Python', style: st + 'display:block;position:relative;width:100%;resize:none;overflow-x:auto;overflow-y:hidden;background:transparent;color:transparent;caret-color:#fff;outline:0;z-index:1' }), B = el('div', { style: 'position:relative;background:#070b17;overflow:hidden' }, el('div', { style: 'position:absolute;inset:0;overflow:hidden' }, pre), t, num);
    const maj = () => { pre.innerHTML = colore(t.value) + '\n'; const n = t.value.split('\n').length; num.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n'); t.style.height = 'auto'; t.style.height = Math.max(o.min || 230, n * 24.8 + 44) + 'px'; }, ins = s => { t.focus(); if (!document.execCommand || !document.execCommand('insertText', false, s)) { t.setRangeText(s, t.selectionStart, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input')); } };
    t.addEventListener('scroll', () => { pre.style.transform = 'translateX(' + -t.scrollLeft + 'px)'; }); t.addEventListener('input', e => { if (e.data && /[’‘“”]/.test(e.data)) { const p = t.selectionStart; t.value = t.value.slice(0, p - e.data.length) + e.data.replace(/[’‘]/g, "'").replace(/[“”]/g, '"') + t.value.slice(p); t.setSelectionRange(p, p); } maj(); o.change && o.change(t.value); });
    t.addEventListener('keydown', e => { const p = t.selectionStart, v = t.value, l = v.slice(v.lastIndexOf('\n', p - 1) + 1, p); if (e.key === 'Tab') { e.preventDefault(); const q = t.selectionEnd; if (q > p && v.slice(p, q).includes('\n')) { const a = v.lastIndexOf('\n', p - 1) + 1, s = v.slice(a, q), r = e.shiftKey ? s.replace(/^ {1,4}/gm, '') : s.replace(/^/gm, '    '); t.setSelectionRange(a, q); ins(r); t.setSelectionRange(a, a + r.length); } else if (e.shiftKey) { const k = l.match(/ {1,4}$/); if (k && !l.trim()) { t.setSelectionRange(p - k[0].length, p); ins(''); document.execCommand && document.execCommand('delete'); } } else ins('    '); } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); ins('\n' + l.match(/^ */)[0] + (/:\s*(#.*)?$/.test(l) ? '    ' : '')); } else if (e.key === 'Enter') { e.preventDefault(); o.lance && o.lance(); } else if (e.key === 'Backspace' && p === t.selectionEnd && /^ +$/.test(l) && l.length % 4 === 0) { e.preventDefault(); t.setSelectionRange(p - 4, p); if (!document.execCommand || !document.execCommand('delete')) { t.setRangeText('', p - 4, p, 'end'); t.dispatchEvent(new Event('input')); } } });
    const K = el('div', { class: 'rang', style: 'gap:6px;padding:8px 10px;background:var(--n2);margin:0;flex-wrap:nowrap;overflow-x:auto' }, ...[['⇥', '    '], [':', ':'], ['( )', '()'], ['[ ]', '[]'], ["' '", "''"], ['=', ' = '], ['==', ' == '], ['<', ' < '], ['>', ' > '], ['*', ' * '], ['**', ' ** '], ['_', '_'], ['#', '# ']].map(([n, s]) => el('button', { type: 'button', style: 'flex:none;min-width:42px;min-height:40px;border:0;border-radius:8px;background:var(--n4);font:600 16px var(--code);cursor:pointer', on: { pointerdown: e => e.preventDefault(), click: () => { ins(s); if (/^(\(\)|\[\]|'')$/.test(s)) t.setSelectionRange(t.selectionStart - 1, t.selectionStart - 1); } } }, n))); if (!matchMedia('(pointer:coarse)').matches) K.style.display = 'none'; t.value = code; P.append(B, K); maj(); return { t, get v() { return t.value; }, set v(x) { t.value = x; maj(); o.change && o.change(x); }, ligne: n => { num.innerHTML = num.textContent.split('\n').map(k => (+k === n ? '<b style="color:#ff8f7d">' + k + '</b>' : k)).join('\n'); } };
  };
  /* la sortie : texte et dessins */
  O.console = P => { const T = el('pre', { style: 'margin:0;border-radius:0;min-height:64px;max-height:380px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;background:#050812', role: 'log' }), D = el('div'); P.append(T, D); let fig = null; const dessine = d => { if (d.t === 'i') { const s = el('div', { style: 'background:#070b17;padding:10px' }); D.append(s); const M = d.m, h = M.length, l = Math.max(1, ...M.map(r => r.length)); let a = 1 / 0, b = -1 / 0; for (const r of M) for (const v of r) { a = Math.min(a, +v); b = Math.max(b, +v); } O.toile(s, { h: w => Math.min(340, w * h / l), min: 60, nom: 'Image calculée par ton programme' }, (t, x, W, H) => { const c = Math.min(W / l, H / h); M.forEach((r, j) => r.forEach((v, i) => { x.fillStyle = O.rampe(b > a ? (v - a) / (b - a) : .5); x.fillRect(i * c, j * c, c + .5, c + .5); })); }); fig = null; return; } if (!fig) { const s = el('div', { style: 'background:#070b17' }); D.append(s); const L = []; const t = O.toile(s, { h: 300, nom: 'Graphique de ton programme' }, (t, x, W, H) => { x.clearRect(0, 0, W, H); const X = [1 / 0, -1 / 0], Y = [1 / 0, -1 / 0]; for (const q of L) { for (const v of q.x) { X[0] = Math.min(X[0], v); X[1] = Math.max(X[1], v); } for (const v of q.y) { Y[0] = Math.min(Y[0], v); Y[1] = Math.max(Y[1], v); } } for (const z of [X, Y]) { if (z[0] === z[1]) { z[0]--; z[1]++; } const m = (z[1] - z[0]) * .06; z[0] -= m; z[1] += m; } if (L.some(q => q.t === 'c' && q.x.some((v, k) => k && v < q.x[k - 1]))) { const w = W - 72, h = H - 40, ex = X[1] - X[0], ey = Y[1] - Y[0], u = Math.max(ex / w, ey / h), mx = (u * w - ex) / 2, my = (u * h - ey) / 2; X[0] -= mx; X[1] += mx; Y[0] -= my; Y[1] += my; } const a = O.axes(x, { x: 58, y: 10, w: W - 72, h: H - 40 }, X, Y); L.forEach((q, i) => { const c = ['#62e2c6', '#ffe48f', '#ff7a90', '#9fc9ff'][i % 4]; x.fillStyle = x.strokeStyle = c; x.lineWidth = 2.2; if (q.t === 'c') { x.beginPath(); q.x.forEach((v, k) => (k ? x.lineTo(a.px(v), a.py(q.y[k])) : x.moveTo(a.px(v), a.py(q.y[k])))); x.stroke(); } else q.x.forEach((v, k) => { x.beginPath(); x.arc(a.px(v), a.py(q.y[k]), 4.5, 0, 7); x.fill(); }); }); }); fig = { L, t }; } fig.L.push(d); fig.t.dessine(); }; return { vide: () => { T.textContent = ''; D.textContent = ''; fig = null; }, dit: l => { if (l.charCodeAt(0) === 1) { try { dessine(JSON.parse(l.slice(1))); } catch (e) { } return; } T.append(l + '\n'); T.scrollTop = 1e9; }, faute: (l, m, d) => T.append(el('span', { style: 'color:#ff9d8d' }, l + m + (d ? '\n' : '')), d ? el('span', { style: 'color:#8a97bf' }, d) : ''), get texte() { return T.textContent; } }; };
  const S = O.S.py, sauve = (() => { let t; return () => { clearTimeout(t); t = setTimeout(O.garde, 400); }; })();

  /* ---------- un défi ---------- */
  O.vues.py = (V, a) => {
    const p = O.PY[+a - 1]; if (!p) return O.va('python'); const e = S[p.n] = S[p.n] || { h: 0 }, L = el('div', { class: 'large' }); L.append(el('a', { class: 'ret', href: '#python' }, '← Python'), el('h1', {}, p.t)); V.append(L); const G = el('div', { class: 'deux', style: 'grid-template-columns:minmax(0,1fr)' }), g = el('div'), lab = el('div', { class: 'labo', style: 'margin:0' }); if (innerWidth >= 1000) G.style.gridTemplateColumns = 'minmax(0,.82fr) minmax(0,1.18fr)'; G.append(g, lab); L.append(G);
    g.append(el('p', { class: 'vide', style: 'margin:0 0 6px' }, 'Défi ' + p.n + ' sur 36. ' + O.PYG[p.g] + '. ' + p.ph + ' photons.'), el('div', { style: 'font-size:18px', html: O.riche(p.l) }), el('div', { id: 'indices' })); const I = $('#indices', g), ind = () => { I.textContent = ''; p.h.slice(0, e.h).forEach((h, i) => I.append(el('div', { class: 'note', style: 'margin:10px 0' }, el('h4', {}, 'Indice ' + (i + 1)), el('p', { html: O.typo(h) })))); if (e.h < p.h.length) I.append(O.bouton(e.h ? 'Un autre indice' : 'Un indice', () => { e.h++; sauve(); ind(); }, 'fant petit')); else if (!e.vu) I.append(O.bouton('Voir une solution', () => { e.vu = 1; sauve(); ind(); }, 'fant petit')); if (e.vu) I.append(el('details', { open: true }, el('summary', {}, 'Une solution'), el('pre', { html: colore(p.s) }), el('p', { class: 'vide' }, 'Lis-la, ferme-la, puis réécris-la de tête.'))); }; ind();
    const ed = O.editeur(lab, e.c || p.c, { change: c => { e.c = c; sauve(); }, lance: () => va(false) }), bl = O.bouton('Exécuter', () => va(false), 'fant'), bv = O.bouton('Vérifier', () => va(true)), R = el('div', { style: 'padding:0 14px 14px' }); lab.append(el('div', { class: 'rang', style: 'padding:12px 14px;margin:0' }, bl, bv, O.bouton('Remettre au départ', () => { ed.v = p.c; }, 'fant petit'))); const C = O.console(lab); lab.append(R); C.dit('Ctrl + Entrée exécute ton programme.'); let occ = false;
    const va = async verif => { if (occ) { O.python.arrete(); return; } occ = true; bl.textContent = 'Arrêter'; bv.disabled = true; R.textContent = ''; C.vide(); ed.ligne(0); const m = await O.python.lance(ed.v, { sortie: C.dit, tests: verif ? p.e : null, plus: verif ? p.p : '' }); if (!lab.isConnected) return; occ = false; bl.textContent = 'Exécuter'; bv.disabled = false; if (m.err) { const [l, t, d] = enClair(m.err); C.faute(l, t, d); const k = l.match(/\d+/); if (k) ed.ligne(+k[0]); O.son('faux'); return; } if (!C.texte.trim() && !verif) C.dit('(rien à afficher : ajoute un print)'); if (!verif) return;
      const code = ed.v.replace(/#.*/g, ''), triche = (p.interdit || []).find(s => code.includes(s)); const T = el('div', { style: 'padding-top:14px' }); let ok = 0; m.tests.forEach((t, i) => { const q = p.e[i], b = t[0]; if (b) ok++; T.append(el('div', { style: 'display:flex;gap:10px;margin:7px 0;align-items:baseline' }, el('b', { style: 'color:var(' + (b ? '--juste' : '--faux') + ');flex:none' }, b ? '✓' : '✗'), el('div', { style: 'overflow-wrap:anywhere' }, q[3] ? el('span', {}, q[3] + (b ? '' : '. ')) : el('code', {}, q[0]), b ? null : el('div', { class: 'vide' }, (q[3] ? '' : 'attendu ' + q[1] + ', ') + 'obtenu ' + t[1])))); }); R.append(T); if (triche) { T.append(el('p', {}, 'Seulement avec des neurones : « ' + triche.trim() + ' » n’est pas permis ici.')); O.son('faux'); return; }
      if (ok === p.e.length) { const nt = Math.max(.4, 1 - .1 * Math.max(0, e.h - (e.ok ? 9 : 0)) - (e.vu ? .4 : 0)); e.ok = 1; sauve(); O.gagne('py-' + p.n, e.fini ? 0 : nt); e.fini = 1; O.son('juste'); R.append(el('div', { class: 'expl' }, el('div', { class: 'v j' }, 'Défi réussi, en ' + (m.ms < 1000 ? m.ms + ' ms' : O.nb(m.ms / 1000, 1) + ' s')), el('div', { class: 'rang' }, p.n < 36 ? el('a', { class: 'btn', href: '#py-' + (p.n + 1) }, 'Défi suivant') : null, el('a', { class: 'btn fant', href: '#python' }, 'Tous les défis')))); } else O.son('faux'); };
    O.python.pret().catch(x => C.faute('', 'Python ne démarre pas dans ce navigateur : ' + (x && x.message || x))); O.fin(() => { if (occ) O.python.arrete(); }); if (window.__essai) O.solution = { ed, va, p, C, R };
    const li = { 12: 'ia-2', 13: 'ia-1', 14: 'ia-2', 15: 'ia-3', 16: 'arbre', 17: 'ia-13', 18: 'ia-4', 20: 'ia-10', 21: 'ia-4', 22: 'ia-9', 23: 'ia-12', 24: 'ia-11', 25: 'ia-7', 27: 'arbre', 30: 'rover', 33: 'ia-5', 34: 'ia-5', 35: 'ia-4', 36: 'ia-14', 8: 'systeme', 11: 'alunissage', 32: 'signal' }[p.n], q = li && O.act(li); if (q) g.append(el('p', { style: 'margin-top:16px' }, el('a', { href: '#' + li }, 'Voir la même idée en images : ' + q.t)));
  };

  /* ---------- la liste et le bac à sable ---------- */
  const EX = [['Une marche au hasard', `from random import choice, seed

seed(7)
x, y = 0, 0
X, Y = [0], [0]
for i in range(1500):
    dx, dy = choice([(1, 0), (-1, 0), (0, 1), (0, -1)])
    x = x + dx
    y = y + dy
    X.append(x)
    Y.append(y)
courbe(X, Y)
print('distance au départ :', (x * x + y * y) ** 0.5)
`], ['L’ensemble de Mandelbrot', `# chaque point c : on répète z = z*z + c et on compte les tours avant la fuite
def fuite(a, b, n=40):
    x, y = 0, 0
    for i in range(n):
        x, y = x * x - y * y + a, 2 * x * y + b
        if x * x + y * y > 4:
            return i
    return 0

M = []
for j in range(70):
    M.append([fuite(-2.1 + 2.8 * i / 110, -1.1 + 2.2 * j / 70) for i in range(110)])
image(M)
`], ['Une orbite', `# une planète, une étoile, la loi de Newton
x, y = 1.0, 0.0
vx, vy = 0.0, 5.2          # 6.28 donnerait un cercle
GM = 39.48                 # en ua et en années
dt = 0.002
X, Y = [], []
for i in range(1400):
    r3 = (x * x + y * y) ** 1.5
    vx = vx - GM * x / r3 * dt
    vy = vy - GM * y / r3 * dt
    x = x + vx * dt
    y = y + vy * dt
    X.append(x)
    Y.append(y)
courbe(X, Y)
points([0], [0])
`], ['Les nombres premiers', `def premiers(n):
    crible = [True] * (n + 1)
    for p in range(2, int(n ** 0.5) + 1):
        if crible[p]:
            for k in range(p * p, n + 1, p):
                crible[k] = False
    return [i for i in range(2, n + 1) if crible[i]]

P = premiers(5000)
print(len(P), 'nombres premiers jusqu\\'à 5000')
print(P[:20])
courbe(P, list(range(1, len(P) + 1)))
`], ['Page blanche', `print('Bonjour, Univers')
`]];
  O.vues.python = V => {
    const L = el('div', { class: 'large' }), faits = O.PY.filter(p => S[p.n] && S[p.n].ok).length, suiv = O.PY.find(p => !(S[p.n] && S[p.n].ok)) || O.PY[0]; V.append(L); L.append(el('h1', {}, 'Python'), el('p', { class: 'chapo' }, 'Le langage de l’astronomie et de l’IA. Un vrai Python tourne dans cette page, sans rien installer. Trente-six défis, du premier calcul au réseau de neurones que tu écris toi-même.'), el('div', { class: 'rang' }, el('a', { class: 'btn', href: '#py-' + suiv.n }, faits ? 'Continuer : ' + suiv.t : 'Commencer'), el('span', { class: 'vide' }, faits + ' sur 36'))); L.append(el('div', { class: 'jauge', style: 'max-width:520px;margin:6px 0 20px' }, el('i', { style: 'width:' + faits / 36 * 100 + '%' })));
    O.PYG.forEach((g, i) => { const D = el('div', { style: 'display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr))' }); O.PY.filter(p => p.g === i).forEach(p => { const f = O.S.fait['py-' + p.n]; D.append(el('a', { href: '#py-' + p.n, style: 'display:flex;gap:14px;align-items:center;min-height:58px;padding:10px 16px;border-radius:12px;background:var(--n2);color:#fff;text-decoration:none;border:1.5px solid ' + (f ? '#2c6b62' : 'transparent') }, el('b', { style: 'font:600 20px var(--titre);color:var(--ac);width:28px;flex:none' }, String(p.n)), el('span', { style: 'flex:1;line-height:1.3' }, p.t), el('span', { class: 'vide', style: 'white-space:nowrap;font-size:15px' }, f ? Math.round(p.ph * f) + ' / ' + p.ph : String(p.ph)))); }); L.append(el('h2', {}, g), D); });
    const lab = O.labo(), ed = O.editeur(lab, S.bac && S.bac.c || EX[0][1], { change: c => { S.bac = { c }; sauve(); }, lance: () => va(), min: 300 }); let occ = false; const b = O.bouton('Exécuter', () => va()), va = async () => { if (occ) return O.python.arrete(); occ = true; b.textContent = 'Arrêter'; C.vide(); ed.ligne(0); const m = await O.python.lance(ed.v, { sortie: C.dit, max: 30000 }); occ = false; b.textContent = 'Exécuter'; if (m.err) { const [l, t, d] = enClair(m.err); C.faute(l, t, d); const k = l.match(/\d+/); if (k) ed.ligne(+k[0]); } }; lab.append(el('div', { class: 'rang', style: 'padding:12px 14px;margin:0' }, b, ...EX.map(x => O.bouton(x[0], () => { ed.v = x[1]; va(); }, 'fant petit')))); const C = O.console(lab); L.append(el('h2', { id: 'bac' }, 'Le bac à sable'), el('p', { class: 'col' }, 'Écris ce que tu veux. Pour dessiner : points(X, Y), courbe(X, Y) et image(matrice).'), lab, el('p', { class: 'vide' }, 'Moteur : MicroPython, une version légère de Python 3 (Damien P. George et contributeurs, licence MIT). Il n’a pas NumPy : tu écris tout toi-même, et c’est mieux pour comprendre.')); O.fin(() => { if (occ) O.python.arrete(); }); if (window.__essai) O.solution = { ed, va, C, EX };
  };
}
