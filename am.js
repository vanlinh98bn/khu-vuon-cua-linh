// Âm thanh tự tổng hợp, không dùng tệp có sẵn.
// Nhạc nền ngày Tết: bốn bài tự soạn theo thang âm ngũ cung Việt, không chép bài có sẵn (các bài Tết quen thuộc còn bản quyền).
// Tiếng đàn tranh, sáo trúc, đàn bầu và trống múa lân đều tổng hợp bằng mã.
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
  // dan: nhạc cụ chính; trong: 2 trống múa lân dồn, 1 trống nhẹ, 0 không trống
  const BAI = [
    { ten: 'Đón xuân', phach: .27, o: 4, dan: 'tranh', trong: 1,
      giai: 'G4/1 A4/.5 G4/.5 E4/1 G4/1 A4/1 C5/1 A4/2 C5/1 D5/.5 C5/.5 A4/1 G4/1 E4/1 G4/1 D4/2 G4/1 A4/.5 G4/.5 E4/1 G4/1 A4/1 C5/1 D5/2 E5/1 D5/.5 C5/.5 A4/1 C5/1 G4/4 '
        + 'E5/1 E5/.5 D5/.5 C5/1 D5/1 E5/1 G5/1 E5/2 D5/1 D5/.5 C5/.5 A4/1 C5/1 D5/4 E5/1 D5/.5 C5/.5 D5/1 A4/1 C5/1 A4/1 G4/2 E4/1 G4/.5 A4/.5 D4/1 E4/1 C4/4',
      hoa: 'C|Am|C|G|C|Am|Am|G|C|C|G|G|C|Am|G|C' },
    { ten: 'Chợ hoa ngày Tết', phach: .42, o: 4, dan: 'sao', trong: 0,
      giai: 'D5/1.5 E5/.5 D5/1 B4/1 A4/1 B4/1 G4/2 E4/1 G4/1 A4/1 B4/1 A4/4 D5/1.5 E5/.5 G5/1 E5/1 D5/1 B4/1 A4/2 G4/1 A4/.5 B4/.5 A4/1 E4/1 G4/4 '
        + 'E5/1.5 D5/.5 B4/1 D5/1 E5/1 G5/1 D5/2 B4/1 D5/.5 B4/.5 A4/1 E4/1 G4/4',
      hoa: 'G|G|Em|D|G|D|Em|G|Em|G|Em|G' },
    { ten: 'Múa lân', phach: .24, o: 4, dan: 'tranh', trong: 2,
      giai: 'D5/1 D5/.5 C5/.5 A4/1 C5/1 D5/1 F5/1 D5/2 C5/1 C5/.5 A4/.5 G4/1 A4/1 C5/1 A4/1 G4/2 F4/1 G4/.5 A4/.5 C5/1 A4/1 G4/1 A4/1 F4/2 D4/1 F4/1 G4/.5 A4/.5 G4/1 A4/4 '
        + 'D5/1 D5/.5 C5/.5 A4/1 C5/1 D5/1 F5/1 D5/2 D5/1 F5/.5 G5/.5 F5/1 D5/1 C5/1 D5/1 A4/2 C5/1 A4/.5 G4/.5 F4/1 G4/1 A4/1 G4/1 F4/2 D4/1 F4/.5 G4/.5 A4/1 C5/1 D5/4',
      hoa: 'Dm|Dm|C|C|F|F|Dm|Am|Dm|Dm|Dm|Am|C|F|Dm|Dm' },
    { ten: 'Đêm giao thừa', phach: .5, o: 4, dan: 'bau', trong: 0,
      giai: 'C5/2 D5/1 C5/1 A4/3 G4/1 F4/1 G4/1 A4/1 C5/1 G4/4 A4/2 C5/1 D5/1 F5/2 D5/2 C5/1 D5/.5 C5/.5 A4/1 G4/1 F4/4',
      hoa: 'F|F|Dm|C|F|Dm|C|F' },
  ];
  const BAC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = m => 440 * 2 ** ((m - 69) / 12);
  const so = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return BAC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12; };
  const KIEU = { '': [0, 7, 12, 16], m: [0, 7, 12, 15] };
  for (const b of BAI) { // dựng sẵn danh sách nốt theo phách
    const ev = []; let t = 0;
    for (const tk of b.giai.split(' ')) { const [n, d] = tk.split('/'); ev.push({ t, f: hz(so(n)), d: +d }); t += +d; }
    let tc = b.dau || 0;
    for (const o of b.hoa.split('|')) { const cs = o.split(','), l = b.o / cs.length; cs.forEach((c, i) => { const m = /^([A-G])(m)?$/.exec(c); let g = BAC[m[1]] + 48; if (g > 52) g -= 12; ev.push({ t: tc + i * l, g, k: KIEU[m[2] || ''], d: l }); }); tc += b.o; }
    ev.sort((a, c) => a.t - c.t); b.ev = ev; b.het = Math.max(t, tc) + 3; // nghỉ một chút trước bài sau
  }
  function rung(o, f, s, d, tre, sau) { // ngón rung: sau một lúc cao độ mới lay nhẹ
    const l = ac.createOscillator(), v = ac.createGain(); l.frequency.value = 5.4; v.gain.setValueAtTime(0, s); v.gain.setValueAtTime(0, s + tre); v.gain.linearRampToValueAtTime(f * sau, s + tre + .18); l.connect(v); v.connect(o.frequency); l.start(s); l.stop(s + d);
  }
  const DAN = {
    tranh(f, s, d, to = .1) { // đàn tranh: tiếng gảy dây sắt, sáng rồi tối dần, nhấn dây ở nốt dài
      const dai = Math.max(.9, d * 1.6), o = ac.createOscillator(), l = ac.createBiquadFilter(), v = ac.createGain(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(f * 1.012, s); o.frequency.exponentialRampToValueAtTime(f, s + .05); if (d > .45) rung(o, f, s, dai, .22, .009);
      l.type = 'lowpass'; l.Q.value = 1; l.frequency.setValueAtTime(Math.min(9000, f * 9), s); l.frequency.exponentialRampToValueAtTime(f * 1.6, s + dai * .6);
      v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(to, s + .004); v.gain.exponentialRampToValueAtTime(to * .3, s + .18); v.gain.exponentialRampToValueAtTime(.0001, s + dai);
      o.connect(l); l.connect(v); v.connect(ra); o.start(s); o.stop(s + dai + .05);
    },
    sao(f, s, d) { // sáo trúc: hơi vào mềm, láy từ dưới lên, ngân có rung
      const dai = d * .96 + .06;
      for (const [k, to] of [[1, .1], [2, .022], [3, .008]]) { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(f * k * .965, s); o.frequency.exponentialRampToValueAtTime(f * k, s + .07); if (d > .4) rung(o, f * k, s, dai, .2, .008); v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(to, s + .06); v.gain.setValueAtTime(to, s + dai * .7); v.gain.linearRampToValueAtTime(0, s + dai); o.connect(v); v.connect(ra); o.start(s); o.stop(s + dai + .05); }
      gio(s, .07, f * 2, .018);
    },
    bau(f, s, d) { // đàn bầu: một dây, uốn cần nên nốt trượt vào, ngân dài
      const dai = Math.max(1, d * 1.25);
      for (const [k, to] of [[1, .12], [2, .025]]) { const o = ac.createOscillator(), v = ac.createGain(); o.type = k === 1 ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f * k * .944, s); o.frequency.exponentialRampToValueAtTime(f * k, s + .13); rung(o, f * k, s, dai, .25, .014); v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(to, s + .015); v.gain.exponentialRampToValueAtTime(to * .45, s + dai * .6); v.gain.exponentialRampToValueAtTime(.0001, s + dai); o.connect(v); v.connect(ra); o.start(s); o.stop(s + dai + .05); }
    },
  };
  function gio(s, d, f, to, loai = 'bandpass') { // nhiễu ngắn: hơi sáo, dùi gõ, chập chõa
    const x = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(); x.buffer = on; l.type = loai; l.frequency.value = f;
    v.gain.setValueAtTime(to, s); v.gain.exponentialRampToValueAtTime(.0001, s + Math.min(.115, d)); x.connect(l); l.connect(v); v.connect(ra); x.start(s);
  }
  const tung = (s, to) => { notLuc(170, s, .3, to, 'sine', 62); notLuc(330, s, .09, to * .35, 'triangle', 180); gio(s, .03, 900, to * .5); }; // giữa mặt trống
  const cac = (s, to) => { notLuc(1150, s, .05, to, 'triangle', 820); gio(s, .025, 3200, to); }; // vành trống
  const chap = (s, to) => { gio(s, .115, 6500, to, 'highpass'); notLuc(2950, s, .3, to * .22); }; // chập chõa
  // Mỗi ô nhịp 4 phách: [phách, tiếng, độ mạnh]
  const NHIPTRONG = { 1: [[0, tung, .1], [1, cac, .035], [2, tung, .07], [2.5, cac, .03], [3, cac, .035]], 2: [[0, tung, .16], [.5, cac, .05], [1, tung, .11], [1.5, tung, .09], [2, tung, .16], [2.5, cac, .05], [3, cac, .06], [3.5, cac, .05], [0, chap, .05], [2, chap, .035]] };
  let bai = Math.random() * BAI.length | 0, i = 0, goc = -1;
  function nhac() {
    if (!tt.nhac || document.hidden || ac.state !== 'running') return;
    const B = BAI[bai], ph = B.phach, now = ac.currentTime;
    if (goc < 0) { goc = now + .15; i = 0; }
    if (i < B.ev.length && goc + B.ev[i].t * ph < now - .3) goc = now + .1 - B.ev[i].t * ph; // vừa quay lại từ nền: chơi tiếp, không dồn nốt
    while (i < B.ev.length && goc + B.ev[i].t * ph < now + .5) {
      const e = B.ev[i++], s = goc + e.t * ph;
      if (e.f) { DAN[B.dan](e.f, s, e.d * ph); continue; }
      notLuc(hz(e.g), s, Math.min(e.d * ph, 1.6), .06, 'triangle'); // bè trầm và tiếng tranh rải nhẹ phía sau
      e.k.forEach((k, j) => DAN.tranh(hz(e.g + 12 + k), s + j * ph * (B.dan === 'tranh' ? 1 : .5), ph, .022));
      for (const [p, danh, to] of NHIPTRONG[B.trong] || []) danh(s + p * ph, to);
    }
    if (i >= B.ev.length && now > goc + B.het * ph) { bai = (bai + 1) % BAI.length; goc = -1; }
  }
  function cat() { // tiếng liềm: nhiễu lướt qua bộ lọc
    const n = ac.sampleRate * .16 | 0, d = ac.createBuffer(1, n, ac.sampleRate), x = d.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
    const s = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(), t = ac.currentTime; s.buffer = d; l.type = 'bandpass'; l.Q.value = 1.4; l.frequency.setValueAtTime(2200, t); l.frequency.exponentialRampToValueAtTime(6500, t + .15); v.gain.value = .5; s.connect(l); l.connect(v); v.connect(ra); s.start();
  }
  function rao(t, f, to) { // nhiễu ngắn: nước rơi, kéo cắt, nhai
    const x = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(), s = ac.currentTime + t; x.buffer = on; l.type = 'bandpass'; l.Q.value = 1.2; l.frequency.value = f; v.gain.setValueAtTime(to, s); v.gain.exponentialRampToValueAtTime(.0001, s + .1); x.connect(l); l.connect(v); v.connect(ra); x.start(s);
  }
  const BO = {
    trong: () => not(300, 0, .12, .2, 'sine', 180),
    thu: () => { cat(); not(520, .09, .12, .2, 'sine', 780); not(780, .16, .16, .14); },
    bat: () => { not(900, 0, .09, .16, 'triangle', 1400); not(1300, .08, .1, .12); },
    xu: () => { not(988, 0, .1, .13, 'triangle'); not(1319, .08, .25, .13, 'triangle'); },
    len: () => [392, 523, 659, 784, 1047].forEach((f, i) => not(f, i * .09, .5, .16, 'triangle')),
    tuoi: () => { for (let j = 0; j < 5; j++) rao(j * .07, 2600 + j * 300, .13); }, xen: () => rao(0, 5200, .16),
    an: () => { for (let j = 0; j < 3; j++) rao(j * .15, 1300, .3); }, vat: () => { rao(0, 3200, .25); not(420, .02, .16, .08, 'sine', 700); },
    loi: () => not(200, 0, .16, .13, 'triangle', 150),
    nut: () => not(600, 0, .05, .08),
  };
  // iPhone tạm dừng âm thanh khi tắt màn hình hay có cuộc gọi: mở lại khi quay về
  document.addEventListener('visibilitychange', () => { if (document.hidden && im) im.pause(); if (!document.hidden && ac && ac.state !== 'running') ac.resume().catch(() => {}); });
  window.A = { mo, tt, trangThai: () => ac ? ac.state : 'chưa mở', keu: k => { if (tt.tieng && ac && ac.state === 'running') BO[k](); }, dat: (k, v) => { tt[k] = v; if (k === 'nhac' && !v) { clearInterval(hen); hen = 0; goc = -1; } mo(); } };
})();
