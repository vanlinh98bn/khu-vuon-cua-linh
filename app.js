{
  const $ = i => document.getElementById(i), KHOA = 'vuon-ca-voi-1', { hinh } = V;
  const so = n => n.toLocaleString('vi-VN');
  const dongho = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return s < 60 ? s + ' giây' : Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const ngay = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const hep = matchMedia('(max-width:860px)');
  for (const b of document.querySelectorAll('[data-h]')) b.insertAdjacentHTML('afterbegin', hinh(b.dataset.h));
  // Trỏ chuột thành cái liềm khi rê lên cây chín
  document.documentElement.style.setProperty('--liem', `url("${V.anh('contro-liem')}") 14 46, pointer`);

  // ---- Lưu
  let S, chon = 'dau', hopMo = null, luuDuoc = true;
  function doc() {
    try { const t = localStorage.getItem(KHOA); if (t) { let s = null; try { s = L.sua(JSON.parse(t), Date.now()); } catch (e) {} if (s) return s; localStorage.setItem(KHOA + '-hong', t); } } catch (e) { luuDuoc = false; }
    return null;
  }
  function luu() { try { localStorage.setItem(KHOA, JSON.stringify(S)); luuDuoc = true; } catch (e) { luuDuoc = false; } }
  try { const c = JSON.parse(localStorage.getItem(KHOA + '-cai')); if (c) { A.tt.tieng = c.tieng !== false; A.tt.nhac = c.nhac !== false; } } catch (e) {}
  const cu = doc(); S = cu || L.moi(Date.now());

  // ---- Báo
  let henBao;
  function bao(t) { $('bao').textContent = t; $('bao').classList.add('hien'); clearTimeout(henBao); henBao = setTimeout(() => $('bao').classList.remove('hien'), 2200); }
  function loi(t) { if (t) { A.keu('loi'); bao(t); } return !!t; }
  function bay(el, html) {
    const r = el.getBoundingClientRect(), b = document.createElement('div'); b.className = 'bay'; b.innerHTML = html;
    b.style.left = r.left + r.width / 2 - 28 + 'px'; b.style.top = r.top + r.height * .25 + 'px'; document.body.append(b); setTimeout(() => b.remove(), 1000);
  }
  // Liềm vung qua gốc cây, vài mẩu lá bay ra
  function gat(el, tre) {
    const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const g = document.createElement('div'); g.className = 'gat'; g.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height * .6}px;--c:${r.width * .78}px;--t:${tre}ms`;
    g.innerHTML = hinh('liem') + Array.from({ length: 7 }, (_, i) => `<i style="--x:${Math.round((Math.random() - .5) * r.width * 1.1)}px;--y:${-Math.round(20 + Math.random() * r.height * .35)}px;--g:${Math.round(Math.random() * 500 - 250)}deg;background:${['#7fb04a', '#4c8f33', '#d9b04a'][i % 3]}"></i>`).join('');
    document.body.append(g); setTimeout(() => g.remove(), 800 + tre);
  }
  // ---- Chim công giao hàng. Dùng animate() nên vẫn chạy khi Windows tắt hiệu ứng hoạt họa
  let xuCho = 0; const dangGiao = new Set(); { const i = new Image(); i.src = V.anh('cong'); }
  function bayTheo(el, ds, ms, kieu) { // bay mượt qua các điểm [x, y], thân nghiêng theo hướng bay
    const p = (t) => { const n = ds.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, d = k => ds[Math.max(0, Math.min(n, k))], c = j => .5 * (2 * d(i)[j] + (d(i + 1)[j] - d(i - 1)[j]) * u + (2 * d(i - 1)[j] - 5 * d(i)[j] + 4 * d(i + 1)[j] - d(i + 2)[j]) * u * u + (3 * d(i)[j] - d(i - 1)[j] - 3 * d(i + 1)[j] + d(i + 2)[j]) * u * u * u); return [c(0), c(1)]; };
    const k = Array.from({ length: 25 }, (_, i) => { const t = i / 24, a = p(t), b = p(Math.min(1, t + .02)), c = p(Math.max(0, t - .02)), g = Math.max(-16, Math.min(16, Math.atan2(b[1] - c[1], Math.abs(b[0] - c[0]) + 1) * 40)); return { transform: `translate(${a[0]}px,${a[1]}px) rotate(${g}deg)` }; });
    return el.animate(k, { duration: ms, easing: kieu || 'linear', fill: 'forwards' }).finished;
  }
  async function chimGiao(i, r, el) {
    const W = innerWidth, H = innerHeight, w = Math.min(330, W * .56), h = w * .7, o = el.closest('.phieu').getBoundingClientRect(), x0 = Math.max(4, Math.min(W - 40, o.left + o.width / 2)), y0 = o.top + o.height * .4;
    const c = document.createElement('div'); c.className = 'chim'; c.style.width = w + 'px'; c.innerHTML = `<div class="mang"></div><div class="minh" style="background-image:url('${V.anh('cong')}')"></div>`; document.body.append(c);
    const mang = c.firstChild, canh = c.lastChild.animate([{ backgroundPositionX: '0%' }, { backgroundPositionX: 800 / 7 + '%' }], { duration: 620, iterations: Infinity, easing: 'steps(8)' });
    const den = (x, y) => [x - w * .72, y - h * .92]; // chân chim ở khoảng 72% ngang
    xuCho += r.d.xu; dangGiao.add(i);
    try {
      c.style.transform = 'translate(-999px,0)'; await bayTheo(c, [den(-w * .4, H * .5), den(x0 * .45, H * .42), den(x0, y0 + 30)], 850, 'ease-out');
      mang.innerHTML = hinh('gio'); A.keu('trong');
      await bayTheo(c, [den(x0, y0 + 30), den(x0 + (W - x0) * .35, H * .5), den(W * .82, H * .4), den(W + w * 1.1, H * .16)], 1700, 'ease-in');
      mang.innerHTML = hinh('tuixu'); await new Promise(t => setTimeout(t, 350));
      const q = $('xu').getBoundingClientRect(), qx = q.left + q.width / 2, qy = q.bottom + h * .55;
      await bayTheo(c, [den(-w * .4, H * .28), den(W * .3, H * .52), den(W * .65, H * .42), den(qx, qy)], 1900, 'ease-in-out');
      mang.innerHTML = ''; const m = Math.min(12, 5 + Math.floor(Math.log2(r.d.xu + 1)));
      for (let j = 0; j < m; j++) { const e = document.createElement('div'); e.className = 'dongxu'; e.innerHTML = hinh('xu'); document.body.append(e); const dx = (Math.random() - .5) * 90, y = qy - h * .1; e.animate([{ transform: `translate(${qx - 13}px,${y}px) scale(.7)`, opacity: 1 }, { transform: `translate(${qx - 13 + dx}px,${y + 14 + Math.random() * 26}px) scale(1)`, opacity: 1, offset: .35 }, { transform: `translate(${q.left}px,${q.top}px) scale(.8)`, opacity: 1 }], { duration: 620 + j * 45, easing: 'ease-in-out', fill: 'forwards' }).finished.finally(() => e.remove()); }
      tra(); await bayTheo(c, [den(qx, qy), den(qx + w * .3, qy - 10), den(W + w * 1.1, H * .1)], 800, 'ease-in');
    } catch (e) {} finally { tra(); canh.cancel(); c.remove(); }
    function tra() { if (!dangGiao.has(i)) return; dangGiao.delete(i); xuCho = Math.max(0, xuCho - r.d.xu); A.keu('xu'); bao(`${L.KHACH[r.d.k]} trả ${so(r.d.xu)} xu`); $('xu').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 420, delay: 500 }); len(r.len); ve(); }
  }
  // Chỉ ghi DOM khi nội dung đổi
  const nhoH = new Map();
  function ghi(id, h) { if (nhoH.get(id) !== h) { nhoH.set(id, h); $(id).innerHTML = h; } }

  // ---- Vườn
  const chauEl = [], mayEl = {}, HANGMAY = Object.keys(L.MAY).filter(k => !L.MAY[k].trai); // mỗi tầng kệ có một xưởng ở ngoài cùng bên phải
  for (const k of HANGMAY) {
    const b = document.createElement('button'); b.className = 'may'; b.dataset.may = k; b.innerHTML = `<img src="${V.anh('may-' + k)}" alt="" draggable="false"><div></div>`;
    b.onclick = () => chamMay(k); $('vuon').append(b); mayEl[k] = { b, them: b.lastChild };
  }
  // Ba xưởng đầu luôn hiện, sau đó chỉ hiện xưởng đã mở và một xưởng sắp mở
  const mayHien = () => HANGMAY.filter((k, i) => i < 3 || S.lv >= L.MAY[HANGMAY[i - 1]].lv);
  function veMay(now) {
    for (const k of mayHien()) {
      const e = mayEl[k], m = L.MAY[k], q = S.may[k], khoa = S.lv < m.lv, xong = q.filter(j => j.t1 <= now), dang = q.find(j => j.t1 > now);
      const c = [khoa, xong.map(j => j.m), dang && dang.m, q.length].join('|');
      if (e.k !== c) {
        e.k = c; e.b.className = 'may' + (khoa ? ' khoa' : '') + (xong.length ? ' xong' : '');
        e.them.innerHTML = khoa ? `<div class="the">Mở ở <b>cấp ${m.lv}</b></div>` : (xong.length ? `<div class="mon">${xong.map(j => hinh(j.m)).join('')}</div>` : dang ? `<div class="mon dang">${hinh(dang.m)}</div>` : '') + (dang ? '<div class="gio"><i></i><b></b></div>' : '');
        e.b.setAttribute('aria-label', m.ten + (khoa ? ', mở ở cấp ' + m.lv : xong.length ? ', có món đã xong' : dang ? ', đang làm ' + L.MON[dang.m].ten : ', đang trống'));
      }
      if (dang) { const g = e.them.querySelector('.gio'), t = dongho(dang.t1 - now), d = L.MON[dang.m].t * 1000; g.firstChild.style.width = Math.min(100, (1 - (dang.t1 - now) / d) * 100) + '%'; if (g.lastChild.textContent !== t) g.lastChild.textContent = t; }
    }
  }
  function veTrang() {
    const { tran, cot, dat } = S.trang.bay, nen = k => `<div class="t-anh" style="background-image:url('${V.anh('trang-' + k)}')"></div>`;
    ghi('tTran', tran ? nen(tran) : ''); $('tTran').className = tran ? 'co ' + tran : ''; ghi('tCot', cot ? nen(cot) + nen(cot) : ''); ghi('tDat', dat ? `<img src="${V.anh('trang-' + dat)}" alt="">` : '');
  }
  const hopChau = () => {
    const n = S.chau.length, het = n >= L.MAXCHAU, cho = !het && S.lv < L.lvChau(S);
    return `<p>Vườn có ${n}/${L.MAXCHAU} chậu. ${het ? 'Các kệ đã kín chỗ.' : cho ? `Chỗ đặt chậu tiếp theo mở ở cấp ${L.lvChau(S)}.` : 'Chậu mua xong đặt luôn lên kệ.'}</p>` + L.CAP.map((c, i) => c && `<div class="dong"><span class="anhchau">${V.tach(i)}</span><div>${c.ten}<small>${i > 1 ? `Cây lớn nhanh hơn ${(i - 1) * 8}%, ${(i - 1) * 12}% cơ hội thu thêm 1` : 'Chậu cơ bản, giá rẻ'}</small></div><button class="nutc" data-chau="${i}" ${het || cho || S.xu < L.giaChau(S, i) ? 'disabled' : ''}>${so(L.giaChau(S, i))} xu</button></div>`).join('') + '<p style="margin-top:12px">Muốn đổi chậu đang có sang loại đẹp hơn: chọn Nâng chậu ở thanh dưới rồi chạm vào chậu.</p>';
  };
  let choTrang = 'tran';
  const xemTrang = d => d.cho === 'gio' ? `<span class="khung gio ${d.id}">${'<i></i>'.repeat(9)}</span>` : `<span class="khung ${d.cho}" style="background-image:url('${V.anh(d.cho === 'nen' ? 'troi-' + d.id.slice(4) : d.cho === 'ke' ? d.id : 'trang-' + d.id)}')"></span>`;
  const hopTrang = () => `<div class="muc">${Object.entries(L.CHO).map(([c, ten]) => `<button data-cho="${c}" class="${c === choTrang ? 'chon' : ''}" aria-pressed="${c === choTrang}">${ten}</button>`).join('')}<button data-tiem="1">Tiệm chậu</button></div><p>Mua một lần, dùng mãi. Mỗi chỗ bày một món, bấm lại để cất.${choTrang === 'nen' ? ' Không bày nền nào thì trời đổi theo cấp.' : ''}</p><div class="luoi trang c-${choTrang}">${Object.values(L.TRANG).filter(d => d.cho === choTrang).map(d => { const co = S.trang.co.includes(d.id), bay = S.trang.bay[choTrang] === d.id, khoa = !co && S.lv < d.lv; return `<button class="o${bay ? ' bay-ra' : ''}" data-trang="${d.id}" aria-pressed="${bay}" ${khoa ? 'disabled' : ''}>${xemTrang(d)}${d.ten}<small>${bay ? 'Đang bày' : co ? 'Đã mua' : khoa ? 'Mở ở cấp ' + d.lv : so(d.gia) + ' xu'}</small></button>`; }).join('')}</div>`;
  // Cánh hoa, tuyết, đom đóm: vài phần tử nhẹ, dùng animate() nên chạy cả khi Windows tắt hiệu ứng
  function thaGio() {
    const k = S.trang.bay.gio; if (!k || document.hidden || !$('hop').hidden || $('tGio').childElementCount > 15) return;
    const e = document.createElement('i'), W = innerWidth, H = innerHeight, x = Math.random() * W * 1.15 - W * .05, g = Math.random() * 360, c = .7 + Math.random() * .7; e.className = k; $('tGio').append(e);
    const kf = k === 'domdom' ? (() => { const y = H * (.2 + Math.random() * .6), p = () => `translate(${x + (Math.random() - .5) * 190}px,${y + (Math.random() - .5) * 150}px) scale(${c})`; return [0, 1, 0, 1, .25, 0].map(o => ({ transform: p(), opacity: o, easing: 'ease-in-out' })); })()
      : [0, .25, .5, .75, 1].map((t, i) => ({ transform: `translate(${x - W * (k === 'tuyet' ? .05 : .2) * t + (i % 2 ? 26 : -14)}px,${-20 + (H + 40) * t}px) rotate(${g + t * 420}deg) rotateX(${t * 640}deg) scale(${c})`, opacity: k === 'tuyet' ? .85 : 1, easing: 'ease-in-out' }));
    e.animate(kf, { duration: (k === 'domdom' ? 7000 : 8500) + Math.random() * 4500 }).finished.finally(() => e.remove());
  }
  setInterval(thaGio, 650);
  function layMon(k, el) {
    const r = L.lay(S, k, Date.now()); if (!r) return false;
    A.keu('thu'); if (el) bay(el, r.xong.map(x => x.phan ? '+' + x.phan + hinh('bon') : '+1' + hinh(x.id)).join('')); bao('Đã lấy: ' + r.xong.map(x => x.phan ? x.phan + ' phân bón' : x.ten.toLowerCase()).join(', ')); len(r.len); xong(); return true;
  }
  function chamMay(k, el = mayEl[k].b) {
    if (S.lv < L.MAY[k].lv) return bao(L.MAY[k].ten + ' mở ở cấp ' + L.MAY[k].lv);
    if (!layMon(k, el)) mo(L.MAY[k].ten, now => hopXuong(now, k));
  }
  function veVuon(now) {
    const n = S.chau.length + (S.chau.length < L.MAXCHAU && S.lv >= L.lvChau(S) ? 1 : 0);
    while (chauEl.length < n) {
      const b = document.createElement('button'); b.className = 'chau'; b.dataset.i = chauEl.length;
      b.innerHTML = '<div class="ly"></div><div></div>';
      $('vuon').insertBefore(b, mayEl[HANGMAY[0]].b); chauEl.push({ b, svg: b.firstChild, them: b.lastChild });
    }
    while (chauEl.length > n) chauEl.pop().b.remove();
    const cot = hep.matches ? 4 : 8;
    const hien = mayHien();
    if (veVuon.cu !== n + '|' + cot + '|' + hien.length) {
      veVuon.cu = n + '|' + cot + '|' + hien.length; const o = (b, h, c) => { b.style.gridArea = `${h + 1}/${c + 1}`; };
      chauEl.forEach((e, i) => o(e.b, Math.floor(i / cot), i % cot)); HANGMAY.forEach((k, i) => { mayEl[k].b.hidden = !hien.includes(k); o(mayEl[k].b, i, cot); });
    }
    ghi('ke', `<div><img src="${V.anh(S.trang.bay.ke || 'ke')}" alt=""></div>`.repeat(Math.max(hien.length, Math.ceil(n / cot))));
    veMay(now); veTrang();
    chauEl.forEach((e, i) => {
      const p = S.chau[i];
      if (!p) {
        const k = 'mua' + i;
        if (e.k !== k) { e.k = k; e.b.className = 'chau mua'; e.svg.innerHTML = V.tach(1); e.them.innerHTML = `<div class="the">Mua chậu<br><b>từ ${so(L.giaChau(S))} xu</b></div>`; e.b.removeAttribute('aria-label'); }
        return;
      }
      const f = L.pha(p, now), k = p.c + '|' + f + '|' + p.cap + '|' + p.sau + '|' + p.can;
      if (e.k !== k) {
        e.k = k; e.b.className = 'chau' + (f === 3 ? ' chin' : '');
        e.svg.innerHTML = V.tach(p.cap) + (p.c ? V.cay(p.c, f) : '');
        e.them.innerHTML = (p.c && f < 3 ? '<div class="gio"><i></i><b></b></div>' : '') + (p.sau ? `<div class="sau">${hinh(V.hinhSau[p.sau])}</div>` : '') + (p.can ? `<div class="canh">${hinh(L.CHAM[p.can].hinh)}</div>` : '');
        e.b.setAttribute('aria-label', `Chậu ${i + 1}: ` + (p.c ? L.CAY[p.c].ten + (f === 3 ? ', chín rồi' : ', đang lớn') + (p.sau ? ', có ' + L.SAU[p.sau].toLowerCase() : '') + (p.can ? ', ' + L.CHAM[p.can].ten.toLowerCase() : '') : 'trống'));
      }
      if (p.c && f < 3) { const g = e.them.firstChild, t = dongho(p.t1 - now); g.firstChild.style.width = (now - p.t0) / (p.t1 - p.t0) * 100 + '%'; if (g.lastChild.textContent !== t) g.lastChild.textContent = t; }
    });
  }

  function cham(i, keo) {
    const now = Date.now(), p = S.chau[i], el = chauEl[i].b;
    if (!p) { if (!keo) mo('Tiệm chậu', hopChau); return; }
    if (p.sau) { const r = L.bat(S, i); A.keu('bat'); bay(el, `+${r.xu}${hinh('xu')}+1${hinh(r.id)}${r.b ? hinh('bon') : ''}`); len(r.len); return xong(); }
    if (L.chin(p, now)) { const r = L.thu(S, i, now); A.keu('thu'); gat(el, 0); bay(el, `+${r.n}${hinh(r.c.id)}`); len(r.len); return xong(); }
    if (p.can) { const r = L.chamCay(S, i, now); if (r) { A.keu(r.k === 'tuoi' ? 'tuoi' : r.k === 'tia' ? 'xen' : 'trong'); lamCham(el, r.k); bay(el, `bớt ${dongho(r.bot)}`); len(r.len); return xong(); } }
    if (keo && (p.c || !L.CAY[chon])) return;
    if (chon === 'nang') { if (!loi(L.nang(S, i))) { A.keu('len'); bao('Đã nâng thành ' + L.CAP[p.cap].ten.toLowerCase() + ': cây lớn nhanh hơn'); } return xong(); }
    if (p.c) { if (chon === 'bon') { if (!loi(L.bon(S, i, now))) A.keu('thu'); return xong(); } return bao(L.CAY[p.c].ten + ' chín sau ' + dongho(p.t1 - now)); }
    if (chon === 'bon') return bao('Chọn một loại hạt để trồng vào chậu này');
    if (!loi(L.trong(S, i, chon, now))) { A.keu('trong'); raiHat(el); }
    xong();
  }
  // Chuột: giữ và rê qua nhiều chậu. Cảm ứng và bàn phím: dùng click để còn cuộn được.
  let daCham = null, boClick = false;
  const chauCua = e => e.target.closest('.chau');
  $('vuon').addEventListener('pointerdown', e => { boClick = false; const b = chauCua(e); if (e.pointerType !== 'mouse' || e.button || !b) return; boClick = true; daCham = new Set([b]); A.mo(); cham(+b.dataset.i); });
  $('vuon').addEventListener('pointerover', e => { const b = chauCua(e); if (!daCham || !b || daCham.has(b)) return; daCham.add(b); cham(+b.dataset.i, true); });
  // Dụng cụ chăm cây làm việc trên chậu: bình nghiêng rót nước, kéo cắt lá, xẻng xới đất
  function lamCham(el, k) {
    const r = el.getBoundingClientRect(), c = Math.min(76, r.width * .62), x = r.left + r.width * (k === 'tuoi' ? .02 : .2), y = r.top + r.height * (k === 'vun' ? .42 : .2), e = document.createElement('div'); e.className = 'dungcu'; e.style.width = c + 'px'; e.innerHTML = hinh(L.CHAM[k].hinh); document.body.append(e);
    const q = g => `translate(${x}px,${y}px) rotate(${g}deg)`, kf = k === 'tuoi' ? [q(-14), q(16), q(16), q(-6)] : k === 'tia' ? [q(-12), q(10), q(-12), q(10)] : [q(20), q(-14), q(14), q(-8)];
    e.animate(kf.map((t, i) => ({ transform: t, opacity: i === 3 ? 0 : 1 })), { duration: 760, easing: 'ease-in-out' }).finished.finally(() => e.remove());
    const [mau, n] = k === 'tuoi' ? [['#bfe0ee', '#8fc4dc', '#e6f4fa'], 14] : k === 'tia' ? [['#5f8a35', '#7ba84a', '#4b7a2c'], 8] : [['#6d4a30', '#4a2f1c', '#8a6242'], 10];
    for (let j = 0; j < n; j++) { const h = document.createElement('i'); h.className = 'hatroi ' + k; h.style.background = mau[j % 3]; document.body.append(h); const X = r.left + r.width * (k === 'tuoi' ? .56 + Math.random() * .2 : .3 + Math.random() * .4), Y = r.top + r.height * (k === 'vun' ? .66 : .36), g = Math.random() * 360; h.animate([{ transform: `translate(${X}px,${Y}px) rotate(${k === 'tuoi' ? 0 : g}deg)`, opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${X + (Math.random() - .5) * (k === 'tuoi' ? 10 : 50)}px,${Y + (k === 'vun' ? -24 + Math.random() * 40 : r.height * .32)}px) rotate(${k === 'tuoi' ? 0 : g + 200}deg)`, opacity: 0 }], { duration: 420, delay: 130 + j * 26, easing: 'ease-in', fill: 'backwards' }).finished.finally(() => h.remove()); }
  }
  // Vài hạt giống rơi từ tay xuống chậu
  function raiHat(el) {
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .67;
    for (let j = 0; j < 9; j++) {
      const e = document.createElement('i'); e.className = 'hatroi'; e.style.background = ['#7a4f2a', '#b98a4a', '#5a3a20', '#d9b878'][j % 4]; document.body.append(e);
      const a = x + (Math.random() - .5) * r.width * .3, b = x + (Math.random() - .5) * r.width * .5, g = Math.random() * 360;
      e.animate([{ transform: `translate(${a}px,${y - r.height * .45}px) rotate(${g}deg)`, opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${b}px,${y}px) rotate(${g + 200}deg)`, opacity: 1, offset: .75, easing: 'ease-out' }, { transform: `translate(${b + (Math.random() - .5) * 8}px,${y - 5}px) rotate(${g + 260}deg)`, opacity: 0 }], { duration: 420 + Math.random() * 220, delay: j * 16, easing: 'ease-in', fill: 'both' }).finished.finally(() => e.remove());
    }
  }
  // Cảm ứng: chạm là một chậu; vuốt ngang từ một chậu thì rải hạt (hoặc gặt) qua mọi chậu ngón tay đi qua; vuốt dọc vẫn cuộn vườn
  let vuot = null;
  $('vuon').addEventListener('touchstart', e => { const t = e.touches[0], b = chauCua(e); vuot = e.touches.length === 1 && b ? { x: t.clientX, y: t.clientY, b, da: null } : null; }, { passive: true });
  $('vuon').addEventListener('touchmove', e => {
    if (!vuot) return; const t = e.touches[0], dx = Math.abs(t.clientX - vuot.x), dy = Math.abs(t.clientY - vuot.y);
    if (!vuot.da) { if (dy > 9 && dy > dx) { vuot = null; return; } if (dx < 9) return; vuot.da = new Set(); }
    if (e.cancelable) e.preventDefault();
    for (const b of [vuot.b, document.elementFromPoint(t.clientX, t.clientY)?.closest('.chau')]) if (b && !vuot.da.has(b)) { vuot.da.add(b); if (S.chau[+b.dataset.i]) cham(+b.dataset.i, true); }
  }, { passive: false });
  for (const k of ['touchend', 'touchcancel']) $('vuon').addEventListener(k, e => { if (vuot && vuot.da && e.cancelable) e.preventDefault(); vuot = null; });
  addEventListener('pointerup', () => { daCham = null; }); addEventListener('blur', () => { daCham = null; });
  $('vuon').addEventListener('click', e => { const b = chauCua(e); if (b && !(boClick && e.detail)) cham(+b.dataset.i); boClick = false; });

  // ---- Các vùng còn lại
  let loc = '';
  const LOAI = [['', 'Tất cả'], ['hạt', 'Hạt'], ['hoa', 'Hoa'], ['quả', 'Quả'], ['rau', 'Rau'], ['củ', 'Củ']];
  $('loc').innerHTML = LOAI.map(([k, t]) => `<option value="${k}">${t}</option>`).join(''); $('loc').onchange = () => { loc = $('loc').value; A.keu('nut'); veHat(); $('hat').scrollLeft = 0; };
  function veHat() {
    const nut = (id, ten, phu, lop = '', goi = ten) => `<button data-c="${id}" class="${lop}${chon === id ? ' chon' : ''}" aria-pressed="${chon === id}" title="${goi}"><b>${ten}</b>${hinh(id)}<small>${phu}</small></button>`;
    const tiep = Object.values(L.CAY).find(c => c.lv > S.lv);
    ghi('hat', nut('bon', 'Phân bón', 'có ' + so(S.bon), 'dc', 'Làm cây chín ngay') + nut('nang', 'Nâng chậu', 'từ 60', 'dc', 'Chậu đẹp hơn, cây lớn nhanh hơn')
      + L.moCay(S).reverse().filter(c => !loc || c.loai === loc).map(c => nut(c.id, c.ten, c.hat ? c.hat + ' xu' : '0 xu', '', `${c.ten}: lớn trong ${dongho(c.t * 1000)}, bán ${c.ban} xu`)).join('')
      + (tiep ? `<button disabled><b>${tiep.ten}</b>${hinh(tiep.id)}<small>cấp ${tiep.lv}</small></button>` : ''));
  }
  function veKhach() {
    ghi('khach', S.don.map((d, i) => dangGiao.has(i) ? '<article class="phieu cho">Chim công đang giao hàng</article>' : d.cho ? '<article class="phieu cho">Đang chờ đơn mới</article>'
      : `<article class="phieu"><h3>${L.KHACH[d.k]}</h3><div class="can">${Object.entries(d.can).map(([k, n]) => `<span class="${L.co(S, k) >= n ? 'du' : ''}" data-v="${k}">${hinh(k)}<i>${L.vat(k).ten}</i>${Math.min(L.co(S, k), n)}/${n}</span>`).join('')}</div><div class="nut"><button class="giao ${L.duDon(S, d) ? 'du' : ''}" data-g="${i}">Giao<span>+${so(d.xu)}${hinh('xu')}${d.bon ? hinh('bon') : ''}</span></button><button data-b="${i}" aria-label="Bỏ đơn của ${L.KHACH[d.k]}">Bỏ</button></div></article>`).join(''));
  }
  function veDau(now) {
    const can = L.xpCan(S.lv), nen = S.trang.bay.nen, v = nen ? +nen.slice(4) : L.vung(S.lv), m = L.nhiemVu(S);
    ghi('lv', `<small>Cấp</small>${S.lv}`); $('xp').style.width = S.xp / can * 100 + '%'; ghi('xpSo', so(S.xp) + '/' + so(can));
    ghi('xu', hinh('xu') + so(Math.max(0, S.xu - xuCho))); ghi('bon', hinh('bon') + so(S.bon)); ghi('vung', L.VUNG[v]); if ($('troi').dataset.v !== String(v)) { $('troi').dataset.v = v; $('troi').style.backgroundImage = `url(${V.anh('troi-' + v)})`; }
    $('nv').className = m.xong ? 'xong' : L.viecNgay(S).some(v => v.xong && !v.nhan) ? 'moi' : ''; $('bViec').classList.toggle('moi', m.xong || L.viecNgay(S).some(v => v.xong && !v.nhan));
    ghi('nv', `<small>Việc cần làm<span>Hôm nay ${L.viecNgay(S).filter(v => v.nhan).length}/3</span></small><b>${m.ten}<em>${m.xong ? 'Nhận ' + so(m.xu) + ' xu' : so(m.v) + '/' + so(m.n)}</em></b>`);
    $('bXuong').classList.toggle('moi', Object.values(S.may).some(q => q.some(j => j.t1 <= now)));
  }
  function ve() { const now = Date.now(); veVuon(now); veKhach(); veHat(); veDau(now); T.ve(now); if (hopMo) hopMo(now); }
  function xong() { luu(); ve(); V.taiTruoc([...new Set([chon, ...S.chau.map(p => p.c), ...L.moCay(S).slice(-5).map(c => c.id)])].filter(k => L.CAY[k])); /* 100 loại: chỉ tải trước cây sắp thấy */ }

  $('hat').onclick = e => {
    const b = e.target.closest('[data-c]'); if (!b) return; chon = b.dataset.c; A.keu('nut');
    if (chon === 'nang') bao('Chạm vào chậu muốn nâng cấp'); if (chon === 'bon') bao('Chạm vào cây đang lớn để chín ngay');
    const x = $('hat').scrollLeft; veHat(); $('hat').scrollLeft = x; $('hat').querySelector('.chon').focus({ preventScroll: true });
  };
  $('khach').onclick = e => {
    const g = e.target.closest('[data-g]'), b = e.target.closest('[data-b]'), v = e.target.closest('[data-v]'), now = Date.now();
    if (g) {
      const i = +g.dataset.g, r = L.giao(S, i, now);
      if (!r) return loi('Còn thiếu ' + Object.entries(S.don[i].can).filter(([k, n]) => L.co(S, k) < n).map(([k, n]) => n - L.co(S, k) + ' ' + L.vat(k).ten.toLowerCase()).join(', '));
      bao('Chim công đang mang hàng đến ' + L.KHACH[r.d.k]); chimGiao(i, r, g); xong();
    } else if (b) { L.tuChoi(S, +b.dataset.b, now); xong(); }
    else if (v) { const c = L.vat(v.dataset.v); if (c.nuoi) return bao(c.ten + ': lấy ở chuồng trại, từ ' + L.NUOI[c.nuoi].ten.toLowerCase()); bao(c.may ? c.ten + ': làm ở ' + L.MAY[c.may].ten.toLowerCase() : 'Đã chọn hạt ' + c.ten.toLowerCase()); if (!c.may) { chon = c.id; veHat(); } }
  };
  const thuong = v => `${so(v.xu)} xu, ${v.bon} phân bón`;
  const hopViec = () => { const m = L.nhiemVu(S), h = (v, d) => `<div class="dong"><div>${v.ten}<small>Thưởng ${thuong(v)}</small><div class="xo"><i style="width:${v.v / v.n * 100}%"></i><span>${so(v.v)}/${so(v.n)}</span></div></div><button class="nutc" ${d} ${v.xong && !v.nhan ? '' : 'disabled'}>${v.nhan ? 'Đã nhận' : 'Nhận'}</button></div>`; return `<h3>Việc hôm nay</h3><p>Đủ cả ba việc được thêm ${so(50 + S.lv * 20)} xu và 5 phân bón. Sang ngày mới có việc mới.</p>${L.viecNgay(S).map((v, i) => h(v, `data-ngay="${i}"`)).join('')}<h3>Việc của vườn</h3>${h(m, 'data-nv="1"')}`; };
  $('nv').onclick = mo1 => {
    const m = mo1 === true ? null : L.nhanNv(S); if (!m) return mo('Việc cần làm', hopViec);
    A.keu('xu'); bao(`Nhận ${so(m.xu)} xu và ${m.bon} phân bón`); xong();
  };
  $('bThu').onclick = () => {
    const now = Date.now(), lens = []; let n = 0;
    S.chau.forEach((p, i) => { const r = L.thu(S, i, now); if (r) { n += r.n; gat(chauEl[i].b, i % (hep.matches ? 4 : 8) * 45); bay(chauEl[i].b, `+${r.n}${hinh(r.c.id)}`); lens.push(...r.len); } });
    if (!n) return bao('Chưa có cây nào chín');
    A.keu('thu'); len(lens); xong();
  };
  $('bTrong').onclick = () => {
    if (!L.CAY[chon]) return bao('Chọn một loại hạt trước nhé');
    let n = 0, l; S.chau.forEach((p, i) => { if (!p.c) { const r = L.trong(S, i, chon, Date.now()); if (r) l = r; else n++; } });
    if (n) { A.keu('trong'); bao('Đã trồng ' + n + ' chậu ' + L.CAY[chon].ten.toLowerCase()); } else loi(l || 'Không còn chậu trống');
    xong();
  };

  // ---- Hộp
  let truoc = null; const hangMung = [];
  function mo(ten, noi) {
    if ($('hop').hidden) truoc = document.activeElement;
    $('hopTen').textContent = ten; nhoH.delete('hopIn'); $('hop').hidden = false;
    hopMo = typeof noi === 'function' ? now => ghi('hopIn', noi(now)) : null;
    if (hopMo) hopMo(Date.now()); else ghi('hopIn', noi);
    $('hopIn').scrollTop = 0; $('hopDong').focus();
  }
  function dong() { $('hop').hidden = true; hopMo = null; if (truoc) truoc.focus({ preventScroll: true }); if (hangMung.length) hangMung.shift()(); }
  $('hopDong').onclick = dong; $('hop').onclick = e => { if (e.target === $('hop')) dong(); };
  addEventListener('keydown', e => {
    if ($('hop').hidden) return;
    if (e.key === 'Escape') dong();
    if (e.key === 'Tab') { const f = [...$('hop').querySelectorAll('button:not(:disabled),textarea,input')], a = f[0], z = f.at(-1), d = document.activeElement; if (e.shiftKey && d === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && (d === z || !$('hop').contains(d))) { e.preventDefault(); a.focus(); } }
  });

  function len(ds) {
    if (!ds.length) return;
    const tu = ds[0], lv = ds.at(-1), moi = c => c.lv >= tu && c.lv <= lv, cay = Object.values(L.CAY).filter(moi), xuong = Object.entries(L.MAY).filter(([, m]) => moi(m)), do2 = Object.values(L.TRANG).filter(moi), mon = Object.values(L.MON).filter(moi), nuoi = Object.values(L.NUOI).filter(moi), vungMoi = L.vung(lv) > L.vung(tu - 1);
    A.keu('len');
    if (!cay.length && !mon.length && !xuong.length && !do2.length && !nuoi.length && !vungMoi) return bao('Lên cấp ' + lv + '! Thưởng xu và phân bón');
    if (cay.length) chon = cay[0].id;
    const h = () => mo('Lên cấp ' + lv, `<div class="mung">${vungMoi ? `<h3>Trời đã sang: ${L.VUNG[L.vung(lv)].toLowerCase()}</h3>` : ''}<p>Vừa mở khóa:</p><div class="luoi">${nuoi.map(n => `<div class="o">${T.anhCon(n.id, 0, 'be')}${n.ten}<small>Nuôi ở chuồng trại</small></div>`).join('')}${xuong.map(([k, m]) => `<div class="o"><img class="h" src="${V.anh('may-' + k)}" alt="">${m.ten}<small>Xưởng mới</small></div>`).join('')}${cay.concat(mon).map(c => `<div class="o">${hinh(c.id)}${c.ten}<small>${c.may ? L.MAY[c.may].ten : 'Hạt giống mới'}</small></div>`).join('')}</div>${do2.length ? `<p>Đồ trang trí mới: ${do2.map(d => d.ten.toLowerCase()).join(', ')}.</p><br>` : ''}<button class="nutc" data-dong>Làm vườn tiếp</button></div>`);
    if ($('hop').hidden) h(); else hangMung.push(h);
  }
  function hopXuong(now, rieng) {
    return Object.entries(L.MAY).filter(([k]) => !rieng || k === rieng).map(([k, m]) => {
      if (S.lv < m.lv) return `<h3>${m.ten}</h3><p>Mở ở cấp ${m.lv}.</p>`;
      const q = S.may[k];
      return (rieng ? '' : `<h3>${m.ten}</h3>`) + `<div class="hangcho">${q.map(j => `<span>${hinh(j.m)}${j.t1 <= now ? 'Xong' : dongho(j.t1 - now)}</span>`).join('') || '<p>Đang trống. Xếp được 3 món, làm lần lượt.</p>'}${q.some(j => j.t1 <= now) ? `<button class="nutc" data-lay="${k}">Lấy món</button>` : ''}</div>`
        + Object.values(L.MON).filter(x => x.may === k && x.lv <= S.lv + 3).reverse().map(x => `<div class="dong">${hinh(x.id)}<div>${x.ten} <small style="display:inline">${x.phan ? 'được ' + x.phan + ' phân bón' : 'kho có ' + L.co(S, x.id)}</small><div class="can">${Object.entries(x.can).map(([c, n]) => `<span class="${L.co(S, c) >= n ? 'du' : ''}" >${hinh(c)}<i>${L.vat(c).ten}</i>${L.co(S, c)}/${n}</span>`).join('')}</div></div><button class="nutc" data-lam="${x.id}" ${x.lv > S.lv || q.length > 2 || Object.keys(x.can).some(c => L.co(S, c) < x.can[c]) ? 'disabled' : ''}>${x.lv > S.lv ? 'Cấp ' + x.lv : 'Làm'}</button></div>`).join('');
    }).join('');
  }
  const hopKho = () => Object.keys(S.kho).filter(k => S.kho[k] > 0).map(L.vat).sort((a, b) => b.ban - a.ban).map(c => `<div class="dong">${hinh(c.id)}<div>${c.ten} × ${so(S.kho[c.id])}<small>${c.ban} xu mỗi ${c.may ? 'món' : c.bo ? 'con, dùng ở nhà côn trùng' : c.nuoi ? 'phần' : 'cái'}</small></div><button class="nutc phu" data-ban="${c.id}" data-n="1">Bán 1</button><button class="nutc" data-ban="${c.id}" data-n="999999">Bán hết</button></div>`).join('') || '<p>Kho đang trống. Thu hoạch cây chín để có hàng giao cho khách.</p>';
  function hopSo() {
    const sao = n => `<div class="vach" role="img" aria-label="Bậc ${L.sao(n)} trên 3">${[1, 2, 3].map(i => `<i class="${i <= L.sao(n) ? 'co' : ''}"></i>`).join('')}</div>`;
    const oCay = c => { const n = S.dem.thu[c.id] || 0, k = c.lv > S.lv; return `<div class="o ${k ? 'khoa' : ''}">${hinh(c.id)}${c.ten}${k ? `<small>Mở ở cấp ${c.lv}</small>` : `${sao(n)}<small>Đã thu ${so(n)}</small>`}</div>`; };
    return '<p>Thu 10, 60 rồi 200 cái mỗi loại để đầy ba vạch.</p>' + LOAI.slice(1).map(([l, t]) => `<h3>${t}</h3><div class="luoi">${Object.values(L.CAY).filter(c => c.loai === l).map(oCay).join('')}</div>`).join('')
      + `<h3>Vật nuôi</h3><div class="luoi">${Object.values(L.NUOI).map(n => { const c = L.dem1(S, n.id), k = !c; return `<div class="o ${k ? 'khoa' : ''}">${T.anhCon(n.id, 0, 'be h')}${n.ten}<small>${k ? (S.lv < n.lv ? 'Mở ở cấp ' + n.lv : 'Chưa nuôi') : c + ' con, đã lấy ' + so(S.dem.sp[n.sp] || 0)}</small></div>`; }).join('')}</div><h3>Bọ đã bắt</h3><div class="luoi">${Object.entries(L.SAU).map(([k, t]) => { const n = S.dem.loaisau[k] || 0; return `<div class="o ${n ? '' : 'khoa'}">${hinh(V.hinhSau[k])}${t}<small>${n ? so(n) + ' con' : 'Chưa gặp'}</small></div>`; }).join('')}</div>`;
  }
  const hopCai = () => `<h3>Âm thanh</h3><div class="hangcho"><button class="nutc phu" data-am="tieng">Tiếng động: ${A.tt.tieng ? 'bật' : 'tắt'}</button><button class="nutc phu" data-am="nhac">Nhạc nền: ${A.tt.nhac ? 'bật' : 'tắt'}</button></div>
    <h3>Cách chơi</h3><p>Chọn hạt ở thanh dưới rồi chạm vào chậu trống. Cây chín thì chạm để thu. Muốn gieo nhiều chậu một lúc: giữ chuột rồi rê qua các chậu, trên điện thoại thì đặt ngón tay lên chậu trống rồi vuốt ngang.</p><p>Thấy bọ trên cây thì chạm để bắt, được xu, đôi khi có phân bón, và con bọ vào kho để dùng ở nhà côn trùng. Bọ không làm hỏng cây, cây chín để bao lâu cũng không héo. Tắt game cây vẫn lớn.</p><p>Mỗi tầng kệ có một xưởng ở bên phải: ${Object.values(L.MAY).filter(m => !m.trai).map(m => m.ten.toLowerCase() + ' từ cấp ' + m.lv).join(', ')}. Chạm vào xưởng để chọn món, món xong thì chạm để lấy.</p><p>Trong lúc cây lớn, chậu nào hiện bình tưới, kéo hoặc xẻng thì chạm để chăm: cây chín sớm hơn, chăm từ 2 lần có thể thu thêm 1. Không chăm cây vẫn lớn bình thường.</p><p>Chuồng trại mở từ cấp 6: mua con vật, cho ăn, rồi nhặt trứng, vắt sữa, xén lông. Con vật không ốm, không chết.</p>
    <h3>Chuyển vườn sang máy khác</h3><p>${luuDuoc ? 'Vườn tự lưu trong trình duyệt này.' : 'Trình duyệt đang chặn lưu. Hãy chép mã dưới đây để giữ vườn.'} Chép mã rồi dán vào ô này ở máy kia, bấm Mở mã.</p><textarea id="ma" aria-label="Mã vườn" spellcheck="false"></textarea><div class="hangcho"><button class="nutc" data-ma="chep">Chép mã vườn này</button><button class="nutc phu" data-ma="mo">Mở mã</button></div>
    <h3>Làm lại từ đầu</h3><button class="nutc phu" data-xoa="0">Xóa vườn</button>`;
  $('bXuong').onclick = () => mo('Xưởng', now => hopXuong(now)); $('bKho').onclick = () => mo('Kho', hopKho); $('bSo').onclick = () => mo('Sổ cây', hopSo()); $('bCai').onclick = () => mo('Cài đặt', hopCai()); $('bTrang').onclick = () => mo('Trang trí vườn', hopTrang);

  let maCho = null;
  $('hopIn').onclick = e => {
    const b = e.target.closest('button'); if (!b || T.bam(b)) return;
    const d = b.dataset, now = Date.now();
    if ('dong' in d) return dong();
    if (d.trang) { const moiMua = !S.trang.co.includes(d.trang); if (!loi(L.bayTrang(S, d.trang))) { A.keu(moiMua ? 'xu' : 'nut'); if (moiMua) bao('Đã mua ' + L.TRANG[d.trang].ten.toLowerCase()); } xong(); return $('hopIn').querySelector(`[data-trang=${d.trang}]`)?.focus({ preventScroll: true }); }
    if (d.cho) { choTrang = d.cho; A.keu('nut'); hopMo(now); $('hopIn').scrollTop = 0; return $('hopIn').querySelector('.muc .chon').focus({ preventScroll: true }); }
    if (d.tiem) return mo('Tiệm chậu', hopChau);
    if (d.chau) { if (!loi(L.muaChau(S, +d.chau))) { A.keu('xu'); bao('Đã đặt ' + L.CAP[+d.chau].ten.toLowerCase() + ' lên kệ'); } return xong(); }
    if (d.ngay) { const v = L.nhanNgay(S, +d.ngay); if (v) { A.keu('xu'); bao(`${v.het ? 'Xong cả ba việc! ' : ''}Nhận ${so(v.xu)} xu và ${v.bon} phân bón`); } return xong(); }
    if (d.nv) { const v = L.nhanNv(S); if (v) { A.keu('xu'); bao(`Nhận ${thuong(v)}`); } return xong(); }
    if (d.lam) { if (!loi(L.lam(S, d.lam, now))) A.keu('trong'); xong(); }
    if (d.lay) layMon(d.lay);
    if (d.ban) { const t = L.ban(S, d.ban, +d.n); A.keu('xu'); bao('+' + so(t) + ' xu'); xong(); }
    if (d.am) { A.dat(d.am, !A.tt[d.am]); try { localStorage.setItem(KHOA + '-cai', JSON.stringify(A.tt)); } catch (x) {} b.textContent = (d.am === 'nhac' ? 'Nhạc nền: ' : 'Tiếng động: ') + (A.tt[d.am] ? 'bật' : 'tắt'); }
    if (d.ma === 'chep') { $('ma').value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $('ma').select(); const ko = () => bao('Mã đã hiện trong ô, hãy tự chép'); try { navigator.clipboard.writeText($('ma').value).then(() => bao('Đã chép mã'), ko); } catch (x) { ko(); } }
    if (d.ma === 'mo') {
      let s = null; try { s = L.sua(JSON.parse(decodeURIComponent(escape(atob($('ma').value.trim())))), now); } catch (x) {}
      if (!s) return loi('Mã không đúng, hãy chép lại cả đoạn');
      if (maCho !== $('ma').value) { maCho = $('ma').value; b.textContent = `Thay bằng vườn cấp ${s.lv}?`; return; }
      S = s; chon = L.moCay(S).at(-1).id; maCho = null; dong(); xong(); bao('Đã mở vườn cấp ' + S.lv);
    }
    if (d.xoa) { if (d.xoa === '0') { d.xoa = '1'; b.textContent = 'Bấm lần nữa để xóa hẳn'; b.classList.remove('phu'); return; } S = L.moi(now); S.qua = ngay(); L.taoNgay(S, ngay()); chon = 'dau'; dong(); xong(); }
  };

  const T = Trai({ $, S: () => S, A, bao, loi, bay, len, xong, mo, dong, so, dongho, chamMay });

  // ---- Nhịp
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') A.mo(); }); addEventListener('touchend', () => A.mo()); addEventListener('click', () => A.mo()); addEventListener('keydown', () => A.mo());
  // iPhone có thể đóng thẻ khi ở nền: lưu ngay lúc rời game
  addEventListener('pagehide', luu); document.addEventListener('visibilitychange', () => { if (document.hidden) luu(); });
  // Mở hai thẻ cùng lúc: thẻ kia nhận bản mới nhất thay vì ghi đè
  addEventListener('storage', e => { if (e.key === KHOA && e.newValue) { try { const s = L.sua(JSON.parse(e.newValue), Date.now()); if (s) { S = s; ve(); } } catch (x) {} } });
  setInterval(() => { if (document.hidden) return; L.taoNgay(S, ngay()); L.nhip(S, Date.now()); ve(); }, 500);
  if (cu) chon = L.moCay(S).at(-1).id;
  const q = cu && L.quaNgay(S, ngay()); if (!cu) S.qua = ngay();
  L.taoNgay(S, ngay()); xong();
  if (q) mo('Quà hôm nay', `<div class="mung"><div class="luoi"><div class="o">${hinh('xu')}${so(q.xu)} xu</div><div class="o">${hinh('bon')}${q.bon} phân bón</div></div><button class="nutc" data-dong>Nhận quà</button></div>`);
  // Báo một lần cho vườn cũ: game vừa có thêm nội dung
  const DOT = KHOA + '-dot', DOTMOI = '4'; let dot; try { dot = localStorage.getItem(DOT); localStorage.setItem(DOT, DOTMOI); } catch (e) { dot = DOTMOI; }
  if (cu && dot !== DOTMOI) {
    const h = () => mo('Vườn có chuồng trại', `<div class="mung"><div class="luoi">${Object.values(L.NUOI).map(n => `<div class="o">${T.anhCon(n.id, 0, 'be')}${n.ten}<small>${S.lv >= n.lv ? 'Nuôi được ngay' : 'Mở ở cấp ' + n.lv}</small></div>`).join('')}</div><p>Bấm nút Chuồng để đón con vật về, cho ăn, nhặt trứng, vắt sữa, xén lông. Trong lúc cây lớn, chậu nào hiện bình tưới, kéo hoặc xẻng thì chạm để cây chín sớm hơn. Mỗi ngày còn có ba việc nhỏ, xem ở ô Việc cần làm.</p><br><button class="nutc" data-dong>Vào vườn</button></div>`);
    if ($('hop').hidden) h(); else hangMung.push(h);
  }
  if (!cu) bao('Chạm vào chậu để trồng dâu tây');
}
