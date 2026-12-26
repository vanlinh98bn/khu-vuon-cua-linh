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
    const nap = async S => { const v = JSON.stringify(JSON.stringify(S)); await js(`localStorage.setItem('${KHOA}-dot','${S.dotCu ? 4 : 5}');localStorage.setItem('${KHOA}',${v});const g=()=>localStorage.setItem('${KHOA}',${v});addEventListener('pagehide',g);document.addEventListener('visibilitychange',g)`); await tai(); }; // game tự lưu khi rời trang: ghi đè lại sau nó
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

await mo('ip12', 9475, 390, 664, async t => { // iPhone 12 trong Safari (đã trừ thanh địa chỉ), nhạc Tết phải chạy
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
const chonTrang = async (t, id) => { await t.js(`document.querySelector('[data-cho=${L.TRANG[id].cho}]').click()`); await t.js(`document.querySelector('[data-trang=${id}]').click()`); };
async function trang(t, lan) {
  const S = vuonLon(); S.lv = 40; S.xu = 99999; S.chau.forEach(p => { p.c = null; p.sau = null; }); await t.nap(S); await t.nut('Nhận quà'); await t.nut('Trang trí'); await t.anh('1-cua');
  for (const id of ['denday', 'kexanh', 'thuongxuan', 'hangrao']) await chonTrang(t, id);
  let s = await t.luu(); t.dung(Object.keys(s.trang.bay).length === 4 && s.xu < 99999 && s.trang.co.length === 4, 'mua đồ trang trí'); await t.nut('Đóng'); await t.anh('2-bo1');
  await t.js(`document.getElementById('giua').scrollTop=9999`); await t.anh('3-bo1duoi'); await t.js(`document.getElementById('giua').scrollTop=0`); await t.nut('Trang trí');
  for (const id of ['denlong', 'keda', 'hongleo', 'daiphun']) await chonTrang(t, id); await t.nut('Đóng'); await t.anh('4-bo2'); await t.js(`document.getElementById('giua').scrollTop=9999`); await t.anh('5-bo2duoi'); await t.js(`document.getElementById('giua').scrollTop=0`);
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
// chăm cây: tưới, tỉa, vun; ba việc mỗi ngày
async function cham(t, lan) {
  const S = vuonLon(), now = Date.now(); S.chau.forEach((p, i) => { Object.assign(p, { c: 'mangcut', t0: now - 1e5, t1: now + 2e5, sau: null, cs: 0, can: i < 9 ? ['tuoi', 'tia', 'vun'][i % 3] : null }); }); S.sauLuc = S.chamLuc = now + 9e5;
  await t.nap(S); await t.nut('Nhận quà'); await t.anh('1-can'); const t1 = (await t.luu()).chau[0].t1; await t.bam(0); let s = await t.luu(); t.dung(s.dem.cham === 1 && !s.chau[0].can && s.chau[0].t1 < t1 - 2e4, 'tưới cây bớt giờ'); await t.cho(230); await t.anh('2-tuoi');
  if (lan) await t.vuot([await t.tam(1), await t.tam(2), await t.tam(3)]); else for (const i of [1, 2, 3]) await t.bam(i); await t.cho(200); await t.anh('3-tia'); s = await t.luu(); t.dung(s.dem.cham === 4, 'chăm thêm 3 chậu: ' + s.dem.cham);
  await t.js("document.getElementById('nv').click()"); await t.anh('4-viec'); t.dung(await t.js("document.querySelectorAll('[data-ngay]').length") === 3, 'ba việc hôm nay');
}
await mo('cham', 9482, 1280, 860, t => cham(t, false));
await mo('chamdt', 9483, 390, 664, t => cham(t, true));
async function chuong(t, lan) {
  const S = vuonLon(), now = Date.now(); S.lv = 25; S.xu = 99999; S.sauLuc = S.chamLuc = now + 9e5; await t.nap(S); await t.nut('Nhận quà'); await t.nut('Chuồng'); await t.cho(600); await t.anh('1-trong'); t.dung(await t.js("document.querySelectorAll('.ch').length===6&&document.querySelectorAll('.ch.khoa').length===2"), 'sáu chuồng, hai chuồng chưa mở');
  S.lv = 41; await t.nap(S); await t.js("document.getElementById('hop').hidden||document.getElementById('hopDong').click()"); await t.nut('Chuồng'); await t.cho(300);
  for (const l of ['ga', 'ga', 'vit', 'vit', 'tho', 'bo', 'cuu', 'de']) await t.js(`document.querySelector('.ch [data-mua=${l}]').click()`); let s = await t.luu(); t.dung(s.nuoi.length === 8 && s.xu < 99999, 'mua 8 con'); await t.cho(900); await t.anh('2-doi');
  t.dung(await t.js("[...document.querySelectorAll('.vat')].every((e,i)=>e.closest('.ch').dataset.l===['ga','ga','vit','vit','tho','bo','cuu','de'][i])"), 'con nào ở chuồng nấy');
  await t.js("document.querySelector('.ch [data-an=lua][data-lo=ga]').click()"); s = await t.luu(); t.dung(s.nuoi[0].t1 > now && s.nuoi[1].t1 > now && !s.nuoi[2].t1 && s.kho.lua === 4, 'cho cả chuồng gà ăn: ' + s.kho.lua); await t.nut('Cho ăn hết'); s = await t.luu(); t.dung(s.nuoi.every(a => a.t1 > now), 'cho ăn hết'); await t.cho(700); await t.anh('3-an');
  for (const [l, n] of Object.entries(L.NUOI)) while (s.nuoi.filter(a => a.l === l).length < n.max) s.nuoi.push({ ...s.nuoi.find(a => a.l === l), ten: 'Con ' + s.nuoi.length, t1: s.nuoi.length % 3 ? 2 : 0 }); const day = structuredClone(s); day.nuoi.push({ ...day.nuoi[0] }); await t.nap(day); await t.js("document.getElementById('hop').hidden||document.getElementById('hopDong').click()"); await t.nut('Chuồng'); await t.cho(900); t.dung((await t.luu()).nuoi.length === 54, 'đủ 54 con, dư thì bỏ'); await t.anh('4-day');
  if (lan) for (const [i, l] of ['tho', 'cuu', 'de'].entries()) { await t.js(`document.querySelector('.ch[data-l=${l}]').scrollIntoView({block:'start'})`); await t.cho(300); await t.anh('4-day' + i); }
  t.dung(await t.js("[...document.querySelectorAll('.vat')].every(e=>{const r=e.getBoundingClientRect(),q=e.closest('.ch-san').getBoundingClientRect(),m=r.width*.2;return r.left>=q.left-m&&r.right<=q.right+m&&r.bottom<=q.bottom+m&&r.top>=q.top-m})"), 'không con nào lọt khỏi chuồng');
  const k1 = (await t.luu()).kho; await t.js("document.querySelector('.ch [data-thu=vit]').click()"); s = await t.luu(); t.dung(s.kho.trungvit > (k1.trungvit || 0) && (s.kho.sua || 0) === (k1.sua || 0), 'thu riêng chuồng vịt'); await t.nut('Thu hết'); s = await t.luu(); t.dung(!s.nuoi.some(a => a.t1 && a.t1 < now) && s.kho.sua > (k1.sua || 0), 'thu hết'); await t.cho(300); await t.anh('5-thu');
  s.nuoi = s.nuoi.slice(0, 8); s.nuoi.forEach(a => { a.t0 = 1; a.t1 = 2; a.than = 50; }); s.nuoi.push({ ...s.nuoi[0], ten: 'Tí', t1: 0, lon: now + 9e5 }, { ...s.nuoi[5], ten: 'Tèo', t1: 0, lon: now + 9e5 }); for (const k of ['trungga', 'sua', 'len', 'longtho']) delete s.kho[k]; s.may.len = [{ m: 'khanlen', t1: 5 }]; await t.nap(s); await t.js("document.getElementById('hop').hidden||document.getElementById('hopDong').click()"); await t.nut('Chuồng'); await t.cho(400); await t.anh('6-san');
  const vat = i => t.js(`document.querySelector('.ch[data-l=${['ga', 'ga', 'vit', 'vit', 'tho', 'bo', 'cuu', 'de'][i]}] .vat').click()`), k0 = (await t.luu()).kho; await vat(0); s = await t.luu(); t.dung(s.kho.trungga > (k0.trungga || 0), 'nhặt trứng');
  await vat(5); await t.anh('7-vat'); for (let i = 0; i < 6; i++) { await t.cho(250); await t.nut('Vắt'); } await t.cho(800); s = await t.luu(); t.dung(s.kho.sua >= 1 && !s.nuoi[5].t1, 'vắt sữa');
  for (const [i, sp, n] of [[6, 'len', '8-xen'], [4, 'longtho', '9-chai']]) {
    await vat(i); await t.cho(250); const r = await t.js("(()=>{const r=document.querySelector('.quet canvas').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()"), q = (a, b) => [r[0] + r[2] * a, r[1] + r[3] * b]; await t.chuot('mousePressed', ...q(.12, .3)); let c = 0; for (let b = .3; b < .82; b += .06) { for (const a of c++ % 2 ? [.8, .5, .1] : [.1, .5, .8]) await t.chuot('mouseMoved', ...q(a, b)); if (c === 4) await t.anh(n); } await t.chuot('mouseReleased', ...q(.8, .8)); await t.cho(800); s = await t.luu(); t.dung(s.kho[sp] >= 1, 'lấy ' + sp + ': ' + s.kho[sp]);
  }
  await vat(5); await t.nut('Vuốt ve'); await t.js("document.getElementById('oTen').value='Bò Tèo'"); await t.nut('Đặt tên'); await t.anh('10-the'); s = await t.luu(); t.dung(s.nuoi[5].ten === 'Bò Tèo' && s.dem.vuot === 1, 'đặt tên, vuốt ve'); await t.nut('Đóng');
  await t.js("document.getElementById('tLen').click()"); s = await t.luu(); t.dung(s.kho.khanlen === 9, 'lấy khăn len: ' + s.kho.khanlen); await t.js("document.getElementById('bKho2').click()"); await t.anh('11-kho'); await t.nut('Đóng'); await t.nut('Về vườn'); t.dung(await t.js("document.getElementById('trai').hidden&&!!document.getElementById('giua').offsetParent"), 'về vườn');
  await t.nut('Cài đặt'); await t.nut('Chép mã'); const ma = await t.js("document.getElementById('ma').value"); await t.nut('Xóa vườn'); await t.nut('Bấm lần nữa'); await t.nut('Cài đặt'); await t.js(`document.getElementById('ma').value=${JSON.stringify(ma)}`); await t.nut('Mở mã'); await t.nut('Thay bằng'); t.dung((await t.luu()).nuoi[5].ten === 'Bò Tèo', 'mã vườn giữ tên có dấu');
}
// xem hết đồ trang trí mới: từng nhóm trong tiệm, rồi bày lên vườn
async function bo(t) {
  const S = vuonLon(); S.lv = 40; S.xu = 999999; await t.nap(S); await t.nut('Nhận quà'); await t.nut('Trang trí'); for (const c of Object.keys(L.CHO)) { await t.js(`document.querySelector('[data-cho=${c}]').click()`); await t.anh('tiem-' + c); }
  let n = 0; for (const b of [['lieudo', 'keoc', 'maicot', 'goctet', 'troi0', 'roidao'], ['tudang', 'kegach', 'trauba', 'hosen', 'troi2', 'roimai'], ['sao', 'ketre', 'dencot', 'vomhoa', 'troi4', 'domdom'], ['chuonggio', 'ketrang', 'hongleo', 'bantra', 'troi1', 'tuyet']]) {
    for (const id of b) await chonTrang(t, id); const s = await t.luu(); t.dung(b.every(id => s.trang.bay[L.TRANG[id].cho] === id), 'bày bộ ' + b); await t.nut('Đóng'); await t.js("document.getElementById('giua').scrollTop=0"); await t.cho(n ? 400 : 2600); if (!n) t.dung(await t.js("document.querySelectorAll('#tGio .roidao').length") > 1, 'cánh đào bay'); await t.anh('bo' + ++n); await t.js("document.getElementById('giua').scrollTop=9999"); await t.anh('bo' + n + '-duoi'); await t.nut('Trang trí');
  }
}
await mo('bo', 9488, 1280, 860, bo);
await mo('bodt', 9489, 390, 664, bo);
// tiệm chậu: chậu đất rẻ, chậu đẹp đắt
async function tiem(t) {
  const S = vuonLon(); S.lv = 41; S.xu = 9000; S.chau = S.chau.slice(0, 31); await t.nap(S); await t.nut('Nhận quà'); await t.js("document.querySelector('.chau.mua').scrollIntoView()"); await t.anh('1-ke'); await t.js("document.querySelector('.chau.mua').click()"); await t.anh('2-tiem');
  const xu = (await t.luu()).xu; await t.js("document.querySelector('[data-chau=\"1\"]').click()"); await t.js("document.querySelector('[data-chau=\"5\"]').click()"); const s = await t.luu(); t.dung(s.chau.length === 33 && s.chau[31].cap === 1 && s.chau[32].cap === 5 && xu - s.xu === 290 + 300 + 1450, 'mua chậu đất và chậu đồng: ' + (xu - s.xu)); await t.nut('Đóng'); await t.nut('Trang trí'); await t.nut('Vào tiệm'); t.dung(await t.js("document.querySelectorAll('[data-chau]').length") === 5, 'vào tiệm từ Trang trí');
}
await mo('tiem', 9486, 1280, 860, tiem);
await mo('tiemdt', 9487, 390, 664, tiem);
await mo('chuong', 9484, 1280, 860, t => chuong(t, false));
await mo('chuongdt', 9485, 390, 664, t => chuong(t, true));
process.exit(0);
