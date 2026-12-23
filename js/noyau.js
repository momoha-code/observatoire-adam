/* Noyau : éléments, nombres, formules, sauvegarde, magnitude, navigation, toiles, questions. */
'use strict';
const O = window.O = { vues: {}, cat: [], fins: [] };

/* ---------- éléments ---------- */
/* espaces insécables à la française : « mot », signe ? ! ; : et % */
O.typo = s => (/<(pre|code)/.test(s) ? s.split(/(<(?:pre|code)[\s\S]*?<\/(?:pre|code)>)/).map(x => (/^<(pre|code)/.test(x) ? x : O.apos(x))).join('') : O.apos(s)).replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/([\wÀ-ÿœŒ»)\]’'°>]) ([?!;:%])(?=[\s<.,)]|$)/g, '$1\u00a0$2').replace(/(\d) (?=\d{3}(\D|$))/g, '$1\u202f');
O.apos = s => s.replace(/([A-Za-zÀ-ÿœŒ])'(?=[A-Za-zÀ-ÿœŒ«<0-9ʿ])/g, '$1’');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, a, ...k) => {
  const e = document.createElement(t);
  for (const n in a || {}) {
    const v = a[n]; if (v == null || v === false) continue;
    if (n === 'html') e.innerHTML = v; else if (n === 'on') for (const x in v) e.addEventListener(x, v[x]);
    else if (n === 'style' && typeof v === 'object') Object.assign(e.style, v); else if (n in e && n !== 'list' && n !== 'form' && typeof v !== 'string') e[n] = v; else e.setAttribute(n, v);
  }
  e.append(...k.flat().filter(x => x != null && x !== false).map(x => typeof x === 'string' ? O.typo(x) : x)); return e;
};
const frag = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content; };
O.ech = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const borne = (x, a, b) => Math.max(a, Math.min(b, x)), RAD = Math.PI / 180, DEG = 180 / Math.PI;
const melange = (t, r = Math.random) => { t = t.slice(); for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
/* tirage reproductible */
O.graine = g => { let a = (typeof g === 'string' ? [...g].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) : g) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
O.gauss = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };

/* ---------- nombres à la française ---------- */
O.nb = (x, d) => x == null || !isFinite(x) ? '∞' : (d == null && Math.abs(x) >= 1e4 ? Math.round(x) : x).toLocaleString('fr-FR', d == null ? { maximumFractionDigits: Math.abs(x) >= 100 ? 0 : Math.abs(x) >= 1 ? 2 : 3 } : { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
O.sci = (x, d = 2) => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e < 6) return O.nb(x, e > 2 ? 0 : d); let m = x / 10 ** e; if (Math.abs(m) >= 9.9995) return O.sci(Math.sign(x) * 10 ** (e + 1) * 1.0000001, d); return O.nb(m, d) + ' × 10<sup>' + String(e).replace('-', '−') + '</sup>'; };
O.lit = s => { s = String(s).trim().replace(/[\s\u202f\u00a0]/g, '').replace(',', '.').replace('−', '-').replace(/[×x*]10\^?/i, 'e'); return s && isFinite(+s) ? +s : NaN; };
O.jourLocal = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
O.heure = (d, f) => d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: f || undefined }).replace(/^0(?=\d)/, '').replace(':', ' h ');
O.date = (d, o, f) => d.toLocaleDateString('fr-FR', Object.assign({ day: 'numeric', month: 'long', year: 'numeric', timeZone: f || undefined }, o || {}));

/* ---------- formules : un petit sous-ensemble de TeX vers MathML ---------- */
{
  const G = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', eta: 'η', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', kappa: 'κ', Delta: 'Δ', Omega: 'Ω', Sigma: 'Σ', Phi: 'Φ', Lambda: 'Λ', Theta: 'Θ', infty: '∞', partial: '∂', nabla: '∇', ell: 'ℓ', odot: '☉', oplus: '⊕' };
  const OP = { cdot: '·', times: '×', div: '÷', approx: '≈', le: '≤', ge: '≥', ne: '≠', to: '→', in: '∈', propto: '∝', pm: '±', Rightarrow: '⇒', leftarrow: '←', ldots: '…', cdots: '⋯', sim: '∼', ll: '≪', gg: '≫', circ: '∘', mid: '|', gets: '←', perp: '⟂' };
  const F = 'sin cos tan arccos arcsin arctan sinh cosh tanh log ln exp max min softmax ReLU erreur perte'.split(' ');
  O.tex = (s, bloc) => {
    const J = s.match(/\\[a-zA-Z]+|\\[\\,;!{}%&| ]|\d+(?:[.,]\d+)*|[^\s]/g) || []; let i = 0;
    const arg = () => { if (J[i] === '{') { i++; const r = suite('}'); i++; return '<mrow>' + r + '</mrow>'; } return atome(); };
    const brut = () => { let r = ''; if (J[i] === '{') { i++; let p = 1; const deb = i; while (i < J.length && p) { if (J[i] === '{') p++; if (J[i] === '}') p--; i++; } return { a: deb, b: i - 1 }; } return { a: i, b: ++i }; };
    const atome = () => {
      const j = J[i++]; if (j == null) return '';
      if (/^\d/.test(j)) return '<mn>' + j.replace('.', ',') + '</mn>';
      if (/^[a-zA-Zéèàçêœ]$/.test(j)) return '<mi>' + j + '</mi>';
      if (j === '{') { const r = suite('}'); i++; return '<mrow>' + r + '</mrow>'; }
      if (j[0] !== '\\') return '<mo' + ('()[]|'.includes(j) ? ' stretchy="false"' : '') + '>' + (j === '-' ? '−' : j === '*' ? '·' : j === '<' ? '&lt;' : j === '>' ? '&gt;' : j === '&' ? '' : j) + '</mo>';
      const c = j.slice(1);
      if (G[c]) return '<mi' + (/[A-Z∞∂∇☉⊕]/.test(G[c]) || c[0] < 'a' ? ' mathvariant="normal"' : '') + '>' + G[c] + '</mi>';
      if (OP[c]) return '<mo>' + OP[c] + '</mo>';
      if (F.includes(c)) return '<mi mathvariant="normal">' + c + '</mi><mspace width=".12em"/>';
      if (c === 'frac') { const a = arg(), b = arg(); return '<mfrac>' + a + b + '</mfrac>'; }
      if (c === 'sqrt') { if (J[i] === '[') { i++; const n = suite(']'); i++; return '<mroot>' + arg() + '<mrow>' + n + '</mrow></mroot>'; } return '<msqrt>' + arg() + '</msqrt>'; }
      if (c === 'sum' || c === 'prod') return '<mo data-gros="1" largeop="true" movablelimits="false">' + (c === 'sum' ? '∑' : '∏') + '</mo>';
      if (c === 'int') return '<mo largeop="true">∫</mo>';
      if (c === 'vec' || c === 'hat' || c === 'bar') return '<mover accent="true">' + arg() + '<mo stretchy="false">' + { vec: '→', hat: '^', bar: '¯' }[c] + '</mo></mover>';
      if (c === 'text' || c === 'mat') {
        const p = s2(brut()); if (c === 'text') return '<mtext>' + p.join('') + '</mtext>';
        return '<mrow><mo>(</mo><mtable>' + p.join(' ').split(' \\\\ ').map(l => '<mtr>' + l.split(' & ').map(x => '<mtd>' + O.tex(x).replace(/<\/?math[^>]*>/g, '') + '</mtd>').join('') + '</mtr>').join('') + '</mtable><mo>)</mo></mrow>';
      }
      if (c === 'left' || c === 'right') { const d = J[i++]; return d === '.' ? '' : '<mo stretchy="true">' + d + '</mo>'; }
      if (c === ',' || c === ';' || c === ' ') return '<mspace width=".3em"/>'; if (c === '!') return ''; if (c === 'quad' || c === 'qquad') return '<mspace width="' + (c === 'quad' ? 1.2 : 2.2) + 'em"/>';
      if (c === '|') return '<mo stretchy="false">‖</mo>'; if ('{}%&'.includes(c)) return '<mo>' + (c === '&' ? '&amp;' : c) + '</mo>';
      return '<mtext>' + c + '</mtext>';
    };
    const s2 = r => J.slice(r.a, r.b).map(x => x === '\\ ' || x === '\\,' ? '\u00a0' : x);
    const suite = fin => {
      let r = '';
      while (i < J.length && J[i] !== fin) {
        let a = atome(), b = '', h = ''; if (/^<mi mathvariant="normal">[a-zA-Z]{2,}<\/mi><mspace/.test(a) && r && !/<\/mo>$/.test(r)) r += '<mspace width=".17em"/>';
        while (J[i] === '_' || J[i] === '^') { const k = J[i++]; if (k === '_') b = arg(); else h = arg(); }
        const g = a.includes('data-gros') && bloc;
        if (b && h) a = g ? '<munderover>' + a + b + h + '</munderover>' : '<msubsup><mrow>' + a + '</mrow>' + b + h + '</msubsup>'; else if (b) a = g ? '<munder>' + a + b + '</munder>' : '<msub><mrow>' + a + '</mrow>' + b + '</msub>'; else if (h) a = '<msup><mrow>' + a + '</mrow>' + h + '</msup>';
        r += a;
      } return r;
    };
    /* \text{…} doit garder ses espaces : on les protège avant découpage */
    return '<math' + (bloc ? ' display="block"' : '') + '><mrow>' + suite(null) + '</mrow></math>';
  };
  const garde = s => s.replace(/\\text\{([^}]*)\}/g, (m, t) => '\\text{' + t.replace(/ /g, '\\,') + '}');
  O.riche = h => O.typo(h).replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => '<div class="formule">' + O.tex(garde(t), true) + '</div>').replace(/\$([^$\n]+?)\$/g, (m, t) => O.tex(garde(t)));
}

/* ---------- fichiers à la demande (page seule ou dossier) ---------- */
{
  const enCours = {}, images = {}, V = window.VERSION ? '?v=' + window.VERSION : '';
  O.charge = nom => enCours[nom] = enCours[nom] || new Promise((ok, ko) => {
    const s = document.createElement('script'), e = document.getElementById('f:' + nom);
    if (e) { s.textContent = e.textContent; document.head.append(s); e.remove(); return ok(); }
    s.src = nom + V; s.onload = () => ok(); s.onerror = () => { delete enCours[nom]; ko(new Error('Fichier introuvable : ' + nom)); }; document.head.append(s);
  });
  O.img = nom => {
    if (images[nom]) return images[nom];
    const e = document.getElementById('i:' + nom); if (!e) return images[nom] = 'img/' + nom + V;
    const b = atob(e.textContent.trim()), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return images[nom] = URL.createObjectURL(new Blob([u], { type: nom.endsWith('png') ? 'image/png' : 'image/jpeg' }));
  };
  O.image = nom => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error('Image introuvable : ' + nom)); i.src = O.img(nom); });
  O.octets = b64 => { const b = atob(b64), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
}

/* ---------- sauvegarde ---------- */
{
  const CLE = 'observatoire-adam', neuf = () => ({ v: 1, fait: {}, lt: {}, py: {}, rec: {}, jours: { serie: 0, dernier: 0 }, reg: { son: true, lieu: 'paris' }, notes: {}, eu: {} });
  let ok = true, S;
  const lire = () => { try { const o = JSON.parse(localStorage.getItem(CLE)); if (o && typeof o === 'object') { const n = neuf(); for (const k in n) if (typeof o[k] === typeof n[k] && o[k]) n[k] = typeof n[k] === 'object' ? Object.assign(n[k], o[k]) : o[k]; return n; } } catch (e) { } return neuf(); };
  S = O.S = lire();
  O.garde = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { if (ok) { ok = false; O.dit('Ce navigateur ne garde pas ta progression. Copie ton code dans le carnet avant de fermer.'); } } };
  O.exporte = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  O.importe = t => { let o; try { o = JSON.parse(decodeURIComponent(escape(atob(t.trim())))); } catch (e) { return false; } if (!o || o.v !== 1 || typeof o.fait !== 'object') return false; localStorage.setItem(CLE, JSON.stringify(o)); location.reload(); return true; };
  /* une activité rapporte au plus « ph » photons, au prorata de la meilleure note */
  O.gagne = (id, note = 1) => {
    note = borne(note, 0, 1); const a = O.act(id), av = S.fait[id] || 0; if (note <= av) return 0;
    const m0 = O.magnitude(); S.fait[id] = Math.round(note * 1000) / 1000; O.garde(); const d = Math.round((a ? a.ph : 10) * note) - Math.round((a ? a.ph : 10) * av);
    if (d > 0) { const m1 = O.magnitude(); O.barre(); const v = O.paliers.find(p => p.m < m0 && p.m >= m1); O.dit('+' + d + ' photons' + (v ? '. ' + v.t : '')); O.son(v ? 'palier' : 'gain'); } return d;
  };
  O.record = (id, v, haut = true) => { const a = S.rec[id]; if (a == null || (haut ? v > a : v < a)) { S.rec[id] = v; O.garde(); return true; } return false; };
  O.photons = () => { let n = 0; for (const a of O.cat) if (S.fait[a.id]) n += Math.round(a.ph * S.fait[a.id]); for (const k in S.lt) if (S.lt[k][0] > 0) n += 2; return n; };
  /* magnitude de l'étoile d'Adam, par la loi de Pogson : 5 photons la rendent visible à l'œil nu */
  const PH0 = .104; O.magnitude = (n = O.photons()) => 10 - 2.5 * Math.log10(1 + n / PH0); O.photonsPour = m => PH0 * (10 ** ((10 - m) / 2.5) - 1);
  O.paliers = [[6, "Ton étoile devient visible à l'œil nu"], [5, 'Tu dépasses la magnitude 5'], [4, 'Tu brilles comme Alcor (4,0)'], [3.05, 'Tu brilles comme Albiréo (3,05)'], [2.23, 'Tu brilles comme Mizar (2,2)'], [1.97, 'Tu brilles comme Polaris (1,97)'], [1.64, 'Tu brilles comme Bellatrix (1,64)'], [1.25, 'Tu brilles comme Deneb (1,25)'], [.87, 'Tu brilles comme Aldébaran (0,87)'], [.45, 'Tu brilles comme Bételgeuse (0,45)'], [.18, 'Tu brilles comme Rigel (0,18)'], [.03, 'Tu brilles comme Véga (0,03)'], [-.05, 'Tu brilles comme Arcturus (−0,05)'], [-.62, 'Tu brilles comme Canopus (−0,62)'], [-1.44, 'Tu brilles comme Sirius, la plus brillante du ciel']].map(p => ({ m: p[0], t: p[1] }));
  O.palier = m => O.paliers.filter(p => m <= p.m).pop();
}
O.act = id => O.cat.find(a => a.id === id);
/* répétition espacée des questions : boîte de 0 à 4, jour de la prochaine révision */
O.noter = (id, bon) => { const L = O.S.lt, a = L[id] || [0, 0], j = O.jourLocal(); if (bon) { if (a[1] <= j) a[0] = Math.min(4, a[0] + 1); a[1] = j + [1, 1, 3, 8, 21][a[0]]; } else { a[0] = 0; a[1] = j; } L[id] = a; O.garde(); O.barre(); };
O.presence = () => { const J = O.S.jours, j = O.jourLocal(); if (J.dernier !== j) { J.serie = J.dernier === j - 1 ? J.serie + 1 : 1; J.dernier = j; O.garde(); } };

/* ---------- messages et sons ---------- */
/* un seul message à la fois ; le suivant attend que le précédent ait pu être lu */
{
  let F = [], t0 = 0, id = 0; const tour = () => { id = 0; const b = $('#dit'); if (!b) return; b.textContent = ''; if (!F.length) return; t0 = Date.now(); b.append(el('div', {}, F.shift())); id = setTimeout(tour, F.length ? 1300 : 3400); };
  O.dit = t => { F.push(t); if (F.length > 2) F.shift(); const d = Date.now() - t0; clearTimeout(id); if (d > 1300) tour(); else id = setTimeout(tour, 1300 - d); };
}
{
  let A; const note = (f, t, d, v = .06, type = 'sine') => { const o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, A.currentTime + t); g.gain.linearRampToValueAtTime(v, A.currentTime + t + .012); g.gain.exponentialRampToValueAtTime(.0001, A.currentTime + t + d); o.connect(g).connect(A.destination); o.start(A.currentTime + t); o.stop(A.currentTime + t + d + .05); };
  const S = { juste: () => { note(660, 0, .16); note(990, .07, .22); }, faux: () => note(196, 0, .25, .07, 'triangle'), gain: () => { note(740, 0, .14); note(1110, .08, .25); }, palier: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * .1, .4)), clic: () => note(1200, 0, .04, .03), choc: () => { note(70, 0, .5, .16, 'sawtooth'); note(45, 0, .7, .2, 'square'); }, pose: () => { note(330, 0, .3); note(494, .12, .4); } };
  O.son = n => { if (!O.S.reg.son) return; try { A = A || new (window.AudioContext || window.webkitAudioContext)(); if (A.state === 'suspended') A.resume(); S[n](); } catch (e) { } };
}

/* ---------- navigation ---------- */
O.fin = f => O.fins.push(f);
O.va = h => { if (location.hash === '#' + h) O.affiche(); else location.hash = h; };
O.affiche = () => {
  const h = decodeURIComponent(location.hash.slice(1)) || 'accueil', V = $('#vue'); while (O.fins.length) { try { O.fins.pop()(); } catch (e) { console.error(e); } }
  let nom = h, arg = null; if (!O.vues[nom]) { const m = h.match(/^(.+?)-([^-]+)$/); if (m && O.vues[m[1]]) { nom = m[1]; arg = m[2]; } else nom = 'accueil'; }
  O.ici = h; const a = O.act(h); if (a && a.g !== 'mode' && O.S.eu.der !== h) { O.S.eu.der = h; O.garde(); } const dom = a ? a.dom : { ciel: 'ciel', ia: 'ia', python: 'python', py: 'python', questions: 'questions', q: 'questions', infini: 'questions' }[nom] || 'ciel';
  V.className = dom; V.textContent = ''; $('#barre').className = dom; window.scrollTo(0, 0);
  $$('#barre nav a').forEach(x => x.classList.toggle('ici', x.dataset.d === (nom === 'accueil' ? 'accueil' : nom === 'carnet' ? 'carnet' : dom)));
  document.title = (a ? a.t + ' · ' : '') + "L'Observatoire d'Adam";
  try { const r = O.vues[nom](V, arg); if (r && r.catch) r.catch(e => O.panne(V, e)); } catch (e) { O.panne(V, e); }
  O.barre();
};
O.panne = (V, e) => { console.error(e); V.append(el('div', { class: 'large' }, el('div', { class: 'note' }, el('h4', {}, 'Cette activité ne démarre pas'), el('p', {}, String(e && e.message || e)), el('a', { class: 'btn', href: '#accueil' }, "Revenir à l'accueil")))); };
O.barre = () => { const b = $('#barre .mag'); if (b) b.lastChild.textContent = O.nb(O.magnitude(), 2); };
/* entête commune des pages d'activité */
O.page = (V, id, chapo) => {
  const a = O.act(id), L = el('div', { class: 'large' }); L.append(el('a', { class: 'ret', href: '#' + a.dom }, '← ' + { ciel: 'Le ciel', ia: "L'IA", python: 'Python', questions: 'Questions' }[a.dom]), el('h1', {}, a.t)); if (chapo) L.append(el('p', { class: 'chapo', html: O.riche(chapo) })); V.append(L); return L;
};

/* ---------- réglages ---------- */
O.curseur = o => {
  const id = 'c' + (O.curseur.n = (O.curseur.n || 0) + 1), b = el('b'), i = el('input', { type: 'range', id, min: String(o.min), max: String(o.max), step: String(o.pas || 1) }), f = o.f || (x => O.nb(x)); i.value = o.v;
  const l = el('label', { class: 'curseur', for: id }, el('span', {}, el('i', { style: 'font-style:normal', html: o.t }), b), i), maj = () => { const h = f(+i.value); if (/</.test(h)) b.innerHTML = h; else b.textContent = h; };
  i.addEventListener('input', () => { maj(); o.on && o.on(+i.value); }); if (o.lache) i.addEventListener('change', () => o.lache(+i.value)); maj();
  Object.defineProperty(l, 'v', { get: () => +i.value, set: x => { i.value = x; maj(); } }); l.bloque = x => i.disabled = x; return l;
};
O.bouton = (t, f, c = '') => el('button', { type: 'button', class: 'btn ' + c, on: { click: f } }, t);
/* un groupe de boutons dont un seul est allumé */
O.onglets = (L, f, v = 0) => { const d = el('div', { class: 'rang' }), B = L.map((t, i) => O.bouton(t, () => { set(i); f(i); }, 'fant petit')), set = i => B.forEach((b, k) => b.classList.toggle('on', k === i)); d.append(...B); set(v); d.set = set; return d; };
O.labo = (...k) => el('div', { class: 'labo' }, ...k);
O.reg = (...k) => el('div', { class: 'reg' }, ...k);

/* ---------- toiles : définition de l'écran, taille suivie, boucles arrêtées hors de vue ---------- */
O.toile = (parent, o, dessin) => {
  const c = el('canvas', { 'aria-label': o.nom || 'Figure interactive', role: 'img', style: 'width:100%;touch-action:' + (o.doigt || 'pan-y') }), x = c.getContext('2d', o.ctx), t = { c, x, w: 0, h: 0 };
  parent.append(c);
  t.taille = () => { const w = parent.clientWidth; if (!w) return false; const h = Math.round(borne(typeof o.h === 'function' ? o.h(w) : o.h || w * (o.r || .55), o.min || 180, o.max || Math.max(300, innerHeight * .78))), k = Math.min(o.dpr || 2, window.devicePixelRatio || 1) * (o.sur || 1); if (w === t.w && h === t.h && k === t.k) return false; t.w = w; t.h = h; t.k = k; c.width = Math.round(w * k); c.height = Math.round(h * k); c.style.height = h + 'px'; x.setTransform(k, 0, 0, k, 0, 0); return true; };
  t.dessine = () => { if (t.w) { x.setTransform(t.k, 0, 0, t.k, 0, 0); dessin(t, x, t.w, t.h); } };
  const ro = new ResizeObserver(() => { if (t.taille()) { o.taille && o.taille(t); t.dessine(); } }); ro.observe(parent); O.fin(() => ro.disconnect()); t.taille(); o.taille && t.w && o.taille(t); if (o.auto !== false) queueMicrotask(t.dessine); return t;
};
O.boucle = (cible, f) => {
  let vu = true, id = 0, av = 0, marche = true; const io = new IntersectionObserver(e => { vu = e[e.length - 1].isIntersecting; }); io.observe(cible);
  const tour = t => { if (!marche) return; id = requestAnimationFrame(tour); const d = av ? Math.min(.05, (t - av) / 1000) : .016; av = t; if (vu && !document.hidden) f(d, t / 1000); };
  id = requestAnimationFrame(tour); const stop = () => { marche = false; cancelAnimationFrame(id); io.disconnect(); }; O.fin(stop); return stop;
};
O.minuteur = (f, ms) => { const id = setInterval(f, ms), s = () => clearInterval(id); O.fin(s); return s; };
O.glisse = (c, g) => {
  const p = e => { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * (c.offsetWidth / r.width || 1), y: (e.clientY - r.top) * (c.offsetHeight / r.height || 1), e }; }; let bas = null;
  c.addEventListener('pointerdown', e => { if (e.button > 0) return; const q = p(e); bas = q; if (g.debut && g.debut(q) === false) { bas = null; return; } try { c.setPointerCapture(e.pointerId); } catch (x) { } });
  c.addEventListener('pointermove', e => { const q = p(e); if (bas) { q.dx = q.x - bas.x; q.dy = q.y - bas.y; g.bouge && g.bouge(q); } else g.survol && g.survol(q); });
  const f = e => { if (!bas) return; const q = p(e); q.dx = q.x - bas.x; q.dy = q.y - bas.y; bas = null; g.fin && g.fin(q); }; c.addEventListener('pointerup', f); c.addEventListener('pointercancel', f);
};
O.clavier = f => { const d = e => { if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName)) return; if (f(e.key, true, e) === true) e.preventDefault(); }, u = e => f(e.key, false, e); addEventListener('keydown', d); addEventListener('keyup', u); O.fin(() => { removeEventListener('keydown', d); removeEventListener('keyup', u); }); };
/* axes sobres pour les graphiques */
O.axes = (x, b, X, Y, o = {}) => {
  const px = v => b.x + (v - X[0]) / (X[1] - X[0]) * b.w, py = v => b.y + b.h - (v - Y[0]) / (Y[1] - Y[0]) * b.h, pas = (a, n) => { const d = Math.abs(a[1] - a[0]) / n, p = 10 ** Math.floor(Math.log10(d)), m = d / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  x.save(); x.font = '14px "Source Sans 3",sans-serif'; x.fillStyle = '#8a97bf'; x.strokeStyle = '#1f2a50'; x.lineWidth = 1;
  const sx = o.sx || pas(X, Math.max(2, b.w / 90)), sy = o.sy || pas(Y, Math.max(2, b.h / 50)), fx = o.fx || (v => O.nb(+v.toPrecision(6))), fy = o.fy || (v => O.nb(+v.toPrecision(6)));
  x.textAlign = 'center'; x.textBaseline = 'top'; for (let v = Math.ceil(Math.min(...X) / sx - 1e-9) * sx; v <= Math.max(...X) + 1e-9 * sx; v += sx) { x.beginPath(); x.moveTo(px(v), b.y); x.lineTo(px(v), b.y + b.h); x.stroke(); x.fillText(fx(Math.abs(v) < sx * 1e-6 ? 0 : v), px(v), b.y + b.h + 6); }
  x.textAlign = 'right'; x.textBaseline = 'middle'; for (let v = Math.ceil(Math.min(...Y) / sy - 1e-9) * sy; v <= Math.max(...Y) + 1e-9 * sy; v += sy) { x.beginPath(); x.moveTo(b.x, py(v)); x.lineTo(b.x + b.w, py(v)); x.stroke(); x.fillText(fy(Math.abs(v) < sy * 1e-6 ? 0 : v), b.x - 7, py(v)); }
  x.fillStyle = '#b4c0e0'; if (o.x) { x.textAlign = 'right'; x.textBaseline = 'bottom'; x.fillText(o.x, b.x + b.w - 4, b.y + b.h - 5); } if (o.y) { x.textAlign = 'left'; x.textBaseline = 'top'; x.fillText(o.y, b.x + 6, b.y + 4); } x.restore(); return { px, py };
};
O.texte = (x, t, a, b, o = {}) => { x.save(); x.font = (o.g ? '600 ' : '') + (o.s || 15) + 'px ' + (o.titre ? '"Jost",sans-serif' : o.code ? '"JetBrains Mono",monospace' : o.ar ? '"Amiri",serif' : '"Source Sans 3",sans-serif'); x.textAlign = o.a || 'left'; x.textBaseline = o.b || 'alphabetic'; if (o.halo !== false) { x.strokeStyle = o.fond || '#070b17cc'; x.lineWidth = 3.5; x.lineJoin = 'round'; x.strokeText(t, a, b); } x.fillStyle = o.c || '#f1f4ff'; x.fillText(t, a, b); x.restore(); };

/* dégradé nuit → rose → blanc pour une valeur de 0 à 1 */
O.rampe = v => { const S = [[0, 13, 20, 44], [.12, 62, 32, 84], [.38, 196, 62, 108], [.7, 255, 138, 150], [1, 255, 236, 238]]; v = borne(v, 0, 1); let i = 1; while (v > S[i][0]) i++; const a = S[i - 1], b = S[i], k = (v - a[0]) / (b[0] - a[0]); return 'rgb(' + [1, 2, 3].map(j => Math.round(a[j] + (b[j] - a[j]) * k)).join() + ')'; };
/* couleur d'une étoile d'après son indice B−V (corps noir, échelle de Ballesteros) */
O.kelvin = bv => 4600 * (1 / (.92 * bv + 1.7) + 1 / (.92 * bv + .62));
O.rgbK = T => { T = borne(T, 1500, 40000) / 100; const r = T <= 66 ? 255 : 329.7 * (T - 60) ** -.1332, g = T <= 66 ? 99.47 * Math.log(T) - 161.12 : 288.12 * (T - 60) ** -.0755, b = T >= 66 ? 255 : T <= 19 ? 0 : 138.52 * Math.log(T - 10) - 305.04; return [r, g, b].map(v => borne(v, 0, 255)); };

/* sphère texturée et éclairée, à partir d'une vraie carte de l'astre */
{
  const cartes = {};
  O.carte = async nom => { if (cartes[nom]) return cartes[nom]; const i = await O.image('t-' + nom + '.jpg'), c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return cartes[nom] = { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data }; };
  O.sphere = (C, D, o = {}) => {
    const c = document.createElement('canvas'); c.width = c.height = D; const x = c.getContext('2d'), I = x.createImageData(D, D), d = I.data, R = D / 2, L = o.l || [-.55, -.45, .7], n = Math.hypot(...L), lx = L[0] / n, ly = L[1] / n, lz = L[2] / n, rot = o.rot || 0, ct = Math.cos(o.inc || 0), st = Math.sin(o.inc || 0), amb = o.amb == null ? .035 : o.amb;
    for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) {
      const X = (i + .5 - R) / (R - .7), Y = (j + .5 - R) / (R - .7), r2 = X * X + Y * Y; if (r2 > 1.03) continue; const Z = Math.sqrt(Math.max(0, 1 - r2)), a = borne((1 - Math.sqrt(r2)) * (R - .7) + .5, 0, 1); if (!a) continue;
      const Yr = Y * ct - Z * st, Zr = Y * st + Z * ct, lat = Math.asin(borne(Yr, -1, 1)), lon = Math.atan2(X, Zr) + rot; let u = (lon / (2 * Math.PI) + .5) % 1; if (u < 0) u++; const fx = u * C.w, fy = borne((lat / Math.PI + .5) * C.h, 0, C.h - 1.001), x0 = Math.floor(fx) % C.w, x1 = (x0 + 1) % C.w, y0 = Math.floor(fy), y1 = Math.min(C.h - 1, y0 + 1), ax = fx - Math.floor(fx), ay = fy - y0, k = o.emet ? .55 + .45 * Z : amb + (1 - amb) * Math.max(0, X * lx + Y * ly + Z * lz) ** .85, p = (j * D + i) * 4;
      for (let q = 0; q < 3; q++) { const v = (C.d[(y0 * C.w + x0) * 4 + q] * (1 - ax) + C.d[(y0 * C.w + x1) * 4 + q] * ax) * (1 - ay) + (C.d[(y1 * C.w + x0) * 4 + q] * (1 - ax) + C.d[(y1 * C.w + x1) * 4 + q] * ax) * ay; d[p + q] = Math.min(255, v * k * (o.gain || 1.12)); } d[p + 3] = a * 255;
    } x.putImageData(I, 0, 0); return c;
  };
}

/* ---------- questions ---------- */
{
  const LET = 'ABCDEFGH', NIV = ['', 'Œil nu', 'Jumelles', 'Lunette', 'Télescope', 'Webb']; O.NIV = NIV;
  /* affiche une question ; fin(bon) après la correction */
  O.pose = (P, q, o = {}) => {
    const B = el('div', { class: 'q' }), corr = (bon, sup, rep) => {
      if (B.dataset.fini) return; B.dataset.fini = bon ? 'oui' : 'non'; if (o.muet) { $$('button,input', B).forEach(b => b.disabled = true); if (o.fin) o.fin(bon, rep); return; } if (q.id && o.note !== false) O.noter(q.id, bon); O.son(bon ? 'juste' : 'faux');
      const x = el('div', { class: 'expl' }, el('div', { class: 'v ' + (bon ? 'j' : 'f') }, bon ? 'Exact' : 'Non'), sup ? el('p', { html: O.riche(sup) }) : null, el('div', { html: O.riche('<p>' + (q.x || '') + '</p>') })); B.append(x);
      if (o.suite) { const s = O.bouton(o.suite, () => o.fin && o.fin(bon)); x.append(s); s.focus({ preventScroll: true }); } else if (o.fin) o.fin(bon);
      const r = x.getBoundingClientRect(); if (r.bottom > innerHeight - 70) x.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    if (o.tete || q.n) B.append(el('div', { class: 'met' }, o.tete ? el('span', {}, o.tete) : null, q.n ? el('span', {}, 'Niveau ' + NIV[q.n]) : null, q.t && O.THEMES && O.THEMES[q.t] ? el('span', {}, O.THEMES[q.t].t) : null));
    B.append(el('div', { class: 'en', html: O.riche(q.q) })); if (q.im) B.append(el('img', { src: O.img(q.im), alt: '', style: 'border-radius:12px;margin-bottom:14px;max-height:56vh;width:100%;object-fit:cover' }));
    if (q.r) {
      const L = melange(q.r.map((t, i) => ({ t, i }))), C = el('div', { class: 'choix' }), bs = L.map((a, k) => el('button', { type: 'button', on: { click: () => { bs.forEach(b => b.disabled = true); if (o.muet) bs[k].classList.add('pris'); else { bs[L.findIndex(z => !z.i)].classList.add('ok'); if (a.i) bs[k].classList.add('ko'); } corr(!a.i, null, a.t); } } }, el('b', {}, LET[k]), el('span', { html: O.riche(a.t) }))); C.append(...bs); B.append(C);
      B.touche = k => { const i = LET.indexOf(k.toUpperCase()) >= 0 && k.length === 1 ? LET.indexOf(k.toUpperCase()) : '12345678'.indexOf(k); if (k.length === 1 && i >= 0 && bs[i] && !bs[i].disabled) bs[i].click(); };
    } else if (q.m) {
      const L = melange(q.m), pris = new Set(), C = el('div', { class: 'choix' }), bs = L.map((a, k) => el('button', { type: 'button', 'aria-pressed': 'false', on: { click: () => { pris.has(k) ? pris.delete(k) : pris.add(k); bs[k].classList.toggle('pris', pris.has(k)); bs[k].setAttribute('aria-pressed', String(pris.has(k))); } } }, el('b', {}, LET[k]), el('span', { html: O.riche(a[0]) })));
      const v = O.bouton('Vérifier', () => { let bon = true; L.forEach((a, k) => { const p = pris.has(k); if (p !== !!a[1]) bon = false; bs[k].disabled = true; if (o.muet) return; bs[k].classList.remove('pris'); if (a[1]) bs[k].classList.add('ok'); else if (p) bs[k].classList.add('ko'); }); v.remove(); corr(bon, null, L.filter((a, k) => pris.has(k)).map(a => a[0]).join(' ; ')); }); C.append(...bs); B.append(el('p', { class: 'vide' }, 'Plusieurs réponses possibles.'), C, el('div', { class: 'rang' }, v));
    } else if (q.o) {
      let L = melange(q.o.map((t, i) => ({ t, i }))); if (L.every((a, i) => a.i === i)) L.reverse(); const C = el('div', { class: 'choix' }), rang = [];
      const bs = L.map((a, k) => el('button', { type: 'button', on: { click: () => { const i = rang.indexOf(k); if (i >= 0) rang.splice(i); else rang.push(k); bs.forEach((b, z) => { const r = rang.indexOf(z); b.firstChild.textContent = r < 0 ? '·' : r + 1; b.classList.toggle('pris', r >= 0); }); v.disabled = rang.length < L.length; } } }, el('b', {}, '·'), el('span', { html: O.riche(a.t) })));
      const v = O.bouton('Vérifier', () => { const bon = rang.every((k, i) => L[k].i === i); bs.forEach((b, z) => { b.disabled = true; if (o.muet) return; b.classList.remove('pris'); b.classList.add(rang.indexOf(z) === L[z].i ? 'ok' : 'ko'); b.firstChild.textContent = L[z].i + 1; }); v.remove(); corr(bon, bon ? '' : 'Le bon ordre est numéroté ci-dessus.', rang.map(k => L[k].t).join(' → ')); }); v.disabled = true; C.append(...bs); B.append(el('p', { class: 'vide' }, "Touche les réponses dans l'ordre."), C, el('div', { class: 'rang' }, v));
    } else {
      const i = el('input', { class: 'champ', id: 'rep' + Math.random().toString(36).slice(2, 8), inputmode: 'text', autocomplete: 'off', 'aria-label': 'Ta réponse', placeholder: 'Ta réponse', style: 'max-width:240px' }), v = O.bouton('Vérifier', () => { const n = O.lit(i.value); if (isNaN(n)) { i.focus(); O.dit('Écris un nombre, par exemple 3,5 ou 4,2e6'); return; } i.disabled = true; v.remove(); const e = q.abs != null ? q.abs : Math.abs(q.v) * (q.tol || .03), bon = Math.abs(n - q.v) <= e + 1e-12; corr(bon, 'Réponse attendue : <strong>' + (Math.abs(q.v) >= 1e6 || (Math.abs(q.v) < 1e-3 && q.v) ? O.sci(q.v) : O.nb(q.v)) + (q.u ? ' ' + q.u : '') + '</strong>' + (e ? ' (à ' + (q.abs != null ? '± ' + O.nb(q.abs) : O.nb((q.tol || .03) * 100) + ' %') + ' près)' : '') + '.', i.value); });
      i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); v.click(); } }); B.append(el('div', { class: 'rang' }, i, q.u ? el('span', { html: O.typo(q.u) }) : null, v)); if (O.calculette) B.append(O.calculette(i));
    }
    P.append(B); return B;
  };
  /* une série de questions, une à la fois */
  O.serie = (P, Q, o = {}) => {
    let i = 0, n = 0, manque = []; const Z = el('div'), J = el('div', { class: 'jauge' }, el('i', { style: 'width:0' })); P.append(J, Z); let cour;
    const suite = () => { Z.textContent = ''; J.firstChild.style.width = i / Q.length * 100 + '%'; if (i >= Q.length) return fini(); cour = O.pose(Z, Q[i], { tete: 'Question ' + (i + 1) + ' sur ' + Q.length, suite: i < Q.length - 1 ? 'Question suivante' : 'Voir mon résultat', note: o.note, fin: b => { b ? n++ : manque.push(Q[i]); o.chaque && o.chaque(b, Q[i]); i++; suite(); } }); };
    const fini = () => { const r = n / Q.length, b = el('div', { class: 'q' }, el('h3', { style: 'margin-top:0' }, n + ' sur ' + Q.length), el('p', {}, r === 1 ? 'Sans faute.' : r >= (o.seuil || .7) ? 'Validé.' : 'Pas encore validé : il faut ' + Math.ceil((o.seuil || .7) * Q.length) + ' bonnes réponses.')); const g = el('div', { class: 'rang' }); if (manque.length) g.append(O.bouton('Reprendre mes erreurs', () => { P.textContent = ''; O.serie(P, manque, Object.assign({}, o, { rejeu: true, fin: null })); })); if (o.encore) g.append(O.bouton('Encore une série', () => { P.textContent = ''; o.encore(); }, 'fant')); b.append(g); Z.append(b); if (!o.rejeu && o.fin) o.fin(r, n, b); };
    O.clavier((k, bas) => { if (bas && cour && cour.touche && !cour.dataset.fini && /^[1-8a-hA-H]$/.test(k)) { cour.touche(k); return true; } }); suite(); return { get n() { return n; } };
  };
}
