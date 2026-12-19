{
const SUB = window.SUBJECTS || {};
const ORDER = ['chinese','essay','english','matha','mathb','social','science'];
const NAMES = {chinese:'國綜',essay:'國寫',english:'英文',matha:'數學A',mathb:'數學B',social:'社會',science:'自然'};
const KEY = 'gsat116-v1';
const L = 'ABCDEFGHIJ';
const TYPE = {single:'單選', multi:'多選', fill:'選填', open:'非選'};
const app = document.getElementById('app');
let state = {};
let timerId = null;

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const typ = q => q.type || 'single';
const pts = q => q.points ?? (typ(q) === 'multi' ? 4 : 2);
const r2 = x => Math.round(x * 100) / 100;

/* ---------- exams per subject ---------- */
function sets(id) {
  const s = SUB[id]; if (!s) return [];
  const base = {key:'1', title:'第一回', scope:s.scope || '', questions:s.questions || [], passages:s.passages || {}};
  return [base, ...(window.SETS || []).filter(x => x.subject === id)];
}
function exams(id) {
  const s = SUB[id]; if (!s) return [];
  return sets(id).map(set => ({set, key:set.key === '1' ? id : `${id}~${set.key}`, title:set.title, minutes:s.minutes, qs:set.questions || [], passages:set.passages || {}, scale:s.scale || []}));
}
const exState = k => (state[k] ||= {ans:{}, open:{}, oscore:{}, end:null, done:false, timed:true});

/* ---------- scoring ---------- */
const norm = v => String(v ?? '').replace(/[\s　]/g, '').replace(/[－−–—]/g, '-').replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/／/g, '/').replace(/．/g, '.').toLowerCase();
function answered(q, i, st) {
  const a = st.ans[i];
  switch (typ(q)) {
    case 'multi': return Array.isArray(a) && a.length > 0;
    case 'fill': return Array.isArray(a) && a.some(x => norm(x));
    case 'open': return !!(st.open[i] || '').trim();
    default: return a != null;
  }
}
// 回傳本題得分；open 題回傳自評分數（未自評為 null）
function scoreQ(q, i, st) {
  const a = st.ans[i], P = pts(q);
  switch (typ(q)) {
    case 'multi': {
      if (!Array.isArray(a) || !a.length) return 0;
      const n = q.options.length, right = new Set(q.answer);
      let k = 0;
      for (let j = 0; j < n; j++) if (a.includes(j) !== right.has(j)) k++;
      return r2(Math.max(0, (n - 2 * k) / n) * P);
    }
    case 'fill': {
      if (!Array.isArray(a)) return 0;
      return q.answer.every((ans, j) => String(ans).split('|').map(norm).includes(norm(a[j]))) ? P : 0;
    }
    case 'open': return st.oscore[i] == null ? null : Math.min(P, +st.oscore[i]);
    default: return a === q.answer ? P : 0;
  }
}
function grade(ex) {
  const st = exState(ex.key);
  let raw = 0, max = 0, pending = 0, right = 0, auto = 0; const per = {};
  ex.qs.forEach((q, i) => {
    const P = pts(q), sc = scoreQ(q, i, st), t = q.topic || '其他';
    max += P; per[t] ||= [0, 0]; per[t][1] += P;
    if (sc == null) { if (waiting(ex, q, i, st)) pending++; return; }
    raw += sc; per[t][0] += sc;
    if (typ(q) !== 'open') { auto++; if (sc === P) right++; }
  });
  raw = r2(raw);
  const lv = (ex.scale || []).find(l => raw >= l.min);
  return {raw, max:r2(max), pending, right, auto, level:lv ? lv.g : '—', per};
}

/* ---------- activity: 每天練了什麼、連續天數 ---------- */
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dkey(new Date());
function touch(kind, n = 1) {
  const d = today();
  const days = (state._days ||= []);
  if (!days.includes(d)) { days.push(d); if (days.length > 400) days.splice(0, days.length - 400); }
  const log = (state._log ||= {});
  (log[d] ||= {})[kind] = (log[d][kind] || 0) + n;
  const ks = Object.keys(log).sort(); while (ks.length > 14) delete log[ks.shift()];
  save();
}
const todayLog = () => (state._log || {})[today()] || {};
function streak() {
  const set = new Set(state._days || []);
  const d = new Date(); let n = 0;
  if (!set.has(dkey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dkey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ---------- 成績紀錄與曲線 ---------- */
const r1 = v => Math.round(v * 10) / 10;
const two = x => String(x).padStart(2, '0');
const onlyOpen = ex => ex.qs.every(q => typ(q) === 'open');
/* 還沒自己給分的非選題。空白沒寫的算 0 分；整份都是非選（國寫）時，沒給分就是沒有分數，不當成 0 */
const waiting = (ex, q, i, st) => typ(q) === 'open' && st.oscore?.[i] == null && (onlyOpen(ex) || !!(st.open?.[i] || '').trim());
/* 交卷就記一筆；之後幫非選題給分，會更新同一筆。重新作答會另外記新的一筆 */
function recordScore(id, ex, st) {
  const n = ex.qs.filter((q, i) => answered(q, i, st) || (typ(q) === 'open' && st.oscore?.[i] != null)).length;
  if (!st.done || !n) return;                                   // 整份空白不記
  const list = (state._hist ||= []);
  let h = st.hid && list.find(x => x.h === st.hid);
  if (!h) {
    if (st.hid) return;                                         // 這筆已經被刪掉，不再加回來
    const end = st.timed && st.end > 0 ? st.end : 0;
    const t = Math.min(st.t || end || Date.now(), end || Infinity);   // 時間到自動交卷的，記截止時間
    const from = st.t0 || (end ? end - ex.minutes * 6e4 : 0);
    st.hid = Math.max(t, ...list.map(x => x.h + 1));
    h = {h: st.hid, t, k: ex.key, id, w: list.some(x => x.k === ex.key)};
    if (st.timed && from && t > from) h.u = Math.min(ex.minutes, Math.max(1, Math.round((t - from) / 6e4)));
    list.push(h);
    if (list.length > 500) list.splice(0, list.length - 500);
  }
  const g = grade(ex), none = onlyOpen(ex) && g.pending === ex.qs.length;
  Object.assign(h, {v: none ? null : g.raw, m: g.max, r: g.right, q: g.auto, n, all: ex.qs.length, g: none ? null : g.level, p: g.pending, f: !st.timed});
}
/* 這個功能上線前就交卷的，也補記一筆 */
function backfill() { ORDER.forEach(id => exams(id).forEach(ex => { const st = state[ex.key]; if (st?.done && !st.hid) recordScore(id, ex, st); })); save(); }
const histOf = id => (state._hist || []).filter(x => x.id === id).sort((a, b) => a.t - b.t || a.h - b.h).map((x, i) => ({...x, no: i + 1}));
const pct = x => x.v / x.m * 100;
const exOf = x => exams(x.id).find(e => e.key === x.k);
/* 曲線下面標這一點是第幾回：一、二… */
const roundNo = x => ((exOf(x)?.title || '').match(/第(.+)回/) || [])[1] || '';
const paperName = x => (exOf(x)?.title || '模擬卷') + (x.w ? '（重寫）' : '');
const md = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()}`; };
const dt = t => { const d = new Date(t); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${two(d.getHours())}:${two(d.getMinutes())}`; };
const vText = x => x.v == null ? '還沒給分' : `${x.v} 分`;
const gText = x => x.v == null ? '' : x.p ? `還有 ${x.p} 題沒給分` : `${NOGATE.includes(x.id) ? '國文' : ''}約 ${x.g} 級分`;
/* 兩次成績差多少：滿分一樣就比分數，不一樣才比得分率 */
const gap = (a, b) => a.m === b.m ? [r1(a.v - b.v), '分'] : [r1(pct(a) - pct(b)), '個百分點'];
/* 進步還是退步：看最近 5 次的整體走向（最小平方法的斜率），只有 2 次就直接比。還沒給完分的不算 */
function trendOf(list) {
  const ok = list.filter(x => !x.p), last = ok[ok.length - 1], prev = ok[ok.length - 2];
  if (!list.length) return {k:'none', t:'', msg:''};
  if (list[list.length - 1].p) return {k:'none', t:'', msg:'最近一次的非選擇題還沒給完分，給完分才會比較。'};
  if (!prev) return {k:'none', t:'', msg:'再考一次，就能看出進步還是退步。'};
  const w = ok.slice(-5), n = w.length, mx = (n - 1) / 2, my = w.reduce((s, x) => s + pct(x), 0) / n;
  const slope = w.reduce((s, x, i) => s + (i - mx) * (pct(x) - my), 0) / w.reduce((s, x, i) => s + (i - mx) ** 2, 0);
  const [d, u] = gap(last, prev), lim = n === 2 ? 3 : 2, k = slope >= lim ? 'up' : slope <= -lim ? 'down' : 'flat';
  const step = d > 0 ? `比上一次高 ${d} ${u}` : d < 0 ? `比上一次低 ${-d} ${u}` : '和上一次一樣';
  return {k, t:{up:'越來越好', down:'往下掉了', flat:'差不多'}[k],
    msg:`${step}。${n === 2 ? '' : `看最近 ${n} 次，`}` + {up:'成績往上走，繼續保持！', down:'成績往下走，先訂正錯題、再看重點整理。', flat:'成績很穩定。'}[k]};
}
const ARROW = {up:'<path d="M12 19V5 M6 11l6-6 6 6"/>', down:'<path d="M12 5v14 M6 13l6 6 6-6"/>', flat:'<path d="M5 12h14"/>'};
const tbadge = t => t.t ? `<span class="gtrend ${t.k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ARROW[t.k]}</svg>${t.t}</span>` : '';
/* 級分參考線：只有能直接對到大考中心級分表的科目才畫；國綜、國寫要合併成國文才有級分，不畫 */
const GATES = [15, 12, 9], NOGATE = ['chinese', 'essay'];
const gateLines = id => NOGATE.includes(id) ? [] : GATES.map(l => { const ex = exams(id)[0], v = (ex?.scale || []).find(x => x.g === l); return v && {l, y: v.min / SUBMAX(id) * 100}; }).filter(Boolean);
const SUBMAX = id => exams(id)[0].qs.reduce((s, q) => s + pts(q), 0);
const CHARTMAX = 10;
function scoreChart(id, every) {
  const all = every.filter(x => x.v != null);
  if (!all.length) return '<p class="mute gempty">寫完還沒給分。到卷子裡對照評分原則幫自己給分，這裡就會出現曲線。</p>';
  const list = all.slice(-CHARTMAX), n = list.length, max = list[n - 1].m, unit = max <= 50 ? 10 : max <= 100 ? 20 : max <= 130 ? 25 : 30;
  const W = 340, H = 218, l = 34, rt = 38, tp = 22, b = 60;
  const X = i => n === 1 ? (l + W - rt) / 2 : l + 14 + i * (W - l - rt - 28) / (n - 1), Y = p => tp + (100 - p) * (H - tp - b) / 100;
  const P = list.map((x, i) => [X(i), Y(pct(x))]), step = n > 1 ? P[1][0] - P[0][0] : W - l - rt;
  const lab = i => `<text class="cv" x="${P[i][0] - (n > 1 && i === n - 1 ? Math.max(0, String(list[i].v).length - 3) * 6 : 0)}" y="${P[i][1] - 10 > 12 ? P[i][1] - 10 : P[i][1] + 20}" text-anchor="middle">${list[i].v}</text>`;
  const grid = []; for (let v = 0; v <= max; v += unit) grid.push(v);
  /* 日期：同一天只標一次，太擠就跳過，最後一次一定標 */
  const ticks = [n - 1]; let lastX = P[n - 1][0];
  for (let i = n - 2; i >= 0; i--) if (md(list[i].t) !== md(list[i + 1].t) && lastX - P[i][0] >= 38) { ticks.push(i); lastX = P[i][0]; }
  return `<div class="chart" data-s="${id}"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${NAMES[id]}成績曲線，滿分 ${max} 分，共 ${all.length} 次，最近一次 ${list[n - 1].v} 分">
    ${grid.map(v => `<line class="gr" x1="${l}" x2="${W - rt}" y1="${Y(v / max * 100)}" y2="${Y(v / max * 100)}"/><text class="ax" x="${l - 7}" y="${Y(v / max * 100) + 4}" text-anchor="end">${v}</text>`).join('')}
    ${gateLines(id).map(g => `<line class="gate" x1="${l}" x2="${W - rt}" y1="${Y(g.y)}" y2="${Y(g.y)}"/><text class="gl" x="${W - rt + 5}" y="${Y(g.y) + 4}">${g.l} 級</text>`).join('')}
    <line class="cross" y1="${tp}" y2="${H - b}" x1="0" x2="0"/>
    ${n > 1 ? `<polyline class="ln" points="${P.map(p => p.map(r1).join(',')).join(' ')}"/>` : ''}
    ${list.map((x, i) => `<circle class="pt ${x.p ? 'pend' : ''}" cx="${P[i][0]}" cy="${P[i][1]}" r="5"/>`).join('')}
    ${n > 1 ? lab(0) : ''}${lab(n - 1)}
    ${ticks.map(i => `<text class="ax" x="${P[i][0]}" y="${H - b + 18}" text-anchor="middle">${md(list[i].t)}</text>`).join('')}
    <text class="ax" x="${l - 7}" y="${H - b + 36}" text-anchor="end">回</text>${list.map((x, i) => `<text class="ax rd" x="${P[i][0]}" y="${H - b + 36}" text-anchor="middle">${roundNo(x)}</text>`).join('')}
    <text class="ax" x="${(l + W - rt) / 2}" y="${H - 4}" text-anchor="middle">考試日期（左邊較早，右邊較新）</text>
    ${list.map((x, i) => { const d = `${dt(x.t)}\n${paperName(x)}`; return `<rect class="hit" x="${P[i][0] - step / 2}" y="${tp - 10}" width="${step}" height="${H - tp - b + 34}" tabindex="0" role="img" data-x="${P[i][0] / W * 100}" data-y="${P[i][1] / H * 100}" data-v="${vText(x)}・${gText(x)}" data-d="${esc(d)}" aria-label="第 ${x.no} 次，${esc(d)}，${vText(x)}，${gText(x)}"/>`; }).join('')}
  </svg><div class="tip" hidden><b></b><span></span></div></div>`;
}
function bindCharts(el) {
  el.querySelectorAll('.chart').forEach(c => {
    const tip = c.querySelector('.tip'), cr = c.querySelector('.cross'), hits = [...c.querySelectorAll('.hit')], pts = c.querySelectorAll('.pt');
    const off = () => { tip.hidden = true; cr.classList.remove('on'); pts.forEach(p => p.classList.remove('on')); };
    hits.forEach((h, i) => {
      const on = () => {
        off(); tip.hidden = false; tip.querySelector('b').textContent = h.dataset.v; tip.querySelector('span').textContent = h.dataset.d;
        const x = +h.dataset.x, y = +h.dataset.y; tip.style.left = x + '%'; tip.style.top = y + '%';
        tip.style.transform = `translate(${x < 35 ? '-12%' : x > 65 ? '-88%' : '-50%'},${y < 45 ? '14px' : 'calc(-100% - 14px)'})`;
        cr.setAttribute('x1', pts[i].getAttribute('cx')); cr.setAttribute('x2', pts[i].getAttribute('cx')); cr.classList.add('on'); pts[i].classList.add('on');
      };
      h.addEventListener('pointerenter', on); h.addEventListener('focus', on); h.addEventListener('click', on); h.addEventListener('blur', off);
    });
    c.addEventListener('pointerleave', off);
  });
}
function scoreText() {
  const who = (window.CHEER?.name?.() || '').trim();
  return `【學測衝刺站・成績紀錄】${who ? who + '　' : ''}${dt(Date.now())}\n` + ORDER.map(id => {
    const h = histOf(id), t = trendOf(h).t; if (!h.length) return `\n${NAMES[id]}：還沒有成績`;
    return `\n${NAMES[id]}${t ? `（${t}）` : ''}\n` + h.slice(-CHARTMAX).map(x => `  ${dt(x.t)}　${paperName(x)}　${x.v == null ? '還沒給分' : `${x.v} / ${x.m} 分　${gText(x)}`}`).join('\n');
  }).join('\n') + '\n\n級分是依 115 學年度對照表的估計，僅供參考。';
}
function scoresPage() {
  const H = Object.fromEntries(ORDER.map(id => [id, histOf(id)]));
  const all = Object.values(H).flat().sort((a, b) => b.t - a.t || b.h - a.h);
  const f = H[state._sf]?.length ? state._sf : 'all', rows = all.filter(x => f === 'all' || x.id === f);
  const card = id => {
    const h = H[id], t = trendOf(h), last = h[h.length - 1], sc = h.filter(x => x.v != null);
    if (!last) return `<div class="dcard gcard" data-s="${id}" id="g-${id}"><h3>${NAMES[id]}</h3><p class="mute">還沒有成績。交一份模擬考，就會出現在這裡。</p><p><a class="btn ghost" href="#${id}-exam">去寫模擬考</a></p></div>`;
    return `<div class="dcard gcard" data-s="${id}" id="g-${id}"><div class="ghead"><h3>${NAMES[id]}</h3>${tbadge(t)}</div>
      <p class="gnow"><b>${last.v == null ? '待給分' : last.p ? '未給完分' : `<i>${NOGATE.includes(id) ? '國文約' : '約'}</i> ${last.g} 級`}</b>${last.v == null ? '' : `<strong>${last.v} / ${last.m} 分</strong>`}<span class="small mute">最近一次（${md(last.t)}）${sc.length ? `・最高 ${Math.max(...sc.map(x => x.v))} 分` : ''}・考過 ${h.length} 次</span></p>
      ${scoreChart(id, h)}${sc.length > CHARTMAX ? `<p class="small mute">曲線畫最近 ${CHARTMAX} 次，全部成績在下面的清單。</p>` : ''}
      <p class="gmsg">${t.msg}${last.p ? ` <a href="#${id}-exam">去看卷子</a>` : ''}${t.k === 'down' ? ` <a href="#wrong">去訂正</a>・<a href="#${id}-notes">看重點</a>` : ''}</p></div>`;
  };
  app.innerHTML = `<section class="band shead"><div class="wrap"><h1>成績曲線</h1>
    <p class="mute">每次交卷後，日期、成績和作答時間會自動記在這裡。線往上走是進步，往下走就要多複習。</p>
    ${all.length ? `<div class="gsum">${ORDER.map(id => { const x = H[id][H[id].length - 1], t = trendOf(H[id]); return `<a data-s="${id}" href="#scores" data-gto="${id}"><small>${NAMES[id]}</small><b>${!x || x.p ? '－' : `${x.g}<i>級</i>`}</b><span>${!x ? '還沒考' : x.v == null ? '待給分' : x.p ? '未給完分' : `${x.v} 分`}${t.t ? `<svg class="${t.k}" viewBox="0 0 24 24" role="img" aria-label="${t.t}">${ARROW[t.k]}</svg>` : ''}</span></a>`; }).join('')}</div>` : ''}
  </div></section>
  <section class="band"><div class="wrap">
    <div class="ggrid">${ORDER.map(card).join('')}</div>
    <p class="small mute gnote">虛線是 115 學年度 15、12、9 級分的大約門檻，每年會變，僅供參考。國綜和國寫要合併成國文才有級分，所以不畫線，顯示的級分是假設兩科表現差不多的估計。同一份卷重寫時，可能因為記得答案而變高。${all.some(x => x.p) ? '空心的點代表非選擇題還沒給完分，分數之後會變。' : ''}</p>
    ${all.length ? `<div class="row ghead" style="margin-top:34px"><h2 style="margin:0">每次的成績</h2><span class="row"><button type="button" class="ghost" id="gcopy">複製成績</button><span class="small mute" id="gcopyMsg" role="status"></span></span></div>
    <div class="chips" style="margin-top:12px"><a href="#scores" role="button" data-sf="all" class="${f === 'all' ? 'on' : ''}">全部 ${all.length}</a>${ORDER.filter(id => H[id].length).map(id => `<a href="#scores" role="button" data-s="${id}" data-sf="${id}" class="${f === id ? 'on' : ''}">${NAMES[id]} ${H[id].length}</a>`).join('')}</div>
    <ul class="glist">${rows.map(x => { const h = H[x.id].filter(y => !y.p && y.no < x.no).pop(), d = h && !x.p ? gap(x, h) : null;
      return `<li data-s="${x.id}"><div class="gl1"><b>${NAMES[x.id]}</b><span>${esc(paperName(x))}</span><time class="small mute">${dt(x.t)}</time></div>
        <div class="gl2"><b>${vText(x)}</b><span>${x.p ? '' : gText(x)}</span><span class="small mute">${x.v == null ? '對照評分原則給分後才有分數' : x.p ? gText(x) : !d ? '第一次' : d[0] > 0 ? `比上次高 ${d[0]} ${d[1]}` : d[0] < 0 ? `比上次低 ${-d[0]} ${d[1]}` : '和上次一樣'}</span></div>
        <div class="gl3 small mute">${x.q ? `選擇（填）全對 ${x.r}/${x.q} 題` : `寫了 ${x.n}/${x.all} 題`}${x.q && x.n < x.all ? `，${x.all - x.n} 題沒寫` : ''}<br>${x.f ? '練習模式' : x.u ? `用了 ${x.u} 分鐘` : '限時模式'}</div>
        <button type="button" class="ghost gdel" data-del="${x.h}" aria-label="刪除${NAMES[x.id]}第 ${x.no} 次成績">刪除</button></li>`; }).join('')}</ul>` : ''}
    <p class="small mute">成績只存在這台裝置的這個瀏覽器裡，換裝置或清除瀏覽器資料就看不到。想給老師或家人看，可以按「複製成績」貼到 LINE。</p>
  </div></section>`;
  bindCharts(app);
  const again = () => { const y = scrollY; scoresPage(); scrollTo(0, y); };
  app.querySelectorAll('[data-gto]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById('g-' + a.dataset.gto).scrollIntoView({behavior:'smooth', block:'start'}); });
  app.querySelectorAll('[data-sf]').forEach(b => b.onclick = e => { e.preventDefault(); state._sf = b.dataset.sf; save(); again(); });
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => ask('要刪除這一次的成績嗎？刪除後不能復原。', () => { state._hist = state._hist.filter(x => x.h !== +b.dataset.del); save(); again(); }, '刪除', '取消'));
  const cp = app.querySelector('#gcopy');
  if (cp) cp.onclick = () => copyText(scoreText(), cp, app.querySelector('#gcopyMsg'), '已複製，可以貼上了');
}
function resultCurve(id) {
  const h = histOf(id); if (!h.length) return '';
  const t = trendOf(h);
  return `<div class="gres noprint"><div class="ghead"><h3>${NAMES[id]}成績曲線</h3>${tbadge(t)}</div>${scoreChart(id, h)}<p class="gmsg">${t.msg} <a href="#scores">看全部成績</a></p></div>`;
}
/* 複製文字；瀏覽器不給複製時，顯示文字讓人自己選 */
async function copyText(text, btn, msg, okMsg) {
  try { await navigator.clipboard.writeText(text); msg.textContent = okMsg; return; } catch (e) {}
  const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} ta.remove();
  if (ok) { msg.textContent = okMsg; return; }
  msg.textContent = '這個瀏覽器不能自動複製，請長按下面的文字，全選後複製';
  let t = document.getElementById('copyFallback');
  if (!t) { btn.parentElement.insertAdjacentHTML('afterend', '<textarea id="copyFallback" readonly rows="8" style="width:100%;margin-top:10px"></textarea>'); t = document.getElementById('copyFallback'); }
  t.value = text; t.focus(); t.select();
}

/* ---------- 各科進度、最弱單元、錯題 ---------- */
function subjStats(id) {
  const list = exams(id);
  let done = 0, best = null, prog = false;
  list.forEach(ex => {
    const st = state[ex.key]; if (!st) return;
    if (st.done) {
      done++;
      const g = grade(ex);
      if (typeof g.level === 'number' && (best == null || g.level > best)) best = g.level;
    } else if (st.end) prog = true;
  });
  return {total: list.length, done, best, prog};
}
function inProgress() {
  let best = null;
  ORDER.forEach(id => exams(id).forEach((ex, i) => {
    const st = state[ex.key];
    if (st && st.end && !st.done) { const t = st.t || 1; if (!best || t > best.t) best = {id, ex, i, st, t}; }
  }));
  return best;
}
function suggestNext() {
  let pick = null;
  ORDER.forEach(id => { if (!exams(id).length) return; const s = subjStats(id); const r = s.done / Math.max(1, s.total); if (!pick || r < pick.r) pick = {id, r}; });
  const list = exams(pick.id);
  const i = Math.max(0, list.findIndex(ex => !state[ex.key]?.done));
  return {id: pick.id, i, ex: list[i]};
}
/* 已交卷各單元得分率（非選題自評後才算） */
function weakTopics() {
  const agg = {};
  ORDER.forEach(id => exams(id).forEach(ex => {
    const st = state[ex.key]; if (!st?.done) return;
    ex.qs.forEach((q, i) => {
      const sc = scoreQ(q, i, st); if (sc == null) return;
      const t = q.topic || '其他', a = (agg[id + '|' + t] ||= {id, t, r: 0, n: 0});
      a.n++; a.r += sc / pts(q);
    });
  }));
  return Object.values(agg).filter(a => a.n >= 3).map(a => ({...a, p: a.r / a.n})).filter(a => a.p < 0.85).sort((a, b) => a.p - b.p).slice(0, 3);
}
/* 錯題：已交卷、非選以外沒拿滿分的題目 */
function wrongItems() {
  const out = [];
  ORDER.forEach(id => exams(id).forEach(ex => {
    const st = state[ex.key]; if (!st?.done) return;
    ex.qs.forEach((q, i) => { if (typ(q) !== 'open' && scoreQ(q, i, st) < pts(q)) out.push({id, ex, i, q, k: ex.key + ':' + i, fixed: !!state._fixed?.[ex.key + ':' + i]}); });
  }));
  return out;
}
/* 這份卷目前的狀態，寫在選回的按鈕上 */
const paperState = ex => { const st = state[ex.key]; return !st ? '' : st.done ? '已交卷' : st.end ? '作答中' : ''; };
/* 跳到某一科的某一份卷 */
function goExam(id, i) { (state._pick ||= {})[id] = i; save(); if (location.hash === `#${id}-exam`) route(); else location.hash = `#${id}-exam`; }
function bindGo(root) {
  root.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); const [id, i] = a.dataset.go.split(':'); goExam(id, +i); });
}

/* ---------- home：我的儀表板 ---------- */
function home() {
  const H = window.HOME || {};
  const target = new Date(H.date || '2027-01-22T00:00:00');
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = Math.max(0, Math.round((target - now) / 864e5));
  const name = (window.CHEER?.name?.() || '').trim();
  const wk = '日一二三四五六'[now.getDay()];
  const sk = streak();
  const ip = inProgress();
  const nx = ip ? null : suggestNext();
  const cont = ip
    ? (() => { const n = ip.ex.qs.filter((q, k) => answered(q, k, ip.st)).length, tot = ip.ex.qs.length, over = ip.st.timed && ip.st.end > 0 && ip.st.end < Date.now();
        return `<a class="cont" data-s="${ip.id}" href="#${ip.id}-exam" data-go="${ip.id}:${ip.i}">
          <span class="cic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
          <span class="ctx"><small>繼續上次進度</small><b>${NAMES[ip.id]}・${esc(ip.ex.title)}，${over ? '時間到了，去看成績' : n ? `已作答 ${n} / ${tot} 題` : '剛開始'}</b>
          <span class="pbar"><i style="width:${n / tot * 100}%"></i></span></span>
          <span class="btn">${over ? '看成績' : '繼續作答'}</span></a>`; })()
    : `<a class="cont" data-s="${nx.id}" href="#${nx.id}-exam" data-go="${nx.id}:${nx.i}">
        <span class="cic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
        <span class="ctx"><small>建議下一份</small><b>${NAMES[nx.id]}・${esc(nx.ex.title)}</b><span class="small mute">${nx.ex.qs.length} 題・${nx.ex.minutes} 分鐘</span></span>
        <span class="btn">開始</span></a>`;

  const cards = ORDER.map(id => {
    const s = subjStats(id);
    const status = `${s.done} / ${s.total} 份${s.best != null ? `・約 ${s.best} 級` : s.prog ? '・作答中' : s.done ? '' : '・還沒開始'}`;
    return `<a class="scard" data-s="${id}" href="#${id}"><b>${NAMES[id]}</b><small>${status}</small><span class="pbar"><i style="width:${s.done / Math.max(1, s.total) * 100}%"></i></span></a>`;
  }).join('');

  const lg = todayLog();
  const weak = weakTopics();
  const readSubj = weak[0]?.id || (ip ? ip.id : nx.id);
  const wr = wrongItems().filter(x => !x.fixed).length;
  const tg = ip || nx;
  const tasks = [
    {ok: (lg.read || 0) >= 2, t: `讀 2 張${NAMES[readSubj]}重點卡`, href: `#${readSubj}-notes`, sub: `今天 ${Math.min(lg.read || 0, 2)} / 2`},
    {ok: (lg.exam || 0) >= 1, t: ip ? `把${NAMES[ip.id]}・${ip.ex.title}寫完` : `完成${NAMES[nx.id]}・${nx.ex.title}`, go: `${tg.id}:${tg.i}`, sub: (lg.exam || 0) >= 1 ? '今天已交卷' : ''},
    wr ? {ok: (lg.redo || 0) >= 5, t: '訂正 5 題錯題', href: '#wrong', sub: `今天 ${Math.min(lg.redo || 0, 5)} / 5`}
       : {ok: (lg.write || 0) >= 1, t: '寫一篇國寫或英文作文', href: '#essay-exam', sub: '寫完按「完成寫作」就打勾'}
  ];
  const tick = ok => `<span class="tk ${ok ? 'ok' : ''}" aria-hidden="true">${ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</span>`;

  const more = ORDER.filter(id => exams(id).slice(1).some(ex => !state[ex.key]?.done));
  const strip = more.length ? `<div class="strip">
      <b>更多練習卷</b>
      <span class="chips">${more.map(id => exams(id).slice(1).map((ex, k) => state[ex.key]?.done ? '' : `<a data-s="${id}" href="#${id}-exam" data-go="${id}:${k + 1}">${NAMES[id]}・${esc(ex.title)}</a>`).join('')).join('')}</span></div>` : '';

  app.innerHTML = `
  <section class="band dash"><div class="wrap">
    <div class="dhead">
      <div class="hello">
        <p class="mute small">${now.getMonth() + 1} 月 ${now.getDate()} 日・星期${wk}</p>
        <h1>${name ? esc(name) : '同學'}，今天想練哪一科？</h1>
        <p class="mute">${sk ? `已經連續練習 ${sk} 天，今天也來一點` : '今天開始第一天，練一題就算數'}${name ? '' : `・<a href="#settings">設定名字</a>`}</p>
        ${cont}
      </div>
      <div class="cdown">
        ${window.MASCOTS ? MASCOTS.duo('mcd') : ''}
        <div><small>距離學測</small><b>${days}<span>天</span></b><small>${target.getFullYear()}/${target.getMonth() + 1}/${target.getDate()} 第一天</small></div>
      </div>
    </div>

    <h2 class="dh2">我的七科</h2>
    <div class="scards">${cards}</div>
    ${(state._hist || []).length ? '<p class="glink"><a href="#scores">看每次考試的成績曲線 →</a></p>' : ''}
    ${strip}

    <div class="dgrid">
      <div class="dcard">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16 M9 3v4 M15 3v4"/></svg>今日任務</h3>
        <ul class="tasks">${tasks.map(x => `<li class="${x.ok ? 'ok' : ''}"><a href="${x.href || '#'}" ${x.go ? `data-go="${x.go}"` : ''}>${tick(x.ok)}<span>${esc(x.t)}${x.sub ? `<small>${x.sub}</small>` : ''}</span></a></li>`).join('')}</ul>
      </div>
      <div class="dcard">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V10 M12 20V4 M19 20v-7"/></svg>最需要加強</h3>
        ${weak.length ? weak.map(w => `<a class="wk" href="#${w.id}-notes" data-q="${esc(w.t)}">
            <span class="row" style="justify-content:space-between"><span>${NAMES[w.id]}・${esc(w.t)}</span><b class="${w.p < 0.5 ? 'bad' : 'mid'}">${Math.round(w.p * 100)}%</b></span>
            <span class="pbar ${w.p < 0.5 ? 'bad' : 'mid'}"><i style="width:${Math.max(w.p * 100, 3)}%"></i></span></a>`).join('')
          + `<p class="small" style="margin:8px 0 0"><a href="#${weak[0].id}-notes" data-q="${esc(weak[0].t)}">看${esc(weak[0].t)}的重點卡 →</a></p>`
          : `<p class="mute small" style="margin:0">交第一份卷之後，這裡會列出得分率最低的單元，點一下就能去看重點卡。</p>`}
      </div>
    </div>
  </div></section>
  <footer>所有模擬題皆依近年學測風格原創，非歷屆原題。級分換算為依近年級分對照表的約略估計，僅供參考。作答紀錄只存在這台裝置的瀏覽器裡。</footer>`;
  bindGo(app);
  app.querySelectorAll('[data-q]').forEach(a => a.addEventListener('click', () => { state._nq = a.dataset.q; save(); }));
}

/* ---------- 考試資訊 ---------- */
function info() {
  const H = window.HOME || {};
  app.innerHTML = `
  <section class="band hero"><div class="wrap">
    <div>
      <h1>學測長這樣</h1>
      <p class="lead">${H.dateNote || '116 學測（2027 年 1 月，日期以大考中心公告為準）'}</p>
      <p class="mute">${H.schedNote || '以 115 學年度題型為參考，116 學年度以大考中心公告為準。'}</p>
      <div class="scroll"><table class="sched"><thead><tr><th>科目</th><th>時間</th><th>題型</th></tr></thead><tbody>
        ${ORDER.map(id => SUB[id] ? `<tr><td><b>${NAMES[id]}</b></td><td>${SUB[id].minutes} 分</td><td>${esc(SUB[id].format || '')}${/滿分/.test(SUB[id].format || '') ? '' : `・滿分 ${totalOf(SUB[id])}`}</td></tr>` : '').join('')}
      </tbody></table></div>
      <p class="small mute">各科成績以 1–15 級分呈現；級距約為「該科前 1% 考生平均原始分數 ÷ 15」，每年都會變。</p>
    </div>
    <div class="card-art">${cardArt()}</div>
  </div></section>

  <section class="band mathab"><div class="wrap">
    <h2>數學 A 還是數學 B？先選對再衝</h2>
    <div class="grid2">
      ${['matha','mathb'].map(id => { const f = SUB[id]?.fit || {}; return `<a class="fitcard ${id}" data-s="${id}" href="#${id}">
        <b>${NAMES[id]}</b><span class="tagline">${f.title || ''}</span>
        <p>${f.body || ''}</p>
        ${f.groups ? `<div class="chips">${f.groups.map(g => `<span>${g}</span>`).join('')}</div>` : ''}
      </a>`; }).join('')}
    </div>
    <p class="small" style="margin-top:14px">${H.mathNote || '兩科可以都報考；各校系採計哪一科，請以當年度大學招生簡章為準。'}</p>
  </div></section>

  <section class="band"><div class="wrap">
    <h2>近五年的命題方向</h2>
    <div class="grid2">${(H.trends || []).map(([t, b]) => `<div class="trend"><b>${t}</b>${b}</div>`).join('')}</div>
    ${H.trendsNote ? `<p class="small mute">${H.trendsNote}</p>` : ''}
  </div></section>
  <footer>所有模擬題皆依近年學測風格原創，非歷屆原題。級分換算為依近年級分對照表的約略估計，僅供參考。</footer>`;
}

/* ---------- 錯題本 ---------- */
function wrongBook() {
  const f = state._wf || 'all', hideFixed = state._wh !== false;
  const all = wrongItems();
  const list = all.filter(x => (f === 'all' || x.id === f) && !(hideFixed && x.fixed));
  const left = all.filter(x => !x.fixed).length;
  const counts = id => all.filter(x => x.id === id && !x.fixed).length;
  const body = (x, k0) => {
    const t = typ(x.q);
    if (t === 'fill') {
      const labels = x.q.blanks || x.q.answer.map((_, j) => x.q.answer.length > 1 ? `第 ${j + 1} 格` : '答');
      return `<div class="fills" style="margin-left:0">${x.q.answer.map((_, j) => `<label class="fill"><span>${labels[j]}</span><input data-wf="${j}" autocomplete="off" placeholder="${fillHint(x.q)}"></label>`).join('')}${x.q.unit ? `<span class="mute">${x.q.unit}</span>` : ''}</div>
        <button class="wcheck" style="margin-top:10px">對答案</button>`;
    }
    return `<div class="opts ${x.q.options.length > 5 ? 'compact' : ''} ${t === 'multi' ? 'multi' : ''}" style="margin-left:0">${x.q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="bub">${L[k]}</span><span>${o}</span></button>`).join('')}</div>
      ${t === 'multi' ? '<p class="small mute" style="margin:6px 0 0">多選題：選好全部答案再按「對答案」，全對才算訂正。</p><button class="wcheck" style="margin-top:8px">對答案</button>' : ''}`;
  };
  app.innerHTML = `
  <section class="band shead wb"><div class="wrap">
    <h1>錯題本</h1>
    <p class="mute">交卷後沒拿滿分的單選、多選、選填題都會收進來（非選題請在試卷裡對照評分原則）。重新作答一次，全對就算訂正。${all.length ? `還有 <b>${left}</b> 題待訂正。` : ''}</p>
    <div class="chips" style="margin-top:14px"><a href="#wrong" data-f="all" class="${f === 'all' ? 'on' : ''}">全部 ${left}</a>${ORDER.map(id => `<a href="#wrong" data-f="${id}" data-s="${id}" class="${f === id ? 'on' : ''}">${NAMES[id]} ${counts(id)}</a>`).join('')}</div>
    <label class="row small" style="margin-top:10px;min-height:40px"><input type="checkbox" id="wh" ${hideFixed ? 'checked' : ''} style="width:20px;height:20px"> 隱藏已訂正的題目</label>
  </div></section>
  <section class="band"><div class="wrap wlist">
    ${!all.length ? `<div class="empty">${window.MASCOTS ? MASCOTS.duo('mempty', 'fist') : ''}<h2>錯題本還是空的</h2><p class="mute">先交一份模擬考，沒拿滿分的題目會自動收進來，之後在這裡一題一題訂正。</p><a class="btn" href="#home">回首頁選一份卷</a></div>`
      : !list.length ? `<div class="empty">${window.MASCOTS ? MASCOTS.duo('mempty', 'heart') : ''}<h2>這裡都訂正完了</h2><p class="mute">換一科看看，或回首頁再挑一份卷。</p></div>`
      : list.map(x => {
        const p = x.q.passage && x.ex.passages[x.q.passage];
        return `<article class="wq" data-s="${x.id}" data-k="${x.k}">
          <p class="wmeta"><span class="tag2">${NAMES[x.id]}</span>${esc(x.ex.title)}・第 ${x.i + 1} 題・${TYPE[typ(x.q)]}・${esc(x.q.topic || '')}${x.fixed ? '<span class="fixed">已訂正</span>' : ''}</p>
          ${p ? `<details class="passage"><summary>先看題組文章</summary><div>${p.title ? `<h4>${p.title}</h4>` : ''}${p.html || ''}</div></details>` : ''}
          <div class="stem"><div>${x.q.stem || ''}</div></div>
          ${x.q.fig ? `<div class="fig" style="margin-left:0">${x.q.fig}</div>` : ''}
          <p class="small mute" style="margin:6px 0">當時答：${yourText(x.q, x.i, state[x.ex.key])}</p>
          ${body(x)}
          <div class="explain" hidden style="margin-left:0"></div>
          ${flagHTML(x.k)}
        </article>`; }).join('')}
  </div></section>`;
  app.querySelectorAll('[data-f]').forEach(a => a.onclick = e => { e.preventDefault(); state._wf = a.dataset.f; save(); wrongBook(); });
  const wh = app.querySelector('#wh'); if (wh) wh.onchange = () => { state._wh = wh.checked; save(); wrongBook(); };
  app.querySelectorAll('.wq').forEach(card => {
    const x = all.find(y => y.k === card.dataset.k), t = typ(x.q);
    let pickd = [];
    const check = a => {
      if (card.dataset.answered) return;
      card.dataset.answered = '1';
      const ok = scoreQ(x.q, 0, {ans: {0: a}}) >= pts(x.q);
      if (t !== 'fill') {
        const right = t === 'multi' ? x.q.answer : [x.q.answer], mine = t === 'multi' ? a : [a];
        card.querySelectorAll('.opt').forEach(o => { const kk = +o.dataset.k; o.classList.toggle('right', right.includes(kk)); o.classList.toggle('wrong', mine.includes(kk) && !right.includes(kk)); o.tabIndex = -1; });
      } else card.querySelectorAll('[data-wf]').forEach(i => i.readOnly = true);
      card.querySelector('.wcheck')?.remove();
      const ex = card.querySelector('.explain'); ex.hidden = false;
      ex.innerHTML = `<b class="tag">${ok ? '答對了，訂正完成' : `還不對喔，正解是 ${ansText(x.q)}`}</b><div>${x.q.explain || ''}</div>`;
      if (ok && !x.fixed) { (state._fixed ||= {})[x.k] = true; touch('redo'); }
      else touch('try');
    };
    card.addEventListener('click', e => {
      if (card.dataset.answered) return;
      const b = e.target.closest('.opt');
      if (b && t === 'single') return check(+b.dataset.k);
      if (b && t === 'multi') { const k = +b.dataset.k; pickd = pickd.includes(k) ? pickd.filter(v => v !== k) : [...pickd, k].sort((p, q) => p - q); b.classList.toggle('sel', pickd.includes(k)); return; }
      if (e.target.closest('.wcheck')) {
        if (t === 'multi') { if (!pickd.length) return; check(pickd); }
        else check([...card.querySelectorAll('[data-wf]')].map(i => i.value));
      }
    });
  });
}

/* ---------- 「這題怪怪的」回報（只存在這台裝置，不送到任何網址） ---------- */
const FLAG_R = ['答案好像錯了', '題目看不懂或有錯字', '圖表有問題', '其他'];
function flagHTML(key, open) {
  const f = state._flags?.[key];
  return `<div class="flag noprint" data-fk="${esc(key)}">
    <button type="button" class="ghost flagbtn ${f ? 'on' : ''}" aria-expanded="${open ? 'true' : 'false'}">${f ? '已回報 ✓' : '這題怪怪的'}</button>
    ${open ? `<div class="flagbox">
      <p class="small" style="margin:0 0 8px">${f ? '修改回報，或取消這筆回報：' : '哪裡怪怪的？選一個：'}</p>
      <div class="flagr" role="radiogroup" aria-label="回報原因">${FLAG_R.map(r => `<button type="button" role="radio" class="ghost fr ${f?.r === r ? 'on' : ''}" aria-checked="${f?.r === r}" data-r="${r}">${r}</button>`).join('')}</div>
      <input class="flagn" maxlength="200" placeholder="想補充的話（可不填）" value="${esc(f?.n || '')}">
      <div class="row" style="margin-top:8px">
        <button type="button" class="ghost flagsend">${f ? '更新回報' : '送出回報'}</button>
        ${f ? '<button type="button" class="ghost flagdel">取消回報</button>' : ''}
        <button type="button" class="ghost flagx">收起來</button>
        <span class="small flagmsg" aria-live="polite"></span>
      </div>
      <p class="small mute" style="margin:6px 0 0">回報只存在這台裝置，可到「設定」複製或分享給老師。</p>
    </div>` : ''}
  </div>`;
}
/* 整頁共用：點按鈕展開、選原因、送出、取消 */
app.addEventListener('click', e => {
  const box = e.target.closest('.flag'); if (!box) return;
  e.stopPropagation();
  const key = box.dataset.fk, redraw = open => { box.outerHTML = flagHTML(key, open); };
  if (e.target.closest('.flagbtn')) return redraw(box.querySelector('.flagbox') == null);
  if (e.target.closest('.flagx')) return redraw(false);
  const fr = e.target.closest('.fr');
  if (fr) { box.querySelectorAll('.fr').forEach(b => { b.classList.toggle('on', b === fr); b.setAttribute('aria-checked', b === fr); }); return; }
  if (e.target.closest('.flagsend')) {
    const r = box.querySelector('.fr.on')?.dataset.r;
    if (!r) { box.querySelector('.flagmsg').textContent = '先選一個原因喔'; return; }
    (state._flags ||= {})[key] = {r, n: box.querySelector('.flagn').value.trim(), t: Date.now()}; save();
    return redraw(false);
  }
  if (e.target.closest('.flagdel')) { delete state._flags?.[key]; save(); return redraw(false); }
}, true);
function flagList() {
  const out = [];
  Object.entries(state._flags || {}).forEach(([k, f]) => {
    const c = k.lastIndexOf(':'), ek = k.slice(0, c), i = +k.slice(c + 1);
    let hit = null;
    ORDER.forEach(id => exams(id).forEach(ex => { if (ex.key === ek) hit = {id, ex}; }));
    if (!hit || !hit.ex.qs[i]) return;
    const d = document.createElement('div'); d.innerHTML = hit.ex.qs[i].stem || '';
    const txt = d.textContent.replace(/\s+/g, ' ').trim();
    out.push({k, id: hit.id, title: hit.ex.title, no: i + 1, stem: txt.length > 30 ? txt.slice(0, 30) + '…' : txt, ...f});
  });
  return out.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id) || a.title.localeCompare(b.title) || a.no - b.no);
}
function flagText(list) {
  return `116 學測衝刺站・題目回報（共 ${list.length} 題）\n` + list.map((x, n) =>
    `${n + 1}. ${NAMES[x.id]}・${x.title}・第 ${x.no} 題「${x.stem}」\n   原因：${x.r}${x.n ? `\n   說明：${x.n}` : ''}`).join('\n');
}
function flagSection() {
  const list = flagList();
  return `<section class="band" id="flags"><div class="wrap">
    <h2>我回報的題目</h2>
    ${list.length ? `<p class="mute">在題目下按「這題怪怪的」的紀錄。可以複製整段文字，或分享給老師。</p>
      <ol class="flaglist">${list.map(x => `<li data-s="${x.id}"><p class="wmeta" style="margin:0 0 4px"><span class="tag2">${NAMES[x.id]}</span>${esc(x.title)}・第 ${x.no} 題</p>
        <p style="margin:0">${esc(x.stem)}</p>
        <p class="small" style="margin:4px 0 0"><b>${esc(x.r)}</b>${x.n ? `：${esc(x.n)}` : ''} <button type="button" class="ghost small flagrm" data-k="${esc(x.k)}">刪除</button></p></li>`).join('')}</ol>
      <div class="row"><button type="button" id="flagCopy">複製回報內容</button>${navigator.share ? '<button type="button" class="ghost" id="flagShare">分享給老師</button>' : ''}<span class="small" id="flagMsg" aria-live="polite"></span></div>`
    : `<p class="mute">還沒有回報。作答時或看詳解時，覺得哪一題怪怪的，按題目下方的「這題怪怪的」就會記在這裡。</p>`}
  </div></section>`;
}
function bindFlags(root, rerender) {
  const msg = t => { const m = root.querySelector('#flagMsg'); if (m) m.textContent = t; };
  root.querySelectorAll('.flagrm').forEach(b => b.onclick = () => { delete state._flags[b.dataset.k]; save(); rerender(); });
  const cp = root.querySelector('#flagCopy');
  if (cp) cp.onclick = async () => {
    const text = flagText(flagList());
    try { await navigator.clipboard.writeText(text); msg('已複製，可以貼到 LINE 或訊息給老師'); }
    catch (e) {
      const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} t.remove();
      msg(ok ? '已複製，可以貼到 LINE 或訊息給老師' : '這個瀏覽器不讓網頁複製，請長按上面的清單自己選取複製');
    }
  };
  const sh = root.querySelector('#flagShare');
  if (sh) sh.onclick = () => navigator.share({title: '學測衝刺站題目回報', text: flagText(flagList())}).catch(() => {});
}

/* ---------- 設定 ---------- */
function settingsPage() {
  app.innerHTML = `<section class="band shead"><div class="wrap"><h1>設定</h1><p class="mute">名字、加油卡照片和角色都只存在這台裝置。</p></div></section>
    ${window.CHEER ? CHEER.settings() : ''}
    ${flagSection()}
    <section class="band"><div class="wrap"><h2>作答紀錄</h2><p class="mute">所有成績、錯題、連續天數都存在這台裝置的瀏覽器裡，清除瀏覽器資料就會不見。</p></div></section>`;
  const re = () => { const y = scrollY; settingsPage(); scrollTo(0, y); };
  if (window.CHEER) CHEER.bind(app, re, ask);
  bindFlags(app, re);
}

function cardArt() {
  const fills = [[1],[3],[0,2,4],[2],[4],[0],[1,3],[3],[2],[0,4]];
  let rows = '';
  for (let r = 0; r < 10; r++) {
    const y = 128 + r * 30;
    rows += `<text x="44" y="${y + 5}" font-size="14" fill="var(--red)" font-weight="700" text-anchor="end">${r + 1}</text>`;
    for (let c = 0; c < 5; c++) {
      const x = 68 + c * 38;
      rows += r < 8 && fills[r].includes(c)
        ? `<rect x="${x - 13}" y="${y - 8}" width="26" height="16" rx="3" fill="var(--pencil)"/>`
        : `<rect x="${x - 13}" y="${y - 8}" width="26" height="16" rx="3" fill="none" stroke="var(--red)" stroke-width="1.5"/><text x="${x}" y="${y + 4}" font-size="11" fill="var(--red)" text-anchor="middle">${L[c]}</text>`;
    }
  }
  let grid = '';
  const digits = ['−','0','1','2','3','4','5','6','7','8','9'];
  for (let c = 0; c < 2; c++) {
    const x = 300 + c * 50;
    grid += `<text x="${x}" y="126" font-size="12" fill="var(--red)" text-anchor="middle" font-weight="700">13-${c + 1}</text>`;
    digits.forEach((d, k) => {
      const y = 146 + k * 22;
      const on = (c === 0 && d === '−') || (c === 1 && d === '7');
      grid += on ? `<rect x="${x - 14}" y="${y - 8}" width="28" height="15" rx="3" fill="var(--pencil)"/>` : `<rect x="${x - 14}" y="${y - 8}" width="28" height="15" rx="3" fill="none" stroke="var(--red)" stroke-width="1.3"/><text x="${x}" y="${y + 4}" font-size="10" fill="var(--red)" text-anchor="middle">${d}</text>`;
    });
  }
  return `<svg viewBox="0 0 420 470" role="img" aria-label="學測答題卷，選擇題區有單選與多選的塗卡，右邊是選填題的數字格">
    <path d="M14 10h360l32 32v418H14z" fill="var(--bg)" stroke="var(--red)" stroke-width="3"/>
    <rect x="14" y="10" width="392" height="62" fill="var(--red)"/>
    <text x="34" y="50" font-size="22" font-weight="900" fill="#fff">學科能力測驗　答題卷</text>
    <text x="34" y="98" font-size="13" fill="var(--red)">選擇題區</text>
    <text x="300" y="98" font-size="13" fill="var(--red)">選填題區</text>
    <line x1="262" y1="110" x2="262" y2="430" stroke="var(--line)" stroke-width="2"/>
    ${rows}${grid}
    <text x="34" y="452" font-size="12" fill="var(--mute)">第 3、7 題是多選：可以塗好幾格</text>
    <g transform="translate(232 352) rotate(-38)">
      <rect x="0" y="0" width="180" height="22" rx="3" fill="#f2c230"/>
      <rect x="0" y="0" width="180" height="7" fill="#f7d76a"/>
      <rect x="140" y="0" width="22" height="22" fill="#b9bcc2"/>
      <rect x="162" y="0" width="20" height="22" rx="4" fill="#e88a9a"/>
      <path d="M0 0 L-34 11 L0 22 Z" fill="#e9c9a0"/>
      <path d="M-24 7.7 L-34 11 L-24 14.3 Z" fill="#222"/>
    </g>
  </svg>`;
}

/* ---------- subject page ---------- */
const totalOf = s => r2((s.questions || []).reduce((a, q) => a + pts(q), 0));
function subject(id, view) {
  document.body.dataset.s = id;
  const s = SUB[id];
  if (!s) { app.innerHTML = `<section class="band"><div class="wrap"><h1>${NAMES[id]}</h1><p>這一科的題庫還在準備中。</p></div></section>`; return; }
  const tabs = [['', '出題趨勢'], ['notes', '重點整理'], ['exam', '模擬考'], ['print', '紙本試卷']];
  app.innerHTML = `
  <section class="band shead ${id}"><div class="wrap">
    <h1>${esc(s.name)}</h1>
    <p class="mute">${esc(s.format || '')}・作答 ${s.minutes} 分鐘${/滿分/.test(s.format || '') ? '' : `・滿分 ${totalOf(s)} 分`}</p>
    ${window.CHEER ? CHEER.banner() : ''}
    ${s.fit ? `<p class="fitline"><b>${s.fit.title}</b>${s.fit.groups ? '：' + s.fit.groups.join('、') : ''}</p>` : ''}
    <nav class="tabs scroll">${tabs.map(([v, t]) => `<a href="#${id}${v ? '-' + v : ''}" class="${(view || '') === v ? 'on' : ''}">${t}</a>`).join('')}</nav>
  </div></section><div class="tabline"></div>
  <div id="view"></div>`;
  const box = document.getElementById('view');
  ({'': trends, notes, exam: examView, print: paper})[view || ''](s, box);
}

function trends(s, box) {
  const max = Math.max(...(s.blueprint || []).map(b => b.count), 1);
  box.innerHTML = `<section class="band"><div class="wrap grid2">
    <div>
      ${s.fit ? `<div class="fitbox"><h2>${s.fit.title}</h2><p>${s.fit.body}</p>${s.fit.groups ? `<div class="chips">${s.fit.groups.map(g => `<span>${g}</span>`).join('')}</div>` : ''}${s.fit.range ? `<p class="small"><b>範圍</b>　${s.fit.range}</p>` : ''}</div>` : ''}
      <h2>近五年怎麼考</h2>${(s.trends || []).map(t => `<div class="trend"><b>${t.title}</b>${t.body}</div>`).join('')}
      ${s.formatTable ? `<h2 style="margin-top:28px">題型與配分</h2><div class="scroll fmt">${s.formatTable}</div>` : ''}
    </div>
    <div>
      <h2>單元出題量</h2><p class="mute small">一份試卷中各單元大約幾題</p>
      <div class="bars">${(s.blueprint || []).map(b => `<div class="bar"><span>${b.topic}</span><span><i style="width:${b.count / max * 100}%"></i></span><span>${b.count}</span></div>`).join('')}</div>
      <h2 style="margin-top:32px">級分對照（原始分數下限）</h2>
      <div class="levels">${(s.scale || []).map(l => `<span>${l.g} 級 <em>≥ ${l.min}</em></span>`).join('')}</div>
      <p class="small mute">${s.scaleNote || ''}</p>
      ${s.scoring ? `<h3 style="margin-top:22px">計分規則</h3><ul class="small">${s.scoring.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      <p style="margin-top:24px"><a class="btn" href="#${s.id}-notes">看重點整理</a> <a class="btn ghost" href="#${s.id}-exam">直接模擬考</a></p>
    </div>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h3>資料來源</h3><ul class="small">${(s.sources || []).map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a></li>`).join('')}</ul></div></section>`;
}

function notes(s, box) {
  box.innerHTML = `<section class="band"><div class="wrap">
    <div class="row noprint" style="margin-bottom:18px"><input id="nq" placeholder="搜尋單元" style="flex:1;min-width:200px"><button id="rand">隨機抽一張</button></div>
    <p class="readbar noprint"><span>已讀 <b id="rc">0</b> / ${(s.notes || []).length} 張</span><span class="pbar"><i id="rb"></i></span></p>
    <div class="notes" id="notes">${(s.notes || []).map((n, i) => `<article class="note" id="n${i}" data-k="${esc(n.topic + (n.points || []).join(''))}">
      <h3>${n.topic}</h3>
      ${n.hook ? `<p class="hook">${n.hook}</p>` : ''}
      ${n.fig ? `<figure class="nfig">${n.fig}${n.figcap ? `<figcaption>${n.figcap}</figcaption>` : ''}</figure>` : ''}
      <ul>${(n.points || []).map(p => `<li>${p}</li>`).join('')}</ul>
      ${n.mnemonic ? `<div class="mn"><small>口訣</small>${n.mnemonic}</div>` : ''}
      ${n.trap ? `<div class="trap"><small>學測陷阱</small>${n.trap}</div>` : ''}
      ${n.joke ? `<div class="joke"><small>老師碎碎念</small>${n.joke}</div>` : ''}
      <label class="readme noprint"><input type="checkbox" data-read="${i}" ${state._read?.[s.id]?.[i] ? 'checked' : ''}> 讀完了</label>
    </article>`).join('')}</div></div></section>`;
  const rd = () => { const r = state._read?.[s.id] || {}, n = Object.values(r).filter(Boolean).length, t = (s.notes || []).length; box.querySelector('#rc').textContent = n; box.querySelector('#rb').style.width = n / Math.max(1, t) * 100 + '%'; };
  rd();
  box.addEventListener('change', e => { const i = e.target.dataset.read; if (i == null) return; const r = ((state._read ||= {})[s.id] ||= {}); const was = !!r[i]; r[i] = e.target.checked; if (e.target.checked && !was) touch('read'); else save(); rd(); });
  const cards = [...box.querySelectorAll('.note')];
  const nq = box.querySelector('#nq');
  const filt = q => { const hit = cards.filter(c => !q || c.dataset.k.includes(q)); cards.forEach(c => c.hidden = hit.length ? !hit.includes(c) : false); };
  nq.addEventListener('input', e => filt(e.target.value.trim()));
  if (state._nq) {
    /* 從首頁「最需要加強」點進來：找最接近的重點卡，捲過去並閃一下 */
    const ch = [...new Set(state._nq.replace(/[與和及、，：・\s]/g, ''))]; delete state._nq; save();
    let best = null, top = 0;
    cards.forEach(c => { const t = c.querySelector('h3').textContent; const n = ch.filter(x => t.includes(x)).length; if (n > top) { top = n; best = c; } });
    if (best && top >= Math.min(2, ch.length)) setTimeout(() => { best.classList.add('flash'); best.scrollIntoView({block:'start'}); }, 60);
  }
  box.querySelector('#rand').addEventListener('click', () => {
    const vis = cards.filter(c => !c.hidden); if (!vis.length) return;
    const c = vis[Math.floor(Math.random() * vis.length)];
    cards.forEach(x => x.classList.remove('flash')); c.classList.add('flash');
    c.scrollIntoView({behavior:'smooth', block:'start'});
  });
}

/* ---------- exam ---------- */
function countTypes(qs) {
  const c = {}; qs.forEach(q => c[typ(q)] = (c[typ(q)] || 0) + 1);
  return Object.entries(TYPE).filter(([k]) => c[k]).map(([k, n]) => `${k === 'open' ? '混合／非選作答' : n} ${c[k]} 題`).join('、');
}
function examView(s, box) {
  const list = exams(s.id);
  const pick = Math.min(state._pick?.[s.id] ?? 0, list.length - 1);
  const ex = list[pick];
  const st = exState(ex.key);
  const chooser = list.length > 1 ? `<div class="row noprint" style="margin-bottom:16px">${list.map((e, i) => `<button class="${i === pick ? '' : 'ghost'}" data-pick="${i}" aria-pressed="${i === pick}">${e.title}${paperState(e) ? `<small class="pst">${paperState(e)}</small>` : ''}</button>`).join('')}</div>` : '';
  const has = t => ex.qs.some(q => typ(q) === t);
  if (!st.end && !st.done) {
    box.innerHTML = `<section class="band"><div class="wrap startbox">${chooser}
      <h2>${s.name}・${ex.title}</h2>
      ${ex.set.scope ? `<p class="mute">範圍：${ex.set.scope}</p>` : ''}
      <p>${countTypes(ex.qs)}，滿分 ${totalOf({questions:ex.qs})} 分，作答時間 ${ex.minutes} 分鐘。</p>
      <ul class="rules">
        ${has('single') ? '<li><b>單選題</b>：點選項就像塗答題卷，再點別的選項可以改。</li>' : ''}
        ${has('multi') ? '<li><b>多選題</b>：可以選好幾個，再點一次取消。照大考中心規則部分給分：每題 n 個選項，答錯 k 個選項得 (n − 2k)/n 的分數，低於零以零分計；完全沒作答也是零分。</li>' : ''}
        ${has('fill') ? `<li><b>選填題</b>：${s.id === 'english' ? '在框內填一個英文單詞' : '在框內輸入答案（負號打 -，分數打 3/4 並化為最簡）'}。每格都對才得分，沒有部分分數。</li>` : ''}
        ${has('open') ? '<li><b>混合題／非選擇題</b>：寫在框裡。交卷後對照評分原則與參考答案自己給分，系統再算總分。</li>' : ''}
        <li>右邊（手機在最下面）是答題卡，可以看哪些還沒寫、點號碼跳過去。時間到會自動交卷。</li>
        <li>交卷後換算「約略級分」，依近年級分對照表估計，<b>僅供參考</b>。</li>
      </ul>
      <div class="row"><button id="go">開始限時作答</button><button id="free" class="ghost">練習模式（不計時）</button></div>
    </div></section>`;
    bindPick(box, s);
    const start = timed => { st.t = st.t0 = Date.now(); delete st.hid; st.touched = 0; st.timed = timed; st.end = timed ? Date.now() + ex.minutes * 6e4 : -1; st.ans = {}; st.open = {}; st.oscore = {}; save(); examView(s, box); };
    box.querySelector('#go').onclick = () => start(true);
    box.querySelector('#free').onclick = () => start(false);
    return;
  }
  const done = st.done;
  const g = done ? grade(ex) : null;
  let html = '', lastP = null, lastS = null;
  ex.qs.forEach((q, i) => {
    if (q.section && q.section !== lastS) { html += `<h3 class="secthead">${q.section}</h3>${q.sectionNote ? `<p class="small mute sectnote">${q.sectionNote}</p>` : ''}`; lastS = q.section; }
    if (q.passage && q.passage !== lastP && ex.passages[q.passage]) {
      const p = ex.passages[q.passage];
      html += `<div class="passage"><h4>${p.title || '閱讀下文，回答問題'}</h4>${p.html || ''}</div>`;
    }
    lastP = q.passage || null;
    html += qHTML(q, i, st, done, !done && typ(q) === 'open' && (q.essay || s.id === 'english' || s.id === 'essay'), ex.key + ':' + i);
  });
  const sheetCls = (q, i) => {
    if (!done) return answered(q, i, st) ? 'done' : '';
    const sc = scoreQ(q, i, st);
    if (sc == null) return 'self';
    return sc >= pts(q) ? 'good' : sc > 0 ? 'part' : 'bad';
  };
  box.innerHTML = `${done ? '' : `<div class="exambar"><span class="timer" id="timer">${st.timed ? '' : '練習模式'}</span><span class="prog"><i id="prog"></i></span><span id="cnt" class="small mute"></span><button id="submit">交卷</button></div>`}
  <section class="band"><div class="wrap">${chooser}${done ? resultHTML(ex, g, s) + resultCurve(s.id) : ''}
    <div class="examlayout"><div id="qs">${html}</div>
    <aside class="sheet" id="sheet"><div class="row sheethead"><h4>答題卡</h4><button class="ghost sheetclose" id="sheetClose" aria-label="關閉答題卡">關閉</button></div><div class="sheetgrid">${ex.qs.map((q, i) => `<button data-jump="${i}" class="${sheetCls(q, i)} t-${typ(q)}" aria-label="第 ${i + 1} 題（${TYPE[typ(q)]}）">${i + 1}</button>`).join('')}</div>
    <p class="small mute" style="margin:8px 0 0">${done ? '綠：全對　黃：部分給分　紅：0 分　藍：待自評' : '虛線框：多選　圓框：選填　粗框：非選'}</p>
    ${done ? `<button class="ghost" id="redo" style="width:100%;margin-top:8px">重新作答</button>` : ''}</aside></div>
  </div></section><button class="fab" id="sheetBtn">答題卡</button>`;
  bindPick(box, s); bindCharts(box);
  box.querySelector('#sheetBtn').onclick = () => box.querySelector('#sheet').classList.toggle('open');
  const update = () => {
    const n = ex.qs.filter((q, i) => answered(q, i, st)).length;
    const p = box.querySelector('#prog'); if (p) p.style.width = n / ex.qs.length * 100 + '%';
    const c = box.querySelector('#cnt'); if (c) c.textContent = `已作答 ${n}/${ex.qs.length}`;
  };
  /* 作答時記下時間；這份卷第一次作答算今天有練習 */
  const act = () => { st.t = Date.now(); if (!st.touched) { st.touched = 1; touch('ans'); } else save(); };
  const mark = i => { if (done) return; const b = box.querySelector(`[data-jump="${i}"]`); if (b) b.classList.toggle('done', answered(ex.qs[i], i, st)); update(); };
  update();
  const qs = box.querySelector('#qs');
  qs.addEventListener('click', e => {
    const wd = e.target.closest('[data-wdone]');
    if (wd) {
      const i = +wd.dataset.wdone, txt = (st.open[i] || '').trim();
      const en = /[a-z]/i.test(txt) && !/[\u4e00-\u9fff]/.test(txt);
      const n = en ? txt.split(/\s+/).filter(Boolean).length : txt.replace(/\s/g, '').length;
      if (!n) { ask('稿紙還是空的，要先寫一點嗎？', () => {}); return; }
      touch('write');
      if (window.CHEER) CHEER.pop(`第 ${i + 1} 題寫了 ${n} ${en ? '個單詞' : '字'}，交卷後記得對照評分原則自評。`);
      return;
    }
    const b = e.target.closest('.opt');
    if (!b || done) return;
    const i = +b.dataset.q, k = +b.dataset.k, q = ex.qs[i];
    if (typ(q) === 'multi') {
      const a = Array.isArray(st.ans[i]) ? st.ans[i] : [];
      st.ans[i] = a.includes(k) ? a.filter(x => x !== k) : [...a, k].sort((x, y) => x - y);
      b.classList.toggle('sel', st.ans[i].includes(k));
      b.setAttribute('aria-pressed', st.ans[i].includes(k));
    } else {
      st.ans[i] = k;
      b.parentElement.querySelectorAll('.opt').forEach(o => { o.classList.toggle('sel', o === b); o.setAttribute('aria-pressed', o === b); });
    }
    act(); mark(i);
  });
  qs.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.o != null) { st.open[t.dataset.o] = t.value; act(); mark(+t.dataset.o); const c = box.querySelector('#wc' + t.dataset.o); if (c) c.textContent = wc(t.value); }
    if (t.dataset.f != null) { const i = +t.dataset.f; (st.ans[i] = Array.isArray(st.ans[i]) ? st.ans[i] : [])[+t.dataset.b] = t.value; act(); mark(i); }
  });
  qs.addEventListener('change', e => {
    if (e.target.dataset.os != null) { if (e.target.value === '') return; st.oscore[e.target.dataset.os] = +e.target.value; recordScore(s.id, ex, st); save(); const y = scrollY; examView(s, box); scrollTo(0, y); }
  });
  box.querySelector('.sheet').addEventListener('click', e => {
    const j = e.target.closest('[data-jump]'); if (j) { box.querySelector('#sheet').classList.remove('open'); document.getElementById('q' + j.dataset.jump).scrollIntoView({behavior:'smooth'}); }
    if (e.target.id === 'sheetClose') box.querySelector('#sheet').classList.remove('open');
  });
  const finish = () => { if (st.done) return; st.done = true; st.t = st.timed && st.end > 0 ? Math.min(Date.now(), st.end) : Date.now(); recordScore(s.id, ex, st); save(); clearInterval(timerId); touch('exam'); examView(s, box); scrollTo(0, 0);
    if (window.CHEER) { const g = grade(ex); CHEER.pop(`${esc(ex.title)}：選擇（填）全對 ${g.right} / ${g.auto} 題，原始分數 ${g.raw} / ${g.max}${g.pending ? `（還有 ${g.pending} 題非選待自評）` : `，約 ${g.level} 級分`}。`); } };
  const sub = box.querySelector('#submit');
  if (sub) sub.onclick = () => {
    const left = ex.qs.filter((q, i) => !answered(q, i, st)).length;
    ask(left ? `還有 ${left} 題沒作答，確定要交卷嗎？` : '全部都作答了，確定交卷？', finish);
  };
  const redo = box.querySelector('#redo');
  if (redo) redo.onclick = () => ask('要重新作答嗎？這次寫的答案會清掉，成績會留在成績曲線裡。', () => { state[ex.key] = {ans:{}, open:{}, oscore:{}, end:null, done:false, timed:true}; save(); examView(s, box); }, '重新作答', '取消');
  box.querySelectorAll('[data-wrongonly]').forEach(b => b.onclick = () => {
    const on = b.dataset.wrongonly === '1';
    box.querySelectorAll('#qs .q[data-ok="1"]').forEach(q => q.hidden = on);
    box.querySelectorAll('#qs .passage, #qs .secthead, #qs .sectnote').forEach(p => p.hidden = on);
  });
  clearInterval(timerId);
  if (!done && st.timed) {
    const tick = () => {
      const left = Math.max(0, st.end - Date.now());
      const t = document.getElementById('timer'); if (!t) { clearInterval(timerId); return; }
      t.textContent = `${String(Math.floor(left / 6e4)).padStart(2, '0')}:${String(Math.floor(left / 1e3) % 60).padStart(2, '0')}`;
      t.classList.toggle('low', left < 5 * 6e4);
      if (!left) finish();
    };
    tick(); timerId = setInterval(tick, 1000);
  }
}

function bindPick(box, s) {
  box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { (state._pick ||= {})[s.id] = +b.dataset.pick; save(); clearInterval(timerId); examView(s, box); });
}

const ansText = q => {
  switch (typ(q)) {
    case 'multi': return q.answer.map(k => `(${L[k]})`).join('');
    case 'fill': return q.answer.map(a => String(a).split('|')[0]).join('；');
    case 'open': return '見參考答案';
    default: return `(${L[q.answer]})`;
  }
};
const yourText = (q, i, st) => {
  const a = st.ans[i];
  switch (typ(q)) {
    case 'multi': return Array.isArray(a) && a.length ? a.map(k => `(${L[k]})`).join('') : '沒作答';
    case 'fill': return Array.isArray(a) && a.some(x => norm(x)) ? q.answer.map((_, j) => esc(a[j] || '空白')).join('；') : '沒作答';
    default: return a == null ? '沒作答' : `(${L[a]})`;
  }
};

function qHTML(q, i, st, done, wbtn, fk) {
  const t = typ(q), a = st.ans[i], P = pts(q);
  const sc = done ? scoreQ(q, i, st) : null;
  const tag = `<span class="qt t-${t}">${TYPE[t]}・${P} 分</span>`;
  let body = '';
  if (t === 'single' || t === 'multi') {
    const right = t === 'multi' ? q.answer : [q.answer];
    const sel = k => t === 'multi' ? Array.isArray(a) && a.includes(k) : a === k;
    body = `<div class="opts ${q.options.length > 5 ? 'compact' : ''} ${t === 'multi' ? 'multi' : ''}" role="group">${q.options.map((o, k) => {
      const cls = [sel(k) ? 'sel' : '', done && right.includes(k) ? 'right' : '', done && sel(k) && !right.includes(k) ? 'wrong' : ''].join(' ');
      return `<button class="opt ${cls}" data-q="${i}" data-k="${k}" aria-pressed="${sel(k)}" ${done ? 'tabindex="-1"' : ''}><span class="bub">${L[k]}</span><span>${o}</span></button>`;
    }).join('')}</div>`;
  } else if (t === 'fill') {
    const labels = q.blanks || q.answer.map((_, j) => q.answer.length > 1 ? `第 ${j + 1} 格` : '答');
    body = `<div class="fills">${q.answer.map((_, j) => `<label class="fill"><span>${labels[j]}</span><input id="f-${i}-${j}" data-f="${i}" data-b="${j}" autocomplete="off" value="${esc(Array.isArray(a) ? a[j] || '' : '')}" ${done ? 'readonly' : ''} placeholder="${fillHint(q)}"></label>`).join('')}${q.unit ? `<span class="mute">${q.unit}</span>` : ''}</div>`;
  } else {
    body = `${q.tips ? `<details class="tips"><summary>下筆前想一想</summary><ul>${q.tips.map(x => `<li>${x}</li>`).join('')}</ul></details>` : ''}
      <div class="wrow"><span class="small mute">${q.essay ? '稿紙' : '作答區'}${q.limit ? `（${q.limit}）` : ''}</span><span class="small mute" id="wc${i}">${wc(st.open[i] || '')}</span></div>
      <textarea class="${q.essay ? 'essay' : ''}" id="open-${i}" data-o="${i}" ${done ? 'readonly' : ''} placeholder="${q.essay ? '在稿紙上寫作，會自動存在這台裝置。' : location.hash.startsWith('#english') ? '寫下答案' : '寫下答案與理由'}">${esc(st.open[i] || '')}</textarea>
      ${wbtn ? `<button class="ghost wdone" data-wdone="${i}" id="wdone-${i}">完成寫作</button>` : ''}`;
  }
  let exp = '';
  if (done) {
    if (t === 'open') {
      const steps = []; for (let v = 0; v <= P + 1e-9; v += (q.step || 1)) steps.push(r2(v));
      exp = `<div class="explain"><b class="tag">評分原則</b><ul>${(q.rubric || []).map(r => `<li>${r}</li>`).join('')}</ul><b class="tag">參考答案</b><div>${q.sample || ''}</div>${q.explain ? `<div style="margin-top:8px">${q.explain}</div>` : ''}
        <p class="row selfscore">我給自己：<select data-os="${i}" id="os-${i}" aria-label="第 ${i + 1} 題自評分數"><option value="" ${sc == null ? 'selected' : ''} disabled>請選</option>${steps.map(v => `<option value="${v}" ${sc === v ? 'selected' : ''}>${v}</option>`).join('')}</select> / ${P} 分</p></div>`;
    } else {
      const label = sc >= P ? '答對了' : !answered(q, i, st) ? '沒作答' : sc > 0 ? `部分給分 ${sc} 分` : '0 分';
      exp = `<div class="explain"><b class="tag">${label}・你答 ${yourText(q, i, st)}・正解 ${ansText(q)}</b>　<span class="small mute">${q.topic || ''}・${q.level || ''}</span><div>${q.explain || ''}</div></div>`;
    }
  }
  const ok = done && sc != null && sc >= P;
  return `<div class="q t-${t}" id="q${i}" data-ok="${ok ? 1 : 0}">
    <div class="stem"><span class="no">${i + 1}.</span><div>${tag}${q.stem || ''}</div></div>
    ${q.fig ? `<div class="fig">${q.fig}</div>` : ''}
    ${body}${exp}
    ${fk ? flagHTML(fk) : ''}
  </div>`;
}

function resultHTML(ex, g, s) {
  const per = Object.entries(g.per).map(([t, [r, n]]) => ({t, r:r2(r), n:r2(n), p:n ? r / n : 0})).sort((a, b) => a.p - b.p);
  const weak = per.filter(x => x.p < 0.7).slice(0, 3).map(x => x.t);
  return `<h2>成績單</h2>
  <div class="score">
    <div><small>約略級分（僅供參考）</small><b>${g.level}</b><small>${g.pending ? `還有 ${g.pending} 題非選沒自評，自評後會更新` : '依近年級分對照表估計'}</small></div>
    <div><small>原始分數</small><b>${g.raw}</b><small>滿分 ${g.max}・選擇（填）全對 ${g.right}/${g.auto} 題</small></div>
    <div><small>先補這裡</small><p style="font-size:18px;font-weight:700;margin:.3em 0 0">${weak.length ? weak.join('、') : '各單元都在七成以上，保持！'}</p></div>
  </div>
  <p class="small mute">級分換算：${s.scaleNote || '依近年級分對照表估算'}　實際級分由當年度考生表現決定，這裡僅供參考。</p>
  <h3>各單元得分率</h3>
  <div class="bars" style="margin-bottom:24px">${per.map(x => `<div class="bar"><span>${x.t}</span><span><i style="width:${Math.max(x.p * 100, 2)}%;${x.p < 0.7 ? '' : 'background:var(--ok)'}"></i></span><span>${x.r}/${x.n}</span></div>`).join('')}</div>
  <div class="row noprint" style="margin-bottom:10px"><button data-wrongonly="1">只看沒拿滿分的題目</button><button class="ghost" data-wrongonly="0">看全部詳解</button></div>`;
}

/* ---------- paper ---------- */
function paper(s, box) {
  const all = exams(s.id);
  const si = Math.min(state._paper?.[s.id] ?? 0, all.length - 1);
  const ex = all[si];
  const pchooser = all.length > 1 ? `<div class="row noprint" style="margin-bottom:16px">${all.map((x, i) => `<button class="${i === si ? '' : 'ghost'}" data-pp="${i}">${x.title}</button>`).join('')}</div>` : '';
  let body = `<h2>${s.name}・${ex.title}<span class="mute small">　作答時間 ${ex.minutes} 分鐘・滿分 ${totalOf({questions:ex.qs})} 分</span></h2>`;
  let lastP = null, lastS = null;
  ex.qs.forEach((q, i) => {
    const t = typ(q);
    if (q.section && q.section !== lastS) { body += `<h3 class="psect">${q.section}</h3>${q.sectionNote ? `<p class="small">${q.sectionNote}</p>` : ''}`; lastS = q.section; }
    if (q.passage && q.passage !== lastP && ex.passages[q.passage]) { const p = ex.passages[q.passage]; const tx = (p.html || '').replace(/<svg.*?<\/svg>|<[^>]+>/gs, ''), cjk = (tx.match(/[\u4e00-\u9fff]/g) || []).length;
      /* 估高度：一頁放得下的題組整塊不拆頁，太長的才允許跨頁 */
      const tall = cjk / 40 * 30 + (tx.length - cjk) / 85 * 30 + (/<svg/.test(p.html) ? 260 : 0) + (p.html?.match(/<tr/g) || []).length * 40 > 620;
      body += `<div class="passage ${tall ? 'tall' : ''}"><h4>${p.title || ''}</h4>${p.html || ''}</div>`; }
    lastP = q.passage || null;
    let b = '';
    if (t === 'single' || t === 'multi') b = `<div class="opts ${q.options.length > 5 ? 'compact' : ''} ${t === 'multi' ? 'multi' : ''}">${q.options.map((o, k) => `<div class="opt"><span class="bub">${L[k]}</span><span>${o}</span></div>`).join('')}</div>`;
    else if (t === 'fill') b = `<div class="fills">${q.answer.map((_, j) => `<span class="pbox">${(q.blanks || [])[j] || '答'}　＿＿＿＿＿＿</span>`).join('')}</div>`;
    else b = q.essay ? '<div class="lines">' + '<i></i>'.repeat(20) + '</div>' : '<div class="lines">' + '<i></i>'.repeat(5) + '</div>';
    body += `<div class="q"><div class="stem"><span class="no">${i + 1}.</span><div><span class="qt t-${t}">${TYPE[t]}・${pts(q)} 分</span>${q.stem || ''}</div></div>${q.fig ? `<div class="fig">${q.fig}</div>` : ''}${b}</div>`;
  });
  let ans = `<div class="ans">${ex.qs.map((q, i) => typ(q) === 'open' ? '' : `<p><b>${i + 1}. ${ansText(q)}</b> <span class="small">${q.explain || ''}</span></p>`).join('')}</div>`;
  ex.qs.forEach((q, i) => { if (typ(q) === 'open') ans += `<h3 class="anshead">第 ${i + 1} 題 參考答案與評分原則</h3><div>${q.sample || ''}</div><ul>${(q.rubric || []).map(r => `<li>${r}</li>`).join('')}</ul>`; });
  box.innerHTML = `<section class="band"><div class="wrap paper">${pchooser}
    <div class="noprint row" style="margin-bottom:18px"><button id="pr">列印試卷</button><label class="row"><input type="checkbox" id="withAns" style="width:22px;height:22px"> 一起印答案與詳解</label></div>
    <p class="noprint small mute">如果按了沒反應：在 Claude 網頁裡列印可能被擋，請改用網站版開啟再列印。</p>
    ${body}
    <section id="ansbox" class="pagebreak" hidden><h2>答案與詳解</h2>${ans}</section>
  </div></section>`;
  const cb = box.querySelector('#withAns');
  cb.onchange = () => box.querySelector('#ansbox').hidden = !cb.checked;
  box.querySelector('#pr').onclick = () => { try { window.print(); } catch (e) {} };
  box.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => { (state._paper ||= {})[s.id] = +b.dataset.pp; save(); paper(s, box); });
}

/* ---------- modal ---------- */
function ask(text, yes, yesText = '確定', noText = '再檢查一下') {
  const m = document.getElementById('modal');
  document.getElementById('modalText').textContent = text;
  document.getElementById('modalYes').textContent = yesText; document.getElementById('modalNo').textContent = noText;
  m.hidden = false;
  document.getElementById('modalYes').onclick = () => { m.hidden = true; yes(); };
  document.getElementById('modalNo').onclick = () => { m.hidden = true; };
  document.getElementById('modalYes').focus();
}

/* ---------- router ---------- */
let lastSubj = null;
function route() {
  clearInterval(timerId);
  const h = (location.hash || '#home').slice(1);
  const [id, view] = h.split('-');
  delete document.body.dataset.s;
  const navKey = ORDER.includes(id) ? id : h === 'home-cheer' ? 'settings' : ['wrong', 'scores', 'info', 'settings'].includes(id) ? id : 'home';
  document.querySelectorAll('#nav a, #tools a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + navKey));
  if (ORDER.includes(id)) subject(id, ['notes', 'exam', 'print'].includes(view) ? view : '');
  else if (id === 'wrong') wrongBook();
  else if (id === 'scores') scoresPage();
  else if (id === 'info') info();
  else if (id === 'settings' || h === 'home-cheer') settingsPage();
  else home();
  scrollTo(0, 0);
  /* 從別的地方進到某一科時，跳出進場加油卡（同一科切換分頁不跳） */
  const now = ORDER.includes(id) ? id : null;
  if (now && now !== lastSubj && window.CHEER?.enter) CHEER.enter(NAMES[now]);
  lastSubj = now;
}

const topEl = document.querySelector('.top');
const setTop = () => document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px');
if (window.ResizeObserver) new ResizeObserver(setTop).observe(topEl); else setTop();

/* 根號：字型裡的 √ 橫線蓋不到後面的數字，改成自己畫的根號加上橫線 */
/* 英文作答數單詞，中文作答數字 */
const wc = t => { const en = location.hash.startsWith('#english'); return en ? `${t.split(/\s+/).filter(x => /[a-z]/i.test(x)).length} 個單詞` : `${t.replace(/\s/g, '').length} 字`; };
const fillHint = q => q.answer.some(a => /[a-z]{3}/i.test(a)) ? '填一個英文單詞' : '例如 -3/4';
function radicals(root) {
  if (!root.textContent.includes('√')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  while (w.nextNode()) { const n = w.currentNode; if (n.data.includes('√') && !n.parentElement.closest('svg,textarea,.rs')) list.push(n); }
  list.forEach(n => {
    for (let at = n.data.lastIndexOf('√'); at >= 0; at = at ? n.data.lastIndexOf('√', at - 1) : -1) {
      const rest = n.data.slice(at + 1), m = rest.match(/^(\d+(\.\d+)?|[a-zA-Z])/);
      let end = n, off = m ? at + 1 + m[0].length : -1;
      if (!m && /^[([]/.test(rest)) {
        /* 括號可能跨過 <b>、<sub>，一路往後找到對應的右括號 */
        let depth = 0;
        for (let k = n; k && off < 0; k = k.nextSibling) {
          const t = k.textContent;
          for (let j = k === n ? at + 1 : 0; j < t.length; j++) {
            if ('(['.includes(t[j])) depth++;
            else if (')]'.includes(t[j]) && !--depth) { if (k.nodeType === 3) { end = k; off = j + 1; } break; }
          }
          if (!depth) break;
        }
      }
      if (off < 0) continue;
      const r = document.createRange(); r.setStart(n, at + 1); r.setEnd(end, off);
      const ra = document.createElement('span'); ra.className = 'ra'; ra.append(r.extractContents());
      if (!m && ra.firstChild.nodeType === 3 && ra.lastChild.nodeType === 3) { ra.firstChild.data = ra.firstChild.data.slice(1); ra.lastChild.data = ra.lastChild.data.slice(0, -1); }
      const rs = document.createElement('span'); rs.className = 'rs'; rs.textContent = '√';
      const rt = document.createElement('span'); rt.className = 'rt' + (ra.textContent.length <= 24 ? ' nw' : '') + (/[A-Z]\u0304|[¹²³ⁿ]/.test(ra.textContent) || ra.querySelector('sup') ? ' hi' : ''); rt.append(rs, ra);
      const after = n.splitText(at); after.data = after.data.slice(1); after.before(rt);
    }
  });
}
/* 數學與標音排版：平均符號的橫線、上下標、算式和注音不要斷在中間 */
const SUPS = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','ⁿ':'n','ʳ':'r','ᵗ':'t','ˣ':'x'};
const TOK = /([A-Za-z])\u0304|ȳ|[⁰¹²³⁴-⁹⁺⁻ⁿʳᵗˣ]+|[₀-₉ₙᵢ]+|＿{2,}|_{2,}|[ㄅ-ㄯˊˇˋ˙]{2,}/g;
function glue(s) {
  return s
    .replace(/([(（])([^()（）\u4e00-\u9fff]{1,16})(?=[)）])/g, (m, a, b) => /[\d+−=]|^[^,]{1,3}(, [^,]{1,3})+$/.test(b) ? a + b.replace(/ /g, '\u00a0') : m)
    .replace(/([=<>≤≥≈+−×÷]) (?=[−\d(√A-Za-z|])/g, '$1\u00a0')
    .replace(/([−/＋－×])(?=[(√\d]|$)/g, '$1\u2060')
    .replace(/([\d⁰¹²³⁴-⁹]) (?=(?:%|℃|°C|mm|cm|km|m|s|g|kg|mL|L|M|Hz|J|kJ|W|MW|V|eV|A|N|mol)(?![A-Za-z])|[\u4e00-\u9fff])/g, '$1\u00a0')
    .replace(/\b(sin|cos|tan|log)([²³]?) (?=[\dθαβγxπ√|(])/g, '$1$2\u00a0')
    .replace(/= (?=[_＿])/g, '=\u00a0')
    .replace(/(\d)([–～：])(?=\d)/g, '$1\u2060$2\u2060')
    .replace(/[A-Za-z\d.,%()＋－×÷＝]{3,14}/g, m => /[＋－＝]/.test(m) ? m.replace(/[＋－×÷＝]/g, '\u2060$&\u2060') : m)
    /* 連在一起太長的算式，放開等號和加減前的換行點，否則會被硬拆在字中間 */
    .replace(/[^ \u4e00-\u9fff，。、；：（）「」]{17,}/g, m => m.replace(/\u2060([＋－×÷＝])\u2060?/g, '$1').replace(/\u00a0(?=[=<>≤≥≈＝])/g, ' '))
    .replace(/(\d) (?=(?:[A-Z][a-z]?)+(?:$|[₀-₉(]))/g, '$1\u00a0');
}
/* 圖裡的上下標：Unicode 小字太細，改用 tspan 抬高、放低 */
const SUBN = {'ₙ':'n','ᵢ':'i','ₐ':'a','ₓ':'x'};
function svgType(root) {
  root.querySelectorAll('svg text').forEach(t => [...t.childNodes].forEach(n => {
    if (n.nodeType !== 3 || !/[⁰¹²³⁴-⁹⁺⁻ⁿʳᵗˣ₀-₉ₙᵢₐₓ]/.test(n.data)) return;
    const f = document.createDocumentFragment(); let back = 0;
    n.data.split(/([⁰¹²³⁴-⁹⁺⁻ⁿʳᵗˣ]+|[₀-₉ₙᵢₐₓ]+)/).filter(Boolean).forEach(s => {
      const e = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'), up = SUPS[s[0]], dn = /[₀-₉ₙᵢₐₓ]/.test(s[0]);
      const fs = parseFloat(getComputedStyle(t).fontSize) || 12;
      const to = up ? -fs * .34 : dn ? fs * .2 : 0;
      if (to !== back) e.setAttribute('dy', (to - back).toFixed(2));
      if (up || dn) e.setAttribute('font-size', (fs * .78).toFixed(1));
      e.textContent = [...s].map(c => up ? SUPS[c] : dn ? SUBN[c] || c.charCodeAt(0) - 0x2080 : c).join('');
      back = to; f.append(e);
    });
    n.replaceWith(f);
  }));
}
function typeset(root) {
  svgType(root);
  radicals(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  while (w.nextNode()) { const p = w.currentNode.parentElement; if (!p.closest('svg,textarea,.rs,.ov,.nw:not(.rt)')) list.push(w.currentNode); }
  list.forEach(n => {
    let g = glue(n.data); if (n.previousSibling?.nodeName === 'SUP') g = g.replace(/^ (?=(?:M|m|s|kg|g|kJ|J|mol|eV)(?![A-Za-z])|[\u4e00-\u9fff])/, '\u00a0'); if (g !== n.data) n.data = g;
    TOK.lastIndex = 0; if (!TOK.test(g)) return;
    const f = document.createDocumentFragment(); let at = 0;
    g.replace(TOK, (m, b, i) => {
      f.append(g.slice(at, i)); at = i + m.length;
      let e;
      if (b || m === 'ȳ') { e = document.createElement('span'); e.className = 'ov' + (/[A-Z]/.test(b || '') ? ' cap' : ''); e.textContent = b || 'y'; }
      else if (SUPS[m[0]]) { e = document.createElement('sup'); e.textContent = [...m].map(c => SUPS[c]).join(''); }
      else if (/[₀-₉ₙᵢ]/.test(m[0])) { e = document.createElement('sub'); e.textContent = [...m].map(c => c === 'ₙ' ? 'n' : c === 'ᵢ' ? 'i' : c.charCodeAt(0) - 0x2080).join(''); }
      else { e = document.createElement('span'); e.className = 'nw'; e.textContent = m; }
      f.append(e);
    });
    f.append(g.slice(at)); n.replaceWith(f);
  });
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.isConnected && !n.closest('.rt,.ov,.nw,sup,sub')) typeset(n); }))).observe(app, {childList: true, subtree: true});

/* 正解位置重排後，把舊作答紀錄的選項位置換到新位置（每個版本只套用一次） */
function migrate() {
  const R = (window.REMAP || []).slice().sort((a, b) => a.v - b.v);
  const latest = R.length ? R[R.length - 1].v : 0;
  if ((state._remap || 0) >= latest) return;
  const used = Object.keys(state).some(k => k[0] !== '_' && state[k]?.ans);
  /* 沒有版本紀錄、但已有回報（29ade9e 之後才有）＝已經是 v1 的位置 */
  let cur = state._remap || (state._flags ? 1 : 0);
  if (used) R.filter(r => r.v > cur).forEach(r => Object.entries(r.map).forEach(([k, perm]) => {
    const c = k.lastIndexOf(':'), st = state[k.slice(0, c)], i = +k.slice(c + 1);
    if (!st?.ans || st.ans[i] == null) return;
    const a = st.ans[i];
    st.ans[i] = Array.isArray(a) ? a.map(x => perm[x] ?? x).sort((x, y) => x - y) : (perm[a] ?? a);
  }));
  state._remap = latest; save();
}

function start(data) {
  state = Object.keys(data || {}).length ? data : load();
  migrate();
  backfill();
  window.claude?.hot?.snapshot?.(() => state);
  addEventListener('hashchange', route);
  route();
}
window.GSAT = {scoreQ, grade, exams, norm, migrate};
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
