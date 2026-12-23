/* Le module lunaire : physique, terrain, pilotes à réseau de neurones et leur évolution. Aucun dessin ici. */
'use strict';
{
  const G = 1.62, POUSSEE = 4.2, TOUR = .9, PLEIN = 26, NE = 7, NC = 10, NS = 2, NG = (NE + 1) * NC + (NC + 1) * NS;
  const L = O.LEM = { G, POUSSEE, TOUR, PLEIN, NG, NE, NC };
  /* terrain : une hauteur par mètre, de −230 à 230, avec une piste plate */
  L.terrain = g => {
    const r = O.graine(g), n = 461, h = new Float32Array(n), oct = [[95, 17], [41, 9], [17, 4], [7, 1.5], [3, .5]].map(([p, a]) => { const t = Array.from({ length: Math.ceil(n / p) + 3 }, () => r() * 2 - 1), d = r() * p; return i => { const u = (i + d) / p, k = Math.floor(u), f = u - k, s = f * f * (3 - 2 * f); return a * (t[k] * (1 - s) + t[k + 1] * s); }; });
    for (let i = 0; i < n; i++) h[i] = 26 + oct.reduce((s, f) => s + f(i), 0);
    for (let k = 0; k < 5; k++) { const c = r() * n, R = 8 + r() * 20; for (let i = 0; i < n; i++) { const u = Math.abs(i - c) / R; if (u < 1) h[i] -= R * .16 * (1 - u * u); else if (u < 1.35) h[i] += R * .06 * Math.sin((u - 1) / .35 * Math.PI); } }
    const px = Math.round(r() * 220 - 110), i0 = px + 230, pw = 13; let py = 0; for (let i = i0 - pw; i <= i0 + pw; i++) py += h[i]; py = Math.max(4, py / (2 * pw + 1)); for (let i = 0; i < n; i++) { const u = Math.abs(i - i0) - pw - 1; h[i] = u <= 0 ? py : u < 14 ? py + (h[i] - py) * (u / 14) ** 1.6 : Math.max(2, h[i]); }
    return { h, px, py, pw, sol: x => { let u = Math.abs(x + 230); if (u > n - 1) u = 2 * (n - 1) - u; /* au-delà des bords, le relief se répète en miroir */ u = borne(u, 0, n - 1.001); const k = Math.floor(u); return h[k] + (h[k + 1] - h[k]) * (u - k); } };
  };
  L.depart = (r, T) => { const c = r() < .5 ? -1 : 1; return { x: T.px + c * (30 + r() * 80), y: T.py + 150 + r() * 45, vx: -c * r() * 9 + (r() - .5) * 5, vy: -4 - r() * 8, a: (r() - .5) * .5, w: 0, f: PLEIN, t: 0, gaz: 0, tr: 0, res: null }; };
  /* un pas de temps ; rend true quand le vol est fini */
  L.pas = (s, gaz, tour, T, dt) => {
    if (s.res) return true; gaz = s.f > 0 ? borne(gaz, 0, 1) : 0; tour = borne(tour, -1, 1); s.gaz = gaz; s.tr = tour; s.w += (tour * TOUR - s.w) * Math.min(1, 5 * dt); s.a += s.w * dt; const p = gaz * POUSSEE; s.vx += Math.sin(s.a) * p * dt; s.vy += (Math.cos(s.a) * p - G) * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.f = Math.max(0, s.f - gaz * dt); s.t += dt;
    const c = Math.cos(s.a), n = Math.sin(s.a), g = Math.max(T.sol(s.x - 4.4 * c) - 4.4 * n, T.sol(s.x + 4.4 * c) + 4.4 * n, T.sol(s.x));
    if (s.y <= g) { s.y = g; const dx = Math.abs(s.x - T.px), v = Math.hypot(s.vx, s.vy); s.res = { sol: true, piste: dx < T.pw - 3, dx, v, ok: dx < T.pw - 3 && Math.abs(s.vy) < 2.6 && Math.abs(s.vx) < 1.6 && Math.abs(s.a) < .18 }; return true; }
    if (Math.abs(s.x) > 300 || s.y > 420 || s.t > 75) { s.res = { sol: false, dx: Math.abs(s.x - T.px), v: Math.hypot(s.vx, s.vy), ok: false, loin: true }; return true; } return false;
  };
  /* le pilote : 7 nombres en entrée, 10 neurones, 2 commandes */
  const e = new Float32Array(NE + 1), h = new Float32Array(NC + 1);
  L.voit = (s, T) => [(s.x - T.px) / 60, (s.y - T.py) / 80, s.vx / 10, s.vy / 10, s.a * 2, s.w, Math.min(1, (s.y - T.sol(s.x)) / 25)];
  L.pense = (g, s, T, out) => { e[0] = (s.x - T.px) / 60; e[1] = (s.y - T.py) / 80; e[2] = s.vx / 10; e[3] = s.vy / 10; e[4] = s.a * 2; e[5] = s.w; e[6] = Math.min(1, (s.y - T.sol(s.x)) / 25); e[7] = 1; let k = 0; for (let j = 0; j < NC; j++) { let z = 0; for (let i = 0; i <= NE; i++) z += g[k++] * e[i]; h[j] = Math.tanh(z); } h[NC] = 1; for (let j = 0; j < NS; j++) { let z = 0; for (let i = 0; i <= NC; i++) z += g[k++] * h[i]; out[j] = j ? Math.tanh(z) : 1 / (1 + Math.exp(-2 * z)); } if (out.length > 2) out[2] = h; return out; };
  /* la récompense, réglable : c'est elle que la population poursuit */
  L.BONNE = { piste: 1, douceur: 1, droit: 1, carb: 1, vol: 0 };
  L.note = (s, R) => { const r = s.res, v = R.piste * 100 * Math.exp(-r.dx / 35) + R.douceur * (70 * Math.exp(-r.v / 4) + 60 * Math.max(0, 1 - r.v / 32)) * (r.sol ? 1 : .1) + R.droit * 45 * Math.exp(-Math.abs(s.a) / .25) + R.carb * 60 * (r.sol ? s.f / PLEIN : 0) + R.vol * 6 * s.t; return v + (r.ok && R.piste && R.douceur ? 120 : 0) - (r.loin && !R.vol ? 60 : 0); };
  const o = [0, 0]; L.vole = (g, d, T, dt = .05) => { const s = Object.assign({}, d); while (!L.pas(s, L.pense(g, s, T, o)[0], o[1], T, dt)); return s; };
  L.nouveau = r => Float32Array.from({ length: NG }, () => O.gauss(r) * .7);
  /* une génération : on note, on garde les meilleurs, on croise, on fait muter */
  L.evolue = (P, S, r, mut = 1) => {
    const ordre = S.map((s, i) => i).sort((a, b) => S[b] - S[a]), n = P.length, Q = ordre.slice(0, 5).map(i => P[i]); const pere = () => P[ordre[Math.floor(r() ** 2 * n * .3)]];
    while (Q.length < n) { const a = pere(), b = r() < .45 ? pere() : a, f = Float32Array.from(a, (v, i) => (r() < .5 ? v : b[i])), fort = r() < .15; for (let i = 0; i < NG; i++) if (r() < .22) f[i] += O.gauss(r) * (fort ? 1.1 : .28) * mut; Q.push(f); } for (let k = 1; k <= 3; k++) Q[n - k] = L.nouveau(r); return Q;
  };
}
