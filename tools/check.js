// 用法：node tools/check.js data/matha.js
const fs = require('fs'), vm = require('vm');
const file = process.argv[2];
const ctx = { window: {} }; vm.createContext(ctx);
try { vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file }); }
catch (e) { console.error('語法錯誤：', e.message); process.exit(1); }
const subs = ctx.window.SUBJECTS || {}; const s = Object.values(subs)[0];
if (!s) { console.error('找不到 window.SUBJECTS'); process.exit(1); }
const err = [], warn = [];
const L = 'ABCDEFGHIJ';
['id','name','minutes','format','scale','trends','blueprint','sources','notes','questions'].forEach(k => { if (s[k] == null) err.push(`缺少欄位 ${k}`); });
const qs = s.questions || [];
const cnt = {}; let total = 0; const pos = {}; const multiPat = {}; let run = 0, last = null;
qs.forEach((q, i) => {
  const t = q.type || 'single', n = i + 1;
  cnt[t] = (cnt[t] || 0) + 1;
  if (typeof q.points !== 'number') err.push(`第 ${n} 題沒有 points`); else total += q.points;
  if (!q.stem) err.push(`第 ${n} 題沒有 stem`);
  if (!q.topic) warn.push(`第 ${n} 題沒有 topic`);
  if (q.passage && !(s.passages || {})[q.passage]) err.push(`第 ${n} 題 passage ${q.passage} 不存在`);
  if (t === 'single') {
    if (!Array.isArray(q.options) || q.options.length < 3) err.push(`第 ${n} 題 options 不足`);
    else if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) err.push(`第 ${n} 題 answer 超出範圍`);
    if (q.options && q.options.length <= 5) { pos[q.answer] = (pos[q.answer] || 0) + 1; run = q.answer === last ? run + 1 : 1; last = q.answer; if (run >= 3) warn.push(`第 ${n - 2}–${n} 題連續 3 題正解都是 (${L[q.answer]})`); }
    if (!q.explain) warn.push(`第 ${n} 題沒有 explain`);
    if (q.options && new Set(q.options).size !== q.options.length) err.push(`第 ${n} 題有重複選項`);
  } else if (t === 'multi') {
    if (!Array.isArray(q.options) || q.options.length !== 5) err.push(`第 ${n} 題多選不是 5 個選項`);
    if (!Array.isArray(q.answer) || !q.answer.length || q.answer.some(a => !(a >= 0 && a < 5))) err.push(`第 ${n} 題多選 answer 錯誤`);
    else { const k = q.answer.slice().sort().map(a => L[a]).join(''); multiPat[k] = (multiPat[k] || 0) + 1; }
    if (!q.explain) warn.push(`第 ${n} 題沒有 explain`);
    last = null; run = 0;
  } else if (t === 'fill') {
    if (!Array.isArray(q.answer) || !q.answer.length || q.answer.some(a => typeof a !== 'string')) err.push(`第 ${n} 題選填 answer 要是字串陣列`);
    if (q.blanks && q.blanks.length !== q.answer.length) err.push(`第 ${n} 題 blanks 數量不符`);
    if (!q.explain) warn.push(`第 ${n} 題沒有 explain`);
  } else if (t === 'open') {
    if (!Array.isArray(q.rubric) || !q.rubric.length) err.push(`第 ${n} 題 open 沒有 rubric`);
    if (!q.sample) err.push(`第 ${n} 題 open 沒有 sample`);
  } else err.push(`第 ${n} 題 type 不認得：${t}`);
});
const scale = s.scale || [];
for (let i = 1; i < scale.length; i++) if (!(scale[i].min < scale[i - 1].min)) err.push('scale 沒有由高到低遞減');
if (scale.length && scale[scale.length - 1].min !== 0) err.push('scale 最後一項 min 不是 0');
(s.notes || []).forEach((n, i) => { if (!n.fig) warn.push(`重點卡 ${i + 1}（${n.topic}）沒有 fig`); });
const all = JSON.stringify(s);
const hex = all.match(/(fill|stroke|color)\s*[:=]\s*['\\"]*#[0-9a-fA-F]{3,6}/g);
if (hex) warn.push(`SVG/樣式寫死色碼 ${hex.length} 處，例如 ${hex[0]}`);
const named = all.match(/(fill|stroke)=\\?['"](black|white|red|blue|green|gray|grey|orange|yellow)['"]/g);
if (named) warn.push(`SVG 用了具名顏色 ${named.length} 處，例如 ${named[0]}`);
console.log(`${s.name}：${qs.length} 題，總分 ${Math.round(total * 100) / 100}，時間 ${s.minutes} 分`);
console.log('題型：', JSON.stringify(cnt));
console.log('單選正解分布：', Object.keys(pos).sort().map(k => `${L[k]}=${pos[k]}`).join(' '));
if (Object.keys(multiPat).length) console.log('多選正解組合：', JSON.stringify(multiPat));
console.log(`重點卡 ${(s.notes || []).length} 張，趨勢 ${(s.trends || []).length} 條，來源 ${(s.sources || []).length} 筆，級分 ${scale.length} 級`);
warn.forEach(w => console.log('警告：' + w));
err.forEach(e => console.log('錯誤：' + e));
process.exit(err.length ? 1 : 0);
