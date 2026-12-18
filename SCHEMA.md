# 學測衝刺站 — 科目資料格式

每科一個檔案：`data/<id>.js`，id = `chinese`（國綜）、`essay`（國寫）、`english`、`matha`、`mathb`、`social`、`science`。
檔案是純 JavaScript，只有一個指派：

```js
(window.SUBJECTS = window.SUBJECTS || {}).matha = {
  id: "matha",
  name: "數學 A",
  minutes: 100,                                  // 正式學測作答時間
  format: "單選 6、多選 6、選填 5、混合題 3 題",    // 一句話描述題型（首頁表格用）
  scope: "108 課綱：第 1–2 冊＋第 3、4 冊 A 版",   // 模擬卷範圍（顯示在開考畫面）

  // 只有數學 A／B 要：適合學群（首頁與科目頁都會顯示）
  fit: { title: "適合理工、醫藥衛生方向", body: "一段 2–3 句說明，含來源依據", groups: ["資訊","工程",...], range: "範圍說明" },

  // 題型與配分表（HTML <table>，逐年 111–115 對照；可省略）
  formatTable: "<table><thead><tr><th>年度</th>…</tr></thead><tbody>…</tbody></table>",
  // 計分規則（條列；多選部分給分、選填、混合題自評等）
  scoring: ["多選題：…", "選填題：…"],

  // 級分對照：原始分數下限，由 15 級排到 1 級（最後一項 min 必為 0）
  scale: [ {g:15, min:93.5}, {g:14, min:87.3}, …, {g:1, min:0} ],
  scaleNote: "依 115 學年度大考中心級分對照表（級距 6.23）；每年會變，僅供參考",

  trends: [ { title: "…", body: "…（要有根據）" } ],   // 4–6 條
  blueprint: [ { topic: "向量", count: 3 } ],          // 一份卷各單元約幾題，總和≈總題數
  sources: [ { title: "大考中心 115 學測數學A 試題", url: "https://…" } ],

  // 幽默重點整理卡：10–14 張，每張都要有 fig（SVG 圖解）
  notes: [ {
    topic: "向量內積",
    hook: "一句好笑的開場白",
    fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='…'>…</svg>",
    figcap: "一句圖說",
    points: ["重點，可用 <b>粗體</b>", "…"],
    mnemonic: "口訣（可省略）",
    trap: "學測常見陷阱",
    joke: "老師碎碎念"
  } ],

  passages: { p1: { title: "閱讀下文，回答第 20–22 題", html: "<p>…</p>" } },

  // 模擬卷：順序就是題號
  questions: [ … 見下方題目格式 … ]
};
```

## 題目格式

所有題目共用欄位：
- `section`（選填）：大題標題，例如 `"第壹部分、選擇（填）題（占 85 分）　一、單選題（占 30 分）"`。只在大題的**第一題**寫；換大題時再寫新的。
- `sectionNote`（選填）：大題說明，照大考中心試卷的寫法（例如「第 1 題至第 6 題，每題 5 分…」）。
- `type`：`"single"`（預設，可省略）、`"multi"`、`"fill"`、`"open"`。
- `points`：本題配分（必填）。
- `stem`：題目（可含 `<b> <i> <sup> <sub> <u> <br> <table>`、MathML 不要用；數學式用 HTML，如 x<sup>2</sup>、√、π、∠、△）。
- `fig`（選填）：內嵌 `<svg>` 或 `<table>`。
- `passage`（選填）：題組文章代號。
- `topic`：對應 blueprint 的單元名。`level`：`"易"|"中"|"難"`。
- `explain`：詳解（為什麼對、其他選項為什麼錯；數學寫出算式）。

依 `type` 再加：

| type | options | answer | 其他 |
|---|---|---|---|
| single | 陣列（國綜／英文／社會多為 4 個，數學／自然 5 個；英文文意選填可 10 個 A–J） | 正解索引，0 = (A) | |
| multi | 陣列，**固定 5 個** | 正解索引陣列，例如 `[0,2,3]`，至少 1 個 | 計分：答錯 k 個選項得 (n−2k)/n × points，負分以 0 計 |
| fill | 不用 | 字串陣列，一格一個；同一格可接受多種寫法用 `|` 分隔，如 `["-3/4|-0.75"]` | `blanks`（選填）每格標籤，如 `["a =","b ="]`；`unit`（選填）單位；每格全對才得分 |
| open | 不用 | 不用 | `rubric`：評分原則陣列（「4 分：…」）；`sample`：參考答案；`essay: true` 顯示大稿紙；`tips`：下筆提示陣列；`limit`：字數限制文字；`step`：自評分數間隔（預設 1，可 0.5） |

混合題：一個題組（`passage`）內，選擇題用 single／multi，選填用 fill，簡答／作圖／說明用 open，題號連續。

## 寫作規則（每科作者都要遵守）
- 繁體中文、台灣用語、108 課綱範圍。英文科的英文部分用英文。
- **題目全部自己原創**，模仿學測風格與難度；不可照抄歷屆原題（可以換情境、換數字、換文本）。古文可用公版原文，但題目與選項要自己出。
- 題數、時間、配分、題型比例要照近年真實學測（依 `docs/research-*.md`）。
- 素養導向：生活情境、圖表判讀、跨段落統整；難度分布接近真實學測（易：中：難 ≈ 3：5：2）。
- 每題答案要自己再解一次；**正解必須唯一**；單選正解位置分散（各選項約平均，不能連續 3 題同一個）；多選的正解數量與組合也要分散（不要都是 2 個或都含 (A)）。
- 圖與數據必須一致（SVG 裡的數字、比例、座標要跟題目文字相符）。
- SVG 顏色只用 CSS 變數：`var(--ink) var(--mute) var(--red) var(--redsoft) var(--blue) var(--bluesoft) var(--green) var(--greensoft) var(--yellow) var(--yellowsoft) var(--purple) var(--purplesoft) var(--bg) var(--paper) var(--line)`，不寫死色碼，深色模式才看得到。SVG 一律用單引號屬性，放在雙引號 JS 字串裡。
- 不要用 emoji。幽默但不嘲笑任何族群、不涉及政治立場。
- 字串裡的雙引號要跳脫；檔案必須能被瀏覽器直接執行。寫完跑 `node tools/check.js data/<id>.js` 檢查格式。
