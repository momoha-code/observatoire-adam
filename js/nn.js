/* Petits réseaux de neurones, écrits à la main : passage avant, rétropropagation, Adam. */
'use strict';
{
  const ACT = {
    tanh: [Math.tanh, y => 1 - y * y], relu: [x => x > 0 ? x : 0, y => y > 0 ? 1 : 0],
    sigmoide: [x => 1 / (1 + Math.exp(-x)), y => y * (1 - y)], lineaire: [x => x, () => 1]
  };
  /* tailles : [entrées, …couches cachées…, sorties] ; perte : 'bce' (une sortie), 'ce' (softmax), 'mse' */
  O.Reseau = class {
    constructor(tailles, act = 'tanh', perte = 'bce', graine = 1) {
      this.t = tailles; this.act = act; this.perte = perte; this.n = 0; const r = O.graine(graine); this.W = []; this.b = []; this.pas = 0;
      for (let l = 1; l < tailles.length; l++) { const a = tailles[l - 1], c = tailles[l], s = act === 'relu' && l < tailles.length - 1 ? Math.sqrt(2 / a) : Math.sqrt(1 / a), w = new Float64Array(a * c); for (let i = 0; i < w.length; i++) w[i] = O.gauss(r) * s; this.W.push(w); this.b.push(new Float64Array(c)); this.n += a * c + c; }
      this.mz();
    }
    mz() { const z = () => this.W.map((w, l) => [new Float64Array(w.length), new Float64Array(this.b[l].length)]); this.m = z(); this.v = z(); this.g = z(); this.pas = 0; }
    avant(x) {
      const A = [x], L = this.W.length; for (let l = 0; l < L; l++) {
        const e = A[l], n = this.t[l], c = this.t[l + 1], w = this.W[l], b = this.b[l], s = new Float64Array(c), f = l < L - 1 ? ACT[this.act][0] : null;
        for (let j = 0; j < c; j++) { let z = b[j]; const o = j * n; for (let i = 0; i < n; i++) z += w[o + i] * e[i]; s[j] = f ? f(z) : z; }
        if (!f) { if (this.perte === 'bce') for (let j = 0; j < c; j++) s[j] = 1 / (1 + Math.exp(-s[j])); else if (this.perte === 'ce') { let M = -Infinity, t = 0; for (const v of s) if (v > M) M = v; for (let j = 0; j < c; j++) t += s[j] = Math.exp(s[j] - M); for (let j = 0; j < c; j++) s[j] /= t; } } A.push(s);
      } return A;
    }
    sortie(x) { const A = this.avant(x); return A[A.length - 1]; }
    /* gradient d'un exemple, ajouté dans this.g ; renvoie la perte. gx : reçoit le gradient par rapport à l'entrée */
    arriere(x, y, gx) {
      const A = this.avant(x), L = this.W.length, s = A[L]; let d = new Float64Array(s.length), p = 0;
      if (this.perte === 'ce') { for (let j = 0; j < s.length; j++) { d[j] = s[j] - (j === y ? 1 : 0); } p = -Math.log(Math.max(1e-12, s[y])); }
      else if (this.perte === 'bce') for (let j = 0; j < s.length; j++) { const c = y.length ? y[j] : y; d[j] = s[j] - c; p -= c * Math.log(Math.max(1e-12, s[j])) + (1 - c) * Math.log(Math.max(1e-12, 1 - s[j])); }
      else for (let j = 0; j < s.length; j++) { const c = y.length ? y[j] : y; d[j] = 2 * (s[j] - c); p += (s[j] - c) ** 2; }
      for (let l = L - 1; l >= 0; l--) {
        const e = A[l], n = this.t[l], w = this.W[l], [gw, gb] = this.g[l], a = l || gx ? new Float64Array(n) : null;
        for (let j = 0; j < d.length; j++) { const q = d[j]; if (!q) continue; gb[j] += q; const o = j * n; for (let i = 0; i < n; i++) { gw[o + i] += q * e[i]; if (a) a[i] += q * w[o + i]; } }
        if (l) { const f = ACT[this.act][1]; for (let i = 0; i < n; i++) a[i] *= f(e[i]); d = a; } else if (gx) gx.set(a);
      } return p;
    }
    /* une descente sur un lot d'exemples (X, Y) ; opt : 'adam' ou 'sgd' */
    descend(X, Y, lr, opt = 'adam', l2 = 0) {
      let p = 0; const N = X.length; for (let k = 0; k < N; k++) p += this.arriere(X[k], Y[k]); this.pas++; const c1 = 1 - .9 ** this.pas, c2 = 1 - .999 ** this.pas;
      for (let l = 0; l < this.W.length; l++) for (let z = 0; z < 2; z++) {
        const w = z ? this.b[l] : this.W[l], g = this.g[l][z], m = this.m[l][z], v = this.v[l][z];
        for (let i = 0; i < w.length; i++) { const q = g[i] / N + (z ? 0 : l2 * w[i]); g[i] = 0; if (opt === 'sgd') w[i] -= lr * q; else { m[i] = .9 * m[i] + .1 * q; v[i] = .999 * v[i] + .001 * q * q; w[i] -= lr * (m[i] / c1) / (Math.sqrt(v[i] / c2) + 1e-8); } }
      } return p / N;
    }
    perteSur(X, Y) { let p = 0; for (let k = 0; k < X.length; k++) { const s = this.sortie(X[k]); if (this.perte === 'ce') p -= Math.log(Math.max(1e-12, s[Y[k]])); else if (this.perte === 'bce') p -= Y[k] * Math.log(Math.max(1e-12, s[0])) + (1 - Y[k]) * Math.log(Math.max(1e-12, 1 - s[0])); else p += (s[0] - Y[k]) ** 2; } return p / X.length; }
    justesse(X, Y) { let n = 0; for (let k = 0; k < X.length; k++) { const s = this.sortie(X[k]); if (this.perte === 'ce') { let m = 0; for (let j = 1; j < s.length; j++) if (s[j] > s[m]) m = j; n += m === Y[k]; } else n += (s[0] > .5) === (Y[k] > .5); } return n / X.length; }
  };
  /* dessine un réseau : épaisseur et couleur des liens = poids */
  O.dessineReseau = (x, R, b, o = {}) => {
    const C = R.t, P = C.map((n, l) => { const m = Math.min(n, o.max || 12); return Array.from({ length: m }, (_, i) => [b.x + b.w * (C.length === 1 ? .5 : l / (C.length - 1)), b.y + b.h * (m === 1 ? .5 : (i + .5) / m)]); });
    for (let l = 1; l < C.length; l++) for (let j = 0; j < P[l].length; j++) for (let i = 0; i < P[l - 1].length; i++) { const w = R.W[l - 1][j * C[l - 1] + i], a = Math.min(1, Math.abs(w) / 2.2); x.strokeStyle = (w > 0 ? 'rgba(159,201,255,' : 'rgba(255,122,144,') + (.12 + .8 * a) + ')'; x.lineWidth = .6 + 3.4 * a; x.beginPath(); x.moveTo(...P[l - 1][i]); x.lineTo(...P[l][j]); x.stroke(); }
    const A = o.x ? R.avant(o.x) : null; P.forEach((c, l) => c.forEach((p, i) => { const v = A ? A[l][i] : 0, r = o.r || 9; x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fillStyle = A ? (v >= 0 ? `rgb(${26 + 133 * Math.min(1, v)},${35 + 166 * Math.min(1, v)},${66 + 189 * Math.min(1, v)})` : `rgb(${26 + 229 * Math.min(1, -v)},${35 + 87 * Math.min(1, -v)},${66 + 78 * Math.min(1, -v)})`) : '#26315a'; x.fill(); x.strokeStyle = '#f1f4ff'; x.lineWidth = 1.4; x.stroke(); })); return P;
  };
}
