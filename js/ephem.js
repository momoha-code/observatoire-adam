/* Éphémérides : habillage du moteur Astronomy Engine (Don Cross, licence MIT) et catalogue d'étoiles. */
'use strict';
{
  O.LIEUX = {
    paris: { n: 'Paris', lat: 48.8566, lon: 2.3522, tz: 'Europe/Paris' }, caire: { n: 'Le Caire', lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo' }, louxor: { n: 'Louxor', lat: 25.6872, lon: 32.6396, tz: 'Africa/Cairo' },
    mecque: { n: 'La Mecque', lat: 21.4225, lon: 39.8262, tz: 'Asia/Riyadh' }, langkawi: { n: 'Langkawi', lat: 6.35, lon: 99.8, tz: 'Asia/Kuala_Lumpur' }, montreal: { n: 'Montréal', lat: 45.5019, lon: -73.5674, tz: 'America/Toronto' },
    quito: { n: 'Quito (équateur)', lat: -.1807, lon: -78.4678, tz: 'America/Guayaquil' }, paranal: { n: 'Paranal, désert du Chili', lat: -24.6272, lon: -70.4042, tz: 'America/Santiago' }, sydney: { n: 'Sydney', lat: -33.8688, lon: 151.2093, tz: 'Australia/Sydney' }, pole: { n: 'Pôle Nord', lat: 89.99, lon: 0, tz: 'UTC' }
  };
  const A = () => window.Astronomy, FR = { Sun: 'Soleil', Moon: 'Lune', Mercury: 'Mercure', Venus: 'Vénus', Mars: 'Mars', Jupiter: 'Jupiter', Saturn: 'Saturne', Uranus: 'Uranus', Neptune: 'Neptune' };
  O.ASTRES = Object.keys(FR); O.nomAstre = b => FR[b]; O.TEX = { Sun: 'soleil', Moon: 'lune', Mercury: 'mercure', Venus: 'venus', Mars: 'mars', Jupiter: 'jupiter', Saturn: 'saturne', Uranus: 'uranus', Neptune: 'neptune' };
  const RKM = { Sun: 695700, Moon: 1737.4, Mercury: 2439.7, Venus: 6051.8, Mars: 3389.5, Jupiter: 69911, Saturn: 58232, Uranus: 25362, Neptune: 24622 }, UA = 149597870.7;
  O.observateur = l => new (A().Observer)(l.lat, l.lon, l.alt || 0);
  /* position d'un astre vu d'un lieu : vecteur J2000, distance, hauteur et azimut (degrés, avec réfraction si demandé) */
  O.astre = (b, d, ob, refr) => { const E = A(), q = E.Equator(b, d, ob, false, true), v = q.vec, r = Math.hypot(v.x, v.y, v.z), e = E.Equator(b, d, ob, true, true), h = E.Horizon(d, ob, e.ra, e.dec, refr ? 'normal' : null); return { b, v: [v.x / r, v.y / r, v.z / r], ua: r, ra: q.ra * 15, dec: q.dec, alt: h.altitude, az: h.azimuth, diam: 2 * Math.asin(Math.min(1, RKM[b] / (r * UA))) * DEG }; };
  O.eclat = (b, d) => { try { return A().Illumination(b, d); } catch (e) { return { mag: b === 'Sun' ? -26.7 : 0, phase_fraction: 1, phase_angle: 0 }; } };
  /* matrice (lignes) : équatorial J2000 → nord, est, zénith */
  O.versHorizon = (d, ob) => { const r = A().Rotation_EQJ_HOR(d, ob).rot; return [[r[0][0], r[1][0], r[2][0]], [-r[0][1], -r[1][1], -r[2][1]], [r[0][2], r[1][2], r[2][2]]]; };
  /* J2000 → équateur et équinoxe de la date : les coordonnées qu'un almanach imprime */
  O.versDate = d => { const r = A().Rotation_EQJ_EQD(d).rot; return [0, 1, 2].map(j => [r[0][j], r[1][j], r[2][j]]); };
  O.siderale = d => A().SiderealTime(d);
  O.dir = (ra, de) => { const a = ra * RAD, b = de * RAD; return [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)]; };
  O.applique = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2], M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2], M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2]];
  O.angle = (a, b) => Math.acos(borne(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)) * DEG;
  O.phaseLune = d => { const p = A().MoonPhase(d); return { deg: p, frac: (1 - Math.cos(p * RAD)) / 2, nom: p < 7 || p > 353 ? 'nouvelle lune' : p < 83 ? 'premier croissant' : p < 97 ? 'premier quartier' : p < 173 ? 'lune gibbeuse croissante' : p < 187 ? 'pleine lune' : p < 263 ? 'lune gibbeuse décroissante' : p < 277 ? 'dernier quartier' : 'dernier croissant' }; };
  O.leverCoucher = (b, ob, d, sens, lim = 1.5) => { try { const r = A().SearchRiseSet(b, ob, sens, d, lim); return r ? r.date : null; } catch (e) { return null; } };
  /* catalogue : 118 000 étoiles réelles (HYG : Hipparcos, Yale, Gliese) */
  let P; O.ciel = () => P = P || Promise.all([O.charge('data/etoiles.js'), O.charge('data/noms.js')]).then(() => {
    const u = O.octets(window.D_ETOILES), D = new DataView(u.buffer), n = u.length / 8, E = { n, v: new Float32Array(n * 3), mag: new Float32Array(n), bv: new Float32Array(n), pc: new Float32Array(n), noms: new Map() }; window.D_ETOILES = null;
    for (let i = 0; i < n; i++) { const o = i * 8, v = O.dir(D.getUint16(o, true) / 65536 * 360, D.getInt16(o + 2, true) / 32767 * 90); E.v.set(v, i * 3); E.mag[i] = D.getUint8(o + 4) / 16 - 1.5; E.bv[i] = D.getUint8(o + 5) / 100 - .4; const p = D.getUint16(o + 6, true); E.pc[i] = p ? 10 ** (p / 12000) : 0; }
    for (const e of window.D_NOMS.e) E.noms.set(e[0], { i: e[0], n: e[1], d: e[2], sp: e[3], ar: e[4], tr: e[5], sens: e[6] });
    E.const = window.D_NOMS.c.map(c => ({ id: c[0], n: c[1], la: c[2], ar: c[3], r: c[4], v: O.dir(c[5], c[6]), t: c[7].map(s => { const L = []; for (let i = 0; i < s.length; i += 2) L.push(O.dir(s[i], s[i + 1])); return L; }) }));
    E.messier = window.D_NOMS.m.map(m => ({ id: m[0], n: m[1], ty: m[2], mag: m[3], dim: m[4], ra: (m[5] + 360) % 360, dec: m[6], v: O.dir(m[5], m[6]) }));
    E.nom = i => { const x = E.noms.get(i); return x ? x.n || x.d : ''; }; E.parNom = s => { for (const x of E.noms.values()) if (x.n === s) return x.i; return -1; };
    E.fiche = i => { const pc = E.pc[i], T = O.kelvin(E.bv[i]), M = pc ? E.mag[i] - 5 * Math.log10(pc / 10) : null; return { pc, al: pc * 3.26156, T, M, L: M == null ? null : 10 ** ((4.83 - M) / 2.5) }; };
    return O.E = E;
  });
  /* dans quelle constellation (frontières officielles de l'UAI) */
  O.constellation = v => { const ra = ((Math.atan2(v[1], v[0]) * DEG + 360) % 360) / 15, c = A().Constellation(ra, Math.asin(borne(v[2], -1, 1)) * DEG); const k = O.E && O.E.const.find(x => x.id === c.symbol); return k ? k.n : c.name; };
}
