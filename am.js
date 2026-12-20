// Âm thanh tự tổng hợp, không dùng tệp có sẵn. Nhạc nền là các nốt ngẫu nhiên trên thang ngũ cung.
(function () {
  let ac, ra, hen; const tt = { tieng: true, nhac: true };
  function mo() {
    if (!ac) { const K = window.AudioContext || window.webkitAudioContext; if (!K) return; ac = new K(); ra = ac.createGain(); ra.gain.value = .5; ra.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
    if (tt.nhac && !hen) hen = setInterval(nhac, 600);
  }
  function not(f, t, d, to, kieu = 'sine', f2) {
    const o = ac.createOscillator(), v = ac.createGain(), s = ac.currentTime + t; o.type = kieu;
    o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
    v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(to, s + .012); v.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.connect(v); v.connect(ra); o.start(s); o.stop(s + d + .05);
  }
  const THANG = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3]; let vt = 3, dem = 0;
  function nhac() {
    if (!tt.nhac || document.hidden || ac.state !== 'running') return;
    if (dem % 8 === 0) { const g = [130.8, 110, 146.8, 98][(dem / 8) % 4]; not(g, 0, 4, .07, 'triangle'); not(g * 1.5, .1, 4, .04); }
    if (Math.random() < .55) { vt = Math.max(0, Math.min(7, vt + Math.floor(Math.random() * 5) - 2)); not(THANG[vt], 0, 1.6, .06); }
    dem++;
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
  window.A = { mo, tt, keu: k => { if (tt.tieng && ac) BO[k](); }, dat: (k, v) => { tt[k] = v; if (k === 'nhac' && !v) { clearInterval(hen); hen = 0; } mo(); } };
})();
