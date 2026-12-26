// Khu chuồng trại: mỗi loài một chuồng riêng. Con vật đứng thành hàng trong sân của mình; cho ăn, thu và mua thêm ngay tại chuồng. Luật nằm ở luat.js.
window.Trai = function ({ $, S, A, bao, loi, bay, len, xong, mo, dong, so, dongho, chamMay }) {
  const { hinh } = V, LOAI = Object.keys(L.NUOI), CO = { ga: .145, vit: .15, tho: .15, bo: .27, cuu: .215, de: .22 }; // bề ngang ô hình so với bề ngang chuồng
  const cuon = $('tCuon'), bai = $('tBai'), ds = [], C = {}; let W = 0, mo_ = false, truoc = 0;
  const anhCon = (l, k = 0, lop = '') => `<span class="con ${lop}" style="background-image:url('${V.anh('nuoi-' + l)}');background-position-x:${k * 100 / 9}%"></span>`;
  const kieu = (a, now) => { const n = L.NUOI[a.l], t = L.trangThai(a, now); return t === 'con' ? n.con || a.l : a.l === 'cuu' && t !== 'san' ? 'cuutrui' : a.l; };
  const nga = (a, b) => a + Math.random() * (b - a), thuong = l => L.NUOI[l].ten.toLowerCase();
  bai.innerHTML = LOAI.map(l => `<section class="ch" data-l="${l}" aria-label="Chuồng ${thuong(l)}"><div class="ch-dau"><h2>${L.NUOI[l].ten}</h2><span class="ch-so"></span><button class="ch-mua" data-mua="${l}"></button></div><div class="ch-san" style="background-image:url('${V.anh('chuong-' + l)}')"><p class="ch-loi"></p></div><div class="ch-chan"><span class="ch-tt"></span><div class="ch-an"></div><button class="ch-thu" data-thu="${l}" hidden></button></div></section>`).join('');
  for (const l of LOAI) { const e = bai.querySelector(`[data-l=${l}]`), q = c => e.querySelector('.' + c); C[l] = { e, san: q('ch-san'), so: q('ch-so'), mua: q('ch-mua'), loi: q('ch-loi'), tt: q('ch-tt'), an: q('ch-an'), thu: q('ch-thu'), n: -1 }; }
  const ghi = (el, h) => { if (el.cu !== h) { el.cu = h; el.innerHTML = h; } };
  function dongBo() { // mỗi con một chỗ đứng: ít thì một hàng, nhiều thì hai hàng so le
    const s = S().nuoi; if (ds.length > s.length || ds.some((v, i) => v.a !== s[i].l)) { ds.forEach(v => v.el.remove()); ds.length = 0; for (const l of LOAI) C[l].n = -1; }
    while (ds.length < s.length) { const i = ds.length, a = s[i].l, b = document.createElement('button'); b.className = 'vat'; b.innerHTML = '<span class="con"></span><span class="bong"></span>'; b.onclick = () => cham(i); C[a].san.append(b); ds.push({ a, el: b, h: b.firstChild, b: b.lastChild, x: -1, y: 0, viec: 'dung', het: 0, qd: 0, trai: Math.random() < .5 }); }
    for (const l of LOAI) {
      const d = ds.filter(v => v.a === l), n = d.length; if (C[l].n === n) continue; C[l].n = n; const hai = n > L.NUOI[l].max / 2, sau = hai ? Math.floor(n / 2) : 0;
      d.forEach((v, j) => { const s2 = j < sau, k = s2 ? sau : n - sau, m = s2 ? j : j - sau, b = Math.min(.93 / k, CO[l] * 1.25), lech = Math.sin(j * 5.3 + 1); v.hx = .5 + (m - (k - 1) / 2) * b + lech * b * .07 + (s2 && sau === n - sau ? b * .22 : hai && !s2 && sau === n - sau ? -b * .22 : 0); v.hx = Math.max(CO[l] * .42, Math.min(1 - CO[l] * .42, v.hx)); v.hy = (hai ? (s2 ? .7 : .95) : .86) + lech * .012; v.rong = b; if (v.x < 0) { v.x = v.hx; v.y = v.hy; } else { v.viec = 'di'; v.tx = v.hx; v.ty = v.hy; } v.ban = 1; });
    }
  }
  function khung(t) {
    if (!mo_) return; requestAnimationFrame(khung); const dt = Math.min(.1, (t - truoc) / 1000); if (dt < .03) return; truoc = t; const now = Date.now();
    ds.forEach((v, i) => {
      const a = S().nuoi[i]; if (!a) return; const l = kieu(a, now), cn = L.trangThai(a, now) === 'con', c = CO[a.l] * (cn ? (L.NUOI[a.l].con ? .72 : .62) : 1); let k = 0;
      if (v.viec === 'di') { const dx = v.tx - v.x, dy = v.ty - v.y, d = Math.hypot(dx, dy), b = (.03 + c * .12) * dt; if (d <= b) { v.x = v.tx; v.y = v.ty; v.viec = 'dung'; v.het = now + nga(1500, 5000); } else { v.x += dx / d * b; v.y += dy / d * b; if (Math.abs(dx) > .003) v.trai = dx < 0; v.qd += b; k = 1 + Math.floor(v.qd / (c * .62) * 6) % 6; } v.ban = 1; }
      else if (now > v.het) { const r = Math.random(); if (r < .16) { v.viec = 'di'; v.tx = v.hx + nga(-.16, .16) * v.rong; v.ty = v.hy; } else { v.viec = r < .6 ? 'gam' : r < .88 ? 'dung' : 'nam'; v.het = now + nga(3000, v.viec === 'nam' ? 14000 : 8000); } }
      if (v.viec === 'nam') k = 9; else if (v.viec === 'gam') k = 7 + Math.floor(now / 330 + i * .7) % 2;
      if (v.c !== c) { v.c = c; v.ban = 1; }
      if (v.ban) { v.ban = 0; const r = c * W, st = v.el.style; st.width = r + 'px'; st.transform = `translate(${(v.x * W - r / 2).toFixed(1)}px,${(v.y * W * .6 - r * .8).toFixed(1)}px)`; st.zIndex = Math.round(v.y * 1000); }
      if (v.k !== k) { v.k = k; v.h.style.backgroundPositionX = k * 100 / 9 + '%'; } if (v.l !== l) { v.l = l; v.h.style.backgroundImage = `url('${V.anh('nuoi-' + l)}')`; } if (v.lat !== v.trai) { v.lat = v.trai; v.h.style.transform = v.trai ? 'scaleX(-1)' : ''; }
    });
  }
  const chu = (a, now) => { const n = L.NUOI[a.l], t = L.trangThai(a, now); return t === 'con' ? `Còn nhỏ, lớn sau ${dongho(a.lon - now)}` : t === 'doi' ? 'Đang đói, cho ăn để có ' + L.SP[n.sp].ten.toLowerCase() : t === 'san' ? 'Đã có ' + L.SP[n.sp].ten.toLowerCase() : `Có ${L.SP[n.sp].ten.toLowerCase()} sau ${dongho(a.t1 - now)}`; };
  function ve(now) {
    const s = S(); $('bTrai').classList.toggle('moi', s.nuoi.some(a => L.trangThai(a, now) === 'san')); const c = $('theTT'), i = c && +c.dataset.i; if (c && s.nuoi[i]) { const t = chu(s.nuoi[i], now); if (c.textContent !== t) c.textContent = t; }
    if (!mo_) return; dongBo(); if (C.ga.san.clientWidth !== W) { W = C.ga.san.clientWidth; ds.forEach(v => { v.ban = 1; }); }
    ds.forEach((v, i) => { const a = s.nuoi[i], t = L.trangThai(a, now), k = t + a.ten; if (v.kb === k) return; v.kb = k; v.b.innerHTML = t === 'san' ? hinh(L.NUOI[a.l].sp) : ''; v.el.setAttribute('aria-label', `${a.ten}, ${thuong(a.l)}: ${chu(a, now)}`); });
    let tDoi = 0, tSan = 0;
    for (const l of LOAI) {
      const n = L.NUOI[l], o = C[l], d = s.nuoi.filter(a => a.l === l), dem = t => d.filter(a => L.trangThai(a, now) === t), doi = dem('doi').length, san = dem('san').length, khoa = s.lv < n.lv, g = L.giaNuoi(s, l), sp = L.SP[n.sp].ten.toLowerCase(); tDoi += doi; tSan += san;
      o.e.classList.toggle('khoa', khoa); ghi(o.so, khoa ? '' : `${d.length}/${n.max} con`); o.mua.hidden = khoa || d.length >= n.max; ghi(o.mua, `${d.length ? 'Mua thêm' : 'Mua'} ${so(g)} xu`); o.mua.disabled = s.xu < g;
      ghi(o.loi, khoa ? `Mở ở cấp ${n.lv}` : d.length ? '' : `Chưa có con nào. ${n.ten} ăn ${Object.entries(n.an).map(([k, m]) => m + ' ' + L.vat(k).ten.toLowerCase()).join(' hoặc ')}, cho ${sp} sau ${dongho(n.t * 1000)}.`);
      const cho = Math.min(...dem('dang').map(a => a.t1)), lon = Math.min(...dem('con').map(a => a.lon)); ghi(o.tt, !d.length ? '' : doi ? `${doi} con đói` : san ? '' : cho < 1 / 0 ? `${L.SP[n.sp].ten} sau ${dongho(cho - now)}` : `Lớn sau ${dongho(lon - now)}`); o.tt.classList.toggle('doi', doi > 0);
      ghi(o.an, khoa || !doi ? '' : Object.entries(n.an).map(([k, m]) => `<button data-an="${k}" data-lo="${l}" ${L.co(s, k) < m ? 'disabled' : ''} aria-label="Cho ${thuong(l)} ăn ${L.vat(k).ten.toLowerCase()}, ${m} mỗi con">${hinh(k)}<small><i>có </i>${so(L.co(s, k))}</small></button>`).join(''));
      o.thu.hidden = !san; ghi(o.thu, `${hinh(n.sp)}Thu ${san}`);
    }
    $('bAnHet').disabled = !tDoi; $('bThuHet').disabled = !tSan;
    const q = s.may.len, m = L.MAY.len, x = q.filter(j => j.t1 <= now), d = q.find(j => j.t1 > now); ghi($('tLen'), `<img class="h" src="${V.anh('may-len')}" alt="">` + (s.lv < m.lv ? 'Cấp ' + m.lv : x.length ? 'Lấy đồ len' : d ? dongho(d.t1 - now) : m.ten)); $('tLen').classList.toggle('moi', x.length > 0);
  }

  // ---- Cho ăn
  function anXong(i) { const v = ds[i]; if (v) { v.viec = 'gam'; v.het = Date.now() + nga(4000, 6500); } }
  function choMot(k, i) { // từ thẻ con vật
    const r = L.choAn(S(), k, Date.now(), i); if (loi(r.loi)) return false; const n = L.NUOI[r.a.l]; A.keu('an'); bao(`${r.a.ten} ăn ${r.sl} ${L.vat(k).ten.toLowerCase()}, có ${L.SP[n.sp].ten.toLowerCase()} sau ${dongho(n.t * 1000)}`); anXong(r.i); xong(); return true;
  }
  function choNhieu(l, k) { // không nêu món thì mỗi con lấy món đang có nhiều nhất
    const s = S(), now = Date.now(); let no = 0, thieu = 0; const dung = {};
    s.nuoi.forEach((a, i) => { if ((l && a.l !== l) || L.trangThai(a, now) !== 'doi') return; const an = L.NUOI[a.l].an, m = k || Object.keys(an).sort((x, y) => L.co(s, y) / an[y] - L.co(s, x) / an[x])[0], r = L.choAn(s, m, now, i); if (r.loi) thieu++; else { no++; dung[m] = (dung[m] || 0) + r.sl; anXong(i); } });
    if (!no) return bao(thieu ? 'Trong kho chưa đủ thức ăn, trồng thêm nhé' : 'Các con đều đã no'); A.keu('an'); if (l) for (const m in dung) bay(C[l].an, '-' + dung[m] + hinh(m)); bao(`Đã cho ${no} con ăn` + (thieu ? `, còn ${thieu} con thiếu thức ăn` : '')); xong();
  }

  // ---- Lấy sản phẩm
  const sinh = c => setTimeout(() => { bao(`Chuồng vừa có ${L.NUOI[c.l].goi.toLowerCase()} tên ${c.ten}`); A.keu('len'); }, 1500);
  function lay(i, tot) {
    const r = L.layNuoi(S(), i, Date.now(), tot); if (!r) return; A.keu('thu'); bay(ds[i] ? ds[i].el : C[r.a.l].thu, `+${r.sl}${hinh(r.sp.id)}`); bao(`${r.a.ten} cho ${r.sl} ${r.sp.ten.toLowerCase()}${r.them ? ', được thêm 1 vì chăm khéo' : ''}`);
    if (r.con) sinh(r.con); len(r.len); xong();
  }
  function thuNhieu(l) {
    const s = S(), now = Date.now(), duoc = {}, cap = [], n = s.nuoi.length; let con; for (let i = 0; i < n; i++) { if (l && s.nuoi[i].l !== l) continue; const r = L.layNuoi(s, i, now, 0); if (!r) continue; duoc[r.sp.id] = (duoc[r.sp.id] || 0) + r.sl; if (r.len) cap.push(...[].concat(r.len)); con = r.con || con; }
    const k = Object.keys(duoc); if (!k.length) return bao('Chưa có gì để thu'); A.keu('thu'); for (const m of k) bay(C[L.SP[m].nuoi].thu, `+${duoc[m]}${hinh(m)}`); bao('Đã thu ' + k.map(m => duoc[m] + ' ' + L.SP[m].ten.toLowerCase()).join(', ')); if (con) sinh(con); len(cap); xong();
  }
  function cham(i) {
    const a = S().nuoi[i], n = a && L.NUOI[a.l]; if (!a) return; if (L.trangThai(a, Date.now()) !== 'san') return the(i);
    n.cach === 'nhat' ? lay(i, .5) : n.cach === 'vat' ? vatSua(i) : quet(i);
  }
  function mua(l) { if (!loi(L.muaNuoi(S(), l))) { A.keu('xu'); bao(`${S().nuoi.at(-1).ten} đã về chuồng ${thuong(l)}`); } xong(); }
  bai.onclick = e => { const b = e.target.closest('button'), d = b && b.dataset; if (!d) return; if (d.mua) mua(d.mua); else if (d.an) choNhieu(d.lo, d.an); else if (d.thu) thuNhieu(d.thu); };
  $('bAnHet').onclick = () => choNhieu(); $('bThuHet').onclick = () => thuNhieu(); $('tLen').onclick = () => chamMay('len', $('tLen'));

  function vatSua(i) { // bấm khi kim nằm trong khoảng xanh, 6 lần
    const a = S().nuoi[i], N = 6; let lan = 0, trung = 0; $('bao').classList.remove('hien'); const t0 = performance.now(), cho = 1500;
    mo('Vắt sữa ' + a.ten, `<div class="tro"><div class="to">${anhCon(a.l)}</div><p>Bấm Vắt khi kim đi vào khoảng xanh. Càng đúng nhịp càng dễ được thêm sữa.</p><div class="nhip"><b></b><i></i></div><div class="xo"><i></i><span></span></div><button class="nutc" id="nutVat">Vắt</button></div>`);
    const nut = $('nutVat'), kim = $('hopIn').querySelector('.nhip i'), day = $('hopIn').querySelector('.xo i'), chu2 = $('hopIn').querySelector('.xo span'), con = $('hopIn').querySelector('.to .con'); chu2.textContent = 'Xô sữa 0/' + N;
    const vt = t => .5 - .5 * Math.cos((t - t0) / cho * Math.PI); (function chay(t) { if (!kim.isConnected) return; kim.style.left = vt(t) * 100 + '%'; requestAnimationFrame(chay); })(t0); nut.focus();
    nut.onclick = () => { if (lan >= N) return; const d = Math.abs(vt(performance.now()) - .5), ok = d < .15; lan++; trung += ok; A.keu(ok ? 'vat' : 'nut'); day.style.width = lan / N * 100 + '%'; chu2.textContent = (ok ? 'Đúng nhịp. ' : 'Lệch nhịp. ') + `Xô sữa ${lan}/${N}`; con.animate([{ transform: 'none' }, { transform: 'translateY(2px) scaleY(.985)' }, { transform: 'none' }], 220); if (lan === N) { nut.disabled = true; setTimeout(() => { if (!nut.isConnected) return; dong(); lay(i, trung / N); }, 500); } };
  }
  function quet(i) { // xén lông cừu hoặc chải lông thỏ: quét ngón tay khắp thân
    const a = S().nuoi[i], xen = L.NUOI[a.l].cach === 'xen', O = xen ? [.46, .5, .33, .2] : [.45, .6, .27, .19], K = 680, D = 600; $('bao').classList.remove('hien');
    mo((xen ? 'Xén lông ' : 'Chải lông ') + a.ten, `<div class="tro"><p>${xen ? 'Rê kéo khắp thân cừu cho lông rơi hết.' : 'Vuốt lược khắp mình thỏ để gom lông rụng.'}</p><div class="to quet">${anhCon(xen ? 'cuutrui' : 'tho')}<canvas width="${K}" height="${D}"></canvas></div><div class="xo"><i></i><span></span></div><button class="nutc" id="nutQuet" disabled>Xong</button></div>`);
    const h = $('hopIn').querySelector('.quet'), cv = h.lastChild, g = cv.getContext('2d'), day = $('hopIn').querySelector('.xo i'), chu2 = $('hopIn').querySelector('.xo span'), nut = $('nutQuet'), diem = []; let gi = false, x0, y0, n = 0;
    for (let x = 0; x < 17; x++) for (let y = 0; y < 13; y++) { const u = x / 8 - 1, v = y / 6 - 1; if (u * u + v * v <= 1) diem.push([O[0] + u * O[2], O[1] + v * O[3], 0]); }
    if (xen) { const im = new Image(); im.onload = () => { if (!n) { g.drawImage(im, 0, 0, im.naturalWidth / 10, im.naturalHeight, 0, 0, K, D); } }; im.src = V.anh('nuoi-cuu'); }
    const tl = () => diem.filter(d => d[2]).length / diem.length, ghi = () => { const t = tl(); day.style.width = t * 100 + '%'; chu2.textContent = Math.round(t * 100) + '%'; nut.disabled = t < .4; return t; }; ghi();
    const xg = () => { if (!nut.isConnected) return; const t = tl(); dong(); lay(i, t); }; nut.onclick = xg;
    const den = e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; if (x0 === undefined) { x0 = x; y0 = y; } n++; if (xen) { g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; g.lineWidth = 92; g.beginPath(); g.moveTo(x0 * K, y0 * D); g.lineTo(x * K + .1, y * D); g.stroke(); }
      const buoc = Math.max(1, Math.ceil(Math.hypot(x - x0, y - y0) / .04)); let moi = 0; for (let s = 0; s <= buoc; s++) { const X = x0 + (x - x0) * s / buoc, Y = y0 + (y - y0) * s / buoc; for (const d of diem) if (!d[2] && Math.hypot(d[0] - X, (d[1] - Y) * D / K) < .068) { d[2] = 1; moi++; } } x0 = x; y0 = y;
      if (moi) { A.keu('xen'); for (let j = 0; j < Math.min(3, moi); j++) { const s = document.createElement('i'); s.className = 'loang'; s.style.cssText = `left:${x * 100}%;top:${y * 100}%;background:${xen ? '#efe7d6' : '#cdbfae'}`; h.append(s); s.animate([{ transform: `rotate(${nga(0, 360)}deg)`, opacity: 1 }, { transform: `translate(${nga(-70, 70)}px,${nga(60, 130)}px) rotate(${nga(0, 720)}deg)`, opacity: 0 }], { duration: nga(600, 1000), easing: 'ease-in' }).finished.finally(() => s.remove()); } }
      if (ghi() > .94 && !nut.dataset.x) { nut.dataset.x = 1; nut.disabled = false; setTimeout(xg, 450); } };
    cv.onpointerdown = e => { gi = true; x0 = undefined; try { cv.setPointerCapture(e.pointerId); } catch (x) {} den(e); }; cv.onpointermove = e => { if (gi) den(e); }; cv.onpointerup = cv.onpointercancel = () => { gi = false; };
  }

  // ---- Thẻ con vật và cửa hàng
  function the(i) {
    const a = S().nuoi[i], n = L.NUOI[a.l], now = Date.now(), t = L.trangThai(a, now), cho = a.ve + 60000 - now;
    mo(a.ten, `<div class="tro"><div class="to">${anhCon(kieu(a, now))}</div><p><b>${t === 'con' ? n.goi : n.ten}</b>. <span id="theTT" data-i="${i}">${chu(a, now)}</span></p><div class="xo"><i style="width:${a.than}%"></i><span>Thân thiết ${a.than}/100</span></div><p class="nho">Càng thân, càng dễ được thêm sản phẩm. Hai con cùng loài đạt 40 thì có thể sinh con.</p>
      <div class="hangcho giuanut"><button class="nutc" data-vuot="${i}">${cho > 0 ? 'Vừa vuốt ve rồi' : 'Vuốt ve'}</button>${t === 'doi' ? Object.entries(n.an).map(([k, m]) => `<button class="nutc phu coh" data-choan="${k}" data-i="${i}" ${L.co(S(), k) < m ? 'disabled' : ''}>${hinh(k)}Cho ăn ${m} (có ${so(L.co(S(), k))})</button>`).join('') : ''}</div>
      <div class="hangcho giuanut"><input id="oTen" maxlength="14" value="${a.ten}" aria-label="Tên con vật" autocomplete="off"><button class="nutc phu" data-ten="${i}">Đặt tên</button></div></div>`);
  }
  function bam(b) { // nút trong hộp thoại thuộc khu này; trả về true nếu đã xử lý
    const d = b.dataset;
    if (d.vuot) { const r = L.vuotVe(S(), +d.vuot, Date.now()); if (r.cho) bao('Vuốt ve lại sau ' + dongho(r.cho)); else { A.keu('trong'); bao(r.a.ten + ' thân với bạn hơn'); } if (r.len) len(r.len); xong(); if (!$('hop').hidden && $('theTT')) the(+d.vuot); return true; }
    if (d.choan) { if (choMot(d.choan, +d.i)) dong(); return true; }
    if (d.ten) { if (!loi(L.datTen(S(), +d.ten, $('oTen').value))) { A.keu('nut'); bao('Đã đặt tên ' + S().nuoi[+d.ten].ten); xong(); the(+d.ten); } return true; }
  }
  function mo2(b) {
    mo_ = b; document.body.classList.toggle('o-trai', b); $('trai').hidden = !b; if (!b) return; ve(Date.now()); truoc = 0; requestAnimationFrame(khung);
  }
  $('bTrai').onclick = () => { A.keu('nut'); mo2(true); }; $('bVe').onclick = () => { A.keu('nut'); mo2(false); $('bTrai').focus({ preventScroll: true }); }; $('bKho2').onclick = () => $('bKho').onclick(); $('bViec').onclick = () => $('nv').onclick(true); addEventListener('resize', () => { if (mo_) ve(Date.now()); });
  return { ve, bam, anhCon, dangMo: () => mo_ };
};
