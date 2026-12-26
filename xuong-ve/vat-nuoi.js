// Vật nuôi: thân là một khối da liền (hợp mềm các khối tròn, dựng lưới từ hàm khoảng cách), phủ lông hoặc lông vũ từng sợi theo chiều mọc.
// Mọi con quay mặt sang phải (+x), chân chạm đất ở y = 0. Mỗi con 10 khung: 0 đứng, 1-6 bước đi, 7-8 cúi ăn, 9 nằm nghỉ.
import * as T from 'three';
const { PI, sin, cos, abs, pow, min, max, sqrt, floor, hypot, exp } = Math;
const V3 = (x, y, z) => new T.Vector3(x, y, z), G = (...c) => { const g = new T.Group(); g.add(...c.flat(9).filter(Boolean)); return g; };
const lerp = (a, b, t) => a + (b - a) * t, kep = (x, a = 0, b = 1) => max(a, min(b, x)), mau = c => new T.Color(c), tron = (a, b, t) => mau(a).lerp(mau(b), kep(t));
const bam = (x, y, z) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - floor(s); };
function nh(x, y, z) { const i = floor(x), j = floor(y), k = floor(z), f = t => t * t * (3 - 2 * t), u = f(x - i), v = f(y - j), w = f(z - k), h = (a, b, c) => bam(i + a, j + b, k + c); return lerp(lerp(lerp(h(0, 0, 0), h(1, 0, 0), u), lerp(h(0, 1, 0), h(1, 1, 0), u), v), lerp(lerp(h(0, 0, 1), h(1, 0, 1), u), lerp(h(0, 1, 1), h(1, 1, 1), u), v), w); }
export const KHUNGNUOI = 10;

// ---- Khối. o: { c: màu hoặc hàm(x,y,z), d: chiều lông, l: hệ số dài lông (0 là da trần), k: độ hòa vào nhau }
const chuan = a => { const l = hypot(...a) || 1; return a.map(v => v / l); }, cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const C = (a, b, ra, rb, o) => ({ a, ba: [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ra, rb, k: .1, l: 1, ...o });
const E = (c0, r, o = {}) => { const u = chuan(o.u || [1, 0, 0]); let n = o.n || [0, 0, 1]; const v = chuan(cheo(n, u)); n = cheo(u, v); return { e: c0, r, u, v, n, k: .1, l: 1, ...o, ...{ u, v, n } }; };
function kc(p, x, y, z) {
  if (p.e) { const a = x - p.e[0], b = y - p.e[1], c = z - p.e[2], i = (a * p.u[0] + b * p.u[1] + c * p.u[2]) / p.r[0], j = (a * p.v[0] + b * p.v[1] + c * p.v[2]) / p.r[1], q = (a * p.n[0] + b * p.n[1] + c * p.n[2]) / p.r[2], k0 = sqrt(i * i + j * j + q * q), k1 = sqrt((i / p.r[0]) ** 2 + (j / p.r[1]) ** 2 + (q / p.r[2]) ** 2); return k1 < 1e-6 ? -min(...p.r) : k0 * (k0 - 1) / k1; }
  const a = x - p.a[0], b = y - p.a[1], c = z - p.a[2], [u, v, w] = p.ba, t = kep((a * u + b * v + c * w) / (u * u + v * v + w * w)); return sqrt((a - u * t) ** 2 + (b - v * t) ** 2 + (c - w * t) ** 2) - lerp(p.ra, p.rb, t);
}
function dungda(ds, o = {}) {
  const H = o.h || .03, f0 = (x, y, z) => { let d = 9; for (const p of ds) { const e = kc(p, x, y, z), h = max(p.k - abs(d - e), 0) / p.k; d = min(d, e) - h * h * p.k * .25; } return d; }, f = o.go ? (x, y, z) => f0(x, y, z) - o.go(x, y, z) : f0;
  let a = [9, 9, 9], b = [-9, -9, -9]; for (const p of ds) { const c = p.e ? [p.e] : [p.a, p.a.map((v, i) => v + p.ba[i])], r = p.e ? max(...p.r) : max(p.ra, p.rb); for (const q of c) for (let i = 0; i < 3; i++) { a[i] = min(a[i], q[i] - r - .12); b[i] = max(b[i], q[i] + r + .12); } }
  const g0 = a.map(v => floor(v / H)), [nx, ny, nz] = b.map((v, i) => Math.ceil(v / H) - g0[i] + 1), D = new Float32Array(nx * ny * nz), at = (i, j, k) => (k * ny + j) * nx + i;
  const B = 4; // tính thưa trước: ô 4x4x4 nào ở xa mặt da thì bỏ qua
  for (let K = 0; K < nz; K += B) for (let J = 0; J < ny; J += B) for (let I = 0; I < nx; I += B) {
    const m = f((I + 1.5 + g0[0]) * H, (J + 1.5 + g0[1]) * H, (K + 1.5 + g0[2]) * H), xa = abs(m) > H * 9;
    for (let k = K; k < min(nz, K + B); k++) for (let j = J; j < min(ny, J + B); j++) for (let i = I; i < min(nx, I + B); i++) D[at(i, j, k)] = xa ? m : f((i + g0[0]) * H, (j + g0[1]) * H, (k + g0[2]) * H);
  }
  const vt = new Int32Array(nx * ny * nz).fill(-1), P = [], N = [], O = [], tri = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let sx = 0, sy = 0, sz = 0, n = 0; const g = [0, 1, 2, 3, 4, 5, 6, 7].map(q => D[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]); let am = 0; for (const v of g) am += v < 0; if (!am || am === 8) continue;
    for (let q = 0; q < 8; q++) for (const w of [1, 2, 4]) if (!(q & w) && (g[q] < 0) !== (g[q | w] < 0)) { const t = g[q] / (g[q] - g[q | w]); sx += (q & 1) + (w === 1 ? t : 0); sy += (q >> 1 & 1) + (w === 2 ? t : 0); sz += (q >> 2) + (w === 4 ? t : 0); n++; }
    let x = (i + g0[0] + sx / n) * H, y = (j + g0[1] + sy / n) * H, z = (k + g0[2] + sz / n) * H, m; const e = .012;
    for (let l = 0; l < 2; l++) { m = chuan([f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)]); if (!l) { const d = kep(f(x, y, z), -H, H); x -= m[0] * d; y -= m[1] * d; z -= m[2] * d; } }
    vt[at(i, j, k)] = P.length; P.push([x, y, z]); N.push(m); O.push([i + g0[0], j + g0[1], k + g0[2]]);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const s = D[at(i, j, k)] < 0; for (const [q, w] of [[[1, 0, 0], [[0, 0, 0], [0, -1, 0], [0, -1, -1], [0, 0, -1]]], [[0, 1, 0], [[0, 0, 0], [0, 0, -1], [-1, 0, -1], [-1, 0, 0]]], [[0, 0, 1], [[0, 0, 0], [-1, 0, 0], [-1, -1, 0], [0, -1, 0]]]]) if (s !== (D[at(i + q[0], j + q[1], k + q[2])] < 0)) { const c = w.map(([a, b, c]) => vt[at(i + a, j + b, k + c)]); if (c.some(v => v < 0)) continue; s ? tri.push(c[0], c[1], c[2], c[0], c[2], c[3]) : tri.push(c[0], c[2], c[1], c[0], c[3], c[2]); } }
  // màu và chiều lông lấy theo khối gần nhất, hòa nhẹ ở chỗ giáp nhau
  const da = P.map(([x, y, z]) => { const e = ds.map(p => kc(p, x, y, z)), m = min(...e); let gan = ds[e.indexOf(m)], t = 0, r = 0, g = 0, b = 0; ds.forEach((p, i) => { const w = exp(-(e[i] - m) * (p.sac || 45)); if (w < .02) return; const c = typeof p.c === 'function' ? p.c(x, y, z) : mau(p.c); t += w; r += c.r * w; g += c.g * w; b += c.b * w; }); return { c: new T.Color(r / t, g / t, b / t), p: gan }; });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N.flat(), 3)); const t0 = o.nen ?? .8; g.setAttribute('color', new T.Float32BufferAttribute(da.flatMap(d => { const s = d.p.l ? t0 : 1; return [d.c.r * s, d.c.g * s, d.c.b * s]; }), 3)); g.setIndex(tri);
  return { P, N, O, da, luoi: new T.Mesh(g, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .7 })) };
}
// ---- Lông: mỗi ô lưới mọc vài sợi, ngẫu nhiên theo tọa độ ô nên khung nào thân đứng yên thì lông cũng đứng yên
function hinhsoi(o) { // sợi nhọn (lông thú) hoặc phiến tròn đầu (lông vũ), nằm dọc +y, mặt ngoài là +z
  const n = o.vu ? 6 : 3, p = [], c = [], nm = [], ix = [], b = o.vu ? 4 : 2;
  for (let i = 0; i <= n; i++) { const v = i / n, w = o.vu ? sqrt(max(0, 1 - pow(v * 1.02 - .02, 4))) * (.55 + .45 * sin(PI * min(1, v * 1.3) / 1.3)) : 1 - v * .92; for (let j = 0; j <= b; j++) { const u = j / b * 2 - 1; p.push(u * w * .5, v, (o.cong || .15) * v * v * (o.vu ? -1 : 1) - (o.vu ? u * u * .1 * w : 0)); nm.push(u * (o.vu ? .35 : .5), .15, 1); const s = o.vu ? lerp(.62, 1.06, pow(v, .7)) * (abs(u) < .1 && v < .85 ? 1.1 : 1) * (v > .8 ? o.vien ?? 1 : 1) : lerp(.55, 1.12, v); c.push(s, s, s); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < b; j++) { const q = i * (b + 1) + j; ix.push(q, q + 1, q + b + 1, q + 1, q + b + 2, q + b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nm, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); return g;
}
function phulong(D, o) {
  const ds = [], y = V3(), z = V3(), x = V3(), M = new T.Matrix4(), S = new T.Matrix4(), c = new T.Color();
  D.P.forEach((p, i) => {
    const { p: kh, c: m0 } = D.da[i], n = D.N[i], [a, b, d] = D.O[i]; if (!kh.l) return;
    for (let q = 0; q < Math.ceil(o.n); q++) {
      const r = j => bam(a + q * 7.3 + j * 1.7, b - j * 2.9, d + q * 3.1 + j); if (r(0) > o.n - q) continue;
      const v = kh.d ? (typeof kh.d === 'function' ? kh.d(...p) : kh.d) : o.d(...p), L = o.L * kh.l * lerp(.7, 1.25, r(1)), roi = o.roi || .25;
      z.set(...n); y.set(v[0] + (r(2) - .5) * roi * 2, v[1] + (r(3) - .5) * roi * 2, v[2] + (r(4) - .5) * roi * 2); y.addScaledVector(z, -y.dot(z)); if (y.lengthSq() < 1e-4) y.set(z.y, -z.x, .01); y.normalize().addScaledVector(z, o.dung * lerp(.6, 1.4, r(5))).normalize();
      x.crossVectors(y, z).normalize(); z.crossVectors(x, y); M.makeBasis(x, y, z); S.makeScale(o.W * lerp(.8, 1.2, r(6)) * (kh.w || 1), L, L); M.multiply(S); M.setPosition(p[0] + (r(7) - .5) * .03, p[1] + (r(8) - .5) * .03, p[2] + (r(9) - .5) * .03 * (abs(n[2]) > .6 ? 0 : 1));
      const s = 1 + (r(10) - .5) * (o.loang || .3); ds.push([M.clone(), c.copy(m0).multiplyScalar(s).clone()]);
    }
  });
  const I = new T.InstancedMesh(hinhsoi(o), new T.MeshPhysicalMaterial({ vertexColors: true, roughness: o.nham || .75, sheen: .25, sheenRoughness: .6, sheenColor: '#ffffff' }), ds.length); ds.forEach(([m, k], i) => { I.setMatrixAt(i, m); I.setColorAt(i, k); }); I.frustumCulled = false; return I;
}
// ---- Đồ rời: mắt, mỏ, sừng, móng
const vl = (c, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: .5, ...o });
const bi = (p, r, c, o, tl = [1, 1, 1]) => { const m = new T.Mesh(new T.SphereGeometry(r, 24, 16), vl(c, o)); m.position.set(...p); m.scale.set(...tl); return m; };
function ong(ds, f, m, n = 30, cn = 12) { const k = new T.CatmullRomCurve3(ds.map(d => V3(...d))), g = new T.TubeGeometry(k, n, 1, cn), a = g.attributes.position, q = V3(); for (let i = 0; i <= n; i++) { k.getPointAt(i / n, q); const s = typeof f === 'function' ? f(i / n) : f; for (let j = 0; j <= cn; j++) { const x = i * (cn + 1) + j; a.setXYZ(x, q.x + (a.getX(x) - q.x) * s, q.y + (a.getY(x) - q.y) * s, q.z + (a.getZ(x) - q.z) * s); } } g.computeVertexNormals(); return new T.Mesh(g, m); }
const mat = (p, r, sz, long = '#2a1609') => [bi(p, r, long, { roughness: .08, clearcoat: 1, clearcoatRoughness: .02 }), bi([p[0] + r * .3, p[1] + r * .42, p[2] + sz * r * .78], r * .2, '#ffffff', { emissive: '#ffffff', emissiveIntensity: .7 })];
// lông vũ dài dựng riêng: cánh, đuôi
function longvu(goc, dir, nor, L, W, c, o = {}) { const n = 10, b = 4, p = [], cl = [], ix = []; for (let i = 0; i <= n; i++) { const v = i / n, w = W * sqrt(max(0, 1 - pow(v, 5))) * min(1, .45 + v * 2); for (let j = 0; j <= b; j++) { const u = j / b * 2 - 1; p.push(u * w * .5, L * v, (o.cong || 0) * L * v * v - u * u * w * .14); const m = typeof c === 'function' ? c(u, v) : mau(c), s = lerp(.72, 1.05, v) * (j === 2 ? 1.12 : 1); cl.push(m.r * s, m.g * s, m.b * s); } } for (let i = 0; i < n; i++) for (let j = 0; j < b; j++) { const q = i * (b + 1) + j; ix.push(q, q + 1, q + b + 1, q + 1, q + b + 2, q + b + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(cl, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .6, side: T.DoubleSide, sheen: .3 })), y = V3(...dir).normalize(), z = V3(...nor), x = V3().crossVectors(y, z).normalize(); z.crossVectors(x, y); m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); m.position.set(...goc); return m; }

// ---- Dáng
const di = k => k >= 1 && k <= 6 ? (k - 1) / 6 : -1, an = k => k === 7 ? 1 : k === 8 ? .9 : 0;
const buoc = (k, lech, A, B) => { const t = di(k); if (t < 0) return [0, 0]; const u = (t + lech) % 1; return u < .6 ? [A * (1 - u / .3), 0] : [A * (-1 + (u - .6) / .2), B * sin((u - .6) / .4 * PI)]; };
// hệ trục của đầu: gốc H, hướng mõm nghiêng góc g so với +x
const truc = (H, g) => (a, b, z = 0) => [H[0] + a * cos(g) - b * sin(g), H[1] + a * sin(g) + b * cos(g), z];
const huong = (g, a, b, z = 0) => [a * cos(g) - b * sin(g), a * sin(g) + b * cos(g), z];

// chân thú bốn cẳng: hông, gối, cổ chân, móng
function chan4(k, P, c, mong) {
  const ds = [], xuong = [0, -1, 0];
  for (const s of [-1, 1]) for (const sau of [0, 1]) {
    const q = sau ? P.sau : P.truoc, [dx, dy] = buoc(k, (sau ? 0 : .25) + (s > 0 ? 0 : .5), P.A, P.B), z = s * q.z, o = { c, d: xuong, k: .06, l: .7 };
    if (k === 9) { // nằm: chân trước gập dưới ức, chân sau gập bên hông
      const h = P.ha, y = q.h[1] - h; if (sau) ds.push(C([q.h[0], y, z], [q.h[0] + .34 * P.t, .15 * P.t, z * 1.25], q.r[0], q.r[1] * 1.1, { ...o, l: 1, k: .16 }), C([q.h[0] + .34 * P.t, .1 * P.t, z * 1.3], [q.h[0] - .06 * P.t, .06 * P.t, z * 1.4], q.r[1] * .75, q.r[2], o), C([q.h[0] - .06 * P.t, .06 * P.t, z * 1.4], [q.h[0] + .3 * P.t, .05 * P.t, z * 1.62], q.r[2], q.r[3], o)); else ds.push(C([q.h[0], y, z], [q.h[0] + .26 * P.t, .1 * P.t, z], q.r[0], q.r[1], { ...o, l: 1, k: .16 }), C([q.h[0] + .26 * P.t, .08 * P.t, z], [q.h[0] - .06 * P.t, .05 * P.t, z * .85], q.r[2], q.r[3], o)); continue;
    }
    const f = [q.f[0] + dx, q.f[1] + dy, z * .92], g = [q.g[0] + dx * .55 + dy * (sau ? -.2 : .7), q.g[1] + dy * .55, z], hx = [q.h[0], q.h[1], z];
    ds.push(C(hx, g, q.r[0], q.r[1], { ...o, k: .16, l: 1 })); let cc = g; if (q.c) { cc = [q.c[0] + dx * .8 - dy * .35, q.c[1] + dy * .9, z * .96]; ds.push(C(g, cc, q.r[1], q.r[2], o)); }
    ds.push(C(cc, f, q.r[2], q.r[3], o), C(f, [f[0] + .015, f[1] - q.f[1] + .045, f[2]], q.r[3] * 1.05, q.r[3] * 1.35, { c: mong, l: 0, k: .02, sac: 200 }));
  }
  return ds;
}

const CON = {};
CON.bo = k => {
  const n = an(k), nam = k === 9, ha = nam ? .76 : 0, Y = y => y - ha, lac = di(k) < 0 ? 0 : sin(di(k) * 4 * PI) * .02;
  const dom = (x, y, z) => { const v = nh(x * 1.55 + 3.4, (y + ha) * 1.7 + 1.1, z * 1.3 + 8.2) + .22 * (nh(x * 5, (y + ha) * 5, z * 5) - .5); return y + ha < .84 ? mau('#efe9de') : v > .53 ? mau('#1d1815') : mau('#f1ece2'); };
  const lui = [-1, -.35, 0], o = { c: dom, d: lui, k: .22, sac: 25 };
  const H = [lerp(1.2, 1.3, n), lerp(Y(1.68), .52, n) + lac + (k === 8 ? .05 : 0)], g = lerp(-.62, -1.12, n), T1 = truc(H, g), hd = huong(g, -1, .1), mat0 = '#1d1815', trang = '#f1ece2';
  const ds = [E([-.1, Y(1.27), 0], [1.0, .45, .41], o), E([.55, Y(1.24), 0], [.42, .5, .35], o), E([-.8, Y(1.36), 0], [.42, .38, .37], o), C([.35, Y(1.62), 0], [-1.02, Y(1.6), 0], .1, .09, o), E([-.25, Y(1.08), 0], [.72, .36, .43], o),
    C([.72, Y(1.42), 0], [H[0] - .1, H[1] + (n ? .12 : .02), 0], .33, .18, { ...o, d: [-.8, -.6, 0] }), C([.75, Y(1.12), 0], [H[0] - .16, H[1] - (n ? -.02 : .14), 0], .2, .1, { ...o, d: [-.6, -.8, 0] }),
    C(T1(-.02, .02), T1(.2, .0), .195, .165, { c: (x, y, z) => abs(z) < .062 ? mau(trang) : mau(mat0), d: hd, l: .6, k: .1 }), C(T1(.2, -.01), T1(.45, -.03), .155, .115, { c: (x, y, z) => abs(z) < .075 ? mau(trang) : mau(mat0), d: hd, l: .5, k: .08 }), E(T1(.51, -.035), [.1, .105, .135], { u: huong(g, 1, 0), c: '#c79a8c', l: 0, k: .05, sac: 70 }), C(T1(.12, -.12), T1(.42, -.1), .09, .07, { c: trang, d: hd, l: .5, k: .08 }),
    ...[-1, 1].map(s => E([...T1(-.07, .1).slice(0, 2), s * .3], [.17, .085, .038], { u: [-.25, -.05, s], n: [.75, .5, .2 * s], c: mat0, d: [-.2, -.1, s], l: .7, k: .04 })),
    ...(nam ? [] : [E([-.5, .84, 0], [.25, .17, .2], { c: '#e0b3a2', l: .12, k: .1 }), ...[[-.4, .1], [-.4, -.1], [-.6, .1], [-.6, -.1]].map(([x, z]) => C([x, .74, z], [x, .62, z], .038, .026, { c: '#d79f8d', l: 0, k: .04 }))]),
    ...chan4(k, { ha, t: 1, A: .24, B: .13, truoc: { h: [.6, 1.05], g: [.62, .55], f: [.61, .13], z: .2, r: [.18, .098, .08, .068], c: [.625, .5] }, sau: { h: [-.8, 1.2], g: [-.66, .78], c: [-.94, .5], f: [-.86, .13], z: .22, r: [.27, .15, .08, .068] } }, (x, y) => mau('#f1ece2'), '#3a312a'),
    C([-1.16, Y(1.58), 0], [-1.27, Y(1.3), .02], .055, .04, { c: mat0, k: .05, d: [0, -1, 0], l: .6 }), C([-1.27, Y(1.3), .02], [-1.25, Y(.86), .05], .036, .03, { c: mat0, k: .04, d: [0, -1, 0], l: .6 }), C([-1.25, Y(.86), .05], [-1.23, Y(.7), .06], .05, .03, { c: '#efe9de', k: .04, d: [0, -1, 0], l: 2.6 })];
  const D = dungda(ds);
  return G(D.luoi, phulong(D, { n: 3.2, L: .062, W: .016, dung: .16, roi: .2, d: () => lui, loang: .22, nham: .6 }), [-1, 1].map(s => [mat([...T1(.13, .06).slice(0, 2), s * .163], .043, s), ong([[...T1(-.1, .17).slice(0, 2), s * .1], [...T1(-.12, .25).slice(0, 2), s * .2], [...T1(-.04, .33).slice(0, 2), s * .24]], t => lerp(.036, .008, t), vl('#d8c8a4', { roughness: .35 })), bi([...T1(.585, -.005).slice(0, 2), s * .06], .024, '#4a2c26', { roughness: .4 }, [.6, 1, 1])]), ong([[...T1(.56, -.09).slice(0, 2), -.1], T1(.61, -.1), [...T1(.56, -.09).slice(0, 2), .1]], .008, vl('#7a4a40')));
};
const cuu = tr => k => {
  const n = an(k), nam = k === 9, ha = nam ? (tr ? .62 : .56) : 0, Y = y => y - ha, len = '#ece3d0', matt = '#d9c8ac', wo = { c: len, k: .2, l: 1 }, w = tr ? .8 : 1, D0 = (x, y, z) => [(nh(x * 9, y * 9, z * 9) - .5) * 4, (nh(x * 9 + 7, y * 9, z * 9) - .5) * 4 - .3, (nh(x * 9, y * 9 + 5, z * 9) - .5) * 4];
  const H = [lerp(1.02, 1.12, n), lerp(Y(1.5), .42, n) + (k === 8 ? .05 : 0)], g = lerp(-.55, -1.1, n), T1 = truc(H, g), hd = huong(g, -1, .1), mt = { c: matt, d: hd, l: tr ? .8 : .38, k: .06 };
  const ds = [E([-.08, Y(1.08), 0], [.88 * (tr ? .95 : 1), .5 * w, .47 * w], wo), E([.5, Y(1.12), 0], [.42, .47 * w, .4 * w], wo), E([-.6, Y(1.12), 0], [.42, .47 * w, .44 * w], wo), C([.62, Y(1.3), 0], [H[0] - .1, H[1] + (n ? .1 : -.02), 0], .33 * w, .2 * w, wo),
    ...(tr ? [] : [E(T1(-.06, .14), [.17, .13, .17], wo)]),
    C(T1(0, .02), T1(.2, 0), .165, .13, mt), C(T1(.2, 0), T1(.4, -.03), .12, .08, mt), E(T1(.43, -.035), [.065, .066, .072], { u: huong(g, 1, 0), c: '#b98f82', l: 0, k: .04, sac: 90 }),
    ...[-1, 1].map(s => E([...T1(-.03, .05).slice(0, 2), s * .27], [.16, .065, .034], { ...mt, u: [-.2, -.25, s], n: [.8, .5, 0], d: [-.1, -.1, s], k: .03 })),
    ...chan4(k, { ha, t: .85, A: .19, B: .1, truoc: { h: [.46, .8], g: [.48, .46], f: [.47, .11], z: .2, r: [.15, .075, .06, .05], c: [.485, .42] }, sau: { h: [-.6, .92], g: [-.5, .62], c: [-.7, .4], f: [-.64, .11], z: .22, r: [.22, .11, .062, .05] } }, matt, '#3a322b').map(p => p.l > .9 ? { ...p, c: len, d: null } : { ...p, l: p.l && .5 }), E([-1.0, Y(1.16), 0], [.09, .2, .1], { ...wo, k: .08 })];
  const D = dungda(ds, tr ? {} : { nen: .95, go: (x, y, z) => { const q = min(kc(ds[0], x, y, z), kc(ds[1], x, y, z), kc(ds[2], x, y, z), kc(ds[3], x, y, z)); return q > .12 ? 0 : 0.075 * (1 - abs(nh(x * 7.5, (y + ha) * 7.5, z * 7.5) * 2 - 1)) * kep(1 - q * 8); } });
  const L = phulong(D, { n: tr ? 3 : 5, L: tr ? .05 : .06, W: tr ? .016 : .026, dung: tr ? .3 : .38, roi: tr ? .3 : .9, cong: tr ? .15 : -.5, d: tr ? () => [-1, -.4, 0] : D0, loang: .2, nham: .95 });
  return G(D.luoi, L, [-1, 1].map(s => [mat([...T1(.13, .045).slice(0, 2), s * .128], .034, s, '#3a2410'), bi([...T1(.485, -.015).slice(0, 2), s * .032], .013, '#5a3a34', {}, [.6, 1, 1])]), ong([[...T1(.46, -.07).slice(0, 2), -.055], T1(.495, -.075), [...T1(.46, -.07).slice(0, 2), .055]], .006, vl('#7a5148')));
};
CON.cuu = cuu(0); CON.cuutrui = cuu(1);
CON.de = k => {
  const n = an(k), nam = k === 9, ha = nam ? .68 : 0, Y = y => y - ha, nau = (x, y, z) => { const h = y + ha, v = nh(x * 3, h * 3, z * 3) * .35; return h > 1.36 && abs(z) < .09 ? mau('#4a2c18') : tron('#e6d2b0', '#a8693a', (h - .82) * 2.6 + v); }, lui = [-1, -.45, 0], o = { c: nau, k: .18, d: lui };
  const H = [lerp(1.0, 1.1, n), lerp(Y(1.75), .42, n) + (k === 8 ? .05 : 0)], g = lerp(-.55, -1.05, n), T1 = truc(H, g), hd = huong(g, -1, .1), mt = { c: (x, y, z) => abs(z) > .055 && abs(z) < .1 ? mau('#e9d8ba') : mau('#9a5c32'), d: hd, l: .5, k: .06, sac: 60 };
  const ds = [E([-.1, Y(1.12), 0], [.82, .36, .32], o), E([.42, Y(1.14), 0], [.36, .4, .27], o), E([-.62, Y(1.18), 0], [.36, .32, .29], o), C([.52, Y(1.3), 0], [H[0] - .08, H[1] + (n ? .1 : -.05), 0], .24, .125, { ...o, d: [-.5, -.85, 0], c: '#a8693a' }), E([-.2, Y(.98), 0], [.55, .3, .33], o),
    C(T1(0, .02), T1(.18, .01), .14, .115, { ...mt, c: '#9a5c32' }), C(T1(.18, .01), T1(.38, -.03), .105, .07, mt), E(T1(.41, -.03), [.055, .058, .062], { u: huong(g, 1, 0), c: '#4a3028', l: 0, k: .04, sac: 90 }), C(T1(.3, -.1), T1(.24, -.3), .035, .015, { c: '#e6d2b0', d: [0, -1, 0], l: 3.2, k: .04 }),
    ...[-1, 1].map(s => E([...T1(-.05, .0).slice(0, 2), s * .23], [.17, .06, .032], { c: '#8a5030', u: [-.3, -.45, s], n: [.85, .4, 0], d: [-.2, -.4, s], l: .6, k: .03 })),
    ...(nam ? [] : [E([-.42, .78, 0], [.17, .13, .14], { c: '#d9a894', l: .1, k: .08 })]),
    ...chan4(k, { ha, t: .85, A: .2, B: .11, truoc: { h: [.42, .92], g: [.44, .5], f: [.43, .11], z: .15, r: [.13, .068, .055, .046], c: [.445, .46] }, sau: { h: [-.62, 1.05], g: [-.5, .7], c: [-.74, .45], f: [-.67, .11], z: .17, r: [.2, .11, .055, .046] } }, (x, y) => tron('#5a3520', '#a8693a', (y + ha - .3) * 2), '#2c2420'),
    C([-.93, Y(1.36), 0], [-1.07, Y(1.52), 0], .06, .035, { c: '#4a2c18', d: [-.5, .8, 0], l: 1.7, k: .05 })];
  const D = dungda(ds); return G(D.luoi, phulong(D, { n: 3.2, L: .085, W: .015, dung: .2, roi: .28, d: () => lui, loang: .35 }),
    [-1, 1].map(s => [mat([...T1(.12, .045).slice(0, 2), s * .113], .034, s, '#6a4414'), ong([[...T1(-.02, .13).slice(0, 2), s * .055], [...T1(-.09, .3).slice(0, 2), s * .09], [...T1(-.25, .42).slice(0, 2), s * .14], [...T1(-.42, .4).slice(0, 2), s * .18]], t => lerp(.046, .01, t) * (1 + .12 * sin(t * 70)), vl('#7a6a55', { roughness: .55 }), 90), bi([...T1(.455, -.01).slice(0, 2), s * .028], .011, '#1a100c', {}, [.6, 1, 1])]));
};
CON.tho = k => {
  const n = an(k), t = di(k), nhay = t < 0 ? 0 : max(0, sin(t * 2 * PI)) * .3, duoi = t < 0 ? 0 : cos(t * 2 * PI) * .16, nam = k === 9, ha = nam ? .1 : 0, xam = (x, y, z) => tron('#e9e1d4', '#8d755c', (y - nhay + ha - .3) * 2.6 + nh(x * 6, y * 6, z * 6) * .5 - .1), lui = [-1, -.25, 0], o = { c: xam, k: .2, d: lui }, Y = y => y + nhay - ha;
  const H = [lerp(.72, .86, n), lerp(Y(1.02), .4, n) - (nam ? .1 : 0) + (k === 8 ? .04 : 0)], g = lerp(-.25, -.6, n), T1 = truc(H, g), hd = huong(g, -1, .15), oi = { d: hd, l: .7, k: .1 };
  const chan = s => { const f = nhay ? -.12 - duoi * 1.6 : 0; return [E([-.4, Y(.42), s * .27], [.36, .32, .16], { ...o, k: .12 }), C([-.52 - f * .4, Y(.09) , s * .3], [-.12 - f, .07 + nhay * (.75 - duoi), s * .3], .075, .065, { c: '#cbb89e', d: [1, 0, 0], l: .6, k: .06 }), C([.42, Y(.42), s * .16], [.5 + duoi, .07 + nhay * (.8 + duoi * 2), s * .15], .11, .055, { c: '#b5a188', d: [0, -1, 0], l: .7, k: .1 })]; };
  const ds = [E([-.3, Y(.55), 0], [.62, .5, .4], o), E([.2, Y(.58), 0], [.42, .38, .31], o), C([.35, Y(.66), 0], [H[0] - .1, H[1] - .04, 0], .29, .2, o),
    E(T1(.02, .02), [.27, .225, .2], { ...oi, u: huong(g, 1, 0), c: xam2 }), E(T1(.2, -.05), [.13, .115, .12], { ...oi, u: huong(g, 1, 0), c: '#d9cbb8', l: .5, k: .08 }), ...[-1, 1].map(s => E([...T1(.13, -.07).slice(0, 2), s * .09], [.1, .09, .075], { ...oi, c: '#cdbca5', l: .5, k: .06 })), chan(-1), chan(1),
    ...[-1, 1].map(s => { const v = chuan([lerp(-.42, -.85, n) - duoi - (nam ? .8 : 0), 1, s * .2]), b = T1(-.1, .17); return E([b[0] + v[0] * .33, b[1] + v[1] * .33, s * .085 + v[2] * .33], [.37, .095, .04], { u: v, n: [.35, .1, s], c: (x, y, z) => mau('#8a7058'), d: v, l: .5, k: .05 }); }), E([-.93, Y(.52), 0], [.15, .15, .14], { c: '#f4efe6', d: [-1, .6, 0], l: 1.5, k: .05 })].flat();
  function xam2(x, y, z) { const [a, b] = [x - H[0], y - H[1]], v = -a * sin(g) + b * cos(g); return tron('#d9cbb8', '#8a7058', (v + .12) * 5); }
  const D = dungda(ds); return G(D.luoi, phulong(D, { n: 3.6, L: .115, W: .017, dung: .3, roi: .3, d: () => lui, loang: .5, nham: .9 }),
    [-1, 1].map(s => [nam ? ong([[...T1(.04, .06).slice(0, 2), s * .2], [...T1(.09, .04).slice(0, 2), s * .2], [...T1(.14, .06).slice(0, 2), s * .185]], .009, vl('#2a1a10')) : mat([...T1(.1, .055).slice(0, 2), s * .172], .044, s), Array.from({ length: 3 }, (_, i) => ong([[...T1(.27, -.06).slice(0, 2), s * .07], [...T1(.27 + .04 * i, -.02 - .05 * i).slice(0, 2), s * .24], [...T1(.2 + .05 * i, -.0 - .09 * i).slice(0, 2), s * .4]], .002, vl('#cfc4b2'), 8, 4))]), bi(T1(.325, -.02), .028, '#c78a84', { roughness: .4 }, [.7, .8, 1.1]));
};
// ---- Gia cầm
function chanchim(k, P) { // chân trần, ngón xòe hoặc có màng
  if (k === 9) return []; const m = vl(P.c, { roughness: .45 }), r = [];
  for (const s of [-1, 1]) { const [dx, dy] = buoc(k, s > 0 ? 0 : .5, P.A, P.B), f = [P.x + dx, .03 + dy, s * P.z], g = [P.x - .07 + dx * .4 + dy * .5, P.y * .5 + dy * .5, s * P.z]; r.push(ong([[P.x, P.y, s * P.z], g, [f[0] - .01, f[1] + .03, f[2]]], t => lerp(P.r * 1.4, P.r, t) * (1 + .05 * sin(t * 80)), m, 60)); const ng = [[P.n, 0], [P.n * .85, .5], [P.n * .85, -.5], [-P.n * .45, 0]]; ng.forEach(([l, a]) => r.push(ong([f, [f[0] + l * .5 * cos(a), f[1] + .015 - dy * .25, f[2] + abs(l) * .5 * sin(a)], [f[0] + l * cos(a), f[1] - .015 - dy * .5, f[2] + abs(l) * sin(a)]], t => lerp(P.r * .85, P.r * .4, t), m, 12, 8)));
    if (P.mang) { const q = ng.slice(0, 3).map(([l, a]) => [f[0] + l * cos(a), f[1] - .012 - dy * .5, f[2] + l * sin(a)]), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([f, q[2], q[0], f, q[0], q[1]].flat(), 3)); g.computeVertexNormals(); r.push(new T.Mesh(g, vl(P.c, { side: T.DoubleSide }))); } }
  return r;
}
CON.ga = k => {
  const n = an(k), nam = k === 9, ha = nam ? .5 : 0, Y = y => y - ha, t = di(k), gat = t < 0 ? 0 : sin(t * 4 * PI) * .07, H = [lerp(.86, 1.06, n) + gat, lerp(Y(1.86), .4, n) + (k === 8 ? .1 : 0) - (nam ? .12 : 0)], g = lerp(0, -1.0, n), T1 = truc(H, g);
  const than = (x, y, z) => tron('#7c3712', '#b8622a', nh(x * 7, y * 7, z * 7) * 1.3), co = (x, y, z) => tron('#b8621f', '#e39a3c', nh(x * 9, y * 9, z * 9) * 1.2), o = { c: than, k: .25, d: (x, y) => [-1, .08 - (x > .2 ? .5 : 0), 0] };
  const ds = [E([-.05, Y(1.08), 0], [.72, .48, .43], { ...o, u: [1, .1, 0] }), E([.38, Y(1.12), 0], [.4, .43, .37], o), C([-.45, Y(1.22), 0], [-.88, Y(1.52), 0], .3, .1, { ...o, d: [-.8, .6, 0] }), C([.42, Y(1.3), 0], [lerp(.42, H[0], .55) + (n ? .1 : .06), lerp(Y(1.3), H[1], .55), 0], .31, .185, { c: co, d: [lerp(-.35, -.8, n), lerp(-1, .6, n), 0], l: .8, w: .6, k: .2 }), C([lerp(.42, H[0], .55) + (n ? .1 : .06), lerp(Y(1.3), H[1], .55), 0], [H[0] - .02, H[1], 0], .185, .13, { c: co, d: [lerp(-.3, -.6, n), lerp(-1, .8, n), 0], l: .6, w: .5, k: .1 }), E(T1(.03, .02), [.15, .125, .115], { u: huong(g, 1, 0), c: co, l: .3, w: .35, d: huong(g, -1, -.3), k: .08 }),
    ...(nam ? [] : [-1, 1].map(s => C([-.02, Y(.85), s * .2], [0, .56, s * .19], .2, .085, { ...o, d: [0, -1, 0], l: .6, k: .14 }))), ...[-1, 1].map(s => E([...T1(.08, -.01).slice(0, 2), s * .075], [.075, .075, .045], { u: huong(g, 1, 0), c: '#b23a26', l: 0, k: .03, sac: 90 }))];
  const D = dungda(ds), vu = [];
  for (const s of [-1, 1]) for (let h = 0; h < 4; h++) for (let i = 0; i < 9; i++) { const q = i / 8, x = lerp(.36, -.42, q) + h * .02, y = Y(1.32 - h * .1 - q * .04), z = s * (.4 + .045 * sin(PI * min(1, q * 1.2 + .1)) - (3 - h) * .01 + .03); vu.push(longvu([x, y, z], [-1, -.42 + h * .1 - .16 * (1 - q) + (bam(i, h, s) - .5) * .16, -s * .12 * q], [(bam(h, i, 5) - .5) * .3, .3, s], lerp(.24, .46, h / 3 * .6 + q * .4), .165, (u, v) => (v > .86 || abs(u) > .9) ? mau(h > 1 ? '#4a200e' : '#8a4318') : tron('#8f4419', '#bf6a2c', bam(i, h, 1) * .55 + v * .4), { cong: -.08 * 1 })); }
  for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, a = (i >> 1) / 7; vu.push(longvu([-.72 - .08 * a, Y(1.42 + .1 * a), s * (.13 - .1 * a)], [-.9 + .35 * a, .5 + .6 * a, s * (.22 - .2 * a)], [.1, .35 * (1 - a), s], lerp(.5, .68, a), .17, (u, v) => tron('#5a2410', '#1f110c', v * 1.4 - .2), { cong: -.12 })); }
  const mao = [-.13, -.07, 0, .065, .12].map((x, i) => { const c = [.13, .19, .2, .16, .09][i], y = [.1, .13, .13, .12, .1][i]; return ong([T1(x * .8 + .02, y - .03), T1(x * .95, y + c * .5), T1(x * 1.25 - .02, y + c)], q => lerp(.052, .012, pow(q, 1.4)), vl('#a8241a', { roughness: .55, sheen: .4 })); }).map(m => { m.scale.z = .55; return m; });
  return G(D.luoi, phulong(D, { vu: 1, vien: .62, n: .16, L: .23, W: .145, dung: .1, roi: .14, cong: .12, d: () => [-1, 0, 0], loang: .4, nham: .55 }), vu, mao, [-1, 1].map(s => [mat([...T1(.05, .035).slice(0, 2), s * .108], .026, s, '#1a0d06'), bi([...T1(.05, .035).slice(0, 2), s * .1], .034, '#d98a24', { roughness: .3 }, [1, 1, .4]), bi([...T1(.13, -.15).slice(0, 2), s * .035], .05, '#a8241a', { roughness: .5 }, [.8, 1.5, .5])]), ong([T1(.13, .015), T1(.22, .0), T1(.285, -.045)], q => lerp(.052, .006, pow(q, 1.3)), vl('#d9a24a', { roughness: .35 })), ong([T1(.13, -.03), T1(.2, -.035), T1(.24, -.045)], q => lerp(.035, .006, q), vl('#b9802e', { roughness: .4 })), chanchim(k, { c: '#d9a336', x: 0, y: .62, z: .19, r: .036, n: .27, A: .2, B: .16 }));
};
CON.vit = k => {
  const n = an(k), nam = k === 9, ha = nam ? .3 : 0, Y = y => y - ha, t = di(k), gat = t < 0 ? 0 : sin(t * 4 * PI) * .04, lac = t < 0 ? 0 : sin(t * 2 * PI) * .05, H = [lerp(.88, 1.12, n) + gat, lerp(Y(1.62), .26, n) + (k === 8 ? .07 : 0) - (nam ? .1 : 0)], g = lerp(-.12, -.75, n), T1 = truc(H, g);
  const tr = (x, y, z) => tron('#e6dfce', '#fbf8f0', (y + ha - .5) * 1.6 + nh(x * 6, y * 6, z * 6) * .4), o = { c: tr, k: .28, d: (x, y) => [-1, x > .3 ? -.35 : .1, 0] }, m = [lerp(.64, .92, n), lerp(Y(1.18), .62, n), 0];
  const ds = [E([-.12, Y(.74), 0], [.86, .42, .43], { ...o, u: [1, .12, 0] }), E([.38, Y(.76), 0], [.42, .38, .36], o), C([-.6, Y(.76), 0], [-1.06, Y(.98), 0], .26, .07, { ...o, d: [-.85, .5, 0] }), C([.44, Y(.86), 0], m, .28, .155, { ...o, d: [-.4, -.9, 0], l: .6, w: .6 }), C(m, [H[0] - .03, H[1] - .01, 0], .155, .135, { ...o, d: [-.4, -.9, 0], l: .4, w: .5, k: .1 }), E(T1(.03, .03), [.2, .16, .145], { u: huong(g, 1, 0), c: '#fbf8f0', l: .3, w: .4, d: huong(g, -1, -.2), k: .1 }),
    ...(nam ? [] : [-1, 1].map(s => C([-.06, .5, s * .2], [-.03, .3, s * .19], .15, .07, { ...o, d: [0, -1, 0], l: .5, k: .12 })))];
  const D = dungda(ds), vu = []; for (const s of [-1, 1]) for (let h = 0; h < 4; h++) for (let i = 0; i < 9; i++) { const q = i / 8; vu.push(longvu([lerp(.34, -.46, q) + h * .02, Y(.98 - h * .09 + q * .02), s * (.425 + .04 * sin(PI * min(1, q * 1.2 + .1)) - (3 - h) * .008)], [-1, -.26 + h * .09 + (bam(i, h, s) - .5) * .12, -s * .1 * q], [(bam(h, i, 5) - .5) * .25, .28, s], lerp(.26, .5, h / 3 * .7 + q * .3), .15, (u, v) => v > .9 || abs(u) > .9 ? mau('#d3c9b4') : mau('#faf6ec'), { cong: -.08 })); }
  for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, a = (i >> 1) / 4; vu.push(longvu([-.88, Y(.9 + .05 * a), s * (.13 - .11 * a)], [-1, .3 + .35 * a, s * (.2 - .18 * a)], [.1, 1 - a, s * .8], .36, .13, '#f6f1e4', { cong: .06 })); }
  const mo = vl('#e8921f', { roughness: .35, clearcoat: .3 }), dep = (a, b, r1, r2, y) => { const m = ong([T1(a, y), T1((a + b) / 2, y - .02), T1(b, y - .015)], q => lerp(r1, r2, q) * sqrt(max(.02, 1 - pow(q, 8))), mo, 30, 16), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 1.55); m.geometry.computeVertexNormals(); return m; };
  const g0 = G(D.luoi, phulong(D, { vu: 1, vien: .84, n: .16, L: .22, W: .15, dung: .09, roi: .14, cong: .12, d: () => [-1, 0, 0], loang: .1, nham: .6 }), vu, dep(.15, .44, .066, .05, .015), dep(.15, .4, .045, .03, -.045), [-1, 1].map(s => [mat([...T1(.07, .065).slice(0, 2), s * .135], .029, s, '#12100e'), bi([...T1(.25, .062).slice(0, 2), s * .035], .009, '#7a4a10')]), chanchim(k, { c: '#e8871c', x: -.03, y: .34, z: .19, r: .036, n: .25, A: .15, B: .1, mang: 1 })); g0.rotation.x = lac; return g0;
};
const con = (vit) => k => { // gà con, vịt con: cục lông tơ vàng
  const n = an(k), nam = k === 9, ha = nam ? .32 : 0, Y = y => y - ha, t = di(k), gat = t < 0 ? 0 : sin(t * 4 * PI) * .04, H = [lerp(.48, .74, n) + gat, lerp(Y(1.42), .48, n) + (k === 8 ? .08 : 0) - (nam ? .08 : 0)], g = lerp(0, -.8, n), T1 = truc(H, g), v = (x, y, z) => tron(vit ? '#e8bc3a' : '#e9b844', '#ffe58c', (y + ha - .5) * .8 + nh(x * 5, y * 5, z * 5) * .5), o = { c: v, k: .25 };
  const ds = [E([-.08, Y(.82), 0], [.6, .47, .45], { ...o, u: [1, .1, 0] }), C([.2, Y(1.0), 0], [H[0] - .02, H[1], 0], .34, .27, o), E(H.concat(0), [.32, .3, .29], { ...o, d: huong(g, -1, -.2), l: .35 }), E([-.1, Y(.84), .42], [.3, .19, .08], { ...o, k: .06, u: [1, .2, 0], c: '#e0a838' }), E([-.1, Y(.84), -.42], [.3, .19, .08], { ...o, k: .06, u: [1, .2, 0], c: '#e0a838' }), C([-.5, Y(.86), 0], [-.7, Y(.96), 0], .16, .05, o)];
  const D = dungda(ds), mo = vl(vit ? '#e8921f' : '#dba24a', { roughness: .4 }), m1 = ong([T1(.27, 0), T1(vit ? .46 : .42, -.01), T1(vit ? .6 : .55, -.045)], q => vit ? lerp(.07, .055, q) * sqrt(max(.02, 1 - pow(q, 8))) : lerp(.075, .008, q), mo); if (vit) { const p = m1.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 1.6); m1.geometry.computeVertexNormals(); }
  return G(D.luoi, phulong(D, { n: 3.6, L: .16, W: .018, dung: .5, roi: .5, d: () => [-1, -.3, 0], loang: .3, nham: .95 }), m1, [-1, 1].map(s => mat([...T1(.16, .07).slice(0, 2), s * .285], .05, s, '#120c08')), chanchim(k, { c: vit ? '#e8871c' : '#d99a4a', x: -.02, y: .46, z: .18, r: .034, n: .24, A: .14, B: .1, mang: vit }));
};
CON.gacon = con(0); CON.vitcon = con(1);
export const DSNUOI = Object.keys(CON);
export const dunnuoi = (id, k) => CON[id](k);
