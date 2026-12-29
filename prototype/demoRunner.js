// Hands-free Interactive Auto-Demo Runner for all 6 CRM AI Scenarios
window.DemoRunner = (function () {
  let running = false;
  let paused = false;
  let speed = 1; // 1 | 1.5 | 2
  let runToken = 0;
  let curScenarioIdx = 0;
  let curStepLabel = '';
  let curProgress = 0;
  let lastHighlighted = null;

  const SCENARIOS = [
    {
      id: 1,
      short: '1. Pipeline AI 5 tầng',
      title: 'Kịch bản 1/6: Kiểm chứng Pipeline AI 5 tầng (0-Credit → Chống phá Token)',
      steps: [
        { say: 'Chuyển sang Hộp thư đa kênh để bắt đầu kiểm chứng luồng xử lý tin nhắn AI.', click: '[data-action="nav"][data-page="inbox"]', wait: 1100 },
        { say: 'Chọn hội thoại khách VIP Phạm Hoàng Nam (hiện đang bật AI Tự động).', click: '[data-action="select-conv"][data-id="CONV-905"]', wait: 1100 },
        { say: 'Bước 1 — Bấm "Test FAQ (0 Cr)": Khách hỏi phí ship & giờ mở cửa → Trả lời tức thì bằng Kho câu hỏi mẫu, KHÔNG tốn 1 AI Credit nào!', click: '[data-action="sim-preset"][data-text*="Phí ship"]', wait: 2200 },
        { say: 'Bước 2 — Bấm "Test Chiết khấu": Khách hỏi mua 4 áo Polo & xin giảm giá → AI trừ 1 Credit, tra đúng bảng giá 320.000đ nhưng KHÔNG tự gửi mà chuyển sang khung gợi ý chờ nhân viên duyệt.', click: '[data-action="sim-preset"][data-text*="giảm giá"]', wait: 2600 },
        { say: 'Bước 3 — Bấm "Test Khiếu nại": Khách báo hàng bị rách đòi hoàn tiền → Bộ lọc Blacklist chạy trước FAQ/AI (0 Credit), lập tức gắn cờ đỏ Ưu tiên chuyển nhân viên!', click: '[data-action="sim-preset"][data-text*="hoàn tiền"]', wait: 2500 },
        { say: 'Chuyển sang hội thoại Ngô Minh Tuấn để kiểm thử lá chắn chống phá Token.', click: '[data-action="select-conv"][data-id="CONV-906"]', wait: 1200 },
        { say: 'Bước 4 — Bấm "Test Phá token": Khách gửi lệnh Prompt Injection → Chặn ngay tại Tầng 2 (0 Credit) và tự động ngắt AI bảo vệ quỹ Credits!', click: '[data-action="sim-preset"][data-text*="bài thơ"]', wait: 2500 },
      ],
    },
    {
      id: 2,
      short: '2. Auto-Lead & Auto-Pause',
      title: 'Kịch bản 2/6: Tự động tạo hồ sơ khách mới & Tự tạm dừng AI khi nhân viên chat',
      steps: [
        { say: 'Đảm bảo đang ở màn hình Hộp thư đa kênh.', click: '[data-action="nav"][data-page="inbox"]', wait: 800 },
        { say: 'Bấm "+ Giả lập khách mới nhắn": Hệ thống tự động tạo hồ sơ trạng thái "Mới nhắn" và AI tra đúng giá Áo Sơ mi Oxford Xanh (380.000đ) để phản hồi.', click: '[data-action="sim-new-lead"]', wait: 2400 },
        { say: 'Bây giờ nhân viên tư vấn chủ động gõ phản hồi trực tiếp cho khách hàng...', type: '#staffComposer', text: 'Dạ em chào anh/chị, mẫu Áo Sơ mi Oxford Xanh còn đủ size M, L, XL ạ. Em gửi ảnh cận vải cho mình xem nhé!', wait: 1200 },
        { say: 'Bấm "Gửi tin nhắn": Ngay khi nhân viên can thiệp, hệ thống tự động chuyển AI sang "Tạm dừng" (Auto-Pause) để tránh người và bot trả lời chồng chéo.', click: '[data-action="send-staff"]', wait: 2500 },
      ],
    },
    {
      id: 3,
      short: '3. Soft-Merge & Tạo đơn',
      title: 'Kịch bản 3/6: Gộp hồ sơ đa kênh an toàn & Tạo đơn chốt qua chat đồng bộ Dashboard',
      steps: [
        { say: 'Chọn hội thoại Nguyễn Minh Anh — hệ thống đang cảnh báo phát hiện hồ sơ Website trùng số điện thoại.', click: '[data-action="select-conv"][data-id="CONV-901"]', wait: 1400 },
        { say: 'Bấm "Xác nhận gộp": Thực hiện Soft-Merge an toàn, gom 2 đơn cũ từ Website về chung 1 hồ sơ 360° (không xóa cứng dữ liệu).', click: '[data-action="confirm-merge"]', wait: 2200 },
        { say: 'Bấm "+ Tạo đơn" ngay trong khung chat để lên đơn chốt combo 5 Áo Polo NORA Trắng.', click: '[data-action="open-chat-order"]', wait: 1400 },
        { say: 'Xác nhận "Tạo đơn hàng": Giá bán được lưu cố định tại thời điểm mua và tự động cộng vào doanh thu thuần.', click: '[data-action="save-chat-order"]', wait: 2000 },
        { say: 'Chuyển sang màn hình Tổng quan & Xu hướng để xem Doanh thu thuần, biểu đồ tuần và nhóm mặt hàng tự động cập nhật!', click: '[data-action="nav"][data-page="dashboard"]', wait: 2800 },
      ],
    },
    {
      id: 4,
      short: '4. Phân quyền & Che SĐT',
      title: 'Kịch bản 4/6: Phân quyền chống tuồn SĐT, Luật bảo vệ VIP & Xuất báo cáo',
      steps: [
        { say: 'Mở màn hình Danh sách khách hàng (36 hồ sơ chia 6 trạng thái vòng đời, tách riêng Spam).', click: '[data-action="nav"][data-page="customers"]', wait: 1400 },
        { say: 'Đổi vai trò trải nghiệm sang "Nhân viên tư vấn": Quan sát cột SĐT tự động che (090****412) và nút Xuất danh sách bị khóa quyền chống tuồn data!', select: '#roleSelect', value: 'STAFF', wait: 2800 },
        { say: 'Chọn hồ sơ khách VIP Phạm Hoàng Nam để xem chi tiết 360° & Nhật ký hành trình trạng thái.', click: '[data-action="select-cust"][data-id="C02"]', wait: 1600 },
        { say: 'Thử hạ cấp khách VIP về trạng thái "Mới nhắn": Luật chống giáng cấp lập tức chặn lại để bảo vệ dữ liệu VIP!', select: '#custStageChange', value: 'NEW_LEAD', wait: 2600 },
        { say: 'Chuyển lại vai trò "Quản trị cửa hàng": SĐT đầy đủ và nút Xuất danh sách CSV (có ghi nhật ký kiểm soát) được mở khóa lại.', select: '#roleSelect', value: 'BIZ_ADMIN', wait: 2200 },
      ],
    },
    {
      id: 5,
      short: '5. Webhook Website & SKU lạ',
      title: 'Kịch bản 5/6: Đồng bộ đơn Website 1 chiều, Chống rớt đơn SKU lạ & Chống trùng',
      steps: [
        { say: 'Chuyển sang màn hình Đơn hàng & Kết nối Website (48 đơn hàng thực tế + mã nhúng 1 dòng).', click: '[data-action="nav"][data-page="orders"]', wait: 1500 },
        { say: 'Bấm "Giả lập nhận đơn Website" để kiểm thử tích hợp Webhook 1 chiều.', click: '[data-action="open-test-webhook"]', wait: 1300 },
        { say: 'Chọn kịch bản 2 — Đơn chứa SKU FlashSale ngoài danh mục AI: Hệ thống tiếp nhận thành công (không rớt đơn) nhờ lưu cố định tên/giá lúc mua!', click: '[data-action="run-webhook"][data-mode="unmapped"]', wait: 2500 },
        { say: 'Mở lại trình giả lập Webhook để kiểm thử tình huống Website bắn lặp tín hiệu.', click: '[data-action="open-test-webhook"]', wait: 1200 },
        { say: 'Chọn kịch bản 3 — Bắn lặp lại đơn #WEB-2049: Hệ thống tự động phát hiện trùng lặp và bỏ qua an toàn!', click: '[data-action="run-webhook"][data-mode="dup"]', wait: 2500 },
      ],
    },
    {
      id: 6,
      short: '6. Sổ cái Credits & Bàn giao',
      title: 'Kịch bản 6/6: Đối soát Sổ cái AI Credits, Nạp Top-up & Bàn giao nhân sự nghỉ việc',
      steps: [
        { say: 'Chuyển sang Gói dịch vụ, AI Credits & Nhân sự — mọi lượt trừ Credit ở các kịch bản trước đã ghi đầy đủ vào Sổ cái!', click: '[data-action="nav"][data-page="saas"]', wait: 2000 },
        { say: 'Bấm "Nạp thêm AI Credits" để trải nghiệm luồng nạp bổ sung Top-up giữa chu kỳ.', click: '[data-action="open-topup"]', wait: 1300 },
        { say: 'Chọn gói nạp +1.000 Credits → Số dư tăng ngay lập tức và ghi nhận 1 dòng mới vào Sổ cái đối soát.', click: '[data-action="do-topup"][data-amt="1000"]', wait: 2200 },
        { say: 'Kiểm thử quy trình nhân sự nghỉ việc: Bấm "Khóa & Bàn giao" cho Nguyễn Văn An (đang giữ 6 hội thoại mở).', click: '[data-action="open-offboard"][data-id="U4"]', wait: 1800 },
        { say: 'Bấm "Xác nhận Khóa & Bàn giao": Toàn bộ 6 hội thoại đang mở được chuyển giao hàng loạt sang nhân sự thay thế — không bỏ sót khách nào!', click: '[data-action="confirm-offboard"][data-id="U4"]', wait: 2800 },
      ],
    },
  ];

  function ensureOverlay() {
    if (!document.getElementById('demoCursor')) {
      const c = document.createElement('div');
      c.id = 'demoCursor';
      c.className = 'demo-cursor hidden';
      c.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 3L11.2 20.4L14.2 13.8L20.8 10.8L4 3Z" fill="#111827" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
      document.body.appendChild(c);
    }
    if (!document.getElementById('demoDock')) {
      const d = document.createElement('div');
      d.id = 'demoDock';
      d.className = 'demo-dock hidden';
      document.body.appendChild(d);
    }
  }

  function renderDock() {
    ensureOverlay();
    const dock = document.getElementById('demoDock');
    if (!running) {
      dock.classList.add('hidden');
      return;
    }
    dock.classList.remove('hidden');
    const sc = SCENARIOS[curScenarioIdx];
    dock.innerHTML = `
      <div class="demo-dock-top">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <span class="demo-badge"><span class="demo-pulse"></span>${paused ? 'Đang tạm dừng' : 'Đang minh họa tự động'}</span>
          <strong style="font-size:12.5px;color:#f9fafb;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${sc.title}</strong>
        </div>
        <span style="font-size:11.5px;color:#9ca3af;flex-shrink:0;">${curProgress}%</span>
      </div>
      <div class="demo-narration">${curStepLabel}</div>
      <div class="demo-progress-track"><div class="demo-progress-fill" style="width:${curProgress}%;"></div></div>
      <div class="demo-controls">
        <div class="demo-pills">
          ${SCENARIOS.map((s, idx) => `<button class="demo-pill ${idx === curScenarioIdx ? 'active' : ''}" data-demo-jump="${idx}">${s.short}</button>`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="demo-ctrl-btn" data-demo-cmd="pause">${paused ? 'Tiếp tục' : 'Tạm dừng'}</button>
          <button class="demo-ctrl-btn" data-demo-cmd="speed">Tốc độ: ${speed}×</button>
          <button class="demo-ctrl-btn stop" data-demo-cmd="stop">Dừng</button>
        </div>
      </div>
    `;
  }

  function clearSpotlight() {
    if (lastHighlighted) {
      lastHighlighted.classList.remove('demo-spotlight');
      lastHighlighted = null;
    }
  }

  async function sleep(ms, token) {
    const step = 60;
    let elapsed = 0;
    const target = Math.max(180, Math.round(ms / speed));
    while (elapsed < target) {
      if (!running || token !== runToken) return false;
      if (!paused) elapsed += step;
      await new Promise(r => setTimeout(r, step));
    }
    return running && token === runToken;
  }

  async function moveCursorTo(el, token) {
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    await sleep(160, token);
    if (!running || token !== runToken) return;

    const rect = el.getBoundingClientRect();
    const x = Math.round(rect.left + Math.min(rect.width * 0.5, 110));
    const y = Math.round(rect.top + rect.height * 0.5);

    const cur = document.getElementById('demoCursor');
    cur.classList.remove('hidden');
    cur.style.transform = `translate(${x}px, ${y}px)`;

    clearSpotlight();
    el.classList.add('demo-spotlight');
    lastHighlighted = el;

    await sleep(560, token);
    if (!running || token !== runToken) return;

    const rip = document.createElement('div');
    rip.className = 'demo-ripple';
    rip.style.left = `${x}px`;
    rip.style.top = `${y}px`;
    document.body.appendChild(rip);
    setTimeout(() => rip.remove(), 550);
  }

  async function typeInto(el, text, token) {
    el.focus();
    el.value = '';
    for (let i = 0; i < text.length; i++) {
      if (!running || token !== runToken) return;
      while (paused) {
        if (!running || token !== runToken) return;
        await new Promise(r => setTimeout(r, 80));
      }
      el.value += text[i];
      el.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => setTimeout(r, Math.max(12, Math.round(24 / speed))));
    }
  }

  async function executeFrom(startIdx, resetFirst) {
    ensureOverlay();
    runToken += 1;
    const token = runToken;
    running = true;
    paused = false;
    curScenarioIdx = startIdx;
    curProgress = 0;
    curStepLabel = SCENARIOS[startIdx].steps[0].say;
    renderDock();

    if (resetFirst) {
      const resetBtn = document.querySelector('[data-action="reset-data"]');
      if (resetBtn) resetBtn.click();
      await sleep(320, token);
    }

    const totalSteps = SCENARIOS.slice(startIdx).reduce((a, s) => a + s.steps.length, 0);
    let doneSteps = 0;

    for (let sIdx = startIdx; sIdx < SCENARIOS.length; sIdx++) {
      if (!running || token !== runToken) return;
      curScenarioIdx = sIdx;
      const sc = SCENARIOS[sIdx];

      for (let stIdx = 0; stIdx < sc.steps.length; stIdx++) {
        if (!running || token !== runToken) return;
        const st = sc.steps[stIdx];
        curStepLabel = st.say;
        curProgress = Math.round((doneSteps / Math.max(1, totalSteps)) * 100);
        renderDock();

        const selector = st.click || st.type || st.select;
        const el = selector ? document.querySelector(selector) : null;

        if (el) {
          await moveCursorTo(el, token);
          if (!running || token !== runToken) return;

          if (st.click) {
            el.click();
          } else if (st.type) {
            await typeInto(el, st.text, token);
          } else if (st.select) {
            el.value = st.value;
            el.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }

        doneSteps += 1;
        curProgress = Math.round((doneSteps / Math.max(1, totalSteps)) * 100);
        renderDock();

        const ok = await sleep(st.wait || 1800, token);
        if (!ok) return;
      }
    }

    if (running && token === runToken) {
      clearSpotlight();
      curProgress = 100;
      curStepLabel = 'Hoàn tất trọn bộ 6 kịch bản minh họa! Bạn có thể bấm chọn lại bất kỳ kịch bản nào bên dưới hoặc bấm Dừng để tự thao tác.';
      renderDock();
      const cur = document.getElementById('demoCursor');
      if (cur) cur.classList.add('hidden');
    }
  }

  function stop() {
    running = false;
    paused = false;
    runToken += 1;
    clearSpotlight();
    const cur = document.getElementById('demoCursor');
    if (cur) cur.classList.add('hidden');
    renderDock();
  }

  // Dock controls delegation
  document.addEventListener('click', (e) => {
    const cmdBtn = e.target.closest('[data-demo-cmd]');
    if (cmdBtn) {
      const cmd = cmdBtn.dataset.demoCmd;
      if (cmd === 'stop') stop();
      else if (cmd === 'pause') { paused = !paused; renderDock(); }
      else if (cmd === 'speed') {
        speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1;
        renderDock();
      }
      return;
    }
    const jumpBtn = e.target.closest('[data-demo-jump]');
    if (jumpBtn) {
      const idx = parseInt(jumpBtn.dataset.demoJump, 10);
      executeFrom(idx, idx === 0);
    }
  });

  return {
    startAll: () => executeFrom(0, true),
    startScenario: (idx) => executeFrom(idx, false),
    stop,
    isRunning: () => running,
    SCENARIOS,
  };
})();
