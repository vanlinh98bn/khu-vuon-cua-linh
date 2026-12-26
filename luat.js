// Luật chơi: không đụng tới màn hình, chạy được cả trong node (thu.js).
// Thêm cây mới: thêm một dòng vào CAY và một hình cùng mã trong ve.js.
(function (g) {
  // mã: [tên, cấp mở, giây lớn, giá hạt, giá bán, kinh nghiệm, loại, kiểu cây]
  const CAY = {}, them = (id, ten, lv, t, hat, ban, xp, loai, kieu) => CAY[id] = { id, ten, lv, t, hat, ban, xp, loai, kieu };
  them('dau', 'Dâu tây', 1, 12, 0, 3, 2, 'quả', 'bui');
  them('carot', 'Cà rốt', 1, 20, 2, 5, 3, 'củ', 'cu');
  them('huongduong', 'Hướng dương', 2, 30, 3, 7, 4, 'hoa', 'hoa');
  them('cachua', 'Cà chua', 2, 40, 4, 8, 5, 'rau', 'bui');
  them('vietquat', 'Việt quất', 3, 45, 5, 10, 6, 'quả', 'bui');
  them('ly', 'Hoa ly', 4, 60, 6, 12, 7, 'hoa', 'hoa');
  them('bapcai', 'Bắp cải', 4, 50, 5, 11, 6, 'rau', 'dat');
  them('mamxoi', 'Mâm xôi', 5, 70, 7, 14, 8, 'quả', 'bui');
  them('hong', 'Hoa hồng', 5, 80, 8, 16, 9, 'hoa', 'hoa');
  them('ngo', 'Ngô', 6, 75, 8, 16, 9, 'hạt', 'cao');
  them('oaihuong', 'Oải hương', 7, 90, 9, 18, 10, 'hoa', 'hoa');
  them('catim', 'Cà tím', 7, 85, 9, 17, 10, 'rau', 'bui');
  them('duahau', 'Dưa hấu', 8, 110, 11, 22, 12, 'quả', 'dat');
  them('tulip', 'Tulip', 9, 100, 11, 22, 12, 'hoa', 'hoa');
  them('bido', 'Bí đỏ', 9, 120, 12, 24, 13, 'củ', 'dat');
  them('ot', 'Ớt', 10, 95, 11, 22, 12, 'rau', 'bui');
  them('cuc', 'Cúc họa mi', 11, 110, 12, 25, 13, 'hoa', 'hoa');
  them('chanh', 'Chanh vàng', 11, 130, 14, 28, 15, 'quả', 'bui');
  them('nho', 'Nho tím', 12, 140, 15, 30, 16, 'quả', 'gian');
  them('camtu', 'Cẩm tú cầu', 13, 150, 16, 33, 17, 'hoa', 'hoa');
  them('khoai', 'Khoai tây', 13, 120, 14, 28, 15, 'củ', 'cu');
  them('dao', 'Đào', 14, 165, 18, 36, 19, 'quả', 'bui');
  them('thanhlong', 'Thanh long', 15, 180, 20, 40, 21, 'quả', 'gian');
  them('sen', 'Hoa sen', 16, 190, 21, 43, 22, 'hoa', 'hoa');
  them('dua', 'Dứa', 17, 200, 22, 45, 23, 'quả', 'dat');
  them('hoatrang', 'Hoa quỳnh', 18, 220, 25, 52, 26, 'hoa', 'hoa');
  them('quasao', 'Khế', 19, 240, 28, 58, 29, 'quả', 'bui');
  them('keomay', 'Cherry', 20, 260, 30, 64, 32, 'quả', 'bui');

  them('lua', 'Lúa', 2, 35, 3, 7, 4, 'hạt', 'lua');
  them('cucai', 'Củ cải đỏ', 3, 35, 4, 9, 5, 'củ', 'cu');
  them('vantho', 'Vạn thọ', 6, 70, 7, 15, 8, 'hoa', 'hoa');
  them('dauhalan', 'Đậu hà lan', 8, 85, 10, 19, 10, 'rau', 'gian');
  them('tao', 'Táo đỏ', 10, 115, 12, 24, 13, 'quả', 'bui');
  them('suplo', 'Súp lơ', 12, 120, 14, 28, 15, 'rau', 'dat');
  them('cam', 'Cam', 14, 150, 17, 34, 18, 'quả', 'bui');
  them('namhuong', 'Nấm hương', 15, 130, 17, 35, 18, 'rau', 'dat');
  them('mai', 'Mai vàng', 16, 180, 20, 42, 21, 'hoa', 'hoa');
  them('chuoi', 'Chuối', 18, 200, 24, 49, 25, 'quả', 'cao');
  them('xoai', 'Xoài', 21, 260, 32, 67, 33, 'quả', 'bui');
  them('lan', 'Lan hồ điệp', 22, 270, 34, 72, 35, 'hoa', 'hoa');
  them('dudu', 'Đu đủ', 23, 270, 35, 74, 36, 'quả', 'cao');
  them('luu', 'Lựu', 24, 280, 37, 78, 38, 'quả', 'bui');
  them('vai', 'Vải', 26, 290, 40, 84, 40, 'quả', 'bui');
  them('mangcut', 'Măng cụt', 28, 300, 44, 92, 44, 'quả', 'bui');
  // Đợt 3: mỗi cấp từ 29 đến 82 mở một loại. Giờ lớn, giá và kinh nghiệm tăng đều theo cấp.
  const them3 = (id, ten, lv, loai, kieu) => { const d = lv - 28; them(id, ten, lv, 300 + d * 4, Math.round(44 + d * 2.4), Math.round(92 + d * 5.5), Math.round(44 + d * 2.2), loai, kieu); };
  [['oi', 'Ổi', 25, 'quả'], ['xalach', 'Xà lách', 27, 'rau'],
    ['dongtien', 'Đồng tiền', 29, 'hoa'], ['le', 'Lê', 30, 'quả'], ['quyt', 'Quýt', 31, 'quả'], ['duachuot', 'Dưa chuột', 32, 'rau'],
    ['hanhtay', 'Hành tây', 33, 'củ'], ['dambut', 'Dâm bụt', 34, 'hoa'], ['kiwi', 'Kiwi', 35, 'quả'], ['bongcai', 'Bông cải xanh', 36, 'rau'],
    ['anhdao', 'Hoa anh đào', 37, 'hoa'], ['khoailang', 'Khoai lang', 38, 'củ'], ['buoi', 'Bưởi', 39, 'quả'], ['otchuong', 'Ớt chuông', 40, 'rau'],
    ['thuytien', 'Thủy tiên', 41, 'hoa'], ['man', 'Mận đỏ', 42, 'quả'], ['luami', 'Lúa mì', 43, 'hạt'], ['dualuoi', 'Dưa lưới', 44, 'quả'],
    ['camchuong', 'Cẩm chướng', 45, 'hoa'], ['quat', 'Quất', 46, 'quả'], ['bo', 'Bơ', 47, 'quả'], ['toi', 'Tỏi', 48, 'củ'],
    ['hongqua', 'Hồng giòn', 49, 'quả'], ['baby', 'Hoa baby', 50, 'hoa'], ['daubap', 'Đậu bắp', 51, 'rau'], ['duaxiem', 'Dừa xiêm', 52, 'quả'],
    ['nhan', 'Nhãn', 53, 'quả'], ['hoagiay', 'Hoa giấy', 54, 'hoa'], ['caphe', 'Cà phê', 55, 'hạt'], ['mo', 'Mơ', 56, 'quả'],
    ['maudon', 'Mẫu đơn', 57, 'hoa'], ['bau', 'Bầu', 58, 'rau'], ['chanhday', 'Chanh dây', 59, 'quả'], ['cuden', 'Củ dền', 60, 'củ'],
    ['na', 'Na', 61, 'quả'], ['thuocduoc', 'Thược dược', 62, 'hoa'], ['chomchom', 'Chôm chôm', 63, 'quả'], ['mangtay', 'Măng tây', 64, 'rau'],
    ['hongxiem', 'Hồng xiêm', 65, 'quả'], ['rum', 'Hoa rum', 66, 'hoa'], ['dauphong', 'Đậu phộng', 67, 'hạt'], ['vusua', 'Vú sữa', 68, 'quả'],
    ['nhoxanh', 'Nho xanh', 69, 'quả'], ['hoasung', 'Hoa súng', 70, 'hoa'], ['suhao', 'Su hào', 71, 'củ'], ['gung', 'Gừng', 72, 'củ'],
    ['dautam', 'Dâu tằm', 73, 'quả'], ['cucvang', 'Cúc vàng', 74, 'hoa'], ['khoqua', 'Khổ qua', 75, 'rau'], ['sung', 'Sung ngọt', 76, 'quả'],
    ['cacao', 'Ca cao', 77, 'hạt'], ['trangnguyen', 'Trạng nguyên', 78, 'hoa'], ['bonbon', 'Bòn bon', 79, 'quả'], ['bapcaitim', 'Bắp cải tím', 80, 'rau'],
    ['saurieng', 'Sầu riêng', 81, 'quả'], ['mit', 'Mít', 82, 'quả'],
  ].forEach(c => them3(...c, 'bui'));
  // Giữ thứ tự theo cấp mở: đơn hàng và thanh hạt giống dựa vào thứ tự này
  { const ds = Object.values(CAY).sort((a, b) => a.lv - b.lv); for (const c of ds) { delete CAY[c.id]; CAY[c.id] = c; } }

  const MAY = {
    ep: { ten: 'Quầy nước ép', lv: 3 }, lo: { ten: 'Lò bánh', lv: 5 }, hoa: { ten: 'Bàn cắm hoa', lv: 7 },
    con: { ten: 'Nhà côn trùng', lv: 10 }, say: { ten: 'Lò sấy', lv: 30 }, goi: { ten: 'Xưởng đóng gói', lv: 40 }, huong: { ten: 'Xưởng tinh dầu', lv: 50 },
    len: { ten: 'Xưởng len', lv: 16, trai: 1 }, // đứng trong khu chuồng trại, không chiếm tầng kệ
  };
  const MON = {}, mon = (id, ten, may, lv, t, can, ban, mau) => MON[id] = { id, ten, may, lv, t, can, ban, mau, xp: Math.round(ban / 2.2) };
  mon('epdau', 'Nước ép dâu', 'ep', 3, 25, { dau: 3 }, 16, '#f2506a');
  mon('epvq', 'Sinh tố việt quất', 'ep', 4, 40, { vietquat: 2, dau: 1 }, 34, '#6a6fd8');
  mon('epdua', 'Nước dưa hấu', 'ep', 8, 50, { duahau: 2 }, 62, '#ff6f61');
  mon('epchanh', 'Nước chanh', 'ep', 11, 45, { chanh: 2 }, 78, '#ffd94a');
  mon('epnho', 'Nước nho', 'ep', 12, 60, { nho: 2, dau: 2 }, 92, '#8b4fb5');
  mon('eptl', 'Sinh tố thanh long', 'ep', 15, 70, { thanhlong: 2, chanh: 1 }, 150, '#e6428f');
  mon('bmx', 'Bánh mâm xôi', 'lo', 5, 50, { mamxoi: 2, dau: 2 }, 48, '#d63a78');
  mon('bngo', 'Bánh ngô', 'lo', 6, 50, { ngo: 2 }, 46, '#ffc93c');
  mon('bbi', 'Bánh bí đỏ', 'lo', 9, 65, { bido: 2 }, 68, '#f08a2c');
  mon('bcr', 'Bánh cà rốt', 'lo', 7, 45, { carot: 4 }, 34, '#f59b4c');
  mon('bdao', 'Bánh đào', 'lo', 14, 75, { dao: 2, vietquat: 1 }, 118, '#ffab91');
  mon('bmay', 'Bánh cherry', 'lo', 20, 90, { keomay: 2, quasao: 1 }, 260, '#c9a7f5');
  mon('bohd', 'Bó hướng dương', 'hoa', 7, 45, { huongduong: 2, ly: 1 }, 44, '#ffcf33');
  mon('bohong', 'Bó hồng oải hương', 'hoa', 8, 55, { hong: 2, oaihuong: 1 }, 70, '#e2425c');
  mon('botulip', 'Giỏ tulip', 'hoa', 10, 60, { tulip: 2, cachua: 1 }, 74, '#ff7aa8');
  mon('bocuc', 'Vòng cúc họa mi', 'hoa', 13, 65, { cuc: 2, camtu: 1 }, 114, '#7fb4f0');
  mon('botrang', 'Bó quỳnh sen', 'hoa', 18, 90, { hoatrang: 2, sen: 1 }, 205, '#a9b8ff');

  mon('bgao', 'Bánh gạo', 'lo', 5, 45, { lua: 3 }, 34, '#efe3c4');
  mon('eptao', 'Nước ép táo', 'ep', 10, 50, { tao: 2 }, 66, '#d9b04a');
  mon('epcam', 'Nước cam', 'ep', 14, 55, { cam: 2 }, 94, '#f08a1c');
  mon('bomai', 'Bó mai vạn thọ', 'hoa', 16, 80, { mai: 2, vantho: 1 }, 132, '#e3b94a');
  mon('bchuoi', 'Bánh chuối', 'lo', 18, 80, { chuoi: 2, lua: 1 }, 142, '#f9ecc4');
  mon('epxoai', 'Sinh tố xoài', 'ep', 21, 80, { xoai: 2 }, 178, '#f5b52a');
  mon('bolan', 'Giỏ lan hồ điệp', 'hoa', 22, 90, { lan: 2 }, 190, '#e9a4d2');
  mon('epoi', 'Nước ép ổi', 'ep', 25, 80, { oi: 2 }, 198, '#b9cc62');
  mon('bodongtien', 'Bó đồng tiền thủy tiên', 'hoa', 41, 96, { dongtien: 2, thuytien: 1 }, 468, '#e6d8b8');
  mon('epkiwi', 'Nước ép kiwi', 'ep', 35, 90, { kiwi: 2 }, 341, '#7fae2c');
  mon('bkhoailang', 'Bánh khoai lang', 'lo', 38, 93, { khoailang: 2, lua: 1 }, 391, '#c79ad0');
  mon('epbo', 'Sinh tố bơ', 'ep', 47, 102, { bo: 2 }, 512, '#a9c25a');
  mon('bocamchuong', 'Bó cẩm chướng baby', 'hoa', 50, 105, { camchuong: 2, baby: 1 }, 761, '#d8c2cc');
  mon('epduaxiem', 'Nước dừa', 'ep', 52, 107, { duaxiem: 2 }, 582, '#e6ebe4');
  mon('epcaphe', 'Cà phê đá', 'ep', 55, 110, { caphe: 3 }, 940, '#4a2814');
  mon('bomaudon', 'Bó mẫu đơn', 'hoa', 57, 112, { maudon: 2, baby: 1 }, 932, '#c9b8a6');
  mon('epchanhday', 'Nước chanh dây', 'ep', 59, 114, { chanhday: 2 }, 684, '#eda21a');
  mon('bothuocduoc', 'Bó thược dược hoa rum', 'hoa', 66, 121, { thuocduoc: 2, rum: 1 }, 1117, '#4a3f5c');
  mon('bdauphong', 'Bánh đậu phộng', 'lo', 67, 122, { dauphong: 2, luami: 1 }, 1026, '#f0dcb0');
  mon('bcacao', 'Bánh ca cao', 'lo', 77, 132, { cacao: 2, luami: 1 }, 1169, '#6d3c22');
  mon('botrangnguyen', 'Bó trạng nguyên', 'hoa', 78, 133, { trangnguyen: 2, cucvang: 1 }, 1403, '#3f5a42');
  mon('bsaurieng', 'Bánh sầu riêng', 'lo', 81, 136, { saurieng: 2, luami: 1 }, 1226, '#f8ecb0');
  // Nhà côn trùng dùng bọ bắt được. Bọ nằm trong kho như nông sản, mã trùng tên ảnh.
  const BO = {}; [['sauxanh', 'Sâu xanh', 'xanh', 4], ['borua', 'Bọ rùa', 'rua', 5], ['ocsen', 'Ốc sên', 'sen', 5], ['buom', 'Bươm bướm', 'buom', 6], ['ong', 'Ong mật', 'ong', 6]].forEach(([id, ten, sau, ban]) => BO[id] = { id, ten, sau, ban, bo: 1 });
  mon('matong', 'Mật ong', 'con', 10, 60, { ong: 3, huongduong: 2 }, 78, '#e09a1a');
  mon('phanhuuco', 'Phân bón hữu cơ', 'con', 10, 45, { ocsen: 3 }, 30, '#5a3d26'); MON.phanhuuco.phan = 4; // cho thẳng 4 phân bón, không vào kho
  mon('hopborua', 'Hộp bọ rùa trừ rệp', 'con', 12, 60, { borua: 3 }, 38, '#b98a58');
  mon('longbuom', 'Lồng kính bướm', 'con', 15, 75, { buom: 3, cuc: 2 }, 110, '#8fb4a0');
  mon('khanlua', 'Khăn lụa', 'con', 20, 90, { sauxanh: 5, oaihuong: 1 }, 90, '#b98ac0');
  mon('schuoi', 'Chuối sấy', 'say', 30, 80, { chuoi: 3 }, 205, '#f0cf7c');
  mon('snho', 'Nho khô', 'say', 30, 80, { nho: 4 }, 170, '#6d3a3c');
  mon('sxoai', 'Xoài sấy', 'say', 32, 85, { xoai: 3 }, 280, '#f5ae3a');
  mon('snam', 'Nấm hương khô', 'say', 33, 85, { namhuong: 4 }, 195, '#a87848');
  mon('tracuc', 'Trà hoa cúc', 'say', 34, 80, { cuc: 5, matong: 1 }, 275, '#d9a03a');
  mon('gqua', 'Giỏ trái cây', 'goi', 40, 90, { tao: 2, cam: 2, nho: 2 }, 250, '#a83a3a');
  mon('gbanh', 'Hộp bánh hai vị', 'goi', 40, 90, { bcr: 1, bmx: 1 }, 125, '#d8b4b8');
  mon('gmat', 'Hộp mật ong chanh', 'goi', 41, 90, { matong: 2, chanh: 3 }, 320, '#3f5a42');
  mon('gsay', 'Hộp trái cây sấy', 'goi', 42, 100, { schuoi: 1, sxoai: 1, snho: 1 }, 850, '#8a4a34');
  mon('gtra', 'Hộp trà mật ong', 'goi', 44, 100, { tracuc: 2, matong: 1 }, 820, '#e6dcc4');
  mon('tinhdau', 'Tinh dầu oải hương', 'huong', 50, 100, { oaihuong: 8 }, 240, '#8a6ab8');
  mon('nuochoahong', 'Nước hoa hồng', 'huong', 50, 100, { hong: 8 }, 215, '#e58a9c');
  mon('xaphongcam', 'Xà phòng cam mật ong', 'huong', 52, 100, { cam: 4, matong: 1 }, 300, '#f0a24a');
  mon('nensen', 'Nến hương sen', 'huong', 54, 105, { sen: 4, matong: 1 }, 350, '#e6b8c0');
  mon('nuochoalan', 'Nước hoa lan', 'huong', 56, 110, { lan: 4, hoatrang: 2 }, 560, '#d9a0cc');
  mon('nuochoadao', 'Nước hoa anh đào', 'huong', 58, 110, { anhdao: 4, hong: 2 }, 830, '#f3c0cc');
  for (const [id, ten, c, n] of [['skhoai', 'Khoai lang sấy', 'khoailang', 3], ['snhan', 'Long nhãn', 'nhan', 4], ['smo', 'Mơ sấy', 'mo', 3], ['smit', 'Mít sấy', 'mit', 2]]) mon(id, ten, 'say', CAY[c].lv, 95, { [c]: n }, Math.round(CAY[c].ban * n * 1.35), '#e0a04a');
  mon('gtet', 'Hộp quà Tết', 'goi', Math.max(MON.snhan.lv, MON.smo.lv), 120, { snhan: 1, smo: 1, tracuc: 1 }, Math.round((MON.snhan.ban + MON.smo.ban + 275) * 1.25), '#a3262a');
  // Vật nuôi: ăn một bữa (chọn một trong các thức ăn), sau t giây thì cho sản phẩm. Không ăn thì chỉ ngừng cho, không ốm không chết.
  const NUOI = {
    ga: { ten: 'Gà', lv: 6, gia: 120, max: 12, an: { lua: 2, ngo: 1 }, t: 150, sp: 'trungga', cach: 'nhat', con: 'gacon', goi: 'Gà con' },
    vit: { ten: 'Vịt', lv: 12, gia: 300, max: 10, an: { lua: 3, ocsen: 1 }, t: 180, sp: 'trungvit', cach: 'nhat', con: 'vitcon', goi: 'Vịt con' },
    tho: { ten: 'Thỏ', lv: 16, gia: 550, max: 10, an: { carot: 4, bapcai: 2 }, t: 210, sp: 'longtho', cach: 'chai', goi: 'Thỏ con' },
    bo: { ten: 'Bò sữa', lv: 22, gia: 1400, max: 6, an: { ngo: 4, khoailang: 1 }, t: 270, sp: 'sua', cach: 'vat', goi: 'Bê con' },
    cuu: { ten: 'Cừu', lv: 30, gia: 2800, max: 8, an: { cucai: 6, xalach: 1 }, t: 330, sp: 'len', cach: 'xen', goi: 'Cừu con' },
    de: { ten: 'Dê', lv: 40, gia: 5000, max: 8, an: { bapcai: 6, xalach: 1, daubap: 1 }, t: 360, sp: 'suade', cach: 'vat', goi: 'Dê con' },
  };
  for (const k in NUOI) NUOI[k].id = k;
  const SP = {}; [['trungga', 'Trứng gà', 'ga', 24], ['trungvit', 'Trứng vịt', 'vit', 40], ['longtho', 'Lông thỏ', 'tho', 62], ['sua', 'Sữa bò', 'bo', 120], ['len', 'Len cừu', 'cuu', 175], ['suade', 'Sữa dê', 'de', 240]].forEach(([id, ten, nuoi, ban]) => SP[id] = { id, ten, nuoi, ban, xp: Math.round(ban / 3), lv: NUOI[nuoi].lv });
  mon('bbonglan', 'Bánh bông lan', 'lo', 8, 55, { trungga: 2, lua: 1 }, 74, '#efcf7a');
  mon('btrungmuoi', 'Bánh trứng muối', 'lo', 13, 70, { trungvit: 2, lua: 2 }, 126, '#d9983f');
  mon('epsuadau', 'Sữa dâu', 'ep', 22, 75, { dau: 5, sua: 1 }, 180, '#f2b4bd');
  mon('bflan', 'Bánh flan', 'lo', 23, 85, { trungga: 2, sua: 1 }, 225, '#f0c867');
  mon('suabap', 'Sữa ngô', 'ep', 24, 80, { ngo: 3, sua: 1 }, 225, '#f3dc8a');
  mon('bphomai', 'Bánh phô mai dê', 'lo', 40, 100, { suade: 1, trungga: 2, vietquat: 3 }, 430, '#f7ecc9');
  mon('goilong', 'Gối lông thỏ', 'len', 16, 80, { longtho: 3 }, 250, '#cdbfae');
  mon('khanlen', 'Khăn len', 'len', 30, 95, { len: 2 }, 470, '#a8483c');
  mon('mulen', 'Mũ len', 'len', 31, 95, { len: 2, longtho: 1 }, 560, '#4f6d86');
  { const ds = Object.values(MON).sort((a, b) => a.lv - b.lv); for (const c of ds) { delete MON[c.id]; MON[c.id] = c; } }

  // Đồ trang trí: [mã, tên, chỗ đặt, cấp, giá]. Mỗi chỗ bày một món; mua rồi thì đổi qua lại thoải mái.
  const CHO = { tran: 'Treo trên giàn', ke: 'Mặt kệ gỗ', cot: 'Cột giàn', dat: 'Góc sân vườn', nen: 'Nền trời', gio: 'Trong gió' };
  const TRANG = {}; [
    ['denday', 'Dây đèn vàng', 'tran', 3, 150], ['denlong', 'Đèn lồng Hội An', 'tran', 8, 600], ['chuonggio', 'Chuông gió tre', 'tran', 14, 1500], ['codao', 'Dây hoa anh đào', 'tran', 24, 6000], ['noel', 'Vòng lá Giáng sinh', 'tran', 5, 300],
    ['ketrang', 'Kệ sơn trắng', 'ke', 6, 400], ['kexanh', 'Kệ xanh rêu', 'ke', 12, 1200], ['keda', 'Kệ đá cẩm thạch', 'ke', 28, 9000],
    ['thuongxuan', 'Dây thường xuân', 'cot', 4, 250], ['hoagiaycot', 'Hoa giấy leo cột', 'cot', 16, 2200], ['hongleo', 'Hồng leo', 'cot', 26, 8000],
    ['lieudo', 'Dây hoa Tết', 'tran', 2, 200], ['sao', 'Trăng sao đồng', 'tran', 10, 900], ['tudang', 'Giàn tử đằng', 'tran', 18, 3200],
    ['ketre', 'Kệ tre', 'ke', 9, 700], ['keoc', 'Kệ óc chó nẹp đồng', 'ke', 18, 3000], ['kegach', 'Kệ gạch bông', 'ke', 22, 5500],
    ['trauba', 'Trầu bà leo cột', 'cot', 7, 450], ['maicot', 'Mai vàng quấn cột', 'cot', 11, 1000], ['dencot', 'Đèn đồng thường xuân', 'cot', 21, 4500],
    ['goctet', 'Góc Tết sum vầy', 'dat', 6, 500], ['bantra', 'Bàn trà dưới ô', 'dat', 15, 1800], ['vomhoa', 'Cổng vòm hoa hồng', 'dat', 24, 6500], ['hosen', 'Hồ sen cầu gỗ', 'dat', 28, 10000],
    ['troi0', 'Sớm trên đỉnh mây', 'nen', 2, 150], ['troi1', 'Trưa trong', 'nen', 2, 150], ['troi2', 'Chiều hồng', 'nen', 2, 150], ['troi3', 'Hoàng hôn', 'nen', 2, 150], ['troi4', 'Đêm trăng', 'nen', 2, 150],
    ['roidao', 'Cánh đào bay', 'gio', 4, 250], ['roimai', 'Cánh mai bay', 'gio', 4, 250], ['tuyet', 'Tuyết nhẹ', 'gio', 6, 400], ['domdom', 'Đom đóm', 'gio', 12, 1200],
    ['hangrao', 'Hàng rào trắng', 'dat', 5, 350], ['ghego', 'Ghế gỗ và bình tưới', 'dat', 10, 900], ['daiphun', 'Đài phun nước', 'dat', 20, 4000], ['xichdu', 'Xích đu hoa', 'dat', 32, 14000],
  ].sort((a, b) => a[3] - b[3]).forEach(([id, ten, cho, lv, gia]) => TRANG[id] = { id, ten, cho, lv, gia });

  const CAP = [null, { ten: 'Chậu đất nung' }, { ten: 'Chậu men ngọc', gia: 60 }, { ten: 'Chậu sứ vẽ lam', gia: 160 }, { ten: 'Chậu đá cẩm thạch', gia: 380 }, { ten: 'Chậu đồng thau', gia: 850 }];
  const SAU = { xanh: 'Sâu xanh', rua: 'Bọ rùa', sen: 'Ốc sên', buom: 'Bươm bướm', ong: 'Ong mật' };
  const KHACH = { cao: 'Tiệm hoa Mộc Lan', tho: 'Quán trà An Nhiên', meo: 'Tiệm bánh Lò Gạch', gau: 'Nhà hàng Sông Quê', ech: 'Chợ phiên Bến Đá', cut: 'Khách sạn Đỉnh Gió' };
  const VUNG = ['Sớm trên đỉnh mây', 'Trưa trong', 'Chiều hồng', 'Hoàng hôn', 'Đêm trăng'];
  const MAXCHAU = 56; // 7 tầng, mỗi tầng một xưởng

  const NV = [
    ['Thu hoạch 6 quả dâu tây', 'thu.dau', 6, 15, 1], ['Thu hoạch 6 củ cà rốt', 'thu.carot', 6, 20, 1],
    ['Giao 1 đơn hàng', 'giao', 1, 25, 1], ['Bắt 3 con bọ trên cây', 'sau', 3, 25, 2],
    ['Trồng hướng dương, thu 6 bông', 'thu.huongduong', 6, 35, 1], ['Có 8 chậu cây', 'chau', 8, 50, 2],
    ['Thu 10 quả việt quất', 'thu.vietquat', 10, 60, 2], ['Làm 2 món ở xưởng', 'lam', 2, 70, 2],
    ['Nâng cấp 1 chậu', 'nang', 1, 80, 2], ['Thu 10 bông hoa ly', 'thu.ly', 10, 90, 2],
    ['Giao tổng cộng 12 đơn', 'giao', 12, 120, 3], ['Thu 12 quả mâm xôi', 'thu.mamxoi', 12, 130, 2],
    ['Bắt tổng cộng 25 con bọ', 'sau', 25, 150, 3], ['Có 12 chậu cây', 'chau', 12, 180, 3],
    ['Làm tổng cộng 15 món', 'lam', 15, 220, 3], ['Thu 16 quả dưa hấu', 'thu.duahau', 16, 250, 3],
    ['Giao tổng cộng 40 đơn', 'giao', 40, 320, 4], ['Nâng cấp tổng cộng 12 lần', 'nang', 12, 400, 4],
    ['Thu 20 chùm nho', 'thu.nho', 20, 450, 4], ['Có 24 chậu cây', 'chau', 24, 800, 5],
    ['Thu 20 hoa quỳnh', 'thu.hoatrang', 20, 900, 5], ['Thu 20 quả cherry', 'thu.keomay', 20, 1200, 8],
    ['Thu 60 bông lúa', 'thu.lua', 60, 1300, 5], ['Thu 20 quả xoài', 'thu.xoai', 20, 1400, 5], ['Có 32 chậu cây', 'chau', 32, 1800, 6],
    ['Thu 30 bông lan hồ điệp', 'thu.lan', 30, 2000, 6], ['Thu 30 quả măng cụt', 'thu.mangcut', 30, 2500, 8], ['Có 40 chậu cây', 'chau', 40, 4000, 10],
    ['Chăm cây 60 lần', 'cham', 60, 4000, 8], ['Nuôi 3 con vật', 'nuoi', 3, 4200, 8], ['Nhặt 20 quả trứng gà', 'sp.trungga', 20, 4500, 8], ['Cho vật nuôi ăn 40 bữa', 'an', 40, 4800, 8],
    ['Lấy 20 bình sữa bò', 'sp.sua', 20, 5200, 10], ['Lấy 20 cuộn len', 'sp.len', 20, 6000, 10], ['Nuôi 12 con vật', 'nuoi', 12, 8000, 12], ['Có 56 chậu cây', 'chau', 56, 12000, 15],
  ];

  const rnd = n => Math.floor(Math.random() * n), boc = a => a[rnd(a.length)];
  const vat = id => CAY[id] || MON[id] || BO[id] || SP[id];
  // Việc chăm cây: bình tưới, kéo tỉa, xẻng vun. Mỗi lần chăm bớt 9% giờ lớn; chăm từ 2 lần thì có thể thu thêm 1.
  const CHAM = { tuoi: { ten: 'Cần tưới nước', xong: 'Đã tưới', hinh: 'binhtuoi' }, tia: { ten: 'Cần tỉa lá', xong: 'Đã tỉa lá', hinh: 'keotia' }, vun: { ten: 'Cần vun đất', xong: 'Đã vun đất', hinh: 'xeng' } };
  const xpCan = lv => Math.round(14 + 12 * Math.pow(lv, 1.55));
  const moCay = S => Object.values(CAY).filter(c => c.lv <= S.lv);
  const moMon = S => Object.values(MON).filter(m => m.lv <= S.lv);
  const co = (S, id) => S.kho[id] || 0;

  function moi(now) {
    const S = { v: 1, xu: 20, lv: 1, xp: 0, bon: 3, chau: [], kho: {}, don: [], may: Object.fromEntries(Object.keys(MAY).map(k => [k, []])), sk: 1, trang: { co: [], bay: {} }, dem: { thu: {}, lam: 0, sau: 0, giao: 0, nang: 0, cham: 0, an: 0, tong: 0, vuot: 0, sp: {}, loaisau: {} }, nv: 0, qua: '', sauLuc: now + 15000, chamLuc: now + 6000, nuoi: [], ngay: null };
    for (let i = 0; i < 6; i++) S.chau.push({ c: null, cap: 1 });
    for (let i = 0; i < 3; i++) S.don.push(taoDon(S, i === 0));
    return S;
  }
  // Ghép bản lưu với khung mặc định để bản cũ hoặc bản bị sửa tay vẫn mở được
  function sua(o, now) {
    const S = moi(now);
    if (!o || o.v !== 1 || !Array.isArray(o.chau)) return null;
    const so = (x, d) => Number.isFinite(x) && x >= 0 ? Math.floor(x) : d;
    for (const k of ['xu', 'xp', 'bon', 'nv']) S[k] = so(o[k], S[k]);
    S.lv = Math.max(1, so(o.lv, 1)); S.qua = String(o.qua || '');
    S.chau = o.chau.slice(0, MAXCHAU).map(p => ({ c: CAY[p.c] ? p.c : null, t0: +p.t0 || now, t1: +p.t1 || now, cap: Math.min(5, Math.max(1, so(p.cap, 1))), sau: SAU[p.sau] ? p.sau : null, can: CHAM[p.can] ? p.can : null, cs: Math.min(9, so(p.cs, 0)) }));
    while (S.chau.length < 6) S.chau.push({ c: null, cap: 1 });
    for (const k in o.kho || {}) if (vat(k)) S.kho[k] = so(o.kho[k], 0);
    S.don = [0, 1, 2].map(i => { const d = (o.don || [])[i]; return d && d.cho ? { cho: +d.cho || now } : d && KHACH[d.k] && d.can && Object.keys(d.can).every(vat) ? { k: d.k, can: Object.fromEntries(Object.entries(d.can).map(([a, b]) => [a, so(b, 1)])), xu: so(d.xu, 5), xp: so(d.xp, 2), bon: so(d.bon, 0) } : taoDon(S); });
    for (const k in MAY) S.may[k] = ((o.may || {})[k] || []).filter(j => MON[j.m]).slice(0, 3).map(j => ({ m: j.m, t1: +j.t1 || now }));
    const d = o.dem || {};
    for (const k of ['lam', 'sau', 'giao', 'nang', 'cham', 'an', 'vuot']) S.dem[k] = so(d[k], 0);
    for (const k in d.sp || {}) if (SP[k]) S.dem.sp[k] = so(d.sp[k], 0);
    for (const k in d.thu || {}) if (CAY[k]) S.dem.thu[k] = so(d.thu[k], 0);
    S.dem.tong = so(d.tong, Object.values(S.dem.thu).reduce((a, b) => a + b, 0));
    for (const k in d.loaisau || {}) if (SAU[k]) S.dem.loaisau[k] = so(d.loaisau[k], 0);
    if (!o.sk) for (const b of Object.values(BO)) S.kho[b.id] = S.dem.loaisau[b.sau] || 0; // vườn cũ: trả lại số bọ đã bắt trước khi có nhà côn trùng
    S.nuoi = (Array.isArray(o.nuoi) ? o.nuoi : []).filter(a => a && Object.hasOwn(NUOI, a.l)).filter((a, i, ds) => ds.slice(0, i).filter(b => b.l === a.l).length < NUOI[a.l].max).map(a => ({ l: a.l, ten: tenSach(a.ten) || NUOI[a.l].ten, than: Math.min(100, so(a.than, 0)), t0: so(a.t0, 0), t1: so(a.t1, 0), lon: so(a.lon, 0), ve: so(a.ve, 0) }));
    const ng = o.ngay; if (ng && Array.isArray(ng.ds)) S.ngay = { ngay: String(ng.ngay || '').slice(0, 12), thuong: !!ng.thuong, ds: ng.ds.filter(v => v && Object.hasOwn(VIECNGAY, v.k)).slice(0, 3).map(v => ({ k: v.k, n: Math.max(1, so(v.n, 1)), dau: so(v.dau, 0), nhan: !!v.nhan })) };
    const tr = o.trang || {}; S.trang.co = (Array.isArray(tr.co) ? tr.co : []).filter(k => TRANG[k]);
    for (const c in CHO) if (S.trang.co.includes((tr.bay || {})[c]) && TRANG[tr.bay[c]].cho === c) S.trang.bay[c] = tr.bay[c];
    return S;
  }

  // Khách chỉ đặt món làm từ trứng, sữa, len khi vườn đã nuôi con vật đó
  const lamDuoc = (S, m) => Object.keys(m.can).every(k => MON[k] ? lamDuoc(S, MON[k]) : !SP[k] || S.nuoi.some(a => a.l === SP[k].nuoi && !a.lon));
  function taoDon(S, de) {
    const can = {}, cay = moCay(S).slice(-7), ms = moMon(S).filter(m => !m.phan && lamDuoc(S, m)).slice(-8), sp = Object.values(SP).filter(p => S.nuoi.some(a => a.l === p.nuoi && !a.lon));
    const loai = de ? 1 : 1 + rnd(S.lv >= 3 ? 3 : 2);
    let tien = 0, xp = 0;
    for (let i = 0; i < loai; i++) {
      const m = ms.length && Math.random() < .3, u = !de && !m && sp.length && Math.random() < .25, v = de ? CAY.dau : boc(m ? ms : u ? sp : cay);
      if (can[v.id]) continue;
      const n = can[v.id] = m || u ? 1 + rnd(2) : 2 + rnd(S.lv < 5 ? 3 : 5);
      tien += v.ban * n; xp += v.xp * n * .6;
    }
    const dung = S.don.filter(d => d && d.k).map(d => d.k);
    return { k: boc(Object.keys(KHACH).filter(k => !dung.includes(k))), can, xu: Math.round(tien * 1.7 + 4), xp: Math.max(3, Math.round(xp)), bon: Math.random() < .35 ? 1 : 0 };
  }

  // Cộng kinh nghiệm, trả về danh sách cấp vừa lên
  function congXp(S, n) {
    const len = []; S.xp += n;
    while (S.xp >= xpCan(S.lv)) { S.xp -= xpCan(S.lv); S.lv++; S.bon += 2; S.xu += 15 + S.lv * 5; len.push(S.lv); }
    return len;
  }
  const chin = (p, now) => !!p.c && now >= p.t1;
  const pha = (p, now) => { if (!p.c) return -1; if (now >= p.t1) return 3; const f = (now - p.t0) / (p.t1 - p.t0); return f < .25 ? 0 : f < .6 ? 1 : 2; };

  function trong(S, i, id, now) {
    const p = S.chau[i], c = CAY[id];
    if (!p || p.c || !c || c.lv > S.lv) return 'Chưa trồng được';
    if (S.xu < c.hat) return 'Không đủ xu mua hạt';
    S.xu -= c.hat; p.c = id; p.t0 = now; p.t1 = now + c.t * 1000 * (1 - .08 * (p.cap - 1)); p.sau = null; p.can = null; p.cs = 0;
  }
  function thu(S, i, now) {
    const p = S.chau[i]; if (!p || !chin(p, now)) return null;
    const c = CAY[p.c], them = p.cs >= 2 && Math.random() < .5 ? 1 : 0, n = 2 + (Math.random() < .12 * (p.cap - 1) ? 1 : 0) + them;
    S.kho[c.id] = co(S, c.id) + n; S.dem.thu[c.id] = (S.dem.thu[c.id] || 0) + n; S.dem.tong += n;
    p.c = null; p.sau = null; p.can = null; p.cs = 0;
    return { c, n, them, len: congXp(S, c.xp) };
  }
  function bon(S, i, now) {
    const p = S.chau[i]; if (!p || !p.c || chin(p, now)) return 'Phân bón dùng cho cây đang lớn';
    if (S.bon < 1) return 'Hết phân bón. Bắt bọ và giao đơn để có thêm';
    S.bon--; p.t1 = now; p.sau = null; p.can = null;
  }
  function bat(S, i) {
    const p = S.chau[i]; if (!p || !p.sau) return null;
    const l = p.sau, xu = 2 + S.lv, b = Math.random() < .3 ? 1 : 0;
    p.sau = null; S.xu += xu; S.bon += b; S.dem.sau++; S.dem.loaisau[l] = (S.dem.loaisau[l] || 0) + 1;
    const id = Object.values(BO).find(b => b.sau === l).id; S.kho[id] = co(S, id) + 1;
    return { l, id, xu, b, len: congXp(S, 2) };
  }
  function chamCay(S, i, now) {
    const p = S.chau[i]; if (!p || !p.c || !p.can || chin(p, now)) return null;
    const k = p.can, bot = Math.min(p.t1 - now, (p.t1 - p.t0) * .09); p.can = null; p.cs = (p.cs || 0) + 1; p.t1 -= bot; p.t0 -= bot * .5; S.dem.cham++;
    return { k, bot, len: congXp(S, 1 + Math.floor(S.lv / 10)) };
  }

  // ---- Chuồng trại
  const tenSach = t => String(t || '').replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
  const TENHAY = { ga: ['Mơ', 'Nắng', 'Mận', 'Thóc', 'Đào', 'Rơm', 'Cúc', 'Ngô', 'Mít', 'Bưởi', 'Hồng', 'Lúa'], vit: ['Bông', 'Sương', 'Mây', 'Lội', 'Sen', 'Bèo', 'Súng', 'Mưa', 'Gió', 'Lau'], tho: ['Nâu', 'Hạt Dẻ', 'Cốm', 'Mochi', 'Bơ', 'Nhung', 'Cà Rốt', 'Sóc', 'Mướt', 'Vừng'], bo: ['Sao', 'Đốm', 'Mộc', 'Sữa', 'Vá', 'Nghé'], cuu: ['Bông Gòn', 'Kem', 'Tuyết', 'Xoăn', 'Len', 'Bánh Bao', 'Mỡ', 'Gạo'], de: ['Quế', 'Gừng', 'Mật', 'Núi', 'Đá', 'Hồi', 'Nghệ', 'Sung'] };
  const dem1 = (S, l) => S.nuoi.filter(a => a.l === l).length;
  const giaNuoi = (S, l) => Math.round(NUOI[l].gia * (1 + .3 * dem1(S, l)) / 10) * 10;
  const themCon = (S, l, lon) => { const co1 = S.nuoi.map(a => a.ten), a = { l, ten: TENHAY[l].find(t => !co1.includes(t)) || NUOI[l].ten, than: 0, t0: 0, t1: 0, lon, ve: 0 }; S.nuoi.push(a); return a; };
  function muaNuoi(S, l) {
    const n = NUOI[l]; if (!n) return 'Không có con này';
    if (S.lv < n.lv) return 'Mở ở cấp ' + n.lv; if (dem1(S, l) >= n.max) return 'Chuồng ' + n.ten.toLowerCase() + ' đã đủ'; if (S.xu < giaNuoi(S, l)) return 'Cần ' + giaNuoi(S, l) + ' xu';
    S.xu -= giaNuoi(S, l); themCon(S, l, 0);
  }
  // con: con non đang lớn; doi: chờ ăn; dang: đang cho sản phẩm; san: lấy được rồi
  const trangThai = (a, now) => a.lon > now ? 'con' : !a.t1 ? 'doi' : now >= a.t1 ? 'san' : 'dang';
  const thanThem = (a, n) => { a.than = Math.min(100, a.than + n); };
  // Đổ một phần thức ăn vào máng: con đói đầu tiên ăn được món này sẽ ăn. Có i thì cho đúng con đó.
  function choAn(S, mon, now, i) {
    const an = a => a && trangThai(a, now) === 'doi' && NUOI[a.l].an[mon], ds = S.nuoi.filter(an), a = i === undefined ? ds.find(a => co(S, mon) >= NUOI[a.l].an[mon]) || ds[0] : an(S.nuoi[i]) ? S.nuoi[i] : null;
    if (!a) return { loi: S.nuoi.some(a => NUOI[a.l].an[mon]) ? 'Chưa có con nào đói' : 'Không con nào trong chuồng ăn món này' };
    const n = NUOI[a.l], sl = n.an[mon]; if (co(S, mon) < sl) return { loi: `Cần ${sl} ${vat(mon).ten.toLowerCase()} cho một bữa của ${n.ten.toLowerCase()}` };
    S.kho[mon] -= sl; a.t0 = now; a.t1 = now + n.t * 1000; thanThem(a, 2); S.dem.an++; return { i: S.nuoi.indexOf(a), a, sl };
  }
  // tot: làm khéo (vắt đúng nhịp, xén sạch) từ 0 đến 1. Càng thân và càng khéo càng dễ được thêm một phần.
  function layNuoi(S, i, now, tot = .5) {
    const a = S.nuoi[i]; if (!a || trangThai(a, now) !== 'san') return null;
    const n = NUOI[a.l], sp = SP[n.sp], them = Math.random() < a.than / 200 + kep01(tot) * .3 ? 1 : 0, sl = 1 + them;
    a.t0 = a.t1 = 0; S.kho[sp.id] = co(S, sp.id) + sl; S.dem.sp[sp.id] = (S.dem.sp[sp.id] || 0) + sl; thanThem(a, 3);
    let con = null; if (dem1(S, a.l) < n.max && S.nuoi.filter(b => b.l === a.l && trangThai(b, now) !== 'con' && b.than >= 40).length >= 2 && Math.random() < .12) con = themCon(S, a.l, now + 600000);
    return { a, sp, sl, them, con, len: congXp(S, sp.xp) };
  }
  const kep01 = x => Math.max(0, Math.min(1, +x || 0));
  function vuotVe(S, i, now) { // mỗi con một phút một lần
    const a = S.nuoi[i]; if (!a) return null; if (now < a.ve + 60000) return { cho: a.ve + 60000 - now };
    a.ve = now; thanThem(a, 4); S.dem.vuot++; return { a, len: congXp(S, 2) };
  }
  function datTen(S, i, t) { const s = tenSach(t); if (!S.nuoi[i] || !s) return 'Tên chưa hợp lệ'; S.nuoi[i].ten = s; }

  // ---- Việc mỗi ngày: ba việc, chọn theo ngày nên mở lại vẫn là ba việc đó
  const spTong = S => Object.values(S.dem.sp).reduce((a, b) => a + b, 0), coNuoi = S => S.nuoi.length > 0;
  const VIECNGAY = {
    cham: { ten: n => `Chăm cây ${n} lần`, n: 20, dem: S => S.dem.cham }, thu: { ten: n => `Thu hoạch ${n} nông sản`, n: 60, dem: S => S.dem.tong }, giao: { ten: n => `Giao ${n} đơn hàng`, n: 6, dem: S => S.dem.giao },
    sau: { ten: n => `Bắt ${n} con bọ`, n: 12, dem: S => S.dem.sau }, lam: { ten: n => `Làm ${n} món ở xưởng`, n: 4, dem: S => S.dem.lam, khi: S => S.lv >= 3 },
    an: { ten: n => `Cho vật nuôi ăn ${n} bữa`, n: 5, dem: S => S.dem.an, khi: coNuoi }, sp: { ten: n => `Lấy ${n} trứng, sữa, len hoặc lông`, n: 5, dem: spTong, khi: coNuoi }, vuot: { ten: n => `Vuốt ve vật nuôi ${n} lần`, n: 4, dem: S => S.dem.vuot, khi: coNuoi },
  };
  function taoNgay(S, ngay) {
    if (S.ngay && S.ngay.ngay === ngay) return; let h = 7; for (const c of ngay) h = (h * 31 + c.charCodeAt(0)) % 99991;
    const ds = Object.keys(VIECNGAY).filter(k => !VIECNGAY[k].khi || VIECNGAY[k].khi(S)), ra = coNuoi(S) ? ['an', 'sp', 'vuot'][h % 3] : null, chon = ra ? [ra] : [];
    while (chon.length < 3) { h = (h * 137 + 41) % 99991; const k = ds[h % ds.length]; if (!chon.includes(k)) chon.push(k); }
    S.ngay = { ngay, thuong: false, ds: chon.map(k => ({ k, n: VIECNGAY[k].n, dau: VIECNGAY[k].dem(S), nhan: false })) };
  }
  const viecNgay = S => (S.ngay ? S.ngay.ds : []).map(v => { const x = Math.max(0, Math.min(v.n, VIECNGAY[v.k].dem(S) - v.dau)); return { ten: VIECNGAY[v.k].ten(v.n), n: v.n, v: x, xu: 30 + S.lv * 12, bon: 2, xong: x >= v.n, nhan: v.nhan }; });
  function nhanNgay(S, i) {
    const v = viecNgay(S)[i]; if (!v || !v.xong || v.nhan) return null; S.ngay.ds[i].nhan = true; S.xu += v.xu; S.bon += v.bon; const r = { xu: v.xu, bon: v.bon, het: false };
    if (!S.ngay.thuong && S.ngay.ds.every(d => d.nhan)) { S.ngay.thuong = true; r.het = true; r.xu += 50 + S.lv * 20; r.bon += 5; S.xu += 50 + S.lv * 20; S.bon += 5; } return r;
  }

  function nhip(S, now) { // gọi đều đặn: thả bọ, đón khách mới
    if (now >= S.sauLuc) {
      S.sauLuc = now + 8000 + rnd(9000);
      const a = S.chau.filter(p => p.c && !p.sau && !chin(p, now));
      if (a.length && S.chau.filter(p => p.sau).length < 3) boc(a).sau = boc(Object.keys(SAU));
    }
    if (now >= (S.chamLuc || 0)) { // vườn càng nhiều cây đang lớn thì việc chăm đến càng dày
      const a = S.chau.filter(p => p.c && !p.can && !p.sau && p.t1 - now > 12000 && (p.cs || 0) < 4), dang = S.chau.filter(p => p.can).length, lon = S.chau.filter(p => p.c && !chin(p, now)).length;
      S.chamLuc = now + Math.max(1800, 9000 - lon * 180) * (.7 + Math.random() * .6); if (a.length && dang < Math.max(2, Math.ceil(lon * .2))) boc(a).can = boc(Object.keys(CHAM));
    }
    for (const p of S.chau) if (p.can && (!p.c || chin(p, now))) p.can = null;
    for (const a of S.nuoi) if (a.lon && now >= a.lon) a.lon = 0;
    S.don.forEach((d, i) => { if (d.cho && now >= d.cho) S.don[i] = taoDon(S); });
  }
  const duDon = (S, d) => !!d.can && Object.entries(d.can).every(([k, n]) => co(S, k) >= n);
  function giao(S, i, now) {
    const d = S.don[i]; if (!duDon(S, d)) return null;
    for (const k in d.can) S.kho[k] -= d.can[k];
    S.xu += d.xu; S.bon += d.bon; S.dem.giao++; S.don[i] = { cho: now + 4000 };
    return { d, len: congXp(S, d.xp) };
  }
  const tuChoi = (S, i, now) => { S.don[i] = { cho: now + 12000 }; };
  // Tiệm chậu: chậu đất chỉ đắt thêm 10 xu mỗi chậu. Chậu đẹp cộng thêm đúng số tiền nâng cấp, nên mua thẳng hay nâng dần đều tốn như nhau.
  const giaChau = (S, cap = 1) => 40 + 10 * Math.max(0, S.chau.length - 6) + CAP.slice(2, cap + 1).reduce((a, c) => a + c.gia, 0);
  const lvChau = S => S.chau.length < 24 ? S.chau.length - 4 : 20 + Math.ceil((S.chau.length - 23) * .6);
  function muaChau(S, cap = 1) {
    if (!CAP[cap]) return 'Không có loại chậu này';
    if (S.chau.length >= MAXCHAU) return 'Đã đủ chậu';
    if (S.lv < lvChau(S)) return 'Cần lên cấp ' + lvChau(S);
    if (S.xu < giaChau(S, cap)) return 'Cần ' + giaChau(S, cap) + ' xu';
    S.xu -= giaChau(S, cap); S.chau.push({ c: null, cap });
  }
  function nang(S, i) {
    const p = S.chau[i], c = p && CAP[p.cap + 1]; if (!c) return 'Chậu này đã đẹp nhất rồi';
    if (S.xu < c.gia) return 'Nâng lên ' + c.ten + ' cần ' + c.gia + ' xu';
    S.xu -= c.gia; p.cap++; S.dem.nang++;
  }
  function lam(S, id, now) {
    const m = MON[id], q = S.may[m.may];
    if (m.lv > S.lv) return 'Mở ở cấp ' + m.lv;
    if (q.length >= 3) return 'Đang kín chỗ, lấy món đã xong trước nhé';
    for (const k in m.can) if (co(S, k) < m.can[k]) return 'Thiếu ' + vat(k).ten.toLowerCase();
    for (const k in m.can) S.kho[k] -= m.can[k];
    q.push({ m: id, t1: Math.max(now, ...q.map(j => j.t1)) + m.t * 1000 });
  }
  function lay(S, may, now) {
    const xong = S.may[may].filter(j => j.t1 <= now); if (!xong.length) return null;
    S.may[may] = S.may[may].filter(j => j.t1 > now); let xp = 0;
    for (const j of xong) { if (MON[j.m].phan) S.bon += MON[j.m].phan; else S.kho[j.m] = co(S, j.m) + 1; S.dem.lam++; xp += MON[j.m].xp; }
    return { xong: xong.map(j => MON[j.m]), len: congXp(S, xp) };
  }
  // Bấm vào đồ trang trí: chưa có thì mua và bày luôn, có rồi thì bày ra hoặc cất đi
  function bayTrang(S, id) {
    const d = TRANG[id], t = S.trang; if (!d) return 'Không có món này';
    if (!t.co.includes(id)) { if (S.lv < d.lv) return 'Mở ở cấp ' + d.lv; if (S.xu < d.gia) return 'Cần ' + d.gia + ' xu'; S.xu -= d.gia; t.co.push(id); t.bay[d.cho] = id; }
    else if (t.bay[d.cho] === id) delete t.bay[d.cho]; else t.bay[d.cho] = id;
  }
  function ban(S, id, n) { n = Math.min(n, co(S, id)); S.kho[id] = co(S, id) - n; S.xu += n * vat(id).ban; return n * vat(id).ban; }
  function nhiemVu(S) {
    let m = NV[S.nv];
    if (!m) { const k = S.nv - 28 + 1; m = ['Giao tổng cộng ' + (40 + k * 25) + ' đơn', 'giao', 40 + k * 25, 600 + k * 100, 4]; }
    const [ten, k, n, xu, b] = m;
    const v = k === 'chau' ? S.chau.length : k === 'nuoi' ? S.nuoi.length : k.startsWith('sp.') ? S.dem.sp[k.slice(3)] || 0 : k.startsWith('thu.') ? S.dem.thu[k.slice(4)] || 0 : S.dem[k];
    return { ten, n, v: Math.min(v, n), xu, bon: b, xong: v >= n };
  }
  function nhanNv(S) { const m = nhiemVu(S); if (!m.xong) return null; S.nv++; S.xu += m.xu; S.bon += m.bon; return m; }
  function quaNgay(S, ngay) { if (S.qua === ngay) return null; S.qua = ngay; const q = { xu: 20 + S.lv * 10, bon: 3 }; S.xu += q.xu; S.bon += q.bon; return q; }
  const sao = n => n >= 200 ? 3 : n >= 60 ? 2 : n >= 10 ? 1 : 0;
  const vung = lv => Math.min(VUNG.length - 1, Math.floor((lv - 1) / 4));

  g.L = { CAY, MAY, MON, BO, TRANG, CHO, bayTrang, CAP, SAU, KHACH, VUNG, MAXCHAU, vat, co, xpCan, moCay, moMon, moi, sua, chin, pha, trong, thu, bon, bat, nhip, duDon, giao, tuChoi, giaChau, lvChau, muaChau, nang, lam, lay, ban, nhiemVu, nhanNv, quaNgay, NUOI, SP, CHAM, chamCay, dem1, giaNuoi, muaNuoi, trangThai, choAn, layNuoi, vuotVe, datTen, taoNgay, viecNgay, nhanNgay, sao, vung };
  if (typeof module !== 'undefined') module.exports = g.L;
})(typeof window !== 'undefined' ? window : {});
