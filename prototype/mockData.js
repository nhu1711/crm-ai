// Large Realistic Relational Mock Dataset for NORA Fashion CRM AI Prototype
window.createInitialState = function createInitialState() {
  const staff = [
    { id: 'U1', name: 'Huỳnh Gia Hân', initials: 'GH', role: 'BIZ_ADMIN', roleLabel: 'Quản trị cửa hàng', online: true, maxChats: 20, active: true },
    { id: 'U2', name: 'Mai Trần Thùy Trang', initials: 'TT', role: 'MANAGER', roleLabel: 'Quản lý đội ngũ', online: true, maxChats: 15, active: true },
    { id: 'U3', name: 'Trần Thị Tố Như', initials: 'TN', role: 'STAFF', roleLabel: 'Nhân viên tư vấn', online: true, maxChats: 12, active: true },
    { id: 'U4', name: 'Nguyễn Văn An', initials: 'VA', role: 'STAFF', roleLabel: 'Nhân viên tư vấn', online: false, maxChats: 12, active: true, leavingSoon: true },
    { id: 'U5', name: 'Lê Minh Khôi', initials: 'MK', role: 'STAFF', roleLabel: 'Nhân viên tư vấn', online: true, maxChats: 12, active: true },
    { id: 'U6', name: 'Phạm Ngọc Diệp', initials: 'ND', role: 'STAFF', roleLabel: 'Nhân viên tư vấn', online: true, maxChats: 12, active: true },
    { id: 'U7', name: 'Đặng Quang Huy', initials: 'QH', role: 'STAFF', roleLabel: 'Nhân viên tư vấn', online: false, maxChats: 10, active: true },
    { id: 'U8', name: 'Võ Thị Thanh Tâm', initials: 'VT', role: 'STAFF', roleLabel: 'Nhân viên CSKH', online: true, maxChats: 12, active: true },
  ];

  const products = [
    { id: 'P01', sku: 'POLO-W01', name: 'Áo Polo NORA Trắng', category: 'Áo Polo', price: 320000, desc: 'Cotton 100% co giãn 4 chiều, size M–XXL', source: 'File CSV', chatMentions: 142, aliases: ['polo trang', 'ao polo', 'polo'] },
    { id: 'P02', sku: 'PANT-B04', name: 'Quần Tây Ống Đứng Đen', category: 'Quần công sở', price: 450000, desc: 'Vải tuyết mưa đứng form, không nhăn', source: 'Website', chatMentions: 118, aliases: ['quan tay', 'ong dung'] },
    { id: 'P03', sku: 'DRES-L02', name: 'Đầm Midi Linen Be', category: 'Đầm & Váy', price: 540000, desc: 'Vải Linen thoáng mát, lưu ý form eo nhỏ hơn chuẩn 1 size', source: 'Website', chatMentions: 96, aliases: ['dam midi', 'linen', 'dam be'] },
    { id: 'P04', sku: 'SHRT-X09', name: 'Áo Sơ mi Oxford Xanh', category: 'Áo sơ mi', price: 380000, desc: 'Oxford dày dặn chống nhăn, form suông', source: 'Nhập tay', chatMentions: 81, aliases: ['so mi', 'oxford'] },
    { id: 'P05', sku: 'SKRT-V08', name: 'Váy Công Sở Chữ A V08', category: 'Đầm & Váy', price: 420000, desc: 'Chất liệu cao cấp có lót lụa, tôn dáng', source: 'Website', chatMentions: 86, aliases: ['vay v08', 'vay cong so', 'v08'] },
    { id: 'P06', sku: 'BLAZ-N03', name: 'Áo Blazer Nữ Nâu Tây', category: 'Áo khoác', price: 790000, desc: '2 lớp đứng vai, phù hợp công sở & sự kiện', source: 'Website', chatMentions: 74, aliases: ['blazer', 'ao khoac nau'] },
    { id: 'P07', sku: 'POLO-N02', name: 'Áo Polo NORA Xanh Navy', category: 'Áo Polo', price: 320000, desc: 'Cotton pique thoáng khí, không xù lông', source: 'File CSV', chatMentions: 69, aliases: ['polo navy', 'polo xanh'] },
    { id: 'P08', sku: 'JEAN-S05', name: 'Quần Jean Ống Suông Xanh Nhạt', category: 'Quần Jean', price: 490000, desc: 'Denim mềm 11oz, lưng cao hack dáng', source: 'Website', chatMentions: 65, aliases: ['quan jean', 'jean ong suong'] },
    { id: 'P09', sku: 'TEES-C01', name: 'Áo Thun Basic Cổ Tròn Đen', category: 'Áo thun', price: 195000, desc: 'Cotton compact 240gsm, giữ cổ tốt', source: 'File CSV', chatMentions: 58, aliases: ['ao thun', 'basic den'] },
    { id: 'P10', sku: 'SHRT-W11', name: 'Áo Sơ mi Lụa Trắng Tay Dài', category: 'Áo sơ mi', price: 410000, desc: 'Lụa satin mịn nhẹ, ít nhăn', source: 'Website', chatMentions: 62, aliases: ['so mi lua', 'ao lua'] },
    { id: 'P11', sku: 'CARD-K06', name: 'Áo Cardigan Len Mỏng Kem', category: 'Áo khoác', price: 360000, desc: 'Len dệt kim nhẹ, mặc khoác điều hòa', source: 'Website', chatMentions: 54, aliases: ['cardigan', 'ao len'] },
    { id: 'P12', sku: 'PANT-K07', name: 'Quần Kaki Chinos Nam Be', category: 'Quần công sở', price: 430000, desc: 'Kaki co giãn nhẹ, size 29–36', source: 'File CSV', chatMentions: 49, aliases: ['kaki', 'chinos'] },
    { id: 'P13', sku: 'DRES-S14', name: 'Đầm Hoa Nhí Cổ Vuông', category: 'Đầm & Váy', price: 480000, desc: 'Voan tơ 2 lớp, có khóa kéo lưng', source: 'Website', chatMentions: 64, aliases: ['dam hoa', 'hoa nhi'] },
    { id: 'P14', sku: 'JACK-D12', name: 'Áo Khoác Dù Chống Nắng UV', category: 'Áo khoác', price: 390000, desc: 'Chỉ số UPF50+, gọn nhẹ có mũ', source: 'Website', chatMentions: 52, aliases: ['ao khoac du', 'chong nang'] },
    { id: 'P15', sku: 'POLO-B03', name: 'Áo Polo NORA Đen Phối Viền', category: 'Áo Polo', price: 340000, desc: 'Bo cổ phối sọc tinh tế, unisex', source: 'File CSV', chatMentions: 47, aliases: ['polo den', 'phoi vien'] },
    { id: 'P16', sku: 'SHRT-S15', name: 'Áo Sơ mi Kẻ Sọc Xanh Trắng', category: 'Áo sơ mi', price: 375000, desc: 'Vải bamboo mát, form rộng trẻ trung', source: 'Website', chatMentions: 43, aliases: ['ke soc', 'so mi soc'] },
    { id: 'P17', sku: 'SKRT-P10', name: 'Chân Váy Xếp Ly Dài Đen', category: 'Đầm & Váy', price: 350000, desc: 'Xếp ly giữ nếp sau giặt máy', source: 'Website', chatMentions: 41, aliases: ['xep ly', 'chan vay'] },
    { id: 'P18', sku: 'VEST-G04', name: 'Áo Gile Len Công Sở Xám', category: 'Áo khoác', price: 310000, desc: 'Phối ngoài sơ mi thanh lịch', source: 'Nhập tay', chatMentions: 33, aliases: ['gile', 'len xam'] },
    { id: 'P19', sku: 'TEES-W02', name: 'Áo Thun Basic Cổ Tròn Trắng', category: 'Áo thun', price: 195000, desc: 'Cotton compact 240gsm, không mỏng lộ', source: 'File CSV', chatMentions: 51, aliases: ['thun trang'] },
    { id: 'P20', sku: 'PANT-C09', name: 'Quần Culottes Ống Rộng Kem', category: 'Quần công sở', price: 440000, desc: 'Lưng cao che khuyết điểm, thoáng mát', source: 'Website', chatMentions: 39, aliases: ['culottes', 'ong rong'] },
    { id: 'P21', sku: 'HOOD-G08', name: 'Áo Hoodie Nỉ Chân Cua Xám', category: 'Áo khoác', price: 460000, desc: 'Nỉ bông mềm không đổ lông', source: 'Website', chatMentions: 37, aliases: ['hoodie', 'ao ni'] },
    { id: 'P22', sku: 'BLOU-T05', name: 'Áo Kiểu Tay Bồng Voan Trắng', category: 'Áo sơ mi', price: 345000, desc: 'Phong cách nữ tính công sở', source: 'Website', chatMentions: 44, aliases: ['tay bong', 'ao kieu'] },
    { id: 'P23', sku: 'BELT-L01', name: 'Thắt Lưng Da Bò Khóa Mảnh', category: 'Phụ kiện', price: 240000, desc: 'Da thật 100%, bản 2.5cm', source: 'Nhập tay', chatMentions: 28, aliases: ['that lung', 'day nit'] },
    { id: 'P24', sku: 'TOTE-C02', name: 'Túi Tote Canvas NORA Limited', category: 'Phụ kiện', price: 180000, desc: 'Vải bố dày đựng vừa laptop 14 inch', source: 'File CSV', chatMentions: 35, aliases: ['tui tote', 'canvas'] },
  ];

  const STAGE_META = {
    NEW_LEAD: { label: 'Mới nhắn', dot: 'd-blue', order: 1 },
    QUALIFIED_LEAD: { label: 'Tiềm năng', dot: 'd-sky', order: 2 },
    CUSTOMER: { label: 'Đã mua', dot: 'd-green', order: 3 },
    LOYAL_VIP: { label: 'Thân thiết VIP', dot: 'd-dark', order: 4 },
    AT_RISK: { label: 'Nguy cơ rời bỏ', dot: 'd-amber', order: 5 },
    SPAM_ARCHIVED: { label: 'Spam / Lưu trữ', dot: 'd-gray', order: 6 },
  };

  // 36 Realistic Customers spanning all 6 lifecycle stages
  const rawCustomers = [
    // Core featured customers (matching v2.1 story)
    { id: 'C01', name: 'Nguyễn Minh Anh', phone: '0909888412', channels: ['fb'], stage: 'QUALIFIED_LEAD', score: 88, rfm: 'Tiềm năng cao', aiStatus: 'Tạm dừng', tags: ['Nhu cầu mua thật', 'Mua số lượng lớn', 'Áo Polo NORA'], created: '29/12/2026 14:10', mergeSuggestion: { targetId: 'C15', targetName: 'Minh Anh (Website)', ordersCount: 2, totalSpent: 1240000 }, note: 'Hỏi mua 5 áo Polo trắng size L, cần báo giá combo.' },
    { id: 'C02', name: 'Phạm Hoàng Nam', phone: '0912334305', channels: ['fb', 'zalo', 'web'], stage: 'LOYAL_VIP', score: 96, rfm: 'RFM 5-5-5', aiStatus: 'Hoạt động', tags: ['VIP', 'Mua lặp lại', 'Công sở'], created: '14/10/2026', note: 'Thích giao giờ hành chính Q.1, hay mua Áo Polo & Quần Tây.' },
    { id: 'C03', name: 'Trần Quốc Bảo', phone: '0987665789', channels: ['zalo'], stage: 'CUSTOMER', score: 78, rfm: 'RFM 4-3-3', aiStatus: 'Chuyển người', tags: ['Khiếu nại giao chậm', 'Cần ưu tiên'], created: '02/11/2026', note: 'Đơn #WEB-2048 giao trễ 2 ngày, cần theo dõi sát.' },
    { id: 'C04', name: 'Lê Thảo Vy', phone: '', channels: ['web'], stage: 'NEW_LEAD', score: 45, rfm: 'Chưa mua', aiStatus: 'Câu hỏi mẫu', tags: ['Khách vãng lai'], created: '29/12/2026 14:04', isAnonymous: true, note: 'Hỏi giờ mở cửa và phí ship qua khung chat Website.' },
    { id: 'C05', name: 'Đỗ Thu Hà', phone: '0938112618', channels: ['fb', 'web'], stage: 'AT_RISK', score: 62, rfm: 'RFM 1-4-4', aiStatus: 'Lịch gửi ZBS', tags: ['74 ngày chưa mua', 'Quan tâm Đầm'], created: '18/08/2026', note: 'Đã lên lịch gửi ưu đãi 10% qua Zalo ZBS khung 09:00.' },
    { id: 'C06', name: 'Nick Clone 9981', phone: '', channels: ['fb'], stage: 'SPAM_ARCHIVED', score: 0, rfm: 'Spam', aiStatus: 'Đã ngắt AI', aiCooldown: true, tags: ['Phá token', 'Spam lặp'], created: '29/12/2026 13:58', note: 'Gửi liên tục 12 tin vô nghĩa/phút -> tự động kích hoạt Cool-down.' },
    // Additional 30 rich customers (total 36)
    { id: 'C07', name: 'Vũ Thị Lan', phone: '0903441290', channels: ['web'], stage: 'CUSTOMER', score: 71, rfm: 'RFM 3-2-3', aiStatus: 'Hoạt động', tags: ['Hoàn hàng size'], created: '19/11/2026', note: 'Đổi size Đầm Midi Linen Be do chật eo.' },
    { id: 'C08', name: 'Hoàng Đức Anh', phone: '0974550112', channels: ['web', 'zalo'], stage: 'CUSTOMER', score: 80, rfm: 'RFM 4-3-4', aiStatus: 'Hoạt động', tags: ['Flash Sale'], created: '22/11/2026', note: 'Đặt áo khoác Flash Sale trên web.' },
    { id: 'C09', name: 'Bùi Thanh Hằng', phone: '0918772341', channels: ['fb', 'zalo'], stage: 'LOYAL_VIP', score: 94, rfm: 'RFM 5-5-4', aiStatus: 'Hoạt động', tags: ['VIP', 'Đầm công sở'], created: '10/09/2026', note: 'Khách quen chuyên mua Blazer và Sơ mi lụa.' },
    { id: 'C10', name: 'Ngô Minh Tuấn', phone: '0906221983', channels: ['fb'], stage: 'QUALIFIED_LEAD', score: 84, rfm: 'Tiềm năng', aiStatus: 'Hoạt động', tags: ['Hỏi bảng size', 'Quần Kaki'], created: '28/12/2026', note: 'Đang cân nhắc 2 quần Kaki Chinos size 32.' },
    { id: 'C11', name: 'Đinh Ngọc Mai', phone: '0932998410', channels: ['zalo', 'web'], stage: 'LOYAL_VIP', score: 95, rfm: 'RFM 5-4-5', aiStatus: 'Hoạt động', tags: ['VIP', 'Đặt cho công ty'], created: '05/09/2026', note: 'Hay đặt đồng phục nhóm 5–10 áo Polo.' },
    { id: 'C12', name: 'Trịnh Gia Bảo', phone: '0965114729', channels: ['fb'], stage: 'NEW_LEAD', score: 52, rfm: 'Chưa mua', aiStatus: 'Hoạt động', tags: ['Hỏi áo Hoodie'], created: '29/12/2026 11:20', note: 'Vừa nhắn hỏi màu xám còn size XL không.' },
    { id: 'C13', name: 'Phan Thị Kim Ngân', phone: '0908339104', channels: ['fb', 'web'], stage: 'CUSTOMER', score: 79, rfm: 'RFM 4-3-3', aiStatus: 'Hoạt động', tags: ['Váy V08'], created: '01/12/2026', note: 'Hỏi kỹ ảnh thật trước khi chốt đơn.' },
    { id: 'C14', name: 'Lý Quang Vinh', phone: '0914887203', channels: ['zalo'], stage: 'LOYAL_VIP', score: 92, rfm: 'RFM 4-5-5', aiStatus: 'Hoạt động', tags: ['VIP', 'Thanh toán chuyển khoản'], created: '12/08/2026', note: 'Luôn chuyển khoản trước, thích giao nhanh.' },
    { id: 'C15', name: 'Minh Anh (Website)', phone: '0909888412', channels: ['web'], stage: 'CUSTOMER', score: 82, rfm: 'RFM 4-2-3', aiStatus: 'Hoạt động', tags: ['Đơn Website', 'Chờ gộp FB'], created: '15/11/2026', note: 'Hồ sơ gốc trên website trùng SĐT với Nguyễn Minh Anh.' },
    { id: 'C16', name: 'Tạ Hồng Nhung', phone: '0944551892', channels: ['fb'], stage: 'QUALIFIED_LEAD', score: 76, rfm: 'Tiềm năng', aiStatus: 'Tạm dừng', tags: ['Hỏi Blazer'], created: '28/12/2026', note: 'Đang chờ nhân viên gửi video cận chất vải Blazer.' },
    { id: 'C17', name: 'Đoàn Văn Hải', phone: '0983220914', channels: ['zalo'], stage: 'AT_RISK', score: 58, rfm: 'RFM 1-3-3', aiStatus: 'Lịch gửi Email', tags: ['68 ngày chưa mua'], created: '03/09/2026', note: 'Lần cuối mua 2 áo sơ mi Oxford.' },
    { id: 'C18', name: 'Hồ Mỹ Linh', phone: '0902776341', channels: ['fb', 'web'], stage: 'LOYAL_VIP', score: 91, rfm: 'RFM 5-4-4', aiStatus: 'Hoạt động', tags: ['VIP', 'Thích Linen'], created: '22/09/2026', note: 'Mua đều đặn mỗi tháng 1–2 đơn.' },
    { id: 'C19', name: 'Châu Tấn Phát', phone: '', channels: ['web'], stage: 'NEW_LEAD', score: 40, rfm: 'Chưa mua', aiStatus: 'Câu hỏi mẫu', tags: ['Khách vãng lai'], created: '29/12/2026 10:45', isAnonymous: true, note: 'Hỏi chính sách đổi trả trên khung chat web.' },
    { id: 'C20', name: 'Mai Phương Thảo', phone: '0937445120', channels: ['fb'], stage: 'QUALIFIED_LEAD', score: 86, rfm: 'Tiềm năng', aiStatus: 'Hoạt động', tags: ['Chốt sớm', 'Đầm hoa nhí'], created: '29/12/2026 09:30', note: 'Đã gửi chiều cao cân nặng nhờ tư vấn size M.' },
    { id: 'C21', name: 'Vương Quốc Dũng', phone: '0919002847', channels: ['zalo', 'web'], stage: 'CUSTOMER', score: 77, rfm: 'RFM 3-3-3', aiStatus: 'Hoạt động', tags: ['Quần Tây'], created: '25/11/2026', note: 'Mua quần tây mặc đi làm, hài lòng chất vải.' },
    { id: 'C22', name: 'Nguyễn Thị Bích Ngọc', phone: '0905612938', channels: ['fb'], stage: 'AT_RISK', score: 54, rfm: 'RFM 1-3-4', aiStatus: 'Lịch gửi ZBS', tags: ['82 ngày chưa mua'], created: '19/08/2026', note: 'Từng mua 3 đơn váy công sở, cần gửi voucher.' },
    { id: 'C23', name: 'Lâm Thành Đạt', phone: '0971338492', channels: ['fb'], stage: 'NEW_LEAD', score: 48, rfm: 'Chưa mua', aiStatus: 'Hoạt động', tags: ['Hỏi áo khoác UV'], created: '29/12/2026 08:50', note: 'Hỏi giao hàng ra Đà Nẵng mấy ngày.' },
    { id: 'C24', name: 'Dương Khánh Linh', phone: '0934882105', channels: ['zalo', 'fb'], stage: 'LOYAL_VIP', score: 97, rfm: 'RFM 5-5-5', aiStatus: 'Hoạt động', tags: ['VIP', 'Giới thiệu bạn bè'], created: '04/08/2026', note: 'Khách hàng thân thiết hạng cao nhất, thích BST mới.' },
    { id: 'C25', name: 'Huỳnh Tấn Tài', phone: '0901994512', channels: ['web'], stage: 'CUSTOMER', score: 74, rfm: 'RFM 3-2-3', aiStatus: 'Hoạt động', tags: ['Đơn Website'], created: '08/12/2026', note: 'Đặt combo 3 áo thun basic.' },
    { id: 'C26', name: 'Kiều Minh Thư', phone: '0968773219', channels: ['fb'], stage: 'QUALIFIED_LEAD', score: 81, rfm: 'Tiềm năng', aiStatus: 'Hoạt động', tags: ['Váy V08', 'Cần ảnh thật'], created: '27/12/2026', note: 'Đang xem Váy Công Sở V08 và Áo Kiểu Tay Bồng.' },
    { id: 'C27', name: 'Tô Hoàng Long', phone: '', channels: ['fb'], stage: 'NEW_LEAD', score: 38, rfm: 'Chưa mua', aiStatus: 'Câu hỏi mẫu', tags: ['Hỏi địa chỉ'], created: '28/12/2026', note: 'Hỏi địa chỉ chi nhánh thử đồ trực tiếp.' },
    { id: 'C28', name: 'Cao Thị Thanh Vân', phone: '0915229841', channels: ['zalo'], stage: 'CUSTOMER', score: 75, rfm: 'RFM 4-2-3', aiStatus: 'Hoạt động', tags: ['Cardigan'], created: '12/12/2026', note: 'Mua cardigan len mỏng kem và chân váy xếp ly.' },
    { id: 'C29', name: 'Quảng Cáo Seeding 04', phone: '', channels: ['fb'], stage: 'SPAM_ARCHIVED', score: 0, rfm: 'Spam', aiStatus: 'Đã ngắt AI', aiCooldown: true, tags: ['Seeding quảng cáo'], created: '27/12/2026', note: 'Gửi link dịch vụ chạy ads rác.' },
    { id: 'C30', name: 'Lương Gia Huy', phone: '0939104822', channels: ['fb'], stage: 'QUALIFIED_LEAD', score: 79, rfm: 'Tiềm năng', aiStatus: 'Hoạt động', tags: ['Hỏi quần Jean'], created: '28/12/2026', note: 'Hỏi Jean ống suông size 31 có co giãn không.' },
    { id: 'C31', name: 'Trương Quỳnh Anh', phone: '0907558391', channels: ['web', 'fb'], stage: 'AT_RISK', score: 60, rfm: 'RFM 2-3-3', aiStatus: 'Lịch gửi Email', tags: ['64 ngày chưa mua'], created: '21/09/2026', note: 'Chưa quay lại mua từ đợt sale tháng 10.' },
    { id: 'C32', name: 'Phùng Tiến Dũng', phone: '0981664029', channels: ['zalo'], stage: 'NEW_LEAD', score: 49, rfm: 'Chưa mua', aiStatus: 'Hoạt động', tags: ['Hỏi thắt lưng da'], created: '29/12/2026 08:15', note: 'Hỏi thắt lưng da bò có hộp quà không.' },
    { id: 'C33', name: 'Nghiêm Thảo Nguyên', phone: '0913447820', channels: ['fb'], stage: 'QUALIFIED_LEAD', score: 83, rfm: 'Tiềm năng', aiStatus: 'Hoạt động', tags: ['Đầm Linen', 'Hỏi size'], created: '29/12/2026 12:05', note: 'Eo 68cm, nhân viên tư vấn lấy size M thay vì S.' },
    { id: 'C34', name: 'Khách Web #4812', phone: '', channels: ['web'], stage: 'NEW_LEAD', score: 35, rfm: 'Chưa mua', aiStatus: 'Câu hỏi mẫu', tags: ['Khách vãng lai'], created: '28/12/2026', isAnonymous: true, note: 'Bấm nút hỏi phí ship nội thành.' },
    { id: 'C35', name: 'Đặng Mỹ Duyên', phone: '0936221740', channels: ['zalo'], stage: 'NEW_LEAD', score: 51, rfm: 'Chưa mua', aiStatus: 'Hoạt động', tags: ['Hỏi áo sơ mi lụa'], created: '29/12/2026 13:20', note: 'Hỏi màu trắng có bị mỏng không.' },
    { id: 'C36', name: 'Bot Test Prompt 77', phone: '', channels: ['web'], stage: 'SPAM_ARCHIVED', score: 0, rfm: 'Spam', aiStatus: 'Đã ngắt AI', aiCooldown: true, tags: ['Prompt Injection'], created: '26/12/2026', note: 'Thử gửi lệnh bỏ qua hướng dẫn hệ thống 2 lần liên tiếp.' },
  ];

  // Build realistic statusHistory & careTasks for every customer
  const customers = rawCustomers.map((c, idx) => {
    const history = [
      { stage: 'NEW_LEAD', label: 'Mới nhắn', at: c.created, by: 'Hệ thống tự tạo', reason: `Tương tác đầu tiên qua ${c.channels[0].toUpperCase()}` },
    ];
    if (['QUALIFIED_LEAD', 'CUSTOMER', 'LOYAL_VIP', 'AT_RISK'].includes(c.stage)) {
      history.unshift({ stage: 'QUALIFIED_LEAD', label: 'Tiềm năng', at: 'Sau 15 phút', by: 'Trợ lý AI', reason: `Chấm điểm nhu cầu ${c.score}đ` });
    }
    if (['CUSTOMER', 'LOYAL_VIP', 'AT_RISK'].includes(c.stage)) {
      history.unshift({ stage: 'CUSTOMER', label: 'Đã mua', at: 'Đơn đầu tiên', by: 'Hệ thống đơn hàng', reason: 'Hoàn thành đơn hàng hợp lệ' });
    }
    if (c.stage === 'LOYAL_VIP') {
      history.unshift({ stage: 'LOYAL_VIP', label: 'Thân thiết VIP', at: '12/12/2026', by: 'Phân hạng RFM', reason: 'Đạt ngưỡng ≥ 4 đơn & chi tiêu cao' });
    }
    if (c.stage === 'AT_RISK') {
      history.unshift({ stage: 'AT_RISK', label: 'Nguy cơ rời bỏ', at: '24/12/2026', by: 'Phân hạng RFM', reason: 'Quá 60 ngày chưa phát sinh đơn mới' });
    }
    if (c.stage === 'SPAM_ARCHIVED') {
      history.unshift({ stage: 'SPAM_ARCHIVED', label: 'Spam / Lưu trữ', at: c.created, by: 'Bộ lọc chống spam', reason: 'Tự động ngắt AI bảo vệ Credits' });
    }
    const careTasks = idx === 0
      ? [{ id: 'T01', title: 'Xác nhận ưu đãi combo 5 áo Polo trắng', due: '16:00 hôm nay', staffName: 'Trần Thị Tố Như', done: false }]
      : idx === 2
      ? [{ id: 'T02', title: 'Gọi điện xin lỗi & báo vận đơn mới #WEB-2048', due: '15:30 hôm nay', staffName: 'Trần Thị Tố Như', done: false }]
      : idx === 4
      ? [{ id: 'T03', title: 'Gửi voucher 10% qua Zalo ZBS (khung 07:00–22:00)', due: '09:00 ngày mai', staffName: 'Võ Thị Thanh Tâm', done: false }]
      : [];
    return {
      ...c,
      initials: c.name.split(' ').slice(-2).map(w => w[0]).join('').toUpperCase(),
      avatarBg: c.stage === 'LOYAL_VIP' ? '#111827' : c.stage === 'SPAM_ARCHIVED' ? '#F3F4F6' : c.stage === 'AT_RISK' ? '#FEF3C7' : idx % 3 === 0 ? '#DBEAFE' : idx % 3 === 1 ? '#DCFCE7' : '#E5E7EB',
      avatarFg: c.stage === 'LOYAL_VIP' ? '#FFFFFF' : c.stage === 'SPAM_ARCHIVED' ? '#6B7280' : c.stage === 'AT_RISK' ? '#B45309' : idx % 3 === 0 ? '#1D4ED8' : idx % 3 === 1 ? '#15803D' : '#374151',
      statusHistory: history,
      careTasks,
      mergedFrom: null,
    };
  });

  // 48 Realistic Orders across last 30 days (with Snapshot prices & mixed statuses)
  const orderSpecs = [
    // Featured orders (Note: C01 Nguyễn Minh Anh intentionally has 0 orders before merge/checkout!)
    { code: '#WEB-2049', cid: 'C02', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 0, items: [{ pid: 'P01', qty: 2 }, { pid: 'P02', qty: 1 }] },
    { code: '#CRM-8812', cid: 'C20', source: 'CRM_CHAT_DRAFT', channel: 'fb', status: 'CONFIRMED', daysAgo: 0, discount: 160000, staff: 'Trần Thị Tố Như', items: [{ pid: 'P01', qty: 5 }] },
    { code: '#WEB-2048', cid: 'C03', source: 'WEB_SYNC', channel: 'web', status: 'SHIPPING', daysAgo: 1, items: [{ pid: 'P02', qty: 1 }, { pid: 'P04', qty: 1 }] },
    { code: '#WEB-2045', cid: 'C07', source: 'WEB_SYNC', channel: 'web', status: 'RETURNED', daysAgo: 2, returnReason: 'Chật eo', items: [{ pid: 'P03', qty: 1 }] },
    { code: '#WEB-2041', cid: 'C08', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 2, items: [{ pid: null, sku: 'FLSH-99', name: 'Áo Khoác FlashSale Giới Hạn', cat: 'Áo khoác', price: 690000, qty: 1 }] },
    // 43 more orders across 30 days for rich Dashboard trends, Net Orders, Return rate > 15% on P03
    { code: '#WEB-2040', cid: 'C09', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 3, items: [{ pid: 'P06', qty: 2 }, { pid: 'P10', qty: 2 }] },
    { code: '#CRM-8809', cid: 'C11', source: 'CRM_CHAT_DRAFT', channel: 'zalo', status: 'COMPLETED', daysAgo: 3, staff: 'Lê Minh Khôi', items: [{ pid: 'P01', qty: 8 }, { pid: 'P07', qty: 4 }] },
    { code: '#WEB-2038', cid: 'C14', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 4, items: [{ pid: 'P02', qty: 3 }, { pid: 'P04', qty: 2 }] },
    { code: '#WEB-2036', cid: 'C24', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 4, items: [{ pid: 'P03', qty: 2 }, { pid: 'P06', qty: 1 }] },
    { code: '#WEB-2035', cid: 'C13', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 5, items: [{ pid: 'P05', qty: 1 }, { pid: 'P22', qty: 1 }] },
    { code: '#CRM-8804', cid: 'C02', source: 'CRM_CHAT_DRAFT', channel: 'fb', status: 'COMPLETED', daysAgo: 5, staff: 'Trần Thị Tố Như', items: [{ pid: 'P01', qty: 4 }, { pid: 'P12', qty: 2 }] },
    { code: '#WEB-2032', cid: 'C18', source: 'WEB_SYNC', channel: 'web', status: 'RETURNED', daysAgo: 6, returnReason: 'Chật eo', items: [{ pid: 'P03', qty: 2 }] },
    { code: '#WEB-2030', cid: 'C21', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 6, items: [{ pid: 'P02', qty: 2 }, { pid: 'P23', qty: 1 }] },
    { code: '#WEB-2029', cid: 'C25', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 7, items: [{ pid: 'P09', qty: 3 }, { pid: 'P19', qty: 3 }] },
    { code: '#CRM-8801', cid: 'C15', source: 'CRM_CHAT_DRAFT', channel: 'web', status: 'COMPLETED', daysAgo: 7, staff: 'Phạm Ngọc Diệp', items: [{ pid: 'P01', qty: 2 }] },
    { code: '#WEB-2026', cid: 'C28', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 8, items: [{ pid: 'P11', qty: 2 }, { pid: 'P17', qty: 1 }] },
    { code: '#WEB-2024', cid: 'C02', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 9, items: [{ pid: 'P01', qty: 6 }, { pid: 'P04', qty: 2 }] },
    { code: '#WEB-2022', cid: 'C09', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 9, items: [{ pid: 'P03', qty: 2 }, { pid: 'P13', qty: 2 }] },
    { code: '#WEB-2020', cid: 'C11', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 10, items: [{ pid: 'P01', qty: 10 }, { pid: 'P02', qty: 3 }] },
    { code: '#WEB-2018', cid: 'C03', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 11, items: [{ pid: 'P08', qty: 2 }, { pid: 'P15', qty: 2 }] },
    { code: '#WEB-2016', cid: 'C07', source: 'WEB_SYNC', channel: 'web', status: 'CANCELLED', daysAgo: 11, returnReason: 'Đổi ý', items: [{ pid: 'P05', qty: 1 }] },
    { code: '#CRM-8795', cid: 'C24', source: 'CRM_CHAT_DRAFT', channel: 'fb', status: 'COMPLETED', daysAgo: 12, staff: 'Lê Minh Khôi', items: [{ pid: 'P06', qty: 2 }, { pid: 'P20', qty: 2 }] },
    { code: '#WEB-2014', cid: 'C14', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 13, items: [{ pid: 'P02', qty: 4 }, { pid: 'P01', qty: 3 }] },
    { code: '#WEB-2011', cid: 'C18', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 14, items: [{ pid: 'P03', qty: 3 }, { pid: 'P10', qty: 2 }] },
    { code: '#WEB-2009', cid: 'C08', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 15, items: [{ pid: 'P14', qty: 2 }, { pid: 'P21', qty: 1 }] },
    { code: '#WEB-2007', cid: 'C13', source: 'WEB_SYNC', channel: 'fb', status: 'RETURNED', daysAgo: 15, returnReason: 'Chật eo', items: [{ pid: 'P03', qty: 1 }] },
    { code: '#CRM-8790', cid: 'C02', source: 'CRM_CHAT_DRAFT', channel: 'fb', status: 'COMPLETED', daysAgo: 16, staff: 'Trần Thị Tố Như', items: [{ pid: 'P01', qty: 5 }, { pid: 'P04', qty: 3 }] },
    { code: '#WEB-2004', cid: 'C15', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 17, items: [{ pid: 'P01', qty: 1 }, { pid: 'P16', qty: 1 }] },
    { code: '#WEB-2002', cid: 'C21', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 18, items: [{ pid: 'P02', qty: 3 }, { pid: 'P12', qty: 2 }] },
    { code: '#WEB-1999', cid: 'C24', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 18, items: [{ pid: 'P03', qty: 3 }, { pid: 'P05', qty: 2 }] },
    { code: '#WEB-1996', cid: 'C09', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 19, items: [{ pid: 'P06', qty: 2 }, { pid: 'P18', qty: 2 }] },
    { code: '#CRM-8782', cid: 'C11', source: 'CRM_CHAT_DRAFT', channel: 'zalo', status: 'COMPLETED', daysAgo: 20, staff: 'Phạm Ngọc Diệp', items: [{ pid: 'P01', qty: 7 }, { pid: 'P07', qty: 5 }] },
    { code: '#WEB-1992', cid: 'C14', source: 'WEB_SYNC', channel: 'zalo', status: 'COMPLETED', daysAgo: 21, items: [{ pid: 'P04', qty: 4 }, { pid: 'P02', qty: 2 }] },
    { code: '#WEB-1989', cid: 'C25', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 21, items: [{ pid: 'P08', qty: 2 }, { pid: 'P24', qty: 2 }] },
    { code: '#WEB-1985', cid: 'C28', source: 'WEB_SYNC', channel: 'zalo', status: 'CANCELLED', daysAgo: 22, returnReason: 'Đặt nhầm size', items: [{ pid: 'P04', qty: 2 }] },
    { code: '#WEB-1982', cid: 'C18', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 23, items: [{ pid: 'P03', qty: 2 }, { pid: 'P13', qty: 2 }] },
    { code: '#WEB-1979', cid: 'C02', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 23, items: [{ pid: 'P01', qty: 5 }, { pid: 'P02', qty: 2 }] },
    { code: '#CRM-8774', cid: 'C03', source: 'CRM_CHAT_DRAFT', channel: 'zalo', status: 'COMPLETED', daysAgo: 24, staff: 'Nguyễn Văn An', items: [{ pid: 'P02', qty: 2 }, { pid: 'P09', qty: 2 }] },
    { code: '#WEB-1975', cid: 'C09', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 25, items: [{ pid: 'P10', qty: 3 }, { pid: 'P06', qty: 1 }] },
    { code: '#WEB-1972', cid: 'C07', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 25, items: [{ pid: 'P22', qty: 2 }, { pid: 'P17', qty: 1 }] },
    { code: '#WEB-1968', cid: 'C24', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 26, items: [{ pid: 'P01', qty: 4 }, { pid: 'P03', qty: 2 }] },
    { code: '#WEB-1965', cid: 'C08', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 27, items: [{ pid: null, sku: 'FLSH-88', name: 'Set Đồ Du Lịch FlashSale', cat: 'Đầm & Váy', price: 590000, qty: 1 }] },
    { code: '#CRM-8766', cid: 'C14', source: 'CRM_CHAT_DRAFT', channel: 'zalo', status: 'COMPLETED', daysAgo: 27, staff: 'Lê Minh Khôi', items: [{ pid: 'P04', qty: 3 }, { pid: 'P12', qty: 2 }] },
    { code: '#WEB-1960', cid: 'C11', source: 'WEB_SYNC', channel: 'web', status: 'COMPLETED', daysAgo: 28, items: [{ pid: 'P01', qty: 6 }, { pid: 'P15', qty: 3 }] },
    { code: '#WEB-1956', cid: 'C02', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 28, items: [{ pid: 'P02', qty: 2 }, { pid: 'P23', qty: 2 }] },
    { code: '#WEB-1952', cid: 'C18', source: 'WEB_SYNC', channel: 'web', status: 'RETURNED', daysAgo: 29, returnReason: 'Form nhỏ', items: [{ pid: 'P03', qty: 1 }] },
    { code: '#WEB-1948', cid: 'C05', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 74, items: [{ pid: 'P01', qty: 4 }, { pid: 'P03', qty: 2 }] },
    { code: '#WEB-1940', cid: 'C22', source: 'WEB_SYNC', channel: 'fb', status: 'COMPLETED', daysAgo: 82, items: [{ pid: 'P05', qty: 3 }, { pid: 'P06', qty: 2 }] },
  ];

  const baseDate = new Date(2026, 11, 29, 14, 15);
  const fmtDate = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;

  const sampleAddresses = [
    '128 Nguyễn Trãi, Q.1, TP.HCM',
    '45 Lê Văn Sỹ, Q.3, TP.HCM',
    '82 Phan Xích Long, Phú Nhuận, TP.HCM',
    '19 Nguyễn Thị Minh Khai, Q.1, TP.HCM',
    '210 Cầu Giấy, Hà Nội',
    '54 Trần Phú, Hải Châu, Đà Nẵng',
  ];
  const sampleSizes = ['S', 'M', 'L', 'XL'];

  const orders = orderSpecs.map((os, idx) => {
    const dt = new Date(baseDate.getTime() - os.daysAgo * 86400000 - idx * 1200000);
    const items = os.items.map((it, iIdx) => {
      const sz = sampleSizes[(idx + iIdx) % sampleSizes.length];
      if (it.pid) {
        const p = products.find(x => x.id === it.pid);
        return { productId: p.id, sku: p.sku, name: p.name, category: p.category, size: sz, unitPrice: p.price, qty: it.qty, lineTotal: p.price * it.qty };
      }
      return { productId: null, sku: it.sku, name: it.name, category: it.cat, size: 'M', unitPrice: it.price, qty: it.qty, lineTotal: it.price * it.qty, unmapped: true };
    });
    const subtotal = items.reduce((s, x) => s + x.lineTotal, 0);
    const discount = os.discount || 0;
    // Strict channel integrity: WEB_SYNC orders ALWAYS come from 'web'
    const realChannel = os.source === 'WEB_SYNC' ? 'web' : os.channel;
    return {
      id: `ORD-${100 + idx}`,
      code: os.code,
      customerId: os.cid,
      source: os.source,
      channel: realChannel,
      status: os.status,
      daysAgo: os.daysAgo,
      dateStr: fmtDate(dt),
      items,
      subtotal,
      discount,
      total: Math.max(0, subtotal - discount),
      returnReason: os.returnReason || '',
      staffName: os.staff || '',
      paymentMethod: idx % 3 === 0 ? 'Chuyển khoản QR' : 'COD (Thanh toán khi nhận)',
      shippingAddress: sampleAddresses[idx % sampleAddresses.length],
      trackingCode: os.status === 'SHIPPING' || os.status === 'COMPLETED' ? `GHN-${88400 + idx}` : 'Chưa tạo vận đơn',
    };
  });

  // 18 Realistic Omnichannel Conversations (~80+ messages total)
  const conversations = [
    {
      id: 'CONV-901', customerId: 'C01', channel: 'fb', assignedTo: 'U3', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'PAUSED', windowText: 'Còn 23g 48p', windowOk: true, unread: 1, lastTime: '14:13',
      pendingDraft: {
        text: 'Dạ với 5 Áo Polo NORA trắng (320.000đ/áo), shop áp dụng ưu đãi mua từ 3 sản phẩm giảm 10% còn 1.440.000đ và miễn phí vận chuyển ạ. Chị xác nhận địa chỉ để em tạo đơn nhé!',
        source: 'Bảng giá Polo 320.000đ', confidence: 94
      },
      messages: [
        { id: 'M1', sender: 'CUSTOMER', text: 'Shop mở cửa tới mấy giờ và ship nội thành TP.HCM bao nhiêu ạ?', time: '14:10' },
        { id: 'M2', sender: 'FAQ_BOT', text: 'Dạ NORA mở cửa 09:00–21:30 hằng ngày. Phí ship nội thành TP.HCM đồng giá 20.000đ và miễn phí cho đơn từ 500.000đ ạ.', time: '14:10', meta: 'Câu trả lời mẫu • 0 Credit' },
        { id: 'M3', sender: 'CUSTOMER', text: 'Mình muốn mua 5 áo Polo NORA trắng size L. Shop có giảm giá mua nhiều không? SĐT mình 0909888412 nhé.', time: '14:12', meta: 'Đã gộp 3 tin nhắn liên tiếp' },
        { id: 'M4', sender: 'SYSTEM', kind: 'warn', text: 'Chủ đề chiết khấu cần nhân viên duyệt — AI đã chuyển sang chế độ gợi ý', time: '14:12' },
        { id: 'M5', sender: 'STAFF', staffName: 'Trần Thị Tố Như', text: 'Dạ chào chị Minh Anh, em kiểm tra ưu đãi combo 5 áo Polo trắng size L cho chị ngay nhé!', time: '14:13', meta: 'Tự động tạm dừng AI' },
      ]
    },
    {
      id: 'CONV-902', customerId: 'C03', channel: 'zalo', assignedTo: 'U3', status: 'OPEN', priority: 'HIGH',
      aiMode: 'OFF', windowText: 'Còn 46g 12p', windowOk: true, unread: 2, lastTime: '14:09',
      messages: [
        { id: 'M21', sender: 'CUSTOMER', text: 'Đơn #WEB-2048 đặt từ hôm kia tới giờ chưa thấy shipper gọi, giao chậm quá, nếu không kịp thì đổi trả hoặc hoàn tiền sao shop?', time: '14:08' },
        { id: 'M22', sender: 'SYSTEM', kind: 'danger', text: 'Phát hiện từ khóa khiếu nại ("hoàn tiền / đổi trả") — Bỏ qua FAQ & AI, gắn cờ ưu tiên nhân viên', time: '14:08' },
        { id: 'M23', sender: 'CUSTOMER', text: 'Kiểm tra giúp anh sớm nhé, chiều nay anh cần mặc đi gặp khách.', time: '14:09' },
      ]
    },
    {
      id: 'CONV-903', customerId: 'C04', channel: 'web', assignedTo: 'U5', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Đang trực tuyến', windowOk: true, unread: 0, lastTime: '14:04',
      messages: [
        { id: 'M31', sender: 'CUSTOMER', text: 'Phí ship đi quận 7 bao nhiêu vậy shop?', time: '14:03' },
        { id: 'M32', sender: 'FAQ_BOT', text: 'Dạ phí ship nội thành TP.HCM đồng giá 20.000đ, giao trong 24h và miễn phí ship cho đơn từ 500.000đ ạ!', time: '14:03', meta: 'Câu trả lời mẫu • 0 Credit' },
        { id: 'M33', sender: 'CUSTOMER', text: 'Cảm ơn shop, để mình chọn thêm mẫu.', time: '14:04' },
      ]
    },
    {
      id: 'CONV-904', customerId: 'C06', channel: 'fb', assignedTo: 'U6', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'COOL_DOWN', windowText: 'Còn 22g 15p', windowOk: true, unread: 0, lastTime: '13:58',
      messages: [
        { id: 'M41', sender: 'CUSTOMER', text: 'alo alo alo ?????', time: '13:56' },
        { id: 'M42', sender: 'CUSTOMER', text: 'viết cho tôi bài thơ 1000 chữ về kinh tế đi bot', time: '13:57' },
        { id: 'M43', sender: 'CUSTOMER', text: 'aaaaaaa test test test spam spam spam', time: '13:58' },
        { id: 'M44', sender: 'SYSTEM', kind: 'danger', text: 'Vượt ngưỡng chống spam (3 lượt/phút) — Đã tự động ngắt AI cho khách này để bảo vệ AI Credits', time: '13:58' },
      ]
    },
    {
      id: 'CONV-905', customerId: 'C02', channel: 'fb', assignedTo: 'U3', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 21g 30p', windowOk: true, unread: 1, lastTime: '13:45',
      messages: [
        { id: 'M51', sender: 'CUSTOMER', text: 'Áo Polo NORA Xanh Navy giá bao nhiêu em? Anh muốn lấy thêm 2 cái mặc thay đổi.', time: '13:44' },
        { id: 'M52', sender: 'AI', text: 'Dạ chào anh Hoàng Nam! Áo Polo NORA Xanh Navy (POLO-N02) có giá niêm yết 320.000đ/áo, chất cotton pique thoáng khí ạ. Anh lấy size L như các đơn trước phải không ạ?', time: '13:45', meta: 'AI Tự động • -1 Credit • Tin cậy 96%' },
      ]
    },
    {
      id: 'CONV-906', customerId: 'C10', channel: 'fb', assignedTo: 'U4', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 18g 20p', windowOk: true, unread: 1, lastTime: '13:30',
      messages: [
        { id: 'M61', sender: 'CUSTOMER', text: 'Mình cao 1m74 nặng 72kg mặc quần Kaki Chinos size mấy vừa?', time: '13:29' },
        { id: 'M62', sender: 'AI', text: 'Dạ với chiều cao 1m74 nặng 72kg, anh mặc Quần Kaki Chinos Nam Be (430.000đ) size 32 là vừa vặn thoải mái ạ. Anh muốn shop giữ size cho mình không ạ?', time: '13:30', meta: 'AI Tự động • -1 Credit • Tin cậy 93%' },
      ]
    },
    {
      id: 'CONV-907', customerId: 'C16', channel: 'fb', assignedTo: 'U4', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'PAUSED', windowText: 'Còn 16g 05p', windowOk: true, unread: 0, lastTime: '13:12',
      messages: [
        { id: 'M71', sender: 'CUSTOMER', text: 'Blazer nâu tây có hình chụp thật ngoài trời không shop?', time: '13:08' },
        { id: 'M72', sender: 'STAFF', staffName: 'Nguyễn Văn An', text: 'Dạ để em gửi chị ảnh chụp thật dưới ánh sáng tự nhiên của mẫu Blazer Nâu Tây (790.000đ) nhé ạ.', time: '13:12', meta: 'Tự động tạm dừng AI' },
      ]
    },
    {
      id: 'CONV-908', customerId: 'C20', channel: 'fb', assignedTo: 'U4', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 19g 40p', windowOk: true, unread: 1, lastTime: '12:55',
      messages: [
        { id: 'M81', sender: 'CUSTOMER', text: 'Đầm Hoa Nhí Cổ Vuông giá bao nhiêu và có khóa kéo không shop?', time: '12:54' },
        { id: 'M82', sender: 'AI', text: 'Dạ Đầm Hoa Nhí Cổ Vuông (DRES-S14) giá 480.000đ, vải voan tơ 2 lớp có khóa kéo ẩn sau lưng rất dễ mặc ạ.', time: '12:55', meta: 'AI Tự động • -1 Credit • Tin cậy 95%' },
      ]
    },
    {
      id: 'CONV-909', customerId: 'C33', channel: 'fb', assignedTo: null, status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 21g 50p', windowOk: true, unread: 1, lastTime: '12:40',
      messages: [
        { id: 'M91', sender: 'CUSTOMER', text: 'Chị eo 68cm mặc Đầm Midi Linen Be size S hay M em ơi?', time: '12:39' },
        { id: 'M92', sender: 'AI', text: 'Dạ Đầm Midi Linen Be (540.000đ) có form eo nhỏ hơn chuẩn khoảng 1 size, nên eo 68cm chị lấy size M sẽ thoải mái và tôn dáng nhất ạ!', time: '12:40', meta: 'AI Tự động • -1 Credit • Nguồn: Ghi chú sản phẩm' },
      ]
    },
    {
      id: 'CONV-910', customerId: 'C26', channel: 'fb', assignedTo: null, status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 14g 10p', windowOk: true, unread: 1, lastTime: '12:15',
      messages: [
        { id: 'M101', sender: 'CUSTOMER', text: 'Váy Công Sở V08 có bị nhăn khi ngồi nhiều không shop?', time: '12:14' },
        { id: 'M102', sender: 'AI', text: 'Dạ Váy Công Sở Chữ A V08 (420.000đ) dùng vải cao cấp có lót lụa mịn, ít nhăn khi ngồi làm việc cả ngày ạ.', time: '12:15', meta: 'AI Tự động • -1 Credit' },
      ]
    },
    {
      id: 'CONV-911', customerId: 'C12', channel: 'fb', assignedTo: 'U4', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 20g 15p', windowOk: true, unread: 0, lastTime: '11:45',
      messages: [
        { id: 'M111', sender: 'CUSTOMER', text: 'Áo Hoodie Nỉ Xám giá bao nhiêu shop?', time: '11:44' },
        { id: 'M112', sender: 'AI', text: 'Dạ Áo Hoodie Nỉ Chân Cua Xám (HOOD-G08) giá 460.000đ, chất nỉ mềm không đổ lông ạ.', time: '11:45', meta: 'AI Tự động • -1 Credit' },
      ]
    },
    {
      id: 'CONV-912', customerId: 'C35', channel: 'zalo', assignedTo: 'U5', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 45g 30p', windowOk: true, unread: 1, lastTime: '11:20',
      messages: [
        { id: 'M121', sender: 'CUSTOMER', text: 'Áo Sơ mi Lụa Trắng mặc có bị lộ nội y không ạ?', time: '11:19' },
        { id: 'M122', sender: 'AI', text: 'Dạ Áo Sơ mi Lụa Trắng (410.000đ) dệt mật độ dày mịn, chị phối cùng nội y màu da sẽ hoàn toàn kín đáo thanh lịch ạ.', time: '11:20', meta: 'AI Tự động • -1 Credit' },
      ]
    },
    {
      id: 'CONV-913', customerId: 'C19', channel: 'web', assignedTo: 'U6', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Đang trực tuyến', windowOk: true, unread: 0, lastTime: '10:45',
      messages: [
        { id: 'M131', sender: 'CUSTOMER', text: 'Chính sách đổi size bên shop như thế nào?', time: '10:45' },
        { id: 'M132', sender: 'FAQ_BOT', text: 'Dạ NORA hỗ trợ đổi size miễn phí trong vòng 7 ngày kể từ khi nhận hàng (sản phẩm còn nguyên tem mác) ạ!', time: '10:45', meta: 'Câu trả lời mẫu • 0 Credit' },
      ]
    },
    {
      id: 'CONV-914', customerId: 'C30', channel: 'fb', assignedTo: 'U4', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 9g 12p', windowOk: true, unread: 0, lastTime: '09:50',
      messages: [
        { id: 'M141', sender: 'CUSTOMER', text: 'Quần Jean ống suông giá bao nhiêu ạ?', time: '09:49' },
        { id: 'M142', sender: 'AI', text: 'Dạ Quần Jean Ống Suông Xanh Nhạt (JEAN-S05) giá 490.000đ, chất denim mềm 11oz tôn dáng ạ.', time: '09:50', meta: 'AI Tự động • -1 Credit' },
      ]
    },
    {
      id: 'CONV-915', customerId: 'C23', channel: 'fb', assignedTo: 'U8', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 18g 00p', windowOk: true, unread: 0, lastTime: '09:10',
      messages: [
        { id: 'M151', sender: 'CUSTOMER', text: 'Giao ra Đà Nẵng mất mấy ngày shop?', time: '09:10' },
        { id: 'M152', sender: 'FAQ_BOT', text: 'Dạ giao hàng toàn quốc từ 2–3 ngày làm việc (phí 30.000đ, freeship đơn từ 500.000đ) ạ.', time: '09:10', meta: 'Câu trả lời mẫu • 0 Credit' },
      ]
    },
    {
      id: 'CONV-916', customerId: 'C32', channel: 'zalo', assignedTo: 'U4', status: 'OPEN', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 42g 10p', windowOk: true, unread: 0, lastTime: '08:20',
      messages: [
        { id: 'M161', sender: 'CUSTOMER', text: 'Thắt lưng da bò có hộp đựng làm quà tặng không?', time: '08:19' },
        { id: 'M162', sender: 'AI', text: 'Dạ Thắt Lưng Da Bò Khóa Mảnh (240.000đ) có kèm hộp giấy cứng NORA rất lịch sự để làm quà tặng ạ!', time: '08:20', meta: 'AI Tự động • -1 Credit' },
      ]
    },
    {
      id: 'CONV-917', customerId: 'C05', channel: 'fb', assignedTo: 'U8', status: 'RESOLVED', priority: 'NORMAL',
      aiMode: 'OFF', windowText: 'Hết cửa sổ 24h Meta', windowOk: false, unread: 0, lastTime: '74 ngày trước',
      messages: [
        { id: 'M171', sender: 'CUSTOMER', text: 'Cảm ơn shop, mình nhận được đồ rồi rất ưng ý!', time: '16/10/2026' },
        { id: 'M172', sender: 'SYSTEM', kind: 'warn', text: 'Đã quá cửa sổ 24h Facebook — Hệ thống khóa gửi tin tự do; hãy chăm sóc qua Email hoặc Zalo ZBS (07:00–22:00)', time: 'Hôm nay' },
      ]
    },
    {
      id: 'CONV-918', customerId: 'C27', channel: 'fb', assignedTo: 'U6', status: 'RESOLVED', priority: 'NORMAL',
      aiMode: 'ON', windowText: 'Còn 5g 40p', windowOk: true, unread: 0, lastTime: 'Hôm qua',
      messages: [
        { id: 'M181', sender: 'CUSTOMER', text: 'Địa chỉ shop ở đâu để cuối tuần qua thử?', time: 'Hôm qua' },
        { id: 'M182', sender: 'FAQ_BOT', text: 'Dạ NORA ở 128 Nguyễn Trãi, Q.1, TP.HCM, mở cửa 09:00–21:30 hằng ngày ạ!', time: 'Hôm qua', meta: 'Câu trả lời mẫu • 0 Credit' },
      ]
    },
  ];

  // 12 Zero-Token FAQ Rules
  const faqRules = [
    { id: 'F01', title: 'Giờ mở cửa & Địa chỉ', keywords: 'giờ mở cửa, mở cửa, mấy giờ, địa chỉ, shop ở đâu, chi nhánh', answer: 'Dạ NORA ở 128 Nguyễn Trãi, Q.1, TP.HCM, mở cửa 09:00–21:30 hằng ngày (kể cả Thứ 7 & Chủ Nhật) ạ!', hits: 486, active: true },
    { id: 'F02', title: 'Phí ship & Thời gian giao hàng', keywords: 'phí ship, freeship, ship bao nhiêu, giao mấy ngày, vận chuyển', answer: 'Dạ phí ship nội thành TP.HCM đồng giá 20.000đ (giao 24h), toàn quốc 30.000đ (2–3 ngày) và miễn phí ship cho đơn từ 500.000đ ạ!', hits: 512, active: true },
    { id: 'F03', title: 'Hướng dẫn chọn size', keywords: 'bảng size, chọn size, tư vấn size, nặng kg mặc size gì', answer: 'Dạ NORA có đủ size S (45–52kg), M (53–60kg), L (61–69kg), XL (70–78kg), XXL (79–88kg). Chị/anh nhắn chiều cao cân nặng để em tư vấn chuẩn nhất ạ!', hits: 242, active: true },
    { id: 'F04', title: 'Chính sách đổi size', keywords: 'đổi size, không vừa, mặc chật, mặc rộng', answer: 'Dạ NORA hỗ trợ đổi size miễn phí trong 7 ngày kể từ khi nhận hàng với sản phẩm còn nguyên tem mác ạ!', hits: 164, active: true },
    { id: 'F05', title: 'Hình thức thanh toán & COD', keywords: 'thanh toán, cod, kiểm hàng, chuyển khoản, nhận hàng trả tiền', answer: 'Dạ shop hỗ trợ thanh toán COD (kiểm hàng trước khi thanh toán) và chuyển khoản ngân hàng / QR Pay ạ!', hits: 138, active: true },
    { id: 'F06', title: 'Lời chào khởi tạo', keywords: 'xin chào, hello, hi shop, shop ơi, alo', answer: 'Dạ NORA Fashion xin chào ạ! Anh/chị đang quan tâm mẫu sản phẩm nào để em tư vấn nhanh cho mình ạ?', hits: 215, active: true },
    { id: 'F07', title: 'Hotline hỗ trợ khẩn', keywords: 'hotline, số điện thoại shop, gọi điện, tổng đài', answer: 'Dạ hotline CSKH NORA là 1900 6868 (08:30–21:30 hằng ngày) ạ.', hits: 79, active: true },
    { id: 'F08', title: 'Xuất hóa đơn VAT công ty', keywords: 'hóa đơn đỏ, xuất vat, hóa đơn công ty', answer: 'Dạ NORA có hỗ trợ xuất hóa đơn VAT điện tử cho đơn từ 1.000.000đ. Anh/chị nhắn thông tin MST để nhân viên hỗ trợ nhé ạ!', hits: 54, active: true },
    { id: 'F09', title: 'Hướng dẫn giặt ủi Linen & Lụa', keywords: 'cách giặt, giặt máy, bảo quản, vải linen, vải lụa', answer: 'Dạ với vải Linen và Lụa, chị nên giặt nhẹ chế độ nước lạnh và phơi trong bóng râm để giữ form và màu bền đẹp nhất ạ.', hits: 63, active: true },
    { id: 'F10', title: 'Gói quà tặng sinh nhật', keywords: 'gói quà, hộp quà, thiệp tặng, quà sinh nhật', answer: 'Dạ NORA miễn phí hộp quà cứng kèm thiệp viết tay theo yêu cầu cho mọi đơn hàng ạ!', hits: 88, active: true },
    { id: 'F11', title: 'Chương trình khách thân thiết VIP', keywords: 'thẻ thành viên, khách vip, tích điểm, ưu đãi thành viên', answer: 'Dạ khách hàng tích lũy từ 5 đơn hoặc chi tiêu từ 5.000.000đ sẽ tự động lên hạng VIP, giảm thêm 10% mọi đơn hàng ạ!', hits: 72, active: true },
    { id: 'F12', title: 'Thông báo ngoài giờ làm việc', keywords: 'ngoài giờ, đêm khuya', answer: 'Dạ hiện đã ngoài giờ trực (09:00–21:30). Shop đã ghi nhận tin nhắn và sẽ ưu tiên phản hồi vào 09:00 sáng mai ạ!', hits: 41, active: true },
  ];

  const blacklistKeywords = [
    'hoàn tiền', 'đổi trả', 'chiết khấu', 'giá sỉ', 'giảm giá', 'lừa đảo',
    'hỏng', 'rách', 'sai hàng', 'hủy đơn', 'khiếu nại', 'bóc phốt', 'tồn kho', 'chậm quá'
  ];

  // 36 Ledger entries ending at exact balance = 1,820
  const ledger = [
    { id: 'LG-36', time: '29/12 14:13', type: 'COMMIT', desc: 'Gợi ý phản hồi • Hội thoại #CONV-901', delta: -1, balance: 1820 },
    { id: 'LG-35', time: '29/12 14:05', type: 'REFUND', desc: 'Hoàn tự động (Lỗi kết nối AI tạm thời)', delta: 1, balance: 1821 },
    { id: 'LG-34', time: '29/12 14:05', type: 'COMMIT', desc: 'Gợi ý phản hồi • Hội thoại #CONV-905', delta: -1, balance: 1820 },
    { id: 'LG-33', time: '29/12 13:45', type: 'COMMIT', desc: 'AI Tự động trả lời • Phạm Hoàng Nam', delta: -1, balance: 1821 },
    { id: 'LG-32', time: '29/12 13:30', type: 'COMMIT', desc: 'AI Tự động trả lời • Ngô Minh Tuấn', delta: -1, balance: 1822 },
    { id: 'LG-31', time: '29/12 12:55', type: 'COMMIT', desc: 'AI Tự động trả lời • Mai Phương Thảo', delta: -1, balance: 1823 },
    { id: 'LG-30', time: '29/12 12:40', type: 'COMMIT', desc: 'AI Tự động trả lời • Nghiêm Thảo Nguyên', delta: -1, balance: 1824 },
    { id: 'LG-29', time: '29/12 12:15', type: 'COMMIT', desc: 'AI Tự động trả lời • Kiều Minh Thư', delta: -1, balance: 1825 },
    { id: 'LG-28', time: '29/12 11:45', type: 'COMMIT', desc: 'AI Tự động trả lời • Trịnh Gia Bảo', delta: -1, balance: 1826 },
    { id: 'LG-27', time: '29/12 11:20', type: 'COMMIT', desc: 'AI Tự động trả lời • Đặng Mỹ Duyên', delta: -1, balance: 1827 },
    { id: 'LG-26', time: '29/12 10:12', type: 'COMMIT', desc: 'Tóm tắt hội thoại dài • #CONV-902', delta: -2, balance: 1828 },
    { id: 'LG-25', time: '29/12 09:50', type: 'COMMIT', desc: 'AI Tự động trả lời • Lương Gia Huy', delta: -1, balance: 1830 },
    { id: 'LG-24', time: '29/12 09:00', type: 'COMMIT', desc: 'Phân tích xu hướng kinh doanh AI (Dashboard)', delta: -10, balance: 1831 },
    { id: 'LG-23', time: '29/12 08:20', type: 'COMMIT', desc: 'AI Tự động trả lời • Phùng Tiến Dũng', delta: -1, balance: 1841 },
    { id: 'LG-22', time: '28/12 20:40', type: 'COMMIT', desc: 'AI Tự động trả lời • Hội thoại #CONV-892', delta: -1, balance: 1842 },
    { id: 'LG-21', time: '28/12 19:15', type: 'COMMIT', desc: 'Tóm tắt hội thoại dài • #CONV-888', delta: -2, balance: 1843 },
    { id: 'LG-20', time: '28/12 18:02', type: 'REFUND', desc: 'Hoàn tự động (Hết thời gian phản hồi LLM)', delta: 1, balance: 1845 },
    { id: 'LG-19', time: '28/12 18:02', type: 'COMMIT', desc: 'Gợi ý phản hồi • Hội thoại #CONV-884', delta: -1, balance: 1844 },
    { id: 'LG-18', time: '28/12 16:30', type: 'COMMIT', desc: 'AI Tự động trả lời • 12 hội thoại giờ cao điểm', delta: -12, balance: 1845 },
    { id: 'LG-17', time: '28/12 14:10', type: 'COMMIT', desc: 'Phân tích xu hướng kinh doanh AI (Dashboard)', delta: -10, balance: 1857 },
    { id: 'LG-16', time: '27/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn ngày 27/12 (94 lượt)', delta: -94, balance: 1867 },
    { id: 'LG-15', time: '26/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn ngày 26/12 (108 lượt)', delta: -108, balance: 1961 },
    { id: 'LG-14', time: '25/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn Giáng sinh (142 lượt)', delta: -142, balance: 2069 },
    { id: 'LG-13', time: '24/12 15:00', type: 'TOPUP', desc: 'Nạp bổ sung gói Top-up +1.000 AI Credits', delta: 1000, balance: 2211 },
    { id: 'LG-12', time: '24/12 14:30', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn tuần 3 (412 lượt)', delta: -412, balance: 1211 },
    { id: 'LG-11', time: '21/12 09:00', type: 'COMMIT', desc: 'Phân tích xu hướng tuần 3 (Dashboard AI)', delta: -10, balance: 1623 },
    { id: 'LG-10', time: '20/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn ngày 18–20/12 (315 lượt)', delta: -315, balance: 1633 },
    { id: 'LG-09', time: '17/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn ngày 15–17/12 (298 lượt)', delta: -298, balance: 1948 },
    { id: 'LG-08', time: '14/12 09:00', type: 'COMMIT', desc: 'Phân tích xu hướng tuần 2 (Dashboard AI)', delta: -10, balance: 2246 },
    { id: 'LG-07', time: '13/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn Sale 12.12 (684 lượt)', delta: -684, balance: 2256 },
    { id: 'LG-06', time: '10/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn ngày 08–10/12 (420 lượt)', delta: -420, balance: 2940 },
    { id: 'LG-05', time: '07/12 09:00', type: 'COMMIT', desc: 'Phân tích xu hướng tuần 1 (Dashboard AI)', delta: -10, balance: 3360 },
    { id: 'LG-04', time: '06/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn ngày 04–06/12 (530 lượt)', delta: -530, balance: 3370 },
    { id: 'LG-03', time: '03/12 21:00', type: 'COMMIT', desc: 'Tổng hợp phiên tư vấn ngày 01–03/12 (1.100 lượt)', delta: -1100, balance: 3900 },
    { id: 'LG-02', time: '01/12 08:00', type: 'REFUND', desc: 'Hoàn tự động kiểm thử kết nối ban đầu', delta: 0, balance: 5000 },
    { id: 'LG-01', time: '01/12 00:00', type: 'GRANT_PLAN', desc: 'Cấp hạn mức Gói Professional tháng 12/2026', delta: 5000, balance: 5000 },
  ];

  const webhookLogs = [
    { time: '14:15', code: '#WEB-2049', detail: 'Hoàn thành', status: 'ok', latency: '42ms' },
    { time: '13:52', code: '#WEB-2041', detail: 'SKU ngoài danh mục', status: 'ok', latency: '58ms' },
    { time: '13:52', code: '#WEB-2041', detail: 'Tín hiệu lặp lại', status: 'dup', latency: 'Bỏ qua trùng' },
    { time: '11:18', code: '#WEB-2048', detail: 'Đang giao hàng', status: 'ok', latency: '39ms' },
    { time: '09:44', code: '#WEB-2045', detail: 'Hoàn hàng (Chật eo)', status: 'ok', latency: '51ms' },
  ];

  return {
    role: 'BIZ_ADMIN', // BIZ_ADMIN | MANAGER | STAFF
    activePage: 'inbox', // Start on Unified Inbox (Intercom/Pancake focus!)
    phoneMaskingForStaff: true,
    aiConfig: {
      globalEnabled: true,
      autoPauseOnStaff: true,
      channels: { fb: true, zalo: true, web: true, mail: false },
      rateLimitPerMin: 3,
      rateLimitPerHour: 10,
      maxInputChars: 500,
      debounceSec: 6,
    },
    credits: {
      planName: 'Professional',
      monthlyPrice: 1490000,
      planLimit: 5000,
      balance: 1820,
      usedThisMonth: 3180,
      zeroTokenFaqCount: 1240,
      blockedSpamCount: 185,
    },
    aiInsightCache: {
      cachedAt: '09:00 hôm nay',
      fresh: true,
      summary: 'Nên gửi ưu đãi 10% qua Email & Zalo ZBS (07:00–22:00) cho nhóm khách nguy cơ rời bỏ từng mua Áo Polo, đồng thời bổ sung hướng dẫn chọn size cho Đầm Midi Linen Be trong Kho tri thức để kéo giảm tỷ lệ hoàn (19,4%). Nhóm Váy Công Sở V08 được hỏi 86 lượt nhưng tỷ lệ chốt thấp — cần bổ sung ảnh thật cận chất vải.',
    },
    exportAuditCount: 3,
    senderRateTracker: {}, // { customerId: [timestamps] }
    STAGE_META,
    staff,
    products,
    customers,
    orders,
    conversations,
    faqRules,
    blacklistKeywords,
    ledger,
    webhookLogs,
  };
};
