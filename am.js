// Âm thanh tự tổng hợp, không dùng tệp có sẵn.
// Nhạc nền vui nhộn: các giai điệu dân gian và cổ điển đã hết bản quyền, phối cho mộc cầm, ukulele, chuông nhỏ và trứng lắc.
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

  // ---- Bài hát. Nốt viết "tên+quãng/số phách", R là nghỉ; hợp âm mỗi ô nhịp cách nhau bằng |, hai hợp âm trong một ô cách bằng dấu phẩy. dau: số phách lấy đà
  const BAI = [
    { ten: 'Skip to My Lou', phach: .46, giai: 'E5/1 C5/1 E5/.5 E5/.5 G5/1 D5/1 B4/1 D5/.5 D5/.5 F5/1 E5/1 C5/1 E5/.5 E5/.5 G5/1 D5/1 E5/.5 F5/.5 E5/.5 D5/.5 C5/1 '
        + 'E5/.5 E5/.5 C5/.5 C5/.5 E5/.5 E5/.5 G5/1 D5/.5 D5/.5 B4/.5 B4/.5 D5/.5 D5/.5 F5/1 E5/.5 E5/.5 C5/.5 C5/.5 E5/.5 E5/.5 G5/1 D5/1 E5/.5 F5/.5 E5/.5 D5/.5 C5/1',
      hoa: 'C|G|C|G,C|C|G|C|G,C' },
    { ten: 'When the Saints', phach: .4, dau: 3, giai: 'C4/1 E4/1 F4/1 G4/4 R/1 C4/1 E4/1 F4/1 G4/4 R/1 C4/1 E4/1 F4/1 G4/2 E4/2 C4/2 E4/2 D4/4 R/1 E4/1 E4/1 D4/1 C4/3 C4/1 E4/2 G4/1 G4/1 F4/4 R/2 E4/1 F4/1 G4/2 E4/2 C4/2 D4/2 C4/4',
      hoa: 'C|C|C|C|C|C|G|G|C|C|F|F|C|C,G|C' },
    { ten: 'Cancan', phach: .4, giai: 'C5/2 C5/2 D5/.5 F5/.5 E5/.5 D5/.5 G5/1 G5/1 G5/.5 A5/.5 E5/.5 F5/.5 D5/1 D5/1 D5/.5 F5/.5 E5/.5 D5/.5 C5/.5 C6/.5 B5/.5 A5/.5 G5/.5 F5/.5 E5/.5 D5/.5 C5/2 '
        + 'D5/.5 F5/.5 E5/.5 D5/.5 G5/1 G5/1 G5/.5 A5/.5 E5/.5 F5/.5 D5/1 D5/1 D5/.5 F5/.5 E5/.5 D5/.5 C5/.5 G5/.5 D5/.5 E5/.5 C5/4',
      hoa: 'C|G|C,G|G,C|G,C|G|C,G|G,C|C' },
    { ten: 'Kìa con bướm vàng', phach: .44, giai: 'C5/1 D5/1 E5/1 C5/1 C5/1 D5/1 E5/1 C5/1 E5/1 F5/1 G5/2 E5/1 F5/1 G5/2 G5/.5 A5/.5 G5/.5 F5/.5 E5/1 C5/1 G5/.5 A5/.5 G5/.5 F5/.5 E5/1 C5/1 C5/1 G4/1 C5/2 C5/1 G4/1 C5/2',
      hoa: 'C|C|C|C|C|C|C,G|C' },
  ];
  const BAC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = m => 440 * 2 ** ((m - 69) / 12), so = s => BAC[s[0]] + (+s[1] + 1) * 12;
  const THE = { C: [60, 64, 67, 72], F: [60, 65, 69, 72], G: [59, 62, 67, 71] }, TRAM = { C: [48, 43], F: [41, 48], G: [43, 50] }; // thế bấm ukulele; nốt trầm phách 1 và phách 3
  for (const b of BAI) { // chơi hai lượt: lượt đầu mộc cầm, lượt sau ukulele kèm chuông nhỏ
    const ev = [], dau = b.dau || 0, o = b.hoa.split('|'), dai = o.length * 4; const ds = b.giai.split(' ').map(x => x.split('/'));
    for (let l = 0; l < 2; l++) {
      let t = l * dai; for (const [n, d] of ds) { if (n !== 'R') ev.push({ t, m: so(n), d: +d, l }); t += +d; }
      o.forEach((h, i) => { const cs = h.split(','), t0 = dau + l * dai + i * 4; for (let p = 0; p < 4; p++) { if (l && i === o.length - 1 && p > 1) break; const c = cs[cs.length > 1 && p > 1 ? 1 : 0]; ev.push(p % 2 ? { t: t0 + p, h: THE[c] } : { t: t0 + p, g: TRAM[c][cs.length > 1 ? 0 : p / 2] }); } });
    }
    ev.sort((a, c) => a.t - c.t); b.ev = ev; b.het = dau + 2 * dai + 2;
  }
  let kenh; const dayDan = new Map();
  function loaNhac() { // nhạc nền đi riêng một đường: bớt chói, thêm chút vang nhẹ
    if (kenh && kenh.context === ac) return kenh; dayDan.clear(); kenh = ac.createGain(); kenh.gain.value = .75;
    const l = ac.createBiquadFilter(), tr = ac.createDelay(.5), v = ac.createGain(), l2 = ac.createBiquadFilter(); l.type = l2.type = 'lowpass'; l.frequency.value = 5200; l2.frequency.value = 1800; tr.delayTime.value = .11; v.gain.value = .16;
    kenh.connect(l); l.connect(ra); l.connect(l2); l2.connect(tr); tr.connect(v); v.connect(ra); return kenh;
  }
  function gay(m, s, to, dai = 1.3) { // ukulele: mô phỏng sợi dây rung (Karplus-Strong), dựng một lần cho mỗi nốt
    const f = hz(m), sr = ac.sampleRate, N = Math.round(sr / f - .5); let b = dayDan.get(m);
    if (!b) {
      const n = sr * 1.4 | 0; b = ac.createBuffer(1, n, sr); const x = b.getChannelData(0); let tb = 0, a = 0; for (let i = 0; i < N; i++) { a = a * .55 + (Math.random() * 2 - 1) * .45; x[i] = a; tb += a / N; } let max = 0; for (let i = 0; i < N; i++) { x[i] -= tb; max = Math.max(max, Math.abs(x[i])); } for (let i = 0; i < N; i++) x[i] /= max;
      const g = .001 ** (1 / (f * 1.5)); for (let i = N; i < n; i++) x[i] = g * .5 * (x[i - N] + (i > N ? x[i - N - 1] : 0)); dayDan.set(m, b);
    }
    const q = ac.createBufferSource(), v = ac.createGain(); q.buffer = b; q.playbackRate.value = f * (N + .5) / sr; v.gain.setValueAtTime(to, s); v.gain.setValueAtTime(to, s + dai * .6); v.gain.linearRampToValueAtTime(0, s + dai); q.connect(v); v.connect(loaNhac()); q.start(s); q.stop(s + dai);
  }
  function go(f, s, to, dai) { // một âm sin gõ rồi tắt dần
    const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f; v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(to, s + .004); v.gain.exponentialRampToValueAtTime(.0001, s + dai); o.connect(v); v.connect(loaNhac()); o.start(s); o.stop(s + dai + .02);
  }
  const mocCam = (m, s, to) => { const f = hz(m); go(f, s, to, .55); go(f * 4, s, to * .16, .12); }, chuong = (m, s, to) => { const f = hz(m + 12); go(f, s, to, .8); go(f * 2.76, s, to * .12, .15); };
  const lac = (s, to) => { const x = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(); x.buffer = on; l.type = 'highpass'; l.frequency.value = 4200; v.gain.setValueAtTime(to, s); v.gain.exponentialRampToValueAtTime(.0001, s + .05); x.connect(l); l.connect(v); v.connect(loaNhac()); x.start(s); }; // trứng lắc
  function danh(e, s, ph) {
    if (e.m) { if (e.l) { gay(e.m, s, .3, Math.max(.5, Math.min(1.3, e.d * ph * 1.4))); chuong(e.m > 76 ? e.m - 12 : e.m, s, .035); } else mocCam(e.m, s, .2); }
    else if (e.g) { go(hz(e.g), s, .2, ph * 1.3); go(hz(e.g) * 2, s, .05, ph * .8); }
    else { e.h.forEach((m, j) => gay(m, s + j * .011, .085, .42)); lac(s, .03); }
  }
  let bai = Math.random() * BAI.length | 0, i = 0, goc = -1;
  function nhac() {
    if (!tt.nhac || document.hidden || ac.state !== 'running') return;
    const B = BAI[bai], ph = B.phach, now = ac.currentTime;
    if (goc < 0) { goc = now + .15; i = 0; }
    if (i < B.ev.length && goc + B.ev[i].t * ph < now - .3) goc = now + .1 - B.ev[i].t * ph; // vừa quay lại từ nền: chơi tiếp, không dồn nốt
    while (i < B.ev.length && goc + B.ev[i].t * ph < now + .5) { const e = B.ev[i++]; danh(e, goc + e.t * ph, ph); }
    if (i >= B.ev.length && now > goc + B.het * ph) { bai = (bai + 1) % BAI.length; goc = -1; }
  }
  async function thuNhac(k) { // dùng khi kiểm thử: dựng cả bài ra sóng âm để đo, không phát ra loa
    const B = BAI[k], giu = [ac, ra, on, kenh]; ac = new OfflineAudioContext(1, 32000 * (B.het * B.phach + 1) | 0, 32000); ra = ac.createGain(); ra.gain.value = .6; ra.connect(ac.destination); on = ac.createBuffer(1, 3840, 32000); on.getChannelData(0).forEach((_, j, x) => { x[j] = Math.random() * 2 - 1; });
    for (const e of B.ev) danh(e, .1 + e.t * B.phach, B.phach); const c = ac; [ac, ra, on, kenh] = giu; dayDan.clear(); return { ten: B.ten, phach: B.phach, ev: B.ev, x: (await c.startRendering()).getChannelData(0) };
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
  window.A = { mo, tt, thuNhac, trangThai: () => ac ? ac.state : 'chưa mở', keu: k => { if (tt.tieng && ac && ac.state === 'running') BO[k](); }, dat: (k, v) => { tt[k] = v; if (k === 'nhac' && !v) { clearInterval(hen); hen = 0; goc = -1; } mo(); } };
})();
