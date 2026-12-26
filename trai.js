// Khu chuồng trại: con vật tự đi lại trên bãi cỏ, cho ăn, nhặt trứng, vắt sữa, xén len, chải lông. Luật nằm ở luat.js.
window.Trai = function ({ $, S, A, bao, loi, bay, len, xong, mo, dong, so, dongho, chamMay }) {
  const { hinh } = V, NGANG = 1.8, CHAN = .3, CO = { bo: 1, cuu: .8, de: .82, tho: .5, ga: .46, vit: .5 }; // CHAN: đường chân trời trong ảnh bãi cỏ
  const ds = [], cuon = $('tCuon'), bai = $('tBai'); let W = 0, H = 0, mo_ = false, truoc = 0, khayCu = '';
  const o = { nha: [.15, .53, .3], mang: [.5, .52, .17], o: [.33, .6, .15], len: [.87, .56, .17] }; // vị trí theo ảnh: ngang, chân, rộng
  const toaX = x => (x - .5) * H * NGANG + W / 2, toaY = y => cao - (1 - y) * H, tyle = y => (y - .2) / .72; let cao = 0;
  const anhCon = (l, k = 0, lop = '') => `<span class="con ${lop}" style="background-image:url('${V.anh('nuoi-' + l)}');background-position-x:${k * 100 / 9}%"></span>`;
  const kieu = (a, now) => { const n = L.NUOI[a.l], t = L.trangThai(a, now); return t === 'con' ? n.con || a.l : a.l === 'cuu' && t !== 'san' ? 'cuutrui' : a.l; };
  bai.innerHTML = `<img class="do" id="tNha" src="${V.anh('trai-nha')}" alt=""><img class="do" id="tMang" src="${V.anh('trai-mang')}" alt=""><div class="do" id="tO"><img src="${V.anh('trai-o')}" alt=""><div id="tTrung"></div></div><button class="do" id="tLen"><img src="${V.anh('may-len')}" alt=""><span></span></button>`;
  function do_() {
    cao = cuon.clientHeight; const w = cuon.clientWidth; W = Math.max(w, Math.min(cao * NGANG, 1400)); H = Math.max(cao, W / NGANG); bai.style.width = W + 'px'; bai.style.backgroundSize = `${H * NGANG}px ${H}px`;
    for (const [k, id] of [['nha', 'tNha'], ['mang', 'tMang'], ['o', 'tO'], ['len', 'tLen']]) { const [x, y, r] = o[k], e = $(id).style, rong = r * H * NGANG; e.width = rong + 'px'; e.left = toaX(x) - rong / 2 + 'px'; e.bottom = cao - toaY(y) + 'px'; e.zIndex = Math.round(y * 1000); }
  }
  const nga = (a, b) => a + Math.random() * (b - a);
  function chon(v, now) { // nghĩ xem làm gì tiếp: đi dạo, gặm cỏ, đứng, nằm
    const r = Math.random(); if (r < .5) { v.viec = 'di'; v.tx = nga(.2, .8); v.ty = nga(.6, .93); } else { v.viec = r < .75 ? 'gam' : r < .9 ? 'dung' : 'nam'; v.het = now + nga(2500, v.viec === 'nam' ? 12000 : 6000); }
  }
  function dongBo() { // số con trên bãi khớp với số con trong vườn
    const n = S().nuoi.length; while (ds.length > n) ds.pop().el.remove();
    while (ds.length < n) { const b = document.createElement('button'), i = ds.length; b.className = 'vat'; b.innerHTML = '<span class="con"></span><span class="bong"></span>'; b.onclick = () => cham(i); bai.append(b); ds.push({ el: b, h: b.firstChild, b: b.lastChild, x: nga(.25, .8), y: nga(.62, .92), viec: 'dung', het: 0, qd: 0, trai: Math.random() < .5 }); }
  }
  function khung(t) {
    if (!mo_) return; requestAnimationFrame(khung); const dt = Math.min(.1, (t - truoc) / 1000); if (dt < .03) return; truoc = t; const now = Date.now();
    ds.forEach((v, i) => {
      const a = S().nuoi[i]; if (!a) return; const l = kieu(a, now), cn = L.trangThai(a, now) === 'con', c = (cn ? (L.NUOI[a.l].con ? .3 : CO[a.l] * .62) : CO[a.l]); let k = 0;
      if (v.viec === 'di' || v.viec === 'toi') { const dx = v.tx - v.x, dy = v.ty - v.y, d = Math.hypot(dx, dy * .6), b = (v.viec === 'toi' ? .15 : .035 + c * .03) * dt * tyle(v.y); if (d <= b) { if (v.viec === 'toi') { v.viec = 'an'; v.het = now + 4500; v.trai = v.x > o.mang[0]; } else chon(v, now); } else { v.x += dx / d * b; v.y += dy / d * b; if (Math.abs(dx) > .004) v.trai = dx < 0; v.qd += b / tyle(v.y); k = 1 + Math.floor(v.qd / (c * .115) * 6) % 6; } }
      else { if (now > v.het) chon(v, now); k = v.viec === 'nam' ? 9 : v.viec === 'gam' || v.viec === 'an' ? 7 + Math.floor(now / 330) % 2 : 0; }
      const r = Math.max(46, c * .2 * H * NGANG * tyle(v.y)), st = v.el.style; st.width = r + 'px'; st.transform = `translate(${toaX(v.x) - r / 2}px,${toaY(v.y) - r * .8}px)`; st.zIndex = Math.round(v.y * 1000);
      if (v.k !== k) { v.k = k; v.h.style.backgroundPositionX = k * 100 / 9 + '%'; } if (v.l !== l) { v.l = l; v.h.style.backgroundImage = `url('${V.anh('nuoi-' + l)}')`; } if (v.lat !== v.trai) { v.lat = v.trai; v.h.style.transform = v.trai ? 'scaleX(-1)' : ''; }
    });
  }
  const monCho = a => { const m = Object.keys(L.NUOI[a.l].an); return m.find(k => L.co(S(), k) >= L.NUOI[a.l].an[k]) || m[0]; };
  const chu = (a, now) => { const n = L.NUOI[a.l], t = L.trangThai(a, now); return t === 'con' ? `Còn nhỏ, lớn sau ${dongho(a.lon - now)}` : t === 'doi' ? 'Đang đói, cho ăn để có ' + L.SP[n.sp].ten.toLowerCase() : t === 'san' ? 'Đã có ' + L.SP[n.sp].ten.toLowerCase() : `Có ${L.SP[n.sp].ten.toLowerCase()} sau ${dongho(a.t1 - now)}`; };
  function ve(now) {
    const s = S(); $('bTrai').classList.toggle('moi', s.nuoi.some(a => L.trangThai(a, now) === 'san')); const c = $('theTT'), i = c && +c.dataset.i; if (c && s.nuoi[i]) { const t = chu(s.nuoi[i], now); if (c.textContent !== t) c.textContent = t; }
    if (!mo_) return; dongBo(); if (cuon.clientHeight !== cao) do_();
    ds.forEach((v, i) => { const a = s.nuoi[i], n = L.NUOI[a.l], t = L.trangThai(a, now), m = t === 'san' ? n.cach === 'nhat' ? '' : n.sp : t === 'doi' ? monCho(a) : '', k = t + m + a.ten; if (v.kb === k) return; v.kb = k; v.b.className = 'bong' + (t === 'san' ? ' san' : ''); v.b.innerHTML = m ? hinh(m) : ''; v.el.setAttribute('aria-label', `${a.ten}, ${n.ten.toLowerCase()}: ${chu(a, now)}`); });
    const tr = s.nuoi.map((a, i) => L.NUOI[a.l].cach === 'nhat' && L.trangThai(a, now) === 'san' ? `<button data-t="${i}" aria-label="Nhặt trứng của ${a.ten}"><img src="${V.anh('vat-qua' + a.l)}" alt=""></button>` : '').join(''); if ($('tTrung').cu !== tr) { $('tTrung').cu = tr; $('tTrung').innerHTML = tr; }
    const q = s.may.len, m = L.MAY.len, x = q.filter(j => j.t1 <= now), d = q.find(j => j.t1 > now), h = s.lv < m.lv ? `Cấp ${m.lv}` : x.length ? hinh(x[0].m) + 'Xong' : d ? hinh(d.m) + dongho(d.t1 - now) : m.ten; if ($('tLen').cu !== h) { $('tLen').cu = h; $('tLen').lastChild.innerHTML = h; $('tLen').setAttribute('aria-label', m.ten); }
    const an = [...new Set(Object.values(L.NUOI).filter(n => L.dem1(s, n.id) || (!s.nuoi.length && n.lv <= s.lv + 6)).flatMap(n => Object.keys(n.an)))], doi = s.nuoi.filter(a => L.trangThai(a, now) === 'doi'), kh = an.map(k => `<button data-an="${k}" class="${doi.some(a => L.NUOI[a.l].an[k]) && L.co(s, k) ? 'can' : ''}"><b>${L.vat(k).ten}</b>${hinh(k)}<small>có ${so(L.co(s, k))}</small></button>`).join('');
    const t = !s.nuoi.length ? 'Chuồng còn trống. Bấm Mua vật nuôi để đón con đầu tiên.' : doi.length ? `${doi.length} con đang đói. Chạm món ăn hoặc kéo thả lên bãi cỏ.` : 'Các con đều đã no.'; if (khayCu !== kh + t) { khayCu = kh + t; const x0 = $('tAn').scrollLeft; $('tAn').innerHTML = kh; $('tAn').scrollLeft = x0; $('tLoi').textContent = t; }
  }

  // ---- Cho ăn
  function choAn(k, i) {
    const r = L.choAn(S(), k, Date.now(), i); if (loi(r.loi)) return false; const v = ds[r.i], n = L.NUOI[r.a.l]; A.keu('an'); bao(`${r.a.ten} ăn ${r.sl} ${L.vat(k).ten.toLowerCase()}, có ${L.SP[n.sp].ten.toLowerCase()} sau ${dongho(n.t * 1000)}`);
    if (v) { v.viec = 'toi'; const ben = v.x < o.mang[0] ? -1 : 1; v.tx = o.mang[0] + ben * nga(.075, .1); v.ty = o.mang[1] + nga(.0, .05); if (mo_) bay($('tMang'), '-' + r.sl + hinh(k)); } xong(); return true;
  }
  let keo = null, boClick = false; const khay = $('tAn');
  khay.addEventListener('pointerdown', e => { const b = e.target.closest('[data-an]'); boClick = false; if (b && !e.button) keo = { k: b.dataset.an, x: e.clientX, y: e.clientY, el: null }; });
  addEventListener('pointermove', e => { if (!keo) return; if (!keo.el) { const dy = keo.y - e.clientY; if (dy < 12 || dy < Math.abs(e.clientX - keo.x)) return; keo.el = document.createElement('div'); keo.el.className = 'keoan'; keo.el.innerHTML = hinh(keo.k); document.body.append(keo.el); } keo.el.style.transform = `translate(${e.clientX - 32}px,${e.clientY - 44}px)`; });
  addEventListener('pointerup', e => { if (keo && keo.el) { boClick = true; setTimeout(() => { boClick = false; }, 80); keo.el.remove(); const r = cuon.getBoundingClientRect(); if (e.clientY > r.top && e.clientY < r.bottom) { const v = document.elementFromPoint(e.clientX, e.clientY)?.closest('.vat'), i = v && ds.findIndex(d => d.el === v), a = i >= 0 && S().nuoi[i], dung = a && L.trangThai(a, Date.now()) === 'doi' && L.NUOI[a.l].an[keo.k]; choAn(keo.k, dung ? i : undefined); } } keo = null; });
  addEventListener('pointercancel', () => { if (keo && keo.el) keo.el.remove(); keo = null; });
  khay.addEventListener('click', e => { const b = e.target.closest('[data-an]'); if (b && !boClick) choAn(b.dataset.an); });

  // ---- Lấy sản phẩm
  function lay(i, tot, el) {
    const r = L.layNuoi(S(), i, Date.now(), tot); if (!r) return; A.keu('thu'); bay(el || ds[i].el, `+${r.sl}${hinh(r.sp.id)}`); bao(`${r.a.ten} cho ${r.sl} ${r.sp.ten.toLowerCase()}${r.them ? ', được thêm 1 vì chăm khéo' : ''}`);
    if (r.con) setTimeout(() => { bao(`Chuồng vừa có ${L.NUOI[r.con.l].goi.toLowerCase()} tên ${r.con.ten}`); A.keu('len'); }, 1500); len(r.len); xong();
  }
  function cham(i) {
    const a = S().nuoi[i], n = a && L.NUOI[a.l]; if (!a) return; if (L.trangThai(a, Date.now()) !== 'san') return the(i);
    n.cach === 'nhat' ? lay(i, .5) : n.cach === 'vat' ? vatSua(i) : quet(i);
  }
  $('tTrung').onclick = e => { const b = e.target.closest('[data-t]'); if (b) lay(+b.dataset.t, .5, b); };
  $('tLen').onclick = () => chamMay('len', $('tLen'));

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
  const hopMua = () => { const s = S(); return '<p>Con vật không ốm, không chết. Quên cho ăn thì chúng chỉ ngừng cho sản phẩm.</p>' + Object.values(L.NUOI).map(n => { const c = L.dem1(s, n.id), day = c >= n.max, g = L.giaNuoi(s, n.id); return `<div class="dong">${anhCon(n.id, 0, 'be')}<div>${n.ten} ${c}/${n.max}<small>Ăn ${Object.entries(n.an).map(([k, m]) => m + ' ' + L.vat(k).ten.toLowerCase()).join(' hoặc ')}</small><small>Cho ${L.SP[n.sp].ten.toLowerCase()} sau ${dongho(n.t * 1000)}, bán ${L.SP[n.sp].ban} xu</small></div><button class="nutc" data-mua="${n.id}" ${day || s.lv < n.lv || s.xu < g ? 'disabled' : ''}>${s.lv < n.lv ? 'Cấp ' + n.lv : day ? 'Đã đủ' : so(g) + ' xu'}</button></div>`; }).join(''); };
  $('bMua').onclick = () => mo('Mua vật nuôi', hopMua);
  function bam(b) { // nút trong hộp thoại thuộc khu này; trả về true nếu đã xử lý
    const d = b.dataset;
    if (d.mua) { if (!loi(L.muaNuoi(S(), d.mua))) { A.keu('xu'); const a = S().nuoi.at(-1); bao(`${a.ten} đã về chuồng`); } xong(); return true; }
    if (d.vuot) { const r = L.vuotVe(S(), +d.vuot, Date.now()); if (r.cho) bao('Vuốt ve lại sau ' + dongho(r.cho)); else { A.keu('trong'); bao(r.a.ten + ' thân với bạn hơn'); } if (r.len) len(r.len); xong(); if (!$('hop').hidden && $('theTT')) the(+d.vuot); return true; }
    if (d.choan) { if (choAn(d.choan, +d.i)) dong(); return true; }
    if (d.ten) { if (!loi(L.datTen(S(), +d.ten, $('oTen').value))) { A.keu('nut'); bao('Đã đặt tên ' + S().nuoi[+d.ten].ten); xong(); the(+d.ten); } return true; }
  }
  function mo2(b) {
    mo_ = b; document.body.classList.toggle('o-trai', b); $('trai').hidden = !b; if (!b) return; cao = 0; khayCu = ''; do_(); ve(Date.now()); cuon.scrollLeft = (W - cuon.clientWidth) / 2; truoc = 0; requestAnimationFrame(khung);
  }
  $('bTrai').onclick = () => { A.keu('nut'); mo2(true); }; $('bVe').onclick = () => { A.keu('nut'); mo2(false); $('bTrai').focus({ preventScroll: true }); }; $('bKho2').onclick = () => $('bKho').onclick(); $('bViec').onclick = () => $('nv').onclick(true); addEventListener('resize', () => { if (mo_) do_(); });
  return { ve, bam, anhCon, dangMo: () => mo_ };
};
