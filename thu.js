// Máy tự chơi để đo nhịp lên cấp: node thu.js [phút]
const L = require('./luat.js'), phut = +process.argv[2] || 120;
let now = 1e12, t0 = now; const S = L.moi(now), moc = {};
for (let s = 0; s < phut * 60; s += 3) {
  now += 3000; L.nhip(S, now);
  S.chau.forEach((p, i) => { if (p.sau && Math.random() < .5) L.bat(S, i); L.thu(S, i, now); });
  S.don.forEach((d, i) => { if (d.can) L.giao(S, i, now); });
  for (const m in L.MAY) L.lay(S, m, now);
  while (L.nhanNv(S));
  const thieu = {}; S.don.forEach(d => { for (const k in d.can || {}) thieu[k] = (thieu[k] || 0) + d.can[k] - L.co(S, k); });
  for (const k in thieu) if (L.MON[k] && thieu[k] > 0) { if (L.lam(S, k, now)) for (const c in L.MON[k].can) thieu[c] = (thieu[c] || 0) + L.MON[k].can[c]; }
  const can = Object.keys(thieu).filter(k => L.CAY[k] && thieu[k] > 0 && L.CAY[k].lv <= S.lv);
  S.chau.forEach((p, i) => { if (!p.c) { const k = can.length ? can[Math.floor(Math.random() * can.length)] : L.moCay(S).at(-1).id; if (L.trong(S, i, k, now)) L.trong(S, i, 'dau', now); } });
  for (const k in S.kho) if (S.kho[k] > 12) L.ban(S, k, S.kho[k] - 10);
  if (S.xu > L.giaChau(S) + 30) L.muaChau(S);
  if (S.xu > 400) L.nang(S, S.chau.findIndex(p => p.cap < 5));
  if (!moc[S.lv]) moc[S.lv] = ((now - t0) / 60000).toFixed(1);
  if (!(S.xu >= 0) || Object.values(S.kho).some(n => !(n >= 0))) throw Error('Số âm');
}
console.log('phút đạt cấp', JSON.stringify(moc), 'xu', S.xu, 'chậu', S.chau.length, 'nv', S.nv, 'đơn', S.dem.giao, 'món', S.dem.lam, 'bón', S.bon);
const T = L.sua(JSON.parse(JSON.stringify(S)), now); T.sauLuc = S.sauLuc;
require('assert').deepEqual([T.xu, T.lv, T.kho, T.don, T.dem], [S.xu, S.lv, S.kho, S.don, S.dem]); console.log('lưu/mở lại khớp');
