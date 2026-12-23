/* MiniVerne dans le navigateur : un transformer complet en JavaScript, sans bibliothèque.
   4 couches, 5 têtes, 160 dimensions, 2 048 tokens, contexte de 128 tokens. */
'use strict';
{
  let P; const D = 160, H = 5, d = 32, L = 4, T = 128, V = 2048;
  O.mini = () => P = P || O.charge('data/miniverne.js').then(() => {
    const M = window.D_MINI, u = O.octets(M.poids); M.poids = null; const W = {}; let o = 0; for (const [n, r, c] of M.forme) { const e = new Float32Array(u.buffer, o, r); o += 4 * r; const q = new Int8Array(u.buffer, o, r * c); o += r * c; o += (4 - o % 4) % 4; const w = new Float32Array(r * c); for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) w[i * c + j] = q[i * c + j] * e[i]; W[n] = w; }
    const voc = M.base.slice(), F = M.fusions, prem = voc.length, rang = new Map(); for (let k = 0; k < F.length; k += 2) { voc.push(voc[F[k]] + voc[F[k + 1]]); rang.set(F[k] * 4096 + F[k + 1], k / 2); } const ids = new Map(M.base.map((c, i) => [c, i])), MOTIF = / ?[A-Za-zÀ-ÖØ-öø-ÿŒœ]+'?| ?[0-9]+| ?[^\sA-Za-zÀ-ÖØ-öø-ÿŒœ0-9]+|\n| /g, cache = new Map();
    const mot = w => { let m = cache.get(w); if (m) return m; m = [...w].map(c => ids.has(c) ? ids.get(c) : 1); while (m.length > 1) { let b = 1e9, j = -1; for (let i = 0; i < m.length - 1; i++) { const r = rang.get(m[i] * 4096 + m[i + 1]); if (r !== undefined && r < b) { b = r; j = i; } } if (j < 0) break; m.splice(j, 2, prem + b); } if (cache.size < 2e4) cache.set(w, m); return m; };
    const S = { voc, M, W, prem, code: t => (t.replace(/[’‘]/g, "'").match(MOTIF) || []).flatMap(mot), texte: a => a.map(i => voc[i]).join('') };
    /* produit matrice-vecteur : y = W x, W rangée par lignes de sortie */
    const mul = (w, x, n, m, y) => { for (let j = 0; j < m; j++) { let s = 0; const o = j * n; for (let i = 0; i < n; i += 4) s += w[o + i] * x[i] + w[o + i + 1] * x[i + 1] + w[o + i + 2] * x[i + 2] + w[o + i + 3] * x[i + 3]; y[j] = s; } return y; };
    const norme = (x, w, y) => { let m = 0; for (let i = 0; i < D; i++) m += x[i]; m /= D; let v = 0; for (let i = 0; i < D; i++) v += (x[i] - m) ** 2; const k = 1 / Math.sqrt(v / D + 1e-5); for (let i = 0; i < D; i++) y[i] = (x[i] - m) * k * w[i]; return y; };
    /* une session garde les clés et valeurs déjà calculées : ajouter un token ne coûte qu'un passage */
    S.session = garde => {
      const K = Array.from({ length: L }, () => new Float32Array(T * D)), U = Array.from({ length: L }, () => new Float32Array(T * D)), x = new Float32Array(D), n = new Float32Array(D), qkv = new Float32Array(3 * D), a = new Float32Array(D), h = new Float32Array(4 * D), r = new Float32Array(D), lo = new Float32Array(V), s = { t: 0, ids: [], att: [], lo };
      s.vide = () => { s.t = 0; s.ids = []; s.att = []; };
      s.pousse = id => {
        if (s.t >= T) { const f = s.ids.slice(-T / 2); s.vide(); for (const i of f) s.pousse(i); }
        const t = s.t; for (let i = 0; i < D; i++) x[i] = W['te.weight'][id * D + i] + W['pe.weight'][t * D + i]; const at = garde ? [] : null;
        for (let l = 0; l < L; l++) {
          const b = 'b.' + l + '.'; norme(x, W[b + 'n1.weight'], n); mul(W[b + 'qkv.weight'], n, D, 3 * D, qkv); K[l].set(qkv.subarray(D, 2 * D), t * D); U[l].set(qkv.subarray(2 * D), t * D); a.fill(0); const ah = [];
          for (let e = 0; e < H; e++) { const p = new Float32Array(t + 1); let m = -1e9; for (let i = 0; i <= t; i++) { let z = 0; const o = i * D + e * d; for (let k = 0; k < d; k++) z += qkv[e * d + k] * K[l][o + k]; p[i] = z / Math.sqrt(d); if (p[i] > m) m = p[i]; } let q = 0; for (let i = 0; i <= t; i++) q += p[i] = Math.exp(p[i] - m); for (let i = 0; i <= t; i++) { p[i] /= q; const o = i * D + e * d, w = p[i]; for (let k = 0; k < d; k++) a[e * d + k] += w * U[l][o + k]; } ah.push(p); }
          if (at) at.push(ah); mul(W[b + 'o.weight'], a, D, D, r); for (let i = 0; i < D; i++) x[i] += r[i]; norme(x, W[b + 'n2.weight'], n); mul(W[b + 'm1.weight'], n, D, 4 * D, h); for (let i = 0; i < 4 * D; i++) { const v = h[i]; h[i] = .5 * v * (1 + Math.tanh(.7978845608 * (v + .044715 * v * v * v))); } mul(W[b + 'm2.weight'], h, 4 * D, D, r); for (let i = 0; i < D; i++) x[i] += r[i];
        } norme(x, W['nf.weight'], n); mul(W['te.weight'], n, D, V, lo); s.t++; s.ids.push(id); if (at) s.att.push(at); return lo;
      }; s.lit = t => { const c = typeof t === 'string' ? S.code(t) : t; let r = lo; for (const i of c) r = s.pousse(i); return r; }; return s;
    };
    S.probas = (lo, t = 1) => { const p = new Float32Array(V); let m = -1e9, s = 0; for (let i = 0; i < V; i++) if (lo[i] > m) m = lo[i]; for (let i = 0; i < V; i++) s += p[i] = Math.exp((lo[i] - m) / t); for (let i = 0; i < V; i++) p[i] /= s; p[1] = 0; return p; };
    S.tete = (p, k) => { const L = Array.from(p, (v, i) => i); L.sort((a, b) => p[b] - p[a]); return L.slice(0, k); };
    S.tire = (lo, temp, k, r = Math.random) => { if (temp < .02) return S.tete(S.probas(lo), 1)[0]; const p = S.probas(lo, temp), c = S.tete(p, k); let s = 0; for (const i of c) s += p[i]; let u = r() * s; for (const i of c) { u -= p[i]; if (u <= 0) return i; } return c[0]; };
    /* log-probabilité d'un mot (plusieurs tokens parfois) après un contexte */
    S.logp = (ctx, mot) => { const s = S.session(); let lo = s.lit(ctx.slice(-90)), l = 0; const c = typeof mot === 'string' ? S.code(mot) : mot; for (const i of c) { l += Math.log(S.probas(lo)[i] + 1e-12); lo = s.pousse(i); } return l; };
    return S;
  });
}
