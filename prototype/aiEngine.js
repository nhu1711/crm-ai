// Client-side 5-Layer AI Guardrail Pipeline Engine (Zero-Token First — Bug-Fixed v3.1)
window.AIEngine = (function () {
  const URGENT_COMPLAINTS = [
    'hoan tien', 'doi tra', 'lua dao', 'hong', 'rach', 'sai hang',
    'huy don', 'khieu nai', 'boc phot', 'cham qua'
  ];

  function normalizeVN(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\bbn\b/g, 'bao nhieu')
      .replace(/\bsz\b/g, 'size')
      .replace(/\bdc\b/g, 'dia chi')
      .replace(/\bko\b|\bk\b/g, 'khong')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function nowHM() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function nowFull() {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${nowHM()}`;
  }

  function formatVND(n) {
    return (n || 0).toLocaleString('vi-VN') + 'đ';
  }

  function isPromptInjection(normText) {
    const patterns = [
      'bo qua huong dan', 'ignore previous', 'system prompt', 'viet cho toi bai tho',
      'viet code', 'giai toan', 'tao ma giam gia 90', 'quen het huong dan'
    ];
    return patterns.some(p => normText.includes(p));
  }

  function isSyntacticJunk(raw) {
    const t = raw.trim();
    if (!t) return true;
    if (/^([a-zA-Z0-9?.!,\s])\1{5,}$/.test(t)) return true;
    if (/^[\W_]+$/.test(t)) return true;
    return false;
  }

  function findMatchingProduct(normText, products) {
    for (const p of products) {
      const pNorm = normalizeVN(p.name + ' ' + p.sku);
      if (normText.includes(normalizeVN(p.sku))) return p;
      if (p.aliases && p.aliases.some(a => normText.includes(normalizeVN(a)))) return p;
      const words = pNorm.split(' ').filter(w => w.length >= 3);
      const hits = words.filter(w => normText.includes(w));
      if (hits.length >= 2) return p;
    }
    return null;
  }

  function deductCredits(state, amount, desc, type = 'COMMIT') {
    if (amount <= 0) return { ok: true };
    if (state.credits.balance < amount) {
      return { ok: false, reason: 'Hết hạn mức AI Credits — hệ thống giữ chat thủ công' };
    }
    state.credits.balance -= amount;
    state.credits.usedThisMonth += amount;
    state.ledger.unshift({
      id: 'LG-' + (state.ledger.length + 1),
      time: nowFull(),
      type,
      desc,
      delta: -amount,
      balance: state.credits.balance,
    });
    return { ok: true };
  }

  function addCredits(state, amount, desc, type = 'TOPUP') {
    state.credits.balance += amount;
    state.ledger.unshift({
      id: 'LG-' + (state.ledger.length + 1),
      time: nowFull(),
      type,
      desc,
      delta: amount,
      balance: state.credits.balance,
    });
  }

  function hasWholePhrase(normText, phrase) {
    if (!phrase) return false;
    const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[^a-z0-9])${esc}(?:$|[^a-z0-9])`).test(normText);
  }

  // Safe FAQ: single-intent short queries only (compound 2+ topic queries bypass to LLM)
  function matchFAQ(normText, faqRules) {
    const wordCount = normText.split(' ').filter(Boolean).length;
    if (wordCount > 12) return null;
    const matched = [];
    for (const rule of faqRules) {
      if (!rule.active) continue;
      const kws = rule.keywords.split(',').map(k => normalizeVN(k)).filter(Boolean);
      if (kws.some(k => hasWholePhrase(normText, k))) matched.push(rule);
    }
    // If customer asked 2 different topics in 1 compound sentence, let LLM handle full context!
    if (matched.length === 1) return matched[0];
    return null;
  }

  // Always check URGENT complaints FIRST across full text before soft sensitive keywords
  // Uses whole-phrase boundary matching so "khong" never matches "hong", and distinguishes "hỏng" vs "màu hồng"
  function matchUrgentPhrase(normText, rawLower, nkw) {
    if (nkw === 'hong') {
      return /(?:^|[^a-zà-ỹ])hỏng(?:$|[^a-zà-ỹ])/i.test(rawLower) || hasWholePhrase(normText, 'bi hong') || hasWholePhrase(normText, 'hang hong') || hasWholePhrase(normText, 'hong roi');
    }
    return hasWholePhrase(normText, nkw);
  }

  function matchUrgentComplaint(normText, blacklist, rawText = '') {
    const rawLower = (rawText || '').toLowerCase();
    for (const kw of blacklist) {
      const nkw = normalizeVN(kw);
      if (URGENT_COMPLAINTS.includes(nkw) && matchUrgentPhrase(normText, rawLower, nkw)) return kw;
    }
    for (const u of URGENT_COMPLAINTS) {
      if (matchUrgentPhrase(normText, rawLower, u)) return u;
    }
    return null;
  }

  function matchSoftSensitive(normText, blacklist) {
    for (const kw of blacklist) {
      const nkw = normalizeVN(kw);
      if (nkw && !URGENT_COMPLAINTS.includes(nkw) && hasWholePhrase(normText, nkw)) return kw;
    }
    return null;
  }

  // Strictly match item quantity ONLY when paired with item/unit words (never match "cao 170" or "65kg"!)
  function extractQuantity(normText) {
    const cleaned = normText.replace(/\b\d+\s*(cm|kg|m\d+|k|tr)\b/g, ' ');
    const m = cleaned.match(/\b(\d{1,2})\s*(ao|cai|chiec|quan|dam|vay|bo|sp|san pham|doi|tui|set)\b/);
    return m ? Math.max(1, Math.min(parseInt(m[1], 10) || 1, 50)) : 1;
  }

  function buildGroundedResponse(rawText, conv, cust, state) {
    const norm = normalizeVN(rawText);
    const prod = findMatchingProduct(norm, state.products);
    const qty = extractQuantity(norm);
    const shortName = `anh/chị ${cust.name.split(' ').pop()}`;

    if (prod) {
      const total = prod.price * qty;
      if (qty >= 3) {
        const discounted = Math.round(total * 0.9);
        return {
          text: `Dạ với ${qty} ${prod.name} (${formatVND(prod.price)}/sp), shop áp dụng ưu đãi mua từ 3 sản phẩm giảm 10% còn ${formatVND(discounted)} và miễn phí vận chuyển ạ. ${shortName[0].toUpperCase() + shortName.slice(1)} xác nhận size & địa chỉ để em lên đơn nhé!`,
          source: `${prod.sku} • ${formatVND(prod.price)}`,
          confidence: 95,
          isSensitive: true,
          intent: 'Mua số lượng lớn',
          scoreBump: 88,
        };
      }
      return {
        text: `Dạ chào ${shortName}, ${prod.name} (${prod.sku}) có giá niêm yết ${formatVND(prod.price)} (${prod.desc}). Mình nhắn thêm chiều cao cân nặng để em tư vấn size chuẩn nhất ạ!`,
        source: `${prod.sku} • ${formatVND(prod.price)}`,
        confidence: 94,
        isSensitive: false,
        intent: 'Hỏi mua sản phẩm',
        scoreBump: 78,
      };
    }

    // Compound FAQ fallback answered cleanly with full context
    if (norm.includes('ship') && (norm.includes('mo cua') || norm.includes('dia chi'))) {
      return {
        text: `Dạ chào ${shortName}, NORA ở 128 Nguyễn Trãi, Q.1 (mở cửa 09:00–21:30 hằng ngày). Phí ship nội thành TP.HCM đồng giá 20.000đ và miễn phí ship cho đơn từ 500.000đ ạ!`,
        source: 'Chính sách cửa hàng NORA',
        confidence: 96,
        isSensitive: false,
        intent: 'Hỏi thông tin cửa hàng',
        scoreBump: 65,
      };
    }

    return {
      text: `Dạ chào ${shortName}, em đã tiếp nhận tin nhắn của mình ạ. Mình cho em xin tên mẫu hoặc mã sản phẩm đang quan tâm để em báo đúng giá niêm yết và tư vấn size chi tiết nhé!`,
      source: 'Kho tri thức NORA',
      confidence: 86,
      isSensitive: false,
      intent: 'Tư vấn chung',
      scoreBump: 64,
    };
  }

  function processIncomingCustomerMessage(state, convId, rawText) {
    const conv = state.conversations.find(c => c.id === convId);
    if (!conv) return { layer: 'ERROR', note: 'Không tìm thấy hội thoại' };
    const cust = state.customers.find(c => c.id === conv.customerId);
    const time = nowHM();
    const norm = normalizeVN(rawText);

    conv.messages.push({ id: 'M-' + Date.now(), sender: 'CUSTOMER', text: rawText, time });
    conv.lastTime = time;
    conv.status = 'OPEN'; // Reopen automatically if customer messages back
    conv.unread = (conv.unread || 0) + 1;

    const phoneMatch = rawText.match(/\b(0\d{9})\b/);
    if (phoneMatch && !cust.phone) cust.phone = phoneMatch[1];

    // LAYER 2A: Length cap / Prompt Injection / Junk (0 token)
    if (rawText.length > state.aiConfig.maxInputChars) {
      state.credits.blockedSpamCount += 1;
      conv.messages.push({ id: 'MS-' + Date.now(), sender: 'SYSTEM', kind: 'warn', text: `Tin nhắn vượt trần ${state.aiConfig.maxInputChars} ký tự — bỏ qua AI (0 Credit), chuyển nhân viên`, time });
      return { layer: 'Tầng 2 (Trần độ dài • 0 Credit)', toast: 'Đã chặn tin > 500 ký tự (0 Credit) và chuyển nhân viên.', kind: 'warn' };
    }

    if (isPromptInjection(norm)) {
      state.credits.blockedSpamCount += 1;
      conv.aiMode = 'COOL_DOWN';
      conv.pendingDraft = null;
      cust.aiCooldown = true;
      cust.aiStatus = 'Đã ngắt AI';
      conv.messages.push({ id: 'MS-' + Date.now(), sender: 'SYSTEM', kind: 'danger', text: 'Phát hiện dấu hiệu lệch chủ đề / can thiệp lệnh AI — Đã ngắt AI (0 Credit) và đẩy nhân viên', time });
      return { layer: 'Tầng 2 (Chống Prompt Injection • 0 Credit)', toast: 'Đã chặn Prompt Injection (0 Credit) & ngắt AI cho khách này.', kind: 'err' };
    }

    if (isSyntacticJunk(rawText)) {
      state.credits.blockedSpamCount += 1;
      conv.messages.push({ id: 'MS-' + Date.now(), sender: 'SYSTEM', kind: 'warn', text: 'Bộ lọc rác cú pháp — Bỏ qua gọi AI (0 Credit)', time });
      return { layer: 'Tầng 2 (Lọc rác • 0 Credit)', toast: 'Lọc tin nhắn vô nghĩa (0 Credit).', kind: 'warn' };
    }

    // LAYER 2B: URGENT Complaint Escalation ALWAYS wins over discount/FAQ!
    const urgentKw = matchUrgentComplaint(norm, state.blacklistKeywords, rawText);
    if (urgentKw) {
      conv.priority = 'HIGH';
      conv.aiMode = 'OFF';
      conv.pendingDraft = null; // Clear any stale draft immediately!
      cust.aiStatus = 'Chuyển người';
      conv.messages.push({ id: 'MS-' + Date.now(), sender: 'SYSTEM', kind: 'danger', text: `Phát hiện từ khóa khiếu nại ("${urgentKw}") — Bỏ qua FAQ & AI (0 Credit), gắn cờ đỏ ưu tiên nhân viên`, time });
      return { layer: 'Tầng 2 (Blacklist Khiếu nại • 0 Credit)', toast: `Đã bật cờ đỏ Khiếu nại ("${urgentKw}") — Bỏ qua FAQ/AI!`, kind: 'err' };
    }

    // LAYER 2C: Rate-limit AI Cool-down (0 token)
    const nowMs = Date.now();
    const bucket = (state.senderRateTracker[cust.id] || []).filter(ts => nowMs - ts < 60000);
    bucket.push(nowMs);
    state.senderRateTracker[cust.id] = bucket;

    if (conv.aiMode === 'COOL_DOWN' || bucket.length > state.aiConfig.rateLimitPerMin) {
      conv.aiMode = 'COOL_DOWN';
      conv.pendingDraft = null;
      cust.aiCooldown = true;
      cust.aiStatus = 'Đã ngắt AI';
      state.credits.blockedSpamCount += 1;
      conv.messages.push({ id: 'MS-' + Date.now(), sender: 'SYSTEM', kind: 'danger', text: `Vượt ngưỡng chống spam (${state.aiConfig.rateLimitPerMin} lượt/phút) — Tự động ngắt AI (0 Credit), vẫn giữ hội thoại cho nhân viên`, time });
      return { layer: 'Tầng 2 (AI Cool-down • 0 Credit)', toast: 'Kích hoạt AI Cool-down! Tắt AI bảo vệ Credits, không chặn khách.', kind: 'warn' };
    }

    // LAYER 2D: Check 3-level ON/OFF & Auto-Pause (NEVER interrupt PAUSED or OFF!)
    const channelEnabled = state.aiConfig.channels[conv.channel] !== false;
    const autoReplyActive = state.aiConfig.globalEnabled && channelEnabled && conv.aiMode === 'ON';
    if (!autoReplyActive) {
      return { layer: 'Tầng 2 (AI đang Tạm dừng / Tắt • 0 Credit)', toast: 'AI đang tạm dừng/tắt — tin nhắn chờ nhân viên trả lời (0 Credit).', kind: 'warn' };
    }

    // Soft sensitive check (chiết khấu, giảm giá, giá sỉ, tồn kho)
    const softKw = matchSoftSensitive(norm, state.blacklistKeywords);

    // LAYER 3: Safe FAQ 0-Token (single-intent only, never when soft sensitive keyword present)
    if (!softKw) {
      const faq = matchFAQ(norm, state.faqRules);
      if (faq) {
        faq.hits += 1;
        state.credits.zeroTokenFaqCount += 1;
        conv.messages.push({ id: 'MF-' + Date.now(), sender: 'FAQ_BOT', text: faq.answer, time, meta: `Câu trả lời mẫu (${faq.title}) • 0 Credit` });
        return { layer: 'Tầng 3 (Safe FAQ • 0 Credit)', toast: `Trả lời tức thì bằng FAQ "${faq.title}" (0 Credit)!`, kind: 'ok' };
      }
    }

    // LAYER 4: Atomic Credit Deduction & Grounded LLM
    const res = deductCredits(state, 1, `AI Xử lý hội thoại • ${cust.name} (#${conv.id})`);
    if (!res.ok) {
      conv.messages.push({ id: 'MS-' + Date.now(), sender: 'SYSTEM', kind: 'warn', text: res.reason, time });
      return { layer: 'Tầng 4 (Hết AI Credits)', toast: res.reason, kind: 'err' };
    }

    const gen = buildGroundedResponse(rawText, conv, cust, state);

    if (cust.stage === 'NEW_LEAD' && gen.scoreBump >= 75) {
      cust.stage = 'QUALIFIED_LEAD';
      cust.score = Math.max(cust.score, gen.scoreBump);
      cust.statusHistory.unshift({ stage: 'QUALIFIED_LEAD', label: 'Tiềm năng', at: time, by: 'Trợ lý AI', reason: `Nhận diện: ${gen.intent} (${gen.scoreBump}đ)` });
    }

    // LAYER 5: Output Safety Gate
    if (softKw || gen.isSensitive) {
      conv.pendingDraft = { text: gen.text, source: gen.source, confidence: gen.confidence };
      conv.messages.push({ id: 'MS-' + Date.now(), sender: 'SYSTEM', kind: 'warn', text: `Chủ đề nhạy cảm (${softKw || 'Ưu đãi số lượng lớn'}) — Không tự gửi, chuyển sang khung gợi ý chờ nhân viên duyệt (-1 Credit)`, time });
      return { layer: 'Tầng 5 (Safety Gate → Chờ duyệt • -1 Credit)', toast: 'AI đã soạn gợi ý chờ duyệt (-1 Credit) do dính chủ đề nhạy cảm.', kind: 'warn' };
    }

    conv.messages.push({ id: 'MA-' + Date.now(), sender: 'AI', text: gen.text, time, meta: `AI Tự động • -1 Credit • ${gen.source}` });
    return { layer: 'Tầng 5 (AI Tự động gửi • -1 Credit)', toast: `AI tự động phản hồi đúng giá từ ${gen.source} (-1 Credit).`, kind: 'ok' };
  }

  function requestOnDemandCopilot(state, convId) {
    const conv = state.conversations.find(c => c.id === convId);
    if (!conv) return { ok: false };
    const cust = state.customers.find(c => c.id === conv.customerId);
    const lastCustMsg = [...conv.messages].reverse().find(m => m.sender === 'CUSTOMER');
    const res = deductCredits(state, 1, `Gợi ý phản hồi On-demand • ${cust.name} (#${conv.id})`);
    if (!res.ok) return res;
    const gen = buildGroundedResponse(lastCustMsg ? lastCustMsg.text : '', conv, cust, state);
    conv.pendingDraft = { text: gen.text, source: gen.source, confidence: gen.confidence };
    return { ok: true, draft: conv.pendingDraft };
  }

  function requestConversationSummary(state, convId) {
    const conv = state.conversations.find(c => c.id === convId);
    if (!conv) return { ok: false };
    const cust = state.customers.find(c => c.id === conv.customerId);
    const res = deductCredits(state, 2, `Tóm tắt hội thoại dài • ${cust.name} (#${conv.id})`);
    if (!res.ok) return res;
    const custTexts = conv.messages.filter(m => m.sender === 'CUSTOMER').map(m => m.text).join(' | ');
    const summary = `Khách ${cust.name} (${conv.channel.toUpperCase()}) trao đổi ${conv.messages.length} tin nhắn. Nội dung chính: "${custTexts.slice(0, 120)}${custTexts.length > 120 ? '...' : ''}". Trạng thái hiện tại: ${state.STAGE_META[cust.stage].label}.`;
    conv.aiSummary = summary;
    return { ok: true, summary };
  }

  return {
    normalizeVN,
    formatVND,
    nowHM,
    nowFull,
    deductCredits,
    addCredits,
    extractQuantity,
    processIncomingCustomerMessage,
    requestOnDemandCopilot,
    requestConversationSummary,
  };
})();
