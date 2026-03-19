const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "CMoney Strategy";
pres.title = "CMoney 5年 FinTech 戰略地圖";

// CMoney Brand Color Palette — 嚴格只用紅、灰、黑、白
const C = {
  // Core brand colors (ONLY these)
  red: "C00000",           // 品牌主色 - 頂部條、強調、卡片邊條
  darkRed: "A61C00",       // 品牌深紅 - 次要強調
  nearBlack: "1C1C1B",     // 主文字 + 深色背景
  darkText: "1C1C1B",
  midText: "575757",       // 副文字、說明
  white: "FFFFFF",         // 白色背景、深底文字
  offWhite: "F9F9F9",      // 微灰白卡片底
  lightGray: "F2F2F2",     // 淺灰背景、Insight Bar
  gray: "757575",          // 中灰 - 邊框、輔助
  midGray: "666666",
  lightText: "D8D8D8",     // 深底頁面副文字
  divider: "D8D8D8",       // 分隔線
  insightBg: "F2F2F2",
  // ALL semantic aliases → 只用紅灰黑白
  navy: "1C1C1B",
  darkBlue: "1C1C1B",
  lightBlue: "D8D8D8",
  blue: "C00000",          // 用品牌紅取代藍
  teal: "A61C00",          // 用深紅取代 teal
  green: "A61C00",         // 用深紅取代綠
  amber: "C00000",         // 用品牌紅取代黃
  alertRed: "C00000",
  lightGreen: "F2F2F2",    // 中性灰
  lightRed: "F2F2F2",      // 中性灰
  lightYellow: "F2F2F2",   // 中性灰
  accent: "C00000",
};

const mkShadow = () => ({ type: "outer", color: "000000", blur: 4, offset: 2, angle: 135, opacity: 0.07 });

// Helper: add brand red top bar + title
function addTitle(s, text, opts = {}) {
  // Brand red top bar (every slide)
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.05, fill: { color: C.red } });
  s.addText(text, {
    x: 0.8, y: 0.35, w: 8.4, h: 0.9,
    fontSize: 24, fontFace: "Arial", color: C.darkText, bold: true, margin: 0, valign: "top"
  });
  if (!opts.noDivider) {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.8, y: 1.28, w: 8.4, h: 0.025,
      fill: { color: C.divider }
    });
  }
}

// Helper: insight bar at bottom
function addInsight(s, text, opts = {}) {
  const y = opts.y || 4.85;
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: y, w: 8.4, h: 0.55,
    fill: { color: C.insightBg }
  });
  s.addText(text, {
    x: 1.05, y: y, w: 8, h: 0.55,
    fontSize: 13, fontFace: "Arial", color: C.darkText,
    bold: true, valign: "middle", margin: 0
  });
}

// ============ SLIDE 1: 封面 ============
{
  const s = pres.addSlide();
  s.background = { color: C.lightGray };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.05, fill: { color: C.red } });

  // Decorative geometric shapes
  s.addShape(pres.shapes.OVAL, { x: 7.5, y: -0.8, w: 4, h: 4, fill: { color: C.white, transparency: 60 } });
  s.addShape(pres.shapes.OVAL, { x: 8.5, y: 3.5, w: 3, h: 3, fill: { color: C.white, transparency: 50 } });

  s.addText("CMoney 五年 FinTech 戰略地圖", {
    x: 0.8, y: 1.2, w: 8, h: 1.4,
    fontSize: 40, fontFace: "Arial", color: C.darkText, bold: true, margin: 0
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.85, w: 3, h: 0.04, fill: { color: C.red } });
  s.addText("從「投資資訊平台」升級成「個人財務作業系統」", {
    x: 0.8, y: 3.15, w: 8, h: 0.6,
    fontSize: 20, fontFace: "Arial", color: C.midText, italic: true, margin: 0
  });
  s.addText("Personal Finance OS", {
    x: 0.8, y: 3.7, w: 8, h: 0.4,
    fontSize: 14, fontFace: "Arial", color: C.gray, margin: 0
  });
  s.addText("2026 年 3 月", {
    x: 0.8, y: 4.8, w: 4, h: 0.4,
    fontSize: 12, fontFace: "Arial", color: C.gray, margin: 0
  });
}

// ============ SLIDE 2: 核心洞見 ============
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  addTitle(s, "CMoney 已擁有三個多數 FinTech 一輩子拿不到的關鍵資產");

  const assets = [
    {
      num: "1", title: "投資決策流量",
      sub: "CMoney", color: C.red,
      items: ["1,000 萬+ 註冊用戶", "600 萬+ Web MAU", "台灣最大投資社群"]
    },
    {
      num: "2", title: "交易能力",
      sub: "口袋證券", color: C.teal,
      items: ["完整券商牌照", "線上開戶 + 下單", "年輕用戶為主"]
    },
    {
      num: "3", title: "真實消費數據",
      sub: "發票載具", color: C.amber,
      items: ["480 萬+ 用戶", "每筆消費明細", "台灣獨有制度優勢"]
    },
  ];

  assets.forEach((a, i) => {
    const x = 0.8 + i * 3.1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.8, h: 3.0, fill: { color: C.offWhite }, shadow: mkShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.8, h: 0.06, fill: { color: a.color } });

    s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 1.75, w: 0.45, h: 0.45, fill: { color: a.color } });
    s.addText(a.num, {
      x: x + 0.15, y: 1.75, w: 0.45, h: 0.45,
      fontSize: 16, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(a.title, {
      x: x + 0.7, y: 1.75, w: 1.9, h: 0.25,
      fontSize: 16, fontFace: "Arial", color: C.darkText, bold: true, margin: 0
    });
    s.addText(a.sub, {
      x: x + 0.7, y: 2.0, w: 1.9, h: 0.25,
      fontSize: 12, fontFace: "Arial", color: a.color, margin: 0
    });

    s.addText(
      a.items.map((item, j) => ({
        text: item,
        options: { bullet: true, breakLine: j < a.items.length - 1, fontSize: 12 }
      })),
      {
        x: x + 0.2, y: 2.5, w: 2.4, h: 1.8,
        fontFace: "Arial", color: C.midText, valign: "top", margin: 0, paraSpaceAfter: 6
      }
    );
  });

  addInsight(s, "三個資產合起來，可以形成「消費 → 財務管理 → 投資 → 金融產品」的完整閉環");
}

// ============ SLIDE 3: 願景架構 ============
{
  const s = pres.addSlide();
  s.background = { color: C.lightGray };
  addTitle(s, "五年目標：打造台灣第一個「個人財務作業系統 Personal Finance OS」", { dark: true });

  // Flow: 消費 → 財務管理 → 投資 → 金融產品
  const steps = [
    { label: "生活消費", desc: "發票載具\n消費行為數據", color: C.amber },
    { label: "財務數據", desc: "資產負債\n收支分析", color: C.teal },
    { label: "AI 財務分析", desc: "智能建議\n風險評估", color: C.blue },
    { label: "投資決策", desc: "CMoney\n投資社群", color: "575757" },
    { label: "交易執行", desc: "口袋證券\n一鍵下單", color: C.green },
  ];

  steps.forEach((st, i) => {
    const x = 0.5 + i * 1.9;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.7, w: 1.65, h: 2.2, fill: { color: C.white }, shadow: mkShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.7, w: 1.65, h: 0.06, fill: { color: st.color } });

    s.addText(st.label, {
      x, y: 1.95, w: 1.65, h: 0.4,
      fontSize: 15, fontFace: "Arial", color: C.darkText, bold: true, align: "center", margin: 0
    });
    s.addText(st.desc, {
      x, y: 2.45, w: 1.65, h: 0.8,
      fontSize: 11, fontFace: "Arial", color: C.midText, align: "center", margin: 0
    });

    if (i < steps.length - 1) {
      s.addText("→", {
        x: x + 1.65, y: 2.3, w: 0.25, h: 0.4,
        fontSize: 18, fontFace: "Arial", color: C.gray, align: "center", valign: "middle", margin: 0
      });
    }
  });

  // Comparison references
  s.addText([
    { text: "對標：", options: { bold: true, fontSize: 12, color: C.gray } },
    { text: "美國 Intuit（財務管理）× Robinhood（交易）× SoFi（金融入口）", options: { fontSize: 12, color: C.gray } },
    { text: " — 但多一個關鍵：真實消費數據", options: { bold: true, fontSize: 12, color: C.amber } },
  ], {
    x: 0.8, y: 4.2, w: 8.4, h: 0.4, fontFace: "Arial", margin: 0
  });

  addInsight(s, "未來金融入口不是支付、不是銀行，而是「財務決策平台」— CMoney 的位置非常接近", { dark: true });
}

// ============ SLIDE 4: 第一階段 ============
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  addTitle(s, "第一階段（現在～2 年）：掌握用戶完整財務資料，成為台灣最大財務 Dashboard");

  // Phase badge
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.5, w: 1.8, h: 0.35, fill: { color: C.red } });
  s.addText("Phase 1：財務數據入口", {
    x: 0.8, y: 1.5, w: 1.8, h: 0.35,
    fontSize: 11, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
  });

  // Left: What we have
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.1, w: 4, h: 2.4, fill: { color: C.offWhite }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.1, w: 4, h: 0.05, fill: { color: C.green } });
  s.addText("已擁有 ✓", {
    x: 1.1, y: 2.3, w: 3.5, h: 0.3,
    fontSize: 15, fontFace: "Arial", color: C.green, bold: true, margin: 0
  });
  s.addText([
    { text: "發票消費數據（480 萬用戶）", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "股票投資數據（CMoney + 口袋證券）", options: { bullet: true, fontSize: 13 } },
  ], {
    x: 1.1, y: 2.7, w: 3.5, h: 1.5,
    fontFace: "Arial", color: C.darkText, valign: "top", margin: 0, paraSpaceAfter: 8
  });

  // Right: What we need
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 2.1, w: 4, h: 2.4, fill: { color: C.offWhite }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 2.1, w: 4, h: 0.05, fill: { color: C.amber } });
  s.addText("需要補齊 →", {
    x: 5.5, y: 2.3, w: 3.5, h: 0.3,
    fontSize: 15, fontFace: "Arial", color: C.amber, bold: true, margin: 0
  });
  s.addText([
    { text: "銀行帳戶資產", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "信用卡消費", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "保險保單", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "房貸/車貸", options: { bullet: true, fontSize: 13 } },
  ], {
    x: 5.5, y: 2.7, w: 3.5, h: 1.5,
    fontFace: "Arial", color: C.darkText, valign: "top", margin: 0, paraSpaceAfter: 6
  });

  addInsight(s, "目標：打開 App 就能看到「資產 800 萬、負債 200 萬、淨資產 600 萬」的完整財務全景");
}

// ============ SLIDE 5: 第二階段 ============
{
  const s = pres.addSlide();
  s.background = { color: C.lightGray };
  addTitle(s, "第二階段（2～3 年）：利用消費＋投資數據，建立 AI 財務顧問");

  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.5, w: 1.8, h: 0.35, fill: { color: C.teal } });
  s.addText("Phase 2：AI 理財建議", {
    x: 0.8, y: 1.5, w: 1.8, h: 0.35,
    fontSize: 11, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
  });

  // Left card: 支出分析
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.1, w: 4, h: 2.4, fill: { color: C.white }, shadow: mkShadow() });
  s.addText("AI 支出分析", {
    x: 1.1, y: 2.25, w: 3.5, h: 0.3,
    fontSize: 15, fontFace: "Arial", color: C.darkText, bold: true, margin: 0
  });
  s.addText([
    { text: "你的支出結構：", options: { bold: true, breakLine: true, fontSize: 13 } },
    { text: "• 餐飲 32%｜娛樂 18%｜交通 12%", options: { breakLine: true, fontSize: 13 } },
    { text: "", options: { breakLine: true, fontSize: 8 } },
    { text: "可投資金額：", options: { bold: true, breakLine: true, fontSize: 13 } },
    { text: "每月 22,000 元", options: { fontSize: 18, bold: true, color: C.red } },
  ], {
    x: 1.1, y: 2.65, w: 3.5, h: 1.6,
    fontFace: "Arial", color: C.darkText, valign: "top", margin: 0
  });

  // Right card: 建議配置
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 2.1, w: 4, h: 2.4, fill: { color: C.white }, shadow: mkShadow() });
  s.addText("AI 投資建議", {
    x: 5.5, y: 2.25, w: 3.5, h: 0.3,
    fontSize: 15, fontFace: "Arial", color: C.darkText, bold: true, margin: 0
  });
  s.addText([
    { text: "建議配置：", options: { bold: true, breakLine: true, fontSize: 13 } },
    { text: "• ETF 定期定額    15,000 元", options: { breakLine: true, fontSize: 13 } },
    { text: "• 現金緊急備用      7,000 元", options: { breakLine: true, fontSize: 13 } },
    { text: "", options: { breakLine: true, fontSize: 8 } },
    { text: "一鍵投資 →", options: { fontSize: 16, bold: true, color: C.green } },
  ], {
    x: 5.5, y: 2.65, w: 3.5, h: 1.6,
    fontFace: "Arial", color: C.darkText, valign: "top", margin: 0
  });

  // Arrow between
  s.addText("→", {
    x: 4.8, y: 2.8, w: 0.4, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.red, align: "center", valign: "middle", margin: 0
  });

  addInsight(s, "從「被動看盤」到「主動理財」，每月自動化投資讓用戶黏性大幅提升");
}

// ============ SLIDE 6: 第三階段 ============
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  addTitle(s, "第三階段（3～4 年）：掌握用戶數據後，金融機構會主動接進來");

  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.5, w: 2.0, h: 0.35, fill: { color: "575757" } });
  s.addText("Phase 3：金融產品平台", {
    x: 0.8, y: 1.5, w: 2.0, h: 0.35,
    fontSize: 11, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
  });

  // Data we hold (left)
  s.addText("掌握的數據", {
    x: 0.8, y: 2.1, w: 3.2, h: 0.3,
    fontSize: 14, fontFace: "Arial", color: C.midText, bold: true, margin: 0
  });
  const dataItems = ["財務資料", "投資行為", "風險偏好", "消費模式"];
  dataItems.forEach((d, i) => {
    const y = 2.55 + i * 0.5;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y, w: 2.8, h: 0.38, fill: { color: C.lightGray } });
    s.addText("• " + d, {
      x: 1.0, y, w: 2.4, h: 0.38,
      fontSize: 13, fontFace: "Arial", color: C.darkText, valign: "middle", margin: 0
    });
  });

  // Arrow
  s.addText("→", {
    x: 3.8, y: 2.9, w: 0.5, h: 0.5,
    fontSize: 28, fontFace: "Arial", color: C.darkRed, align: "center", valign: "middle", margin: 0
  });

  // Products (right) - 2x3 grid
  s.addText("金融產品 Marketplace", {
    x: 4.5, y: 2.1, w: 5, h: 0.3,
    fontSize: 14, fontFace: "Arial", color: C.midText, bold: true, margin: 0
  });
  const products = ["ETF", "基金", "保險", "債券", "定存", "信貸"];
  products.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 4.5 + col * 1.8;
    const y = 2.55 + row * 1.0;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 1.55, h: 0.75, fill: { color: C.offWhite }, shadow: mkShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 1.55, h: 0.05, fill: { color: C.red } });
    s.addText(p, {
      x, y, w: 1.55, h: 0.75,
      fontSize: 15, fontFace: "Arial", color: C.darkText, bold: true, align: "center", valign: "middle", margin: 0
    });
  });

  addInsight(s, "CMoney 變成「金融產品 Marketplace」，金融機構主動來接，而非我們去找他們");
}

// ============ SLIDE 7: 第四階段 ============
{
  const s = pres.addSlide();
  s.background = { color: C.lightGray };
  addTitle(s, "第四階段（4～5 年）：形成台灣最大的「金融入口」", { dark: true });

  // Funnel visual
  s.addShape(pres.shapes.RECTANGLE, { x: 2.5, y: 1.6, w: 5, h: 0.7, fill: { color: C.offWhite }, shadow: mkShadow() });
  s.addText("用 戶", {
    x: 2.5, y: 1.6, w: 5, h: 0.7,
    fontSize: 20, fontFace: "Arial", color: C.darkText, bold: true, align: "center", valign: "middle", margin: 0
  });

  s.addText("↓", {
    x: 4.5, y: 2.3, w: 1, h: 0.4,
    fontSize: 24, fontFace: "Arial", color: C.red, align: "center", margin: 0
  });

  s.addShape(pres.shapes.RECTANGLE, { x: 3, y: 2.7, w: 4, h: 0.7, fill: { color: C.red } });
  s.addText("CMoney 個人財務 OS", {
    x: 3, y: 2.7, w: 4, h: 0.7,
    fontSize: 18, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
  });

  s.addText("↓", {
    x: 4.5, y: 3.4, w: 1, h: 0.4,
    fontSize: 24, fontFace: "Arial", color: C.red, align: "center", margin: 0
  });

  s.addShape(pres.shapes.RECTANGLE, { x: 1.5, y: 3.8, w: 7, h: 0.7, fill: { color: C.offWhite }, shadow: mkShadow() });
  s.addText("所 有 金 融 產 品", {
    x: 1.5, y: 3.8, w: 7, h: 0.7,
    fontSize: 20, fontFace: "Arial", color: C.darkText, bold: true, align: "center", valign: "middle", margin: 0
  });

  addInsight(s, "掌握消費、決策、交易三個環節 → 台灣最大金融入口", { dark: true });
}

// ============ SLIDE 8: 發票載具超級武器 ============
{
  const s = pres.addSlide();
  s.background = { color: C.lightGray };
  addTitle(s, "發票載具是超級武器：台灣獨有的消費數據護城河");

  // Left: What we see
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.55, w: 4, h: 2.8, fill: { color: C.white }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.55, w: 4, h: 0.06, fill: { color: C.amber } });
  s.addText("CMoney 看到的（發票數據）", {
    x: 1.1, y: 1.8, w: 3.5, h: 0.3,
    fontSize: 15, fontFace: "Arial", color: C.amber, bold: true, margin: 0
  });
  s.addText([
    { text: "用戶真實消費明細", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "消費行業與品牌", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "消費金額與頻率", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "生活模式與偏好", options: { bullet: true, fontSize: 13 } },
  ], {
    x: 1.1, y: 2.25, w: 3.5, h: 1.8,
    fontFace: "Arial", color: C.darkText, valign: "top", margin: 0, paraSpaceAfter: 8
  });

  // vs
  s.addText("vs", {
    x: 4.6, y: 2.6, w: 0.8, h: 0.5,
    fontSize: 18, fontFace: "Arial", color: C.gray, bold: true, align: "center", valign: "middle", margin: 0
  });

  // Right: What banks see
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 1.55, w: 4, h: 2.8, fill: { color: C.white }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 1.55, w: 4, h: 0.06, fill: { color: C.gray } });
  s.addText("銀行看到的", {
    x: 5.5, y: 1.8, w: 3.5, h: 0.3,
    fontSize: 15, fontFace: "Arial", color: C.gray, bold: true, margin: 0
  });
  s.addText([
    { text: "帳戶進出流水", options: { bullet: true, breakLine: true, fontSize: 13 } },
    { text: "不知道花在哪裡", options: { bullet: true, breakLine: true, fontSize: 13, color: C.red } },
    { text: "不知道消費行為", options: { bullet: true, breakLine: true, fontSize: 13, color: C.red } },
    { text: "無法判斷生活模式", options: { bullet: true, fontSize: 13, color: C.red } },
  ], {
    x: 5.5, y: 2.25, w: 3.5, h: 1.8,
    fontFace: "Arial", color: C.darkText, valign: "top", margin: 0, paraSpaceAfter: 8
  });

  addInsight(s, "台灣電子發票制度是世界少見的 —— 這是 CMoney 獨有的、難以複製的數據護城河");
}

// ============ SLIDE 9: 殺手級應用 ============
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  addTitle(s, "最有潛力的殺手級產品：「消費 → 投資」行為轉換引擎");

  // Scenario flow
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.55, w: 2.5, h: 1.8, fill: { color: C.lightRed }, shadow: mkShadow() });
  s.addText("你今天消費", {
    x: 0.8, y: 1.65, w: 2.5, h: 0.3,
    fontSize: 12, fontFace: "Arial", color: C.red, bold: true, align: "center", margin: 0
  });
  s.addText("3,500 元", {
    x: 0.8, y: 2.0, w: 2.5, h: 0.6,
    fontSize: 32, fontFace: "Arial", color: C.red, bold: true, align: "center", valign: "middle", margin: 0
  });
  s.addText("餐飲 + 娛樂", {
    x: 0.8, y: 2.7, w: 2.5, h: 0.3,
    fontSize: 11, fontFace: "Arial", color: C.midText, align: "center", margin: 0
  });

  s.addText("→", {
    x: 3.3, y: 2.1, w: 0.5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.red, align: "center", valign: "middle", margin: 0
  });

  // AI suggestion
  s.addShape(pres.shapes.RECTANGLE, { x: 3.8, y: 1.55, w: 2.6, h: 1.8, fill: { color: C.lightBlue }, shadow: mkShadow() });
  s.addText("AI 系統提示", {
    x: 3.8, y: 1.65, w: 2.6, h: 0.3,
    fontSize: 12, fontFace: "Arial", color: C.darkRed, bold: true, align: "center", margin: 0
  });
  s.addText("如果每月少\n2,000 元餐飲", {
    x: 3.8, y: 2.0, w: 2.6, h: 0.6,
    fontSize: 14, fontFace: "Arial", color: C.darkText, align: "center", margin: 0
  });
  s.addText("10 年後資產", {
    x: 3.8, y: 2.6, w: 2.6, h: 0.25,
    fontSize: 11, fontFace: "Arial", color: C.midText, align: "center", margin: 0
  });
  s.addText("+120 萬", {
    x: 3.8, y: 2.8, w: 2.6, h: 0.35,
    fontSize: 20, fontFace: "Arial", color: C.green, bold: true, align: "center", margin: 0
  });

  s.addText("→", {
    x: 6.4, y: 2.1, w: 0.5, h: 0.5,
    fontSize: 24, fontFace: "Arial", color: C.red, align: "center", valign: "middle", margin: 0
  });

  // One-click invest
  s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y: 1.55, w: 2.3, h: 1.8, fill: { color: C.lightGreen }, shadow: mkShadow() });
  s.addText("一鍵投資", {
    x: 6.9, y: 1.65, w: 2.3, h: 0.3,
    fontSize: 12, fontFace: "Arial", color: C.green, bold: true, align: "center", margin: 0
  });
  s.addText("ETF 定期定額", {
    x: 6.9, y: 2.1, w: 2.3, h: 0.4,
    fontSize: 16, fontFace: "Arial", color: C.darkText, bold: true, align: "center", margin: 0
  });
  s.addText("口袋證券\n自動扣款", {
    x: 6.9, y: 2.55, w: 2.3, h: 0.5,
    fontSize: 12, fontFace: "Arial", color: C.midText, align: "center", margin: 0
  });

  // Bottom label
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 3.65, w: 8.4, h: 0.4, fill: { color: C.darkBlue } });
  s.addText("行為金融 × 投資平台 × 消費數據  =  前所未有的用戶轉換引擎", {
    x: 0.8, y: 3.65, w: 8.4, h: 0.4,
    fontSize: 13, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
  });

  addInsight(s, "這個模式全球還沒有人做到 —— 因為很少有平台同時擁有消費數據 + 投資入口 + 券商牌照", { y: 4.35 });
}

// ============ SLIDE 10: 路線圖 ============
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  addTitle(s, "五年路線圖：從財務數據入口到台灣最大金融入口");

  const phases = [
    { year: "現在～2年", label: "財務數據入口", desc: "整合消費+投資\n+銀行+保險數據", color: C.red },
    { year: "2～3年", label: "AI 財務顧問", desc: "智能支出分析\n自動投資建議", color: C.blue },
    { year: "3～4年", label: "金融產品平台", desc: "ETF/基金/保險\nMarketplace", color: C.darkRed },
    { year: "4～5年", label: "金融入口", desc: "台灣個人財務\n作業系統", color: C.nearBlack },
  ];

  // Timeline line
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.65, w: 8.4, h: 0.04, fill: { color: C.insightBg } });

  phases.forEach((p, i) => {
    const x = 0.8 + i * 2.3;
    // Dot on timeline
    s.addShape(pres.shapes.OVAL, { x: x + 0.8, y: 2.5, w: 0.3, h: 0.3, fill: { color: p.color } });

    // Year label above
    s.addText(p.year, {
      x, y: 1.5, w: 2.0, h: 0.3,
      fontSize: 12, fontFace: "Arial", color: p.color, bold: true, align: "center", margin: 0
    });

    // Card below
    s.addShape(pres.shapes.RECTANGLE, { x, y: 3.0, w: 2.0, h: 1.5, fill: { color: C.offWhite }, shadow: mkShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 3.0, w: 2.0, h: 0.05, fill: { color: p.color } });
    s.addText(p.label, {
      x, y: 3.2, w: 2.0, h: 0.35,
      fontSize: 14, fontFace: "Arial", color: C.darkText, bold: true, align: "center", margin: 0
    });
    s.addText(p.desc, {
      x, y: 3.6, w: 2.0, h: 0.7,
      fontSize: 11, fontFace: "Arial", color: C.midText, align: "center", margin: 0
    });
  });

  addInsight(s, "每個階段都以上一階段的數據資產為基礎 → 護城河隨時間越來越深");
}

// ============ SLIDE 11: 結論 ============
{
  const s = pres.addSlide();
  s.background = { color: C.lightGray };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.05, fill: { color: C.red } });

  s.addShape(pres.shapes.OVAL, { x: -1, y: -1, w: 4, h: 4, fill: { color: C.white, transparency: 50 } });
  s.addShape(pres.shapes.OVAL, { x: 8, y: 3, w: 3.5, h: 3.5, fill: { color: C.white, transparency: 50 } });

  s.addText("CMoney 可能會變成：", {
    x: 0.8, y: 0.8, w: 8.4, h: 0.5,
    fontSize: 18, fontFace: "Arial", color: C.midText, margin: 0
  });
  s.addText("台灣最大的金融入口", {
    x: 0.8, y: 1.4, w: 8.4, h: 0.9,
    fontSize: 36, fontFace: "Arial", color: C.darkText, bold: true, margin: 0
  });

  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.5, w: 3, h: 0.04, fill: { color: C.red } });

  s.addText("因為我們同時掌握：", {
    x: 0.8, y: 2.8, w: 8.4, h: 0.4,
    fontSize: 16, fontFace: "Arial", color: C.gray, margin: 0
  });

  const points = [
    { num: "1", text: "消費 — 發票載具提供真實消費行為數據", color: C.red },
    { num: "2", text: "決策 — CMoney 投資社群掌握投資決策流量", color: C.darkRed },
    { num: "3", text: "交易 — 口袋證券提供完整交易執行能力", color: C.blue },
  ];

  points.forEach((p, i) => {
    const y = 3.35 + i * 0.55;
    s.addShape(pres.shapes.OVAL, { x: 0.8, y, w: 0.4, h: 0.4, fill: { color: p.color } });
    s.addText(p.num, {
      x: 0.8, y, w: 0.4, h: 0.4,
      fontSize: 14, fontFace: "Arial", color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(p.text, {
      x: 1.4, y, w: 7.8, h: 0.4,
      fontSize: 15, fontFace: "Arial", color: C.darkText, valign: "middle", margin: 0
    });
  });

  addInsight(s, "未來金融入口不是支付、不是銀行 — 而是「財務決策平台」。我們現在的位置非常接近。", { y: 5.0 });
}

// Save
pres.writeFile({ fileName: "cmoney-branded.pptx" }).then(() => {
  console.log("Done!");
}).catch(err => console.error(err));
