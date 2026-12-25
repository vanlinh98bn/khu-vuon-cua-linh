// Âm thanh tự tổng hợp, không dùng tệp có sẵn.
// Nhạc nền mùa Giáng sinh: giai điệu dân gian đã hết bản quyền (Jingle Bells, We Wish You a Merry Christmas,
// Deck the Halls, Silent Night), chơi bằng tiếng chuông nhỏ, có bè trầm và hợp âm nhẹ.
(function () {
  let ac, ra, hen, on; const tt = { tieng: true, nhac: true };
  // iPhone: nút gạt im lặng tắt cả tiếng web. Khai báo là 'playback' (iOS 17 trở lên), máy cũ hơn thì phát kèm một tệp im lặng lặp lại.
  const cham = matchMedia('(pointer:coarse)').matches; let im;
  function moLoa() {
    try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch (e) {}
    if (!cham) return;
    if (!im) {
      const n = 8000, b = new Uint8Array(44 + n).fill(128), v = new DataView(b.buffer), chu = (o, t) => [...t].forEach((c, i) => { b[o + i] = c.charCodeAt(0); });
      chu(0, 'RIFF'); v.setUint32(4, 36 + n, true); chu(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); chu(36, 'data'); v.setUint32(40, n, true);
      im = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); im.loop = true; im.setAttribute('playsinline', '');
    }
    if (im.paused && (tt.tieng || tt.nhac)) im.play().catch(() => {});
  }
  function mo() {
    moLoa();
    if (!ac) {
      const K = window.AudioContext || window.webkitAudioContext; if (!K) return;
      ac = new K(); ra = ac.createGain(); ra.gain.value = cham ? 1.5 : .6; // loa điện thoại nhỏ nên tăng tiếng, có bộ nén để không rè
      const nen = ac.createDynamicsCompressor(); ra.connect(nen); nen.connect(ac.destination);
      const n = ac.sampleRate * .12 | 0; on = ac.createBuffer(1, n, ac.sampleRate); const x = on.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== 'running') { // phát một mẫu im lặng trong chính cú chạm để iPhone mở khóa
      const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start(0); ac.resume().catch(() => {});
    }
    if (tt.nhac && !hen) hen = setInterval(nhac, 120);
  }
  function notLuc(f, s, d, to, kieu = 'sine', f2) {
    const o = ac.createOscillator(), v = ac.createGain(); o.type = kieu;
    o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
    v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(to, s + .012); v.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.connect(v); v.connect(ra); o.start(s); o.stop(s + d + .05);
  }
  const not = (f, t, d, to, kieu, f2) => notLuc(f, ac.currentTime + t, d, to, kieu, f2);

  // ---- Bài hát. Nốt viết "tên+quãng/số phách"; hợp âm mỗi ô nhịp cách nhau bằng |, hai hợp âm trong một ô cách bằng dấu phẩy
  const BAI = [
    { ten: 'Jingle Bells', phach: .27, o: 4, chuong: 1,
      giai: 'B4/1 B4/1 B4/2 B4/1 B4/1 B4/2 B4/1 D5/1 G4/1.5 A4/.5 B4/4 C5/1 C5/1 C5/1.5 C5/.5 C5/1 B4/1 B4/1 B4/.5 B4/.5 B4/1 A4/1 A4/1 B4/1 A4/2 D5/2 '
        + 'B4/1 B4/1 B4/2 B4/1 B4/1 B4/2 B4/1 D5/1 G4/1.5 A4/.5 B4/4 C5/1 C5/1 C5/1.5 C5/.5 C5/1 B4/1 B4/1 B4/.5 B4/.5 D5/1 D5/1 C5/1 A4/1 G4/4',
      hoa: 'G|G|G|G|C|G|A7|D7|G|G|G|G|C|G|D7|G' },
    { ten: 'We Wish You a Merry Christmas', phach: .36, o: 3, dau: 1,
      giai: 'D4/1 G4/1 G4/.5 A4/.5 G4/.5 F#4/.5 E4/1 E4/1 E4/1 A4/1 A4/.5 B4/.5 A4/.5 G4/.5 F#4/1 D4/1 D4/1 B4/1 B4/.5 C5/.5 B4/.5 A4/.5 G4/1 E4/1 D4/.5 D4/.5 E4/1 A4/1 F#4/1 G4/3',
      hoa: 'G|C|A7|D|B7|Em|C,D7|G' },
    { ten: 'Deck the Halls', phach: .3, o: 4,
      giai: 'G4/1.5 F4/.5 E4/1 D4/1 C4/1 D4/1 E4/1 C4/1 D4/.5 E4/.5 F4/.5 D4/.5 E4/1.5 D4/.5 C4/1 B3/1 C4/2 '
        + 'G4/1.5 F4/.5 E4/1 D4/1 C4/1 D4/1 E4/1 C4/1 D4/.5 E4/.5 F4/.5 D4/.5 E4/1.5 D4/.5 C4/1 B3/1 C4/2 '
        + 'D4/1.5 E4/.5 F4/1 D4/1 E4/1.5 F4/.5 G4/1 D4/1 E4/.5 F#4/.5 G4/1 A4/.5 B4/.5 C5/1 B4/1 A4/1 G4/2 '
        + 'G4/1.5 F4/.5 E4/1 D4/1 C4/1 D4/1 E4/1 C4/1 A4/.5 A4/.5 A4/.5 A4/.5 G4/1.5 F4/.5 E4/1 D4/1 C4/2',
      hoa: 'C|C|G7|G7,C|C|C|G7|G7,C|Dm|C|D|G|C|C|F|G7,C' },
    { ten: 'Silent Night', phach: .24, o: 6,
      giai: 'G4/1.5 A4/.5 G4/1 E4/3 G4/1.5 A4/.5 G4/1 E4/3 D5/2 D5/1 B4/3 C5/2 C5/1 G4/3 A4/2 A4/1 C5/1.5 B4/.5 A4/1 G4/1.5 A4/.5 G4/1 E4/3 '
        + 'A4/2 A4/1 C5/1.5 B4/.5 A4/1 G4/1.5 A4/.5 G4/1 E4/3 D5/2 D5/1 F5/1.5 D5/.5 B4/1 C5/3 E5/3 C5/1 G4/1 E4/1 G4/1.5 F4/.5 D4/1 C4/6',
      hoa: 'C|C|G7|C|F|C|F|C|G7|C|G7|C' },
  ];
  const BAC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = m => 440 * 2 ** ((m - 69) / 12);
  const so = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return BAC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12; };
  const KIEU = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10] };
  for (const b of BAI) { // dựng sẵn danh sách nốt theo phách
    const ev = []; let t = 0;
    for (const tk of b.giai.split(' ')) { const [n, d] = tk.split('/'); ev.push({ t, f: hz(so(n)), d: +d }); t += +d; }
    let tc = b.dau || 0;
    for (const o of b.hoa.split('|')) { const cs = o.split(','), l = b.o / cs.length; cs.forEach((c, i) => { const m = /^([A-G])(m|7)?$/.exec(c); let g = BAC[m[1]] + 48; if (g > 52) g -= 12; ev.push({ t: tc + i * l, g, k: KIEU[m[2] || ''], d: l }); }); tc += b.o; }
    ev.sort((a, c) => a.t - c.t); b.ev = ev; b.het = Math.max(t, tc) + 3; // nghỉ một chút trước bài sau
  }
  function chuong(f, s, d) { // tiếng chuông nhỏ: âm gốc ngân dài, bồi âm cao tắt nhanh
    notLuc(f, s, Math.max(.7, d * 1.4), .055);
    notLuc(f * 2, s, .45, .016);
    notLuc(f * 4.2, s, .16, .006);
  }
  function lacLac(s, to) { // chuông xe tuần lộc
    const x = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(); x.buffer = on; l.type = 'highpass'; l.frequency.value = 7000;
    v.gain.setValueAtTime(to, s); v.gain.exponentialRampToValueAtTime(.0001, s + .11); x.connect(l); l.connect(v); v.connect(ra); x.start(s);
  }
  let bai = Math.random() * BAI.length | 0, i = 0, goc = -1;
  function nhac() {
    if (!tt.nhac || document.hidden || ac.state !== 'running') return;
    const B = BAI[bai], ph = B.phach, now = ac.currentTime;
    if (goc < 0) { goc = now + .15; i = 0; }
    if (i < B.ev.length && goc + B.ev[i].t * ph < now - .3) goc = now + .1 - B.ev[i].t * ph; // vừa quay lại từ nền: chơi tiếp, không dồn nốt
    while (i < B.ev.length && goc + B.ev[i].t * ph < now + .5) {
      const e = B.ev[i++], s = goc + e.t * ph;
      if (e.f) { chuong(e.f, s, e.d * ph); continue; }
      const dai = e.d * ph; notLuc(hz(e.g), s, Math.min(dai, 1.6), .07, 'triangle');
      if (e.d >= 2) notLuc(hz(e.g + 7), s + dai / 2, Math.min(dai / 2, 1.2), .045, 'triangle');
      for (const k of e.k) notLuc(hz(e.g + 12 + k), s + .02, dai * .95, .011, 'triangle');
      if (B.chuong) for (let p = 0; p < e.d; p++) lacLac(s + p * ph, p % 2 ? .012 : .02);
    }
    if (i >= B.ev.length && now > goc + B.het * ph) { bai = (bai + 1) % BAI.length; goc = -1; }
  }
  function cat() { // tiếng liềm: nhiễu lướt qua bộ lọc
    const n = ac.sampleRate * .16 | 0, d = ac.createBuffer(1, n, ac.sampleRate), x = d.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
    const s = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(), t = ac.currentTime; s.buffer = d; l.type = 'bandpass'; l.Q.value = 1.4; l.frequency.setValueAtTime(2200, t); l.frequency.exponentialRampToValueAtTime(6500, t + .15); v.gain.value = .5; s.connect(l); l.connect(v); v.connect(ra); s.start();
  }
  const BO = {
    trong: () => not(300, 0, .12, .2, 'sine', 180),
    thu: () => { cat(); not(520, .09, .12, .2, 'sine', 780); not(780, .16, .16, .14); },
    bat: () => { not(900, 0, .09, .16, 'triangle', 1400); not(1300, .08, .1, .12); },
    xu: () => { not(988, 0, .1, .13, 'triangle'); not(1319, .08, .25, .13, 'triangle'); },
    len: () => [392, 523, 659, 784, 1047].forEach((f, i) => not(f, i * .09, .5, .16, 'triangle')),
    loi: () => not(200, 0, .16, .13, 'triangle', 150),
    nut: () => not(600, 0, .05, .08),
  };
  // iPhone tạm dừng âm thanh khi tắt màn hình hay có cuộc gọi: mở lại khi quay về
  document.addEventListener('visibilitychange', () => { if (document.hidden && im) im.pause(); if (!document.hidden && ac && ac.state !== 'running') ac.resume().catch(() => {}); });
  window.A = { mo, tt, trangThai: () => ac ? ac.state : 'chưa mở', keu: k => { if (tt.tieng && ac && ac.state === 'running') BO[k](); }, dat: (k, v) => { tt[k] = v; if (k === 'nhac' && !v) { clearInterval(hen); hen = 0; goc = -1; } mo(); } };
})();
