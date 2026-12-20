// Hình trong game là ảnh dựng sẵn từ mô hình 3D, nằm ở anh/. Muốn sửa hình: xem xuong-ve/mau.js rồi chạy xuong-ve/xuat.mjs.
(function () {
  const BO = { xanh: 'sauxanh', rua: 'borua', sen: 'ocsen', buom: 'buom', ong: 'ong' };
  const PB = 4; // tăng lên mỗi khi dựng lại ảnh, để máy người chơi tải hình mới
  const anh = ten => `anh/${ten}.webp?v=${PB}`;
  const hinh = (id, lop = '') => `<img class="h ${lop}" src="${anh('vat-' + id)}" alt="" width="160" height="160" draggable="false">`;
  const tach = cap => `<img src="${anh('chau-' + cap)}" alt="" draggable="false">`;
  const tenCay = (id, f) => f ? `cay-${id}-${f}` : 'cay-mam';
  const cay = (id, f) => `<img class="la" src="${anh(tenCay(id, f))}" alt="" draggable="false">`;
  // Tải trước để cây không nháy khi sang giai đoạn mới
  const giu = [], da = new Set();
  function taiTruoc(ds) { for (const id of ds) for (const f of [0, 1, 2, 3]) { const t = tenCay(id, f); if (!da.has(t)) { da.add(t); const i = new Image(); i.src = anh(t); giu.push(i); } } }
  window.V = { anh, hinh, tach, cay, hinhSau: BO, taiTruoc };
})();
