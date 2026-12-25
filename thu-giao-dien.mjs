// Mở game trong Edge ẩn (hồ sơ tạm riêng), chơi thử bằng chuột thật, chụp ảnh. node thu-giao-dien.mjs <thư mục tạm> [maytinh|maytinh2|dienthoai|ip12|liem|capcao|xuongdt|chim|chimdt|trang|trangdt]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import path from 'node:path';
const L = createRequire(import.meta.url)('./luat.js');
const ra = path.resolve(process.argv[2]); mkdirSync(ra, { recursive: true });
const url = pathToFileURL(path.join(import.meta.dirname, 'index.html')).href, cho = ms => new Promise(r => setTimeout(r, ms));
const KHOA = 'vuon-ca-voi-1';

async function mo(ten, port, W, H, viec) {
  if (process.argv[3] && process.argv[3] !== ten) return;
  const hs = path.join(ra, 'hs-' + ten + process.pid), loi = []; let ws;
  const ed = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${hs}`, '--no-first-run', '--mute-audio', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
  const hetGio = setTimeout(() => { console.log(ten, 'HẾT GIỜ', loi); ed.kill(); process.exit(1); }, 75000); // tự đóng trình duyệt, không để sót
  try {
    let tab; for (let i = 0; i < 60 && !tab; i++) { await cho(250); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {} }
    ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const pend = {};
    ws.onmessage = m => { m = JSON.parse(m.data); if (m.id) { pend[m.id]?.(m.result || m); delete pend[m.id]; } else if (m.method === 'Runtime.exceptionThrown') loi.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
    const g = (method, params = {}) => new Promise((r, x) => { const i = ++id, h = setTimeout(() => x(Error('quá 10s: ' + method)), 10000); pend[i] = v => { clearTimeout(h); r(v); }; ws.send(JSON.stringify({ id: i, method, params })); });
    const js = async e => { const r = await g('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw Error(e + ' -> ' + r.exceptionDetails.exception?.description); return r.result?.value; };
    const anh = async n => { let x; for (let i = 0; i < 60; i++) { x = await js(`[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src.split('/').pop()).join()`); if (!x) break; await cho(100); } if (x) loi.push('SAI: ảnh không tải được ở ' + n + ': ' + x); await cho(150); writeFileSync(path.join(ra, `${ten}-${n}.png`), Buffer.from((await g('Page.captureScreenshot', { format: 'png' })).data, 'base64')); };
    const chuot = (type, x, y) => g('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
    const tam = i => js(`(()=>{const r=document.querySelectorAll('.chau')[${i}].getBoundingClientRect();return [r.x+r.width/2,r.y+r.height*.6]})()`);
    const bam = async i => { const [x, y] = await tam(i); await chuot('mousePressed', x, y); await chuot('mouseReleased', x, y); };
    const nut = s => js(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&!b.disabled&&b.textContent.trim().startsWith(${JSON.stringify(s)}));if(!b)throw Error('khong co nut '+${JSON.stringify(s)});b.click()})()`);
    const vuot = async ds => { const p = ([x, y]) => [{ x, y }]; await g('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: p(ds[0]) }); for (let i = 1; i < ds.length; i++) for (const k of [.3, .6, 1]) await g('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: p([ds[i - 1][0] + (ds[i][0] - ds[i - 1][0]) * k, ds[i - 1][1] + (ds[i][1] - ds[i - 1][1]) * k]) }); await g('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
    const luu = () => js(`JSON.parse(localStorage.getItem('${KHOA}'))`);
    await g('Runtime.enable'); await g('Page.enable'); await g('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: ten === 'ip12' ? 3 : 1, mobile: ten === 'ip12' });
    const tai = async () => { await js('window.trangCu=1'); await g('Page.navigate', { url }); for (let i = 0; i < 80; i++) { await cho(150); if (await js(`!window.trangCu&&document.readyState==='complete'&&!!document.querySelector('.chau')`).catch(() => 0)) break; } await cho(200); };
    const nap = async S => { const v = JSON.stringify(JSON.stringify(S)); await js(`localStorage.setItem('${KHOA}-dot','${S.dotCu ? 2 : 3}');localStorage.setItem('${KHOA}',${v});const g=()=>localStorage.setItem('${KHOA}',${v});addEventListener('pagehide',g);document.addEventListener('visibilitychange',g)`); await tai(); }; // game tự lưu khi rời trang: ghi đè lại sau nó
    await tai();
    const dung = (d, t) => { if (!d) loi.push('SAI: ' + t); };
    await viec({ js, anh, nut, cho, tai, nap, bam, tam, chuot, vuot, luu, dung });
    dung(!await js('document.documentElement.scrollWidth>innerWidth'), 'tràn ngang');
  } catch (e) { loi.push('HỎNG: ' + e.message); }
  clearTimeout(hetGio); try { ws?.close(); } catch {} ed.kill(); await cho(400); console.log(ten, loi.length ? loi : 'đạt');
  try { rmSync(hs, { recursive: true, force: true, maxRetries: 3, retryDelay: 300 }); } catch {}
}

function vuonLon() { // vườn cấp 20: đủ loại cây, mọi kiểu chậu
  const now = Date.now(), S = L.moi(now), ds = Object.keys(L.CAY); S.lv = 20; S.xu = 5000; S.bon = 9; S.qua = 'x';
  S.chau = Array.from({ length: 32 }, (_, i) => ({ c: ds[(i + 4) % ds.length], t0: now - 60000, t1: i % 6 === 5 ? now + 60000 : now - 1, cap: 1 + i % 5, sau: i % 6 === 5 ? ['xanh', 'rua', 'ong', 'buom', 'sen'][(i / 6 | 0) % 5] : null }));
  for (const k of [...ds, ...Object.keys(L.MON), ...Object.keys(L.BO)]) S.kho[k] = 8; ds.forEach((k, i) => S.dem.thu[k] = i * 9);
  S.don = [0, 1, 2].map(() => ({ cho: now })); L.nhip(S, now); return S;
}

await mo('maytinh', 9471, 1280, 860, async t => {
  await t.anh('1-dau'); await t.nut('Dâu tây');
  const a = await t.tam(0), b = await t.tam(1), c = await t.tam(2);
  await t.chuot('mousePressed', ...a); await t.chuot('mouseMoved', ...b); await t.chuot('mouseMoved', ...c); await t.chuot('mouseReleased', ...c);
  let S = await t.luu(); t.dung(S.chau.slice(0, 4).map(p => p.c).join() === 'dau,dau,dau,', 'rê chuột trồng 3 chậu: ' + S.chau.map(p => p.c));
  await t.nut('Gieo hết'); S = await t.luu(); t.dung(S.chau.every(p => p.c === 'dau'), 'trồng đầy');
  await t.nut('Phân bón'); await t.bam(0); S = await t.luu(); t.dung(S.bon === 2 && S.chau[0].t1 <= Date.now(), 'bón phân');
  t.dung((await t.js(`getComputedStyle(document.querySelector('.chau.chin')).cursor`)).includes('contro-liem'), 'trỏ chuột hình liềm');
  await t.bam(0); t.dung(await t.js(`document.querySelectorAll('.gat').length===1`), 'liềm vung khi gặt'); await t.js(`(()=>{const g=document.querySelector('.gat').cloneNode(true);g.id='giu';document.body.append(g);for(const a of g.getAnimations({subtree:true})){a.pause();a.currentTime=250}})()`); await t.anh('9-gat'); await t.js(`document.getElementById('giu').remove()`); S = await t.luu(); t.dung(S.kho.dau >= 2 && !S.chau[0].c, 'thu hoạch');
  await t.cho(5000); await t.anh('2-lon'); await t.cho(8000);
  await t.nut('Thu hết'); S = await t.luu(); t.dung(S.kho.dau >= 12, 'thu hết, có ' + S.kho.dau);
  await t.nut('Giao'); S = await t.luu(); t.dung(S.dem.giao === 1, 'giao đơn');
  await t.js(`document.getElementById('hop').hidden||document.getElementById('hopDong').click()`);
  await t.js(`document.getElementById('nv').click()`); S = await t.luu(); t.dung(S.nv === 1, 'nhận thưởng');
  const xu = S.xu; await t.tai(); S = await t.luu(); t.dung(S.xu === xu && S.dem.giao === 1, 'mở lại còn tiến độ');

});
await mo('maytinh2', 9473, 1280, 860, async t => {
  let S; await t.nap(vuonLon()); await t.anh('3-qua'); await t.nut('Nhận quà'); await t.anh('4-vuonlon');
  await t.js(`document.querySelector('main').scrollTop=9999;document.getElementById('giua').scrollTop=9999`); await t.anh('5-cavoi');
  t.dung(await t.js(`document.querySelectorAll('#ke>div>img').length===5&&document.querySelectorAll('#ke>div').length===5`), 'cấp 20: 4 hàng chậu và 1 tầng cho xưởng sắp mở');
  await t.nut('Xưởng'); await t.nut('Làm'); S = await t.luu(); t.dung(S.may.ep.length === 1, 'làm món'); await t.anh('6-xuong'); await t.nut('Đóng');
  await t.nut('Kho'); await t.nut('Bán hết'); await t.anh('7-kho'); await t.nut('Đóng');
  await t.nut('Sổ cây'); await t.anh('8-so'); await t.nut('Đóng');
  await t.nut('Cài đặt'); await t.nut('Chép mã'); const ma = await t.js(`document.getElementById('ma').value`); await t.nut('Xóa vườn'); await t.nut('Bấm lần nữa');
  t.dung((await t.luu()).lv === 1, 'xóa vườn');
  await t.nut('Cài đặt'); await t.js(`document.getElementById('ma').value=${JSON.stringify(ma)}`); await t.nut('Mở mã'); await t.nut('Thay bằng'); t.dung((await t.luu()).lv === 20, 'mở mã');
  await t.js(`addEventListener('pagehide',()=>localStorage.setItem('${KHOA}','hỏng{'));document.addEventListener('visibilitychange',()=>localStorage.setItem('${KHOA}','hỏng{'))`); await t.tai(); t.dung((await t.luu()).lv === 1, 'bản lưu hỏng vẫn mở được');
});
await mo('dienthoai', 9472, 375, 720, async t => {
  await t.anh('1-dau'); const S = vuonLon(); S.lv = 7; S.xp = L.xpCan(7) - 1; S.chau = S.chau.slice(0, 11); S.don = [0, 1, 2].map(() => ({ cho: 1 })); L.nhip(S, Date.now());
  await t.nap(S); await t.nut('Nhận quà'); await t.anh('2-vuon'); await t.nut('Thu hết'); await t.cho(300); await t.anh('3-lencap'); await t.nut('Làm vườn tiếp'); await t.nut('Xưởng'); await t.anh('4-xuong');
});

await mo('ip12', 9475, 390, 664, async t => { // iPhone 12 trong Safari (đã trừ thanh địa chỉ), nhạc Giáng sinh phải chạy
  await t.anh('1-dau'); const S = vuonLon(); S.lv = 9; await t.nap(S); await t.nut('Nhận quà'); await t.bam(0); await t.cho(2500);
  t.dung(await t.js('!!window.A&&A.tt.nhac'), 'nhạc nền bật'); await t.vuot([await t.tam(1), await t.tam(1)]); await t.cho(500); t.dung(await t.js('A.trangThai()') === 'running', 'chạm tay phải mở được âm thanh: ' + await t.js('A.trangThai()')); await t.anh('2-vuon');
  const r = await t.js(`(()=>{const a=document.getElementById('chan').getBoundingClientRect(),b=document.getElementById('dau').getBoundingClientRect();return [a.bottom,b.top,innerHeight]})()`);
  t.dung(r[0] <= r[2] + 1 && r[1] >= 0, 'đầu và chân nằm trong màn hình ' + r);
  await t.nut('Cài đặt'); await t.anh('3-cai');
});

await mo('liem', 9474, 1280, 860, async t => { // dừng hình lúc liềm đang vung để nhìn tận mắt
  await t.nap(vuonLon()); await t.nut("Nhận quà"); await t.js('window.setTimeout=()=>0'); await t.nut('Thu hết');
  const n = await t.js(`(()=>{const d=document.querySelectorAll('.gat');document.getAnimations().forEach(a=>{const e=a.effect.target;if(e.closest('.gat')){a.pause();a.currentTime=a.effect.getTiming().delay+a.effect.getTiming().duration*.4}});return d.length})()`);
  const thay = await t.js(`[...document.querySelectorAll('.gat .h')].filter(e=>e.getBoundingClientRect().width>40&&getComputedStyle(e).opacity>.9).length`);
  t.dung(n > 5 && thay === n, `thu hết: ${n} liềm nhưng chỉ nhìn thấy ${thay}`); await t.anh('1-vung');
});
// vườn cấp cao: đủ 40 chậu cây mới, thông báo cây mới, ba xưởng ở bên phải
async function capCao(t, lv, soChau) {
  const S = vuonLon(), now = Date.now(), ds = Object.keys(L.CAY).filter(k => L.CAY[k].lv <= lv).slice(-56); S.lv = lv; S.dotCu = 1;
  S.chau = Array.from({ length: soChau }, (_, i) => ({ c: ds[i % ds.length], t0: now - 9e5, t1: now - 1, cap: 1 + i % 5, sau: null }));
  S.may.ep = [{ m: 'epcam', t1: now - 5 }, { m: 'eptao', t1: now - 1 }]; S.may.lo = [{ m: 'bchuoi', t1: now + 60000 }]; S.don = [0, 1, 2].map(() => ({ cho: 1 })); L.nhip(S, now);
  await t.nap(S); await t.nut('Nhận quà'); await t.anh('1-tin'); await t.nut('Vào vườn'); await t.anh('2-vuon');
  const vt = await t.js(`[...document.querySelectorAll('.may:not([hidden])')].map(m=>{const r=m.getBoundingClientRect(),c=[...document.querySelectorAll('.chau')].map(e=>e.getBoundingClientRect());return [c.every(x=>x.right<=r.left+1),c.some(x=>Math.abs(x.bottom-r.bottom)<2)]})`);
  t.dung(vt.length === 7 && vt.every(v => v[0] && v[1]), 'xưởng phải ở ngoài cùng bên phải và đứng trên kệ: ' + JSON.stringify(vt));
  await t.js(`document.querySelector('[data-may=ep]').click()`); let s = await t.luu(); t.dung(!s.may.ep.length && s.kho.epcam === 9, 'chạm xưởng để lấy món');
  await t.js(`document.querySelector('[data-may=ep]').click()`); await t.anh('3-xuong'); await t.nut('Làm'); s = await t.luu(); t.dung(s.may.ep.length === 1, 'chạm xưởng để làm món'); await t.nut('Đóng');
  await t.js(`document.querySelector('[data-may=con]').click()`); await t.anh('6-con'); await t.nut('Làm'); s = await t.luu(); t.dung(s.may.con.length === 1, 'dùng bọ ở nhà côn trùng'); await t.nut('Đóng');
  await t.js(`document.getElementById('giua').scrollTop=430`); await t.anh('4-duoi'); await t.js(`document.getElementById('giua').scrollTop=9999`); await t.anh('5-cuoi');
}
// mua và bày đồ trang trí; vuốt ngón tay để rải hạt
async function trang(t, lan) {
  const S = vuonLon(); S.lv = 40; S.xu = 99999; S.chau.forEach(p => { p.c = null; p.sau = null; }); await t.nap(S); await t.nut('Nhận quà'); await t.nut('Trang trí'); await t.anh('1-cua');
  for (const id of ['denday', 'kexanh', 'thuongxuan', 'hangrao']) await t.js(`document.querySelector('[data-trang=${id}]').click()`);
  let s = await t.luu(); t.dung(Object.keys(s.trang.bay).length === 4 && s.xu < 99999 && s.trang.co.length === 4, 'mua đồ trang trí'); await t.nut('Đóng'); await t.anh('2-bo1');
  await t.js(`document.getElementById('giua').scrollTop=9999`); await t.anh('3-bo1duoi'); await t.js(`document.getElementById('giua').scrollTop=0`); await t.nut('Trang trí');
  for (const id of ['denlong', 'keda', 'hongleo', 'daiphun']) await t.js(`document.querySelector('[data-trang=${id}]').click()`); await t.nut('Đóng'); await t.anh('4-bo2'); await t.js(`document.getElementById('giua').scrollTop=9999`); await t.anh('5-bo2duoi'); await t.js(`document.getElementById('giua').scrollTop=0`);
  await t.tai(); s = await t.luu(); t.dung(s.trang.bay.tran === 'denlong' && s.trang.co.length === 8, 'mở lại còn đồ trang trí');
  if (lan) { const a = await t.tam(0), b = await t.tam(1), c = await t.tam(2); await t.vuot([a, b, c]); await t.anh('6-hat'); s = await t.luu(); t.dung(s.chau.slice(0, 4).map(p => !!p.c).join() === 'true,true,true,false', 'vuốt gieo 3 chậu: ' + s.chau.slice(0, 4).map(p => p.c)); await t.vuot([[a[0], a[1]], [a[0], a[1] - 60]]); s = await t.luu(); t.dung(s.chau.filter(p => p.c).length === 3, 'vuốt dọc không gieo'); }
  else { const a = await t.tam(0), b = await t.tam(2); await t.chuot('mousePressed', ...a); await t.chuot('mouseMoved', ...(await t.tam(1))); await t.chuot('mouseMoved', ...b); await t.anh('6-hat'); await t.chuot('mouseReleased', ...b); s = await t.luu(); t.dung(s.chau.filter(p => p.c).length === 3, 'rê chuột rải 3 chậu'); }
}
await mo('trang', 9480, 1280, 860, t => trang(t, false));
await mo('trangdt', 9481, 390, 664, t => trang(t, true));
// chim công giao hàng: xu đã lưu ngay, nhưng chỉ hiện khi chim mang về
async function chim(t, lv) {
  const S = vuonLon(), hien = () => t.js(`+document.getElementById('xu').textContent.replace(/\\D/g,'')`); S.lv = lv; S.xu = 1000; await t.nap(S); await t.nut('Nhận quà'); const dau = await hien();
  await t.nut('Giao'); const s = await t.luu(); t.dung(s.dem.giao === 1 && s.xu > dau, 'xu lưu ngay khi giao'); t.dung(await hien() === dau, 'xu chưa hiện khi chim chưa về');
  for (const [n, ms] of [['nhan', 700], ['di', 700], ['ve', 2100], ['tra', 700]]) { await t.cho(ms); await t.anh('chim-' + n); }
  await t.cho(2500); t.dung(await hien() === (await t.luu()).xu, 'xu hiện đủ sau khi chim về'); t.dung(await t.js(`!document.querySelector('.chim,.dongxu')`), 'chim bay xong phải dọn đi');
}
await mo('chim', 9478, 1280, 860, t => chim(t, 20));
await mo('chimdt', 9479, 390, 664, t => chim(t, 9));
await mo('capcao', 9476, 1280, 860, t => capCao(t, 82, 56));
await mo('xuongdt', 9477, 390, 664, t => capCao(t, 60, 26));
process.exit(0);
