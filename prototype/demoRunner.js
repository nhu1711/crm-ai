// Hands-free Interactive Auto-Demo Runner for all 6 CRM AI Scenarios
// Shows a brief Stage Intro Card before each scenario, then hides completely during live actions
// (only a tiny compact controller stays neatly inside the dark Sidebar — ZERO overlap with chat/workspace!)
window.DemoRunner = (function () {
  let running = false;
  let paused = false;
  let speed = 1; // 1 | 1.5 | 2
  let runToken = 0;
  let curScenarioIdx = 0;
  let curProgress = 0;
  let lastHighlighted = null;
  let skipIntroFlag = false;

  const SCENARIOS = [
    {
      id: 1,
      short: 'KB 1',
      title: 'Kịch bản 1/6: Pipeline AI 5 tầng (0-Credit → Chống phá Token)',
      intro: 'Kiểm chứng lần lượt 4 lớp bảo vệ trên Hộp thư đa kênh: Trả lời mẫu FAQ 0 Credit → Chủ đề chiết khấu chuyển gợi ý chờ duyệt (-1 Credit) → Blacklist khiếu nại bật cờ đỏ (0 Credit) → Chặn Prompt Injection & tự ngắt AI bảo vệ Credits.',
      steps: [
        { click: '[data-action="nav"][data-page="inbox"]', wait: 900 },
        { click: '[data-action="select-conv"][data-id="CONV-905"]', wait: 950 },
        { click: '[data-action="sim-preset"][data-text*="Phí ship"]', wait: 2100 },
        { click: '[data-action="sim-preset"][data-text*="giảm giá"]', wait: 2500 },
        { click: '[data-action="sim-preset"][data-text*="hoàn tiền"]', wait: 2400 },
        { click: '[data-action="select-conv"][data-id="CONV-906"]', wait: 1100 },
        { click: '[data-action="sim-preset"][data-text*="bài thơ"]', wait: 2400 },
      ],
    },
    {
      id: 2,
      short: 'KB 2',
      title: 'Kịch bản 2/6: Tự động tạo hồ sơ khách mới & Auto-Pause AI',
      intro: 'Giả lập khách lạ nhắn tin lần đầu → Hệ thống tự động thêm hồ sơ trạng thái "Mới nhắn" và AI trả lời đúng giá niêm yết. Sau đó nhân viên gõ tay vào ô chat → AI lập tức tự chuyển sang "Tạm dừng" tránh trả lời chồng chéo.',
      steps: [
        { click: '[data-action="nav"][data-page="inbox"]', wait: 700 },
        { click: '[data-action="sim-new-lead"]', wait: 2200 },
        { type: '#staffComposer', text: 'Dạ em chào anh/chị, mẫu Áo Sơ mi Oxford Xanh còn đủ size M, L, XL ạ. Em gửi ảnh cận vải cho mình xem nhé!', wait: 1100 },
        { click: '[data-action="send-staff"]', wait: 2400 },
      ],
    },
    {
      id: 3,
      short: 'KB 3',
      title: 'Kịch bản 3/6: Gộp hồ sơ trùng SĐT & Tạo đơn đồng bộ Dashboard',
      intro: 'Mở hội thoại Nguyễn Minh Anh → Xác nhận gộp an toàn (Soft-Merge) 2 đơn cũ từ Website vào hồ sơ 360°, tạo đơn chốt qua chat và xem Doanh thu thuần trên Dashboard tự động cập nhật.',
      steps: [
        { click: '[data-action="select-conv"][data-id="CONV-901"]', wait: 1200 },
        { click: '[data-action="confirm-merge"]', wait: 2100 },
        { click: '[data-action="open-chat-order"]', wait: 1300 },
        { click: '[data-action="save-chat-order"]', wait: 1800 },
        { click: '[data-action="nav"][data-page="dashboard"]', wait: 2700 },
      ],
    },
    {
      id: 4,
      short: 'KB 4',
      title: 'Kịch bản 4/6: Phân quyền chống tuồn SĐT & Luật bảo vệ khách VIP',
      intro: 'Chuyển vai trò sang Nhân viên tư vấn để thấy SĐT tự động che (090****412) và nút Xuất CSV bị khóa quyền; thử hạ cấp khách VIP về Mới nhắn sẽ bị hệ thống chặn bảo vệ.',
      steps: [
        { click: '[data-action="nav"][data-page="customers"]', wait: 1200 },
        { select: '#roleSelect', value: 'STAFF', wait: 2500 },
        { click: '[data-action="select-cust"][data-id="C02"]', wait: 1400 },
        { select: '#custStageChange', value: 'NEW_LEAD', wait: 2400 },
        { select: '#roleSelect', value: 'BIZ_ADMIN', wait: 2000 },
      ],
    },
    {
      id: 5,
      short: 'KB 5',
      title: 'Kịch bản 5/6: Đồng bộ đơn Website 1 chiều & Chống rớt đơn SKU lạ',
      intro: 'Kiểm thử Webhook nhận đơn từ Website bán hàng hiện có: tiếp nhận an toàn đơn chứa SKU FlashSale ngoài danh mục AI và tự động bỏ qua tín hiệu đơn bắn lặp trùng lặp.',
      steps: [
        { click: '[data-action="nav"][data-page="orders"]', wait: 1300 },
        { click: '[data-action="open-test-webhook"]', wait: 1200 },
        { click: '[data-action="run-webhook"][data-mode="unmapped"]', wait: 2300 },
        { click: '[data-action="open-test-webhook"]', wait: 1100 },
        { click: '[data-action="run-webhook"][data-mode="dup"]', wait: 2300 },
      ],
    },
    {
      id: 6,
      short: 'KB 6',
      title: 'Kịch bản 6/6: Sổ cái AI Credits & Bàn giao nhân sự nghỉ việc',
      intro: 'Đối soát các giao dịch AI Credits vừa phát sinh trên Sổ cái, nạp thêm gói +1.000 Credits và thực hiện Khóa – Bàn giao hàng loạt 6 hội thoại đang mở của nhân sự nghỉ việc.',
      steps: [
        { click: '[data-action="nav"][data-page="saas"]', wait: 1800 },
        { click: '[data-action="open-topup"]', wait: 1200 },
        { click: '[data-action="do-topup"][data-amt="1000"]', wait: 2100 },
        { click: '[data-action="open-offboard"][data-id="U4"]', wait: 1600 },
        { click: '[data-action="confirm-offboard"][data-id="U4"]', wait: 2600 },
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
    if (!document.getElementById('demoIntroOverlay')) {
      const o = document.createElement('div');
      o.id = 'demoIntroOverlay';
      o.className = 'demo-intro-overlay hidden';
      document.body.appendChild(o);
    }
    if (!document.getElementById('demoMiniBar')) {
      const m = document.createElement('div');
      m.id = 'demoMiniBar';
      m.className = 'demo-mini-bar hidden';
      document.body.appendChild(m);
    }
  }

  function hideIntro() {
    const o = document.getElementById('demoIntroOverlay');
    if (o) {
      o.classList.add('hidden');
      o.innerHTML = '';
    }
  }

  function showIntroCard(badgeText, title, desc, showDoneActions = false) {
    ensureOverlay();
    const o = document.getElementById('demoIntroOverlay');
    o.classList.remove('hidden');
    o.innerHTML = `
      <div class="demo-intro-card">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span class="demo-badge"><span class="demo-pulse"></span>${badgeText}</span>
          ${!showDoneActions ? '<button class="demo-ctrl-btn" data-demo-cmd="skip-intro">Chạy ngay →</button>' : ''}
        </div>
        <div class="demo-intro-title">${title}</div>
        <div class="demo-intro-desc">${desc}</div>
        ${showDoneActions ? `
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px;">
            <button class="demo-ctrl-btn" data-demo-jump="0">Chạy lại từ đầu</button>
            <button class="demo-ctrl-btn stop" data-demo-cmd="stop">Đóng &amp; Tự trải nghiệm</button>
          </div>` : `
          <div style="font-size:11px;color:#9ca3af;margin-top:2px;">Thẻ này sẽ tự ẩn sau giây lát để không che khuất màn hình thao tác...</div>
        `}
      </div>
    `;
  }

  function renderMiniBar() {
    ensureOverlay();
    const m = document.getElementById('demoMiniBar');
    if (!running) {
      m.classList.add('hidden');
      return;
    }
    m.classList.remove('hidden');
    m.innerHTML = `
      <div class="demo-mini-row">
        <span class="demo-badge"><span class="demo-pulse"></span>${paused ? 'Tạm dừng' : `Đang chạy ${SCENARIOS[curScenarioIdx].short}`}</span>
        <span style="font-size:11px;color:#9ca3af;font-weight:600;">${curProgress}%</span>
      </div>
      <div class="demo-progress-track"><div class="demo-progress-fill" style="width:${curProgress}%;"></div></div>
      <div class="demo-pills">
        ${SCENARIOS.map((s, idx) => `<button class="demo-pill ${idx === curScenarioIdx ? 'active' : ''}" data-demo-jump="${idx}">${idx + 1}</button>`).join('')}
      </div>
      <div class="demo-mini-row">
        <button class="demo-ctrl-btn" style="flex:1;" data-demo-cmd="pause">${paused ? 'Tiếp' : 'Dừng tạm'}</button>
        <button class="demo-ctrl-btn" data-demo-cmd="speed">${speed}×</button>
        <button class="demo-ctrl-btn stop" data-demo-cmd="stop">Thoát</button>
      </div>
    `;
  }

  function clearSpotlight() {
    if (lastHighlighted) {
      lastHighlighted.classList.remove('demo-spotlight');
      lastHighlighted = null;
    }
  }

  async function sleep(ms, token, checkSkipIntro = false) {
    const step = 60;
    let elapsed = 0;
    const target = Math.max(180, Math.round(ms / speed));
    while (elapsed < target) {
      if (!running || token !== runToken) return false;
      if (checkSkipIntro && skipIntroFlag) {
        skipIntroFlag = false;
        return true;
      }
      if (!paused) elapsed += step;
      await new Promise(r => setTimeout(r, step));
    }
    return running && token === runToken;
  }

  async function moveCursorTo(el, token) {
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    await sleep(140, token);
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

    await sleep(520, token);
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
    renderMiniBar();

    if (resetFirst) {
      const resetBtn = document.querySelector('[data-action="reset-data"]');
      if (resetBtn) resetBtn.click();
      await sleep(220, token);
    }

    const totalSteps = SCENARIOS.slice(startIdx).reduce((a, s) => a + s.steps.length, 0);
    let doneSteps = 0;

    for (let sIdx = startIdx; sIdx < SCENARIOS.length; sIdx++) {
      if (!running || token !== runToken) return;
      curScenarioIdx = sIdx;
      const sc = SCENARIOS[sIdx];
      renderMiniBar();

      // 1. Show brief Stage Intro Card (~2.4s) so viewer knows what this scenario demonstrates
      clearSpotlight();
      const cur = document.getElementById('demoCursor');
      if (cur) cur.classList.add('hidden');
      skipIntroFlag = false;
      showIntroCard(`Giai đoạn ${sc.id} / ${SCENARIOS.length}`, sc.title, sc.intro, false);
      const okIntro = await sleep(2400, token, true);
      hideIntro();
      if (!okIntro) return;

      // 2. Completely hidden during live actions — full unobstructed view of chat & workspace!
      for (let stIdx = 0; stIdx < sc.steps.length; stIdx++) {
        if (!running || token !== runToken) return;
        const st = sc.steps[stIdx];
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
        renderMiniBar();

        const ok = await sleep(st.wait || 1800, token);
        if (!ok) return;
      }
    }

    if (running && token === runToken) {
      clearSpotlight();
      curProgress = 100;
      renderMiniBar();
      const cur = document.getElementById('demoCursor');
      if (cur) cur.classList.add('hidden');
      showIntroCard(
        'Hoàn tất 6/6 kịch bản',
        'Đã hoàn thành trọn bộ minh họa tự động!',
        'Toàn bộ 6 luồng nghiệp vụ cốt lõi (Pipeline AI 5 tầng, Auto-Lead & Auto-Pause, Soft-Merge & Tạo đơn, Phân quyền Che SĐT, Webhook Website & Sổ cái AI Credits – Bàn giao nhân sự) đã được trình diễn đầy đủ.',
        true
      );
    }
  }

  function stop() {
    running = false;
    paused = false;
    runToken += 1;
    clearSpotlight();
    hideIntro();
    const cur = document.getElementById('demoCursor');
    if (cur) cur.classList.add('hidden');
    renderMiniBar();
  }

  document.addEventListener('click', (e) => {
    const cmdBtn = e.target.closest('[data-demo-cmd]');
    if (cmdBtn) {
      const cmd = cmdBtn.dataset.demoCmd;
      if (cmd === 'stop') stop();
      else if (cmd === 'skip-intro') { skipIntroFlag = true; hideIntro(); }
      else if (cmd === 'pause') { paused = !paused; renderMiniBar(); }
      else if (cmd === 'speed') {
        speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1;
        renderMiniBar();
      }
      return;
    }
    const jumpBtn = e.target.closest('[data-demo-jump]');
    if (jumpBtn) {
      const idx = parseInt(jumpBtn.dataset.demoJump, 10);
      hideIntro();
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
