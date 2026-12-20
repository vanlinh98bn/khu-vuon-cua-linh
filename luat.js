// Luật chơi: không đụng tới màn hình, chạy được cả trong node (thu.js).
// Thêm cây mới: thêm một dòng vào CAY và một hình cùng mã trong ve.js.
(function (g) {
  // mã: [tên, cấp mở, giây lớn, giá hạt, giá bán, kinh nghiệm, loại, kiểu cây]
  const CAY = {}, them = (id, ten, lv, t, hat, ban, xp, loai, kieu) => CAY[id] = { id, ten, lv, t, hat, ban, xp, loai, kieu };
  them('dau', 'Dâu tây', 1, 12, 0, 3, 2, 'quả', 'bui');
  them('carot', 'Cà rốt', 1, 20, 2, 5, 3, 'củ', 'cu');
  them('huongduong', 'Hướng dương', 2, 30, 3, 7, 4, 'hoa', 'hoa');
  them('cachua', 'Cà chua', 2, 40, 4, 8, 5, 'rau', 'bui');
  them('vietquat', 'Việt quất', 3, 45, 5, 10, 6, 'quả', 'bui');
  them('ly', 'Hoa ly', 4, 60, 6, 12, 7, 'hoa', 'hoa');
  them('bapcai', 'Bắp cải', 4, 50, 5, 11, 6, 'rau', 'dat');
  them('mamxoi', 'Mâm xôi', 5, 70, 7, 14, 8, 'quả', 'bui');
  them('hong', 'Hoa hồng', 5, 80, 8, 16, 9, 'hoa', 'hoa');
  them('ngo', 'Ngô', 6, 75, 8, 16, 9, 'hạt', 'cao');
  them('oaihuong', 'Oải hương', 7, 90, 9, 18, 10, 'hoa', 'hoa');
  them('catim', 'Cà tím', 7, 85, 9, 17, 10, 'rau', 'bui');
  them('duahau', 'Dưa hấu', 8, 110, 11, 22, 12, 'quả', 'dat');
  them('tulip', 'Tulip', 9, 100, 11, 22, 12, 'hoa', 'hoa');
  them('bido', 'Bí đỏ', 9, 120, 12, 24, 13, 'củ', 'dat');
  them('ot', 'Ớt', 10, 95, 11, 22, 12, 'rau', 'bui');
  them('cuc', 'Cúc họa mi', 11, 110, 12, 25, 13, 'hoa', 'hoa');
  them('chanh', 'Chanh vàng', 11, 130, 14, 28, 15, 'quả', 'bui');
  them('nho', 'Nho tím', 12, 140, 15, 30, 16, 'quả', 'gian');
  them('camtu', 'Cẩm tú cầu', 13, 150, 16, 33, 17, 'hoa', 'hoa');
  them('khoai', 'Khoai tây', 13, 120, 14, 28, 15, 'củ', 'cu');
  them('dao', 'Đào', 14, 165, 18, 36, 19, 'quả', 'bui');
  them('thanhlong', 'Thanh long', 15, 180, 20, 40, 21, 'quả', 'gian');
  them('sen', 'Hoa sen', 16, 190, 21, 43, 22, 'hoa', 'hoa');
  them('dua', 'Dứa', 17, 200, 22, 45, 23, 'quả', 'dat');
  them('hoatrang', 'Hoa quỳnh', 18, 220, 25, 52, 26, 'hoa', 'hoa');
  them('quasao', 'Khế', 19, 240, 28, 58, 29, 'quả', 'bui');
  them('keomay', 'Cherry', 20, 260, 30, 64, 32, 'quả', 'bui');

  them('lua', 'Lúa', 2, 35, 3, 7, 4, 'hạt', 'lua');
  them('cucai', 'Củ cải đỏ', 3, 35, 4, 9, 5, 'củ', 'cu');
  them('vantho', 'Vạn thọ', 6, 70, 7, 15, 8, 'hoa', 'hoa');
  them('dauhalan', 'Đậu hà lan', 8, 85, 10, 19, 10, 'rau', 'gian');
  them('tao', 'Táo đỏ', 10, 115, 12, 24, 13, 'quả', 'bui');
  them('suplo', 'Súp lơ', 12, 120, 14, 28, 15, 'rau', 'dat');
  them('cam', 'Cam', 14, 150, 17, 34, 18, 'quả', 'bui');
  them('namhuong', 'Nấm hương', 15, 130, 17, 35, 18, 'rau', 'dat');
  them('mai', 'Mai vàng', 16, 180, 20, 42, 21, 'hoa', 'hoa');
  them('chuoi', 'Chuối', 18, 200, 24, 49, 25, 'quả', 'cao');
  them('xoai', 'Xoài', 21, 260, 32, 67, 33, 'quả', 'bui');
  them('lan', 'Lan hồ điệp', 22, 270, 34, 72, 35, 'hoa', 'hoa');
  them('dudu', 'Đu đủ', 23, 270, 35, 74, 36, 'quả', 'cao');
  them('luu', 'Lựu', 24, 280, 37, 78, 38, 'quả', 'bui');
  them('vai', 'Vải', 26, 290, 40, 84, 40, 'quả', 'bui');
  them('mangcut', 'Măng cụt', 28, 300, 44, 92, 44, 'quả', 'bui');
  // Giữ thứ tự theo cấp mở: đơn hàng và thanh hạt giống dựa vào thứ tự này
  { const ds = Object.values(CAY).sort((a, b) => a.lv - b.lv); for (const c of ds) { delete CAY[c.id]; CAY[c.id] = c; } }

  const MAY = {
    ep: { ten: 'Quầy nước ép', lv: 3 }, lo: { ten: 'Lò bánh', lv: 5 }, hoa: { ten: 'Bàn cắm hoa', lv: 7 },
  };
  const MON = {}, mon = (id, ten, may, lv, t, can, ban, mau) => MON[id] = { id, ten, may, lv, t, can, ban, mau, xp: Math.round(ban / 2.2) };
  mon('epdau', 'Nước ép dâu', 'ep', 3, 25, { dau: 3 }, 16, '#f2506a');
  mon('epvq', 'Sinh tố việt quất', 'ep', 4, 40, { vietquat: 2, dau: 1 }, 34, '#6a6fd8');
  mon('epdua', 'Nước dưa hấu', 'ep', 8, 50, { duahau: 2 }, 62, '#ff6f61');
  mon('epchanh', 'Nước chanh', 'ep', 11, 45, { chanh: 2 }, 78, '#ffd94a');
  mon('epnho', 'Nước nho', 'ep', 12, 60, { nho: 2, dau: 2 }, 92, '#8b4fb5');
  mon('eptl', 'Sinh tố thanh long', 'ep', 15, 70, { thanhlong: 2, chanh: 1 }, 150, '#e6428f');
  mon('bmx', 'Bánh mâm xôi', 'lo', 5, 50, { mamxoi: 2, dau: 2 }, 48, '#d63a78');
  mon('bngo', 'Bánh ngô', 'lo', 6, 50, { ngo: 2 }, 46, '#ffc93c');
  mon('bbi', 'Bánh bí đỏ', 'lo', 9, 65, { bido: 2 }, 68, '#f08a2c');
  mon('bcr', 'Bánh cà rốt', 'lo', 7, 45, { carot: 4 }, 34, '#f59b4c');
  mon('bdao', 'Bánh đào', 'lo', 14, 75, { dao: 2, vietquat: 1 }, 118, '#ffab91');
  mon('bmay', 'Bánh cherry', 'lo', 20, 90, { keomay: 2, quasao: 1 }, 260, '#c9a7f5');
  mon('bohd', 'Bó hướng dương', 'hoa', 7, 45, { huongduong: 2, ly: 1 }, 44, '#ffcf33');
  mon('bohong', 'Bó hồng oải hương', 'hoa', 8, 55, { hong: 2, oaihuong: 1 }, 70, '#e2425c');
  mon('botulip', 'Giỏ tulip', 'hoa', 10, 60, { tulip: 2, cachua: 1 }, 74, '#ff7aa8');
  mon('bocuc', 'Vòng cúc họa mi', 'hoa', 13, 65, { cuc: 2, camtu: 1 }, 114, '#7fb4f0');
  mon('botrang', 'Bó quỳnh sen', 'hoa', 18, 90, { hoatrang: 2, sen: 1 }, 205, '#a9b8ff');

  mon('bgao', 'Bánh gạo', 'lo', 5, 45, { lua: 3 }, 34, '#efe3c4');
  mon('eptao', 'Nước ép táo', 'ep', 10, 50, { tao: 2 }, 66, '#d9b04a');
  mon('epcam', 'Nước cam', 'ep', 14, 55, { cam: 2 }, 94, '#f08a1c');
  mon('bomai', 'Bó mai vạn thọ', 'hoa', 16, 80, { mai: 2, vantho: 1 }, 132, '#e3b94a');
  mon('bchuoi', 'Bánh chuối', 'lo', 18, 80, { chuoi: 2, lua: 1 }, 142, '#f9ecc4');
  mon('epxoai', 'Sinh tố xoài', 'ep', 21, 80, { xoai: 2 }, 178, '#f5b52a');
  mon('bolan', 'Giỏ lan hồ điệp', 'hoa', 22, 90, { lan: 2 }, 190, '#e9a4d2');
  { const ds = Object.values(MON).sort((a, b) => a.lv - b.lv); for (const c of ds) { delete MON[c.id]; MON[c.id] = c; } }

  const CAP = [null, { ten: 'Chậu đất nung' }, { ten: 'Chậu men ngọc', gia: 60 }, { ten: 'Chậu sứ vẽ lam', gia: 160 }, { ten: 'Chậu đá cẩm thạch', gia: 380 }, { ten: 'Chậu đồng thau', gia: 850 }];
  const SAU = { xanh: 'Sâu xanh', rua: 'Bọ rùa', sen: 'Ốc sên', buom: 'Bươm bướm', ong: 'Ong mật' };
  const KHACH = { cao: 'Tiệm hoa Mộc Lan', tho: 'Quán trà An Nhiên', meo: 'Tiệm bánh Lò Gạch', gau: 'Nhà hàng Sông Quê', ech: 'Chợ phiên Bến Đá', cut: 'Khách sạn Đỉnh Gió' };
  const VUNG = ['Sớm trên đỉnh mây', 'Trưa trong', 'Chiều hồng', 'Hoàng hôn', 'Đêm trăng'];
  const MAXCHAU = 40;

  const NV = [
    ['Thu hoạch 6 quả dâu tây', 'thu.dau', 6, 15, 1], ['Thu hoạch 6 củ cà rốt', 'thu.carot', 6, 20, 1],
    ['Giao 1 đơn hàng', 'giao', 1, 25, 1], ['Bắt 3 con bọ trên cây', 'sau', 3, 25, 2],
    ['Trồng hướng dương, thu 6 bông', 'thu.huongduong', 6, 35, 1], ['Có 8 chậu cây', 'chau', 8, 50, 2],
    ['Thu 10 quả việt quất', 'thu.vietquat', 10, 60, 2], ['Làm 2 món ở xưởng', 'lam', 2, 70, 2],
    ['Nâng cấp 1 chậu', 'nang', 1, 80, 2], ['Thu 10 bông hoa ly', 'thu.ly', 10, 90, 2],
    ['Giao tổng cộng 12 đơn', 'giao', 12, 120, 3], ['Thu 12 quả mâm xôi', 'thu.mamxoi', 12, 130, 2],
    ['Bắt tổng cộng 25 con bọ', 'sau', 25, 150, 3], ['Có 12 chậu cây', 'chau', 12, 180, 3],
    ['Làm tổng cộng 15 món', 'lam', 15, 220, 3], ['Thu 16 quả dưa hấu', 'thu.duahau', 16, 250, 3],
    ['Giao tổng cộng 40 đơn', 'giao', 40, 320, 4], ['Nâng cấp tổng cộng 12 lần', 'nang', 12, 400, 4],
    ['Thu 20 chùm nho', 'thu.nho', 20, 450, 4], ['Có 24 chậu cây', 'chau', 24, 800, 5],
    ['Thu 20 hoa quỳnh', 'thu.hoatrang', 20, 900, 5], ['Thu 20 quả cherry', 'thu.keomay', 20, 1200, 8],
    ['Thu 60 bông lúa', 'thu.lua', 60, 1300, 5], ['Thu 20 quả xoài', 'thu.xoai', 20, 1400, 5], ['Có 32 chậu cây', 'chau', 32, 1800, 6],
    ['Thu 30 bông lan hồ điệp', 'thu.lan', 30, 2000, 6], ['Thu 30 quả măng cụt', 'thu.mangcut', 30, 2500, 8], ['Có đủ 40 chậu cây', 'chau', 40, 4000, 10],
  ];

  const rnd = n => Math.floor(Math.random() * n), boc = a => a[rnd(a.length)];
  const vat = id => CAY[id] || MON[id];
  const xpCan = lv => Math.round(14 + 12 * Math.pow(lv, 1.55));
  const moCay = S => Object.values(CAY).filter(c => c.lv <= S.lv);
  const moMon = S => Object.values(MON).filter(m => m.lv <= S.lv);
  const co = (S, id) => S.kho[id] || 0;

  function moi(now) {
    const S = { v: 1, xu: 20, lv: 1, xp: 0, bon: 3, chau: [], kho: {}, don: [], may: { ep: [], lo: [], hoa: [] }, dem: { thu: {}, lam: 0, sau: 0, giao: 0, nang: 0, loaisau: {} }, nv: 0, qua: '', sauLuc: now + 15000 };
    for (let i = 0; i < 6; i++) S.chau.push({ c: null, cap: 1 });
    for (let i = 0; i < 3; i++) S.don.push(taoDon(S, i === 0));
    return S;
  }
  // Ghép bản lưu với khung mặc định để bản cũ hoặc bản bị sửa tay vẫn mở được
  function sua(o, now) {
    const S = moi(now);
    if (!o || o.v !== 1 || !Array.isArray(o.chau)) return null;
    const so = (x, d) => Number.isFinite(x) && x >= 0 ? Math.floor(x) : d;
    for (const k of ['xu', 'xp', 'bon', 'nv']) S[k] = so(o[k], S[k]);
    S.lv = Math.max(1, so(o.lv, 1)); S.qua = String(o.qua || '');
    S.chau = o.chau.slice(0, MAXCHAU).map(p => ({ c: CAY[p.c] ? p.c : null, t0: +p.t0 || now, t1: +p.t1 || now, cap: Math.min(5, Math.max(1, so(p.cap, 1))), sau: SAU[p.sau] ? p.sau : null }));
    while (S.chau.length < 6) S.chau.push({ c: null, cap: 1 });
    for (const k in o.kho || {}) if (vat(k)) S.kho[k] = so(o.kho[k], 0);
    S.don = [0, 1, 2].map(i => { const d = (o.don || [])[i]; return d && d.cho ? { cho: +d.cho || now } : d && KHACH[d.k] && d.can && Object.keys(d.can).every(vat) ? { k: d.k, can: Object.fromEntries(Object.entries(d.can).map(([a, b]) => [a, so(b, 1)])), xu: so(d.xu, 5), xp: so(d.xp, 2), bon: so(d.bon, 0) } : taoDon(S); });
    for (const k in MAY) S.may[k] = ((o.may || {})[k] || []).filter(j => MON[j.m]).slice(0, 3).map(j => ({ m: j.m, t1: +j.t1 || now }));
    const d = o.dem || {};
    for (const k of ['lam', 'sau', 'giao', 'nang']) S.dem[k] = so(d[k], 0);
    for (const k in d.thu || {}) if (CAY[k]) S.dem.thu[k] = so(d.thu[k], 0);
    for (const k in d.loaisau || {}) if (SAU[k]) S.dem.loaisau[k] = so(d.loaisau[k], 0);
    return S;
  }

  function taoDon(S, de) {
    const can = {}, cay = moCay(S).slice(-7), ms = moMon(S).slice(-6);
    const loai = de ? 1 : 1 + rnd(S.lv >= 3 ? 3 : 2);
    let tien = 0, xp = 0;
    for (let i = 0; i < loai; i++) {
      const m = ms.length && Math.random() < .3, v = de ? CAY.dau : boc(m ? ms : cay);
      if (can[v.id]) continue;
      const n = can[v.id] = m ? 1 + rnd(2) : 2 + rnd(S.lv < 5 ? 3 : 5);
      tien += v.ban * n; xp += v.xp * n * .6;
    }
    const dung = S.don.filter(d => d && d.k).map(d => d.k);
    return { k: boc(Object.keys(KHACH).filter(k => !dung.includes(k))), can, xu: Math.round(tien * 1.7 + 4), xp: Math.max(3, Math.round(xp)), bon: Math.random() < .35 ? 1 : 0 };
  }

  // Cộng kinh nghiệm, trả về danh sách cấp vừa lên
  function congXp(S, n) {
    const len = []; S.xp += n;
    while (S.xp >= xpCan(S.lv)) { S.xp -= xpCan(S.lv); S.lv++; S.bon += 2; S.xu += 15 + S.lv * 5; len.push(S.lv); }
    return len;
  }
  const chin = (p, now) => !!p.c && now >= p.t1;
  const pha = (p, now) => { if (!p.c) return -1; if (now >= p.t1) return 3; const f = (now - p.t0) / (p.t1 - p.t0); return f < .25 ? 0 : f < .6 ? 1 : 2; };

  function trong(S, i, id, now) {
    const p = S.chau[i], c = CAY[id];
    if (!p || p.c || !c || c.lv > S.lv) return 'Chưa trồng được';
    if (S.xu < c.hat) return 'Không đủ xu mua hạt';
    S.xu -= c.hat; p.c = id; p.t0 = now; p.t1 = now + c.t * 1000 * (1 - .08 * (p.cap - 1)); p.sau = null;
  }
  function thu(S, i, now) {
    const p = S.chau[i]; if (!p || !chin(p, now)) return null;
    const c = CAY[p.c], n = 2 + (Math.random() < .12 * (p.cap - 1) ? 1 : 0);
    S.kho[c.id] = co(S, c.id) + n; S.dem.thu[c.id] = (S.dem.thu[c.id] || 0) + n;
    p.c = null; p.sau = null;
    return { c, n, len: congXp(S, c.xp) };
  }
  function bon(S, i, now) {
    const p = S.chau[i]; if (!p || !p.c || chin(p, now)) return 'Phân bón dùng cho cây đang lớn';
    if (S.bon < 1) return 'Hết phân bón. Bắt bọ và giao đơn để có thêm';
    S.bon--; p.t1 = now; p.sau = null;
  }
  function bat(S, i) {
    const p = S.chau[i]; if (!p || !p.sau) return null;
    const l = p.sau, xu = 2 + S.lv, b = Math.random() < .3 ? 1 : 0;
    p.sau = null; S.xu += xu; S.bon += b; S.dem.sau++; S.dem.loaisau[l] = (S.dem.loaisau[l] || 0) + 1;
    return { l, xu, b, len: congXp(S, 2) };
  }
  function nhip(S, now) { // gọi đều đặn: thả bọ, đón khách mới
    if (now >= S.sauLuc) {
      S.sauLuc = now + 8000 + rnd(9000);
      const a = S.chau.filter(p => p.c && !p.sau && !chin(p, now));
      if (a.length && S.chau.filter(p => p.sau).length < 3) boc(a).sau = boc(Object.keys(SAU));
    }
    S.don.forEach((d, i) => { if (d.cho && now >= d.cho) S.don[i] = taoDon(S); });
  }
  const duDon = (S, d) => !!d.can && Object.entries(d.can).every(([k, n]) => co(S, k) >= n);
  function giao(S, i, now) {
    const d = S.don[i]; if (!duDon(S, d)) return null;
    for (const k in d.can) S.kho[k] -= d.can[k];
    S.xu += d.xu; S.bon += d.bon; S.dem.giao++; S.don[i] = { cho: now + 4000 };
    return { d, len: congXp(S, d.xp) };
  }
  const tuChoi = (S, i, now) => { S.don[i] = { cho: now + 12000 }; };
  const giaChau = S => Math.round(40 * Math.pow(1.24, S.chau.length - 6));
  const lvChau = S => S.chau.length < 24 ? S.chau.length - 4 : 20 + Math.ceil((S.chau.length - 23) * .6);
  function muaChau(S) {
    if (S.chau.length >= MAXCHAU) return 'Đã đủ chậu';
    if (S.lv < lvChau(S)) return 'Cần lên cấp ' + lvChau(S);
    if (S.xu < giaChau(S)) return 'Cần ' + giaChau(S) + ' xu';
    S.xu -= giaChau(S); S.chau.push({ c: null, cap: 1 });
  }
  function nang(S, i) {
    const p = S.chau[i], c = p && CAP[p.cap + 1]; if (!c) return 'Chậu này đã đẹp nhất rồi';
    if (S.xu < c.gia) return 'Nâng lên ' + c.ten + ' cần ' + c.gia + ' xu';
    S.xu -= c.gia; p.cap++; S.dem.nang++;
  }
  function lam(S, id, now) {
    const m = MON[id], q = S.may[m.may];
    if (m.lv > S.lv) return 'Mở ở cấp ' + m.lv;
    if (q.length >= 3) return 'Đang kín chỗ, lấy món đã xong trước nhé';
    for (const k in m.can) if (co(S, k) < m.can[k]) return 'Thiếu ' + CAY[k].ten.toLowerCase();
    for (const k in m.can) S.kho[k] -= m.can[k];
    q.push({ m: id, t1: Math.max(now, ...q.map(j => j.t1)) + m.t * 1000 });
  }
  function lay(S, may, now) {
    const xong = S.may[may].filter(j => j.t1 <= now); if (!xong.length) return null;
    S.may[may] = S.may[may].filter(j => j.t1 > now); let xp = 0;
    for (const j of xong) { S.kho[j.m] = co(S, j.m) + 1; S.dem.lam++; xp += MON[j.m].xp; }
    return { xong: xong.map(j => MON[j.m]), len: congXp(S, xp) };
  }
  function ban(S, id, n) { n = Math.min(n, co(S, id)); S.kho[id] = co(S, id) - n; S.xu += n * vat(id).ban; return n * vat(id).ban; }
  function nhiemVu(S) {
    let m = NV[S.nv];
    if (!m) { const k = S.nv - NV.length + 1; m = ['Giao tổng cộng ' + (40 + k * 25) + ' đơn', 'giao', 40 + k * 25, 600 + k * 100, 4]; }
    const [ten, k, n, xu, b] = m;
    const v = k === 'chau' ? S.chau.length : k.startsWith('thu.') ? S.dem.thu[k.slice(4)] || 0 : S.dem[k];
    return { ten, n, v: Math.min(v, n), xu, bon: b, xong: v >= n };
  }
  function nhanNv(S) { const m = nhiemVu(S); if (!m.xong) return null; S.nv++; S.xu += m.xu; S.bon += m.bon; return m; }
  function quaNgay(S, ngay) { if (S.qua === ngay) return null; S.qua = ngay; const q = { xu: 20 + S.lv * 10, bon: 3 }; S.xu += q.xu; S.bon += q.bon; return q; }
  const sao = n => n >= 200 ? 3 : n >= 60 ? 2 : n >= 10 ? 1 : 0;
  const vung = lv => Math.min(VUNG.length - 1, Math.floor((lv - 1) / 4));

  g.L = { CAY, MAY, MON, CAP, SAU, KHACH, VUNG, MAXCHAU, vat, co, xpCan, moCay, moMon, moi, sua, chin, pha, trong, thu, bon, bat, nhip, duDon, giao, tuChoi, giaChau, lvChau, muaChau, nang, lam, lay, ban, nhiemVu, nhanNv, quaNgay, sao, vung };
  if (typeof module !== 'undefined') module.exports = g.L;
})(typeof window !== 'undefined' ? window : {});
