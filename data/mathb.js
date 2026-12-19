(window.SUBJECTS = window.SUBJECTS || {}).mathb = {
  id: "mathb",
  name: "數學 B",
  minutes: 100,
  format: "單選 7、多選 5、選填 5、混合題 1 組 3 題（共 20 題）",
  scope: "108 課綱：10 年級必修＋11 年級 B 類（第 1、2 冊＋第 3B、4B 冊）",

  fit: {
    title: "數學 B：適合文史哲、法政、社會心理、外語、教育、大眾傳播、藝術方向",
    body: "數學 B 考 10 年級必修加 11 年級 B 類，重應用、閱讀理解與資料判讀，計算量比數學 A 輕，對應數學需求較低的科系（大學問、成淵高中選組資料）。依招聯會公布的 116 學年申請入學參採統計，採計數學 A 的系組 631 個、數學 B 257 個、A 或 B 皆可 125 個，完全不採數學 979 個（聯合報 2025-04-30）。財經、管理類常依校系分採 A 或 B；各校系實際採計以當年簡章與招聯會「數學考科參採查詢」為準。",
    groups: ["文史哲", "外語", "法政", "社會與心理", "大眾傳播", "教育", "藝術", "設計（部分校系）", "管理（部分校系）", "財經（部分校系）"],
    range: "範圍：10 年級必修＋11 年級必修 B 類（三角函數只考 sin 圖形與週期現象）。數 B 獨有：連續複利與 e、自然對數、長方體展開圖求表面最短距離、球面經緯線、圓錐截痕、單點透視與平面比例、列聯表、矩陣當資料表。數 A 才考、數 B 不考：cos／tan 圖形、和角倍角半角與疊合、空間向量與外積、三階行列式、平面與空間直線方程式、三垂線定理、線性變換與轉移矩陣、柯西不等式、三事件以上的複合機率。"
  },

  formatTable: "<table><thead><tr><th>年度</th><th>單選</th><th>多選</th><th>選填</th><th>混合題（第貳部分）</th><th>總分／時間</th></tr></thead><tbody><tr><td>111</td><td>7 題×5＝35</td><td>5 題×5＝25</td><td>5 題×5＝25</td><td>單選 5＋非選 4＋非選 6</td><td>100 分／100 分鐘</td></tr><tr><td>112</td><td>7×5＝35</td><td>5×5＝25</td><td>5×5＝25</td><td>選填 3＋非選 6＋非選 6</td><td>100／100</td></tr><tr><td>113</td><td>7×5＝35</td><td>5×5＝25</td><td>5×5＝25</td><td>單選 3＋非選 4＋非選 8</td><td>100／100</td></tr><tr><td>114</td><td>7×5＝35</td><td>5×5＝25</td><td>5×5＝25</td><td>單選 3＋非選 6＋非選 6</td><td>100／100</td></tr><tr><td>115</td><td>7×5＝35</td><td>5×5＝25</td><td>5×5＝25</td><td>單選 3＋非選 6＋非選 6</td><td>100／100</td></tr></tbody></table>",

  scoring: [
    "單選題：每題 5 個選項，只有一個正確；答對得全分，答錯、未答或劃記多於一個選項得 0 分，不倒扣。",
    "多選題：每題 5 個選項、5 分，至少一個正確，各選項獨立判定。全對 5 分、錯 1 個 3 分、錯 2 個 1 分、錯 3 個以上 0 分；完全不作答 0 分。",
    "選填題：每題可能有好幾格，所有格子全部答對才給分，答錯不倒扣。注意題末的格式要求（例如「化為最簡分數」）。",
    "混合題：第 18 題單選 3 分；第 19、20 題非選擇題要寫出推理或計算過程。過程清楚且答案正確才滿分；過程正確但沒算出答案，依概念完整性給部分分；只寫答案、推論錯誤或用了題目沒給的數據都不給分。本站非選擇題請對照評分原則自評。",
    "試卷末附參考公式（等差級數和、正弦定理、餘弦定理、一維與二維數據統計量、迴歸直線等），不必死背公式，但要會用。"
  ],

  scale: [
    { g: 15, min: 87.00 },
    { g: 14, min: 80.78 },
    { g: 13, min: 74.57 },
    { g: 12, min: 68.35 },
    { g: 11, min: 62.14 },
    { g: 10, min: 55.93 },
    { g: 9, min: 49.71 },
    { g: 8, min: 43.50 },
    { g: 7, min: 37.28 },
    { g: 6, min: 31.07 },
    { g: 5, min: 24.86 },
    { g: 4, min: 18.64 },
    { g: 3, min: 12.43 },
    { g: 2, min: 6.21 },
    { g: 1, min: 0 }
  ],
  scaleNote: "依大考中心 115 學年度數學 B 原得總分與級分對照表（級距 6.214，原始分數大於下限才到該級分）；每年級距都會變，僅供參考。",

  trends: [
    { title: "數 B 專屬單元幾乎年年考", body: "單點透視（114 第 7 題、115 第 17 題）、圓錐截痕（115 第 11 題燈罩）、球面經緯線（114 第 11 題）連續出現。這些單元數 A 不考，是數 B 考生最該穩拿的分數（試題判讀，補教林名揚，聯合報）。" },
    { title: "情境長、計算少，讀懂題目就贏一半", body: "大考中心表示 115 數 B「理解比會算更重要」；題目常用經緯線、星軌、彩券、福袋等生活情境包裝。但讀不懂題就下不了筆，115 五標全降 1 級分、頂標 11 級為 5 年最低（三立新聞、中央社）。" },
    { title: "成長與週期模型是混合題常客", body: "114 混合題用紫外線指數（指數模型）加日照時數（正弦函數）。指數、對數、sin 週期現象的「建模＋解讀」一定要練（依 114 試卷題幹判讀；補教歸納見聯合報 115 試題分析）。" },
    { title: "機率統計比重高：列聯表、條件機率、迴歸", body: "補教歸納數 B 常考排列組合、機率與統計（含列聯表、條件機率），數據判讀常和情境結合（聯合報 2026 試題分析）。" },
    { title: "高一內容占五成以上", body: "115 數 B 冊別配分約為第 1 冊 29 分、第 2 冊 25 分、第 3B 冊 21 分、第 4B 冊 25 分，高一約 54%；易題占分近五成（南崁高中試題分析，數值待核對）。基本題不能失分。" },
    { title: "難度兩年一變，別被單一年嚇到", body: "114 考生普遍覺得比 113 簡單，115 又轉難；115 數 B 選考人數為近 3 年最多、到考約 9.75 萬人（1111 人力銀行、中央社、simplelearn 整理）。準備時以「穩定拿下易中題」為主。" }
  ],

  blueprint: [
    { topic: "數與式・指數對數", count: 2 },
    { topic: "多項式", count: 1 },
    { topic: "直線與圓", count: 1 },
    { topic: "數列級數", count: 1 },
    { topic: "排列組合", count: 1 },
    { topic: "機率與列聯表", count: 2 },
    { topic: "數據分析", count: 4 },
    { topic: "三角比", count: 1 },
    { topic: "正弦函數與週期", count: 1 },
    { topic: "平面向量", count: 1 },
    { topic: "矩陣資料表", count: 1 },
    { topic: "空間・經緯線・展開圖", count: 2 },
    { topic: "圓錐截痕・透視", count: 2 }
  ],

  sources: [
    { title: "大考中心：115 學測數學 B 試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054533256912682493/04-115%e5%ad%b8%e6%b8%ac%e6%95%b8%e5%ad%b8b%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心：115 學測數學 B 非選擇題參考答案與評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054335782082987960/115%e5%ad%b8%e6%b8%ac%e6%95%b8%e5%ad%b8b%e8%80%83%e7%a7%91%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心：114 學測數學 B 試題", url: "https://www.ceec.edu.tw/files/file_pool/1/0p056503860912551449/04-114%e5%ad%b8%e6%b8%ac%e6%95%b8%e5%ad%b8b%e8%a9%a6%e9%a1%8c.pdf" },
    { title: "大考中心：115 原得總分與級分對照表", url: "https://www.ceec.edu.tw/files/file_pool/1/0Q110276782066834903/21_%E5%8E%9F%E5%BE%97%E7%B8%BD%E5%88%86%E8%88%87%E7%B4%9A%E5%88%86%E5%B0%8D%E7%85%A7%E8%A1%A8115.xls" },
    { title: "大考中心：116 學年度考試簡章", url: "https://www.ceec.edu.tw/files/file_pool/1/0q215601929252011195/116%E5%AD%B8%E5%B9%B4%E5%BA%A6%E7%B0%A1%E7%AB%A0.pdf" },
    { title: "選才電子報第 301 期：數學考科考試說明（數 A、數 B）", url: "https://www.ceec.edu.tw/xcepaper/cont?xsmsid=0J066588036013658199&qperoid=0J253359386566821653&sid=0J280482670788578689" },
    { title: "國教院課程手冊：必修數 A、B 課程差異對照表（學校轉載）", url: "https://www.hlgs.hlc.edu.tw/wp-content/uploads/sites/74/2021/09/108課綱-必修數A、B與選修數甲、乙課程差異對照表.pdf" },
    { title: "聯合報：116 學年大學數學考科參採系組統計", url: "https://udn.com/news/story/6925/8707757" },
    { title: "聯合報：115 學測數學試題分析（常考單元）", url: "https://udn.com/news/story/6925/9246970" },
    { title: "中央社：115 學測五標公布", url: "https://www.cna.com.tw/news/ahel/202602250037.aspx" },
    { title: "大學問：數學 A、數學 B 怎麼選", url: "https://unews.com.tw/News/Info/3563" }
  ],

  notes: [
    {
      topic: "正弦函數與週期現象",
      hook: "摩天輪、潮汐、日照時數，凡是「轉一圈又回來」的東西，數 B 都想用 sin 抓起來。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='摩天輪高度 h=50+40 sin(πt/10) 的圖形，週期 20 分鐘'><rect x='53.3' y='54' width='93.4' height='126' fill='var(--redsoft)'/><line x1='30' y1='180' x2='325' y2='180' stroke='var(--ink)' stroke-width='1.5'/><line x1='30' y1='8' x2='30' y2='180' stroke='var(--ink)' stroke-width='1.5'/><line x1='30' y1='90' x2='315' y2='90' stroke='var(--mute)' stroke-dasharray='5 4'/><line x1='30' y1='18' x2='315' y2='18' stroke='var(--line)' stroke-dasharray='2 3'/><line x1='30' y1='162' x2='315' y2='162' stroke='var(--line)' stroke-dasharray='2 3'/><line x1='30' y1='54' x2='315' y2='54' stroke='var(--red)' stroke-dasharray='4 3'/><path d='M30,90 L35.6,81 L41.2,72.1 L46.8,63.5 L52.4,55.3 L58,47.7 L63.6,40.7 L69.2,34.5 L74.8,29.2 L80.4,24.9 L86,21.5 L91.6,19.3 L97.2,18.1 L102.8,18.1 L108.4,19.3 L114,21.5 L119.6,24.9 L125.2,29.2 L130.8,34.5 L136.4,40.7 L142,47.7 L147.6,55.3 L153.2,63.5 L158.8,72.1 L164.4,81 L170,90 L175.6,99 L181.2,107.9 L186.8,116.5 L192.4,124.7 L198,132.3 L203.6,139.3 L209.2,145.5 L214.8,150.8 L220.4,155.1 L226,158.5 L231.6,160.7 L237.2,161.9 L242.8,161.9 L248.4,160.7 L254,158.5 L259.6,155.1 L265.2,150.8 L270.8,145.5 L276.4,139.3 L282,132.3 L287.6,124.7 L293.2,116.5 L298.8,107.9 L304.4,99 L310,90' fill='none' stroke='var(--blue)' stroke-width='2.5'/><line x1='100' y1='90' x2='100' y2='18' stroke='var(--green)' stroke-width='2'/><text x='104' y='78' font-size='12' fill='var(--green)'>振幅 40</text><text x='5' y='94' font-size='11' fill='var(--mute)'>50</text><text x='5' y='22' font-size='11' fill='var(--mute)'>90</text><text x='5' y='166' font-size='11' fill='var(--mute)'>10</text><text x='5' y='58' font-size='11' fill='var(--red)'>70</text><text x='53' y='194' font-size='11' fill='var(--red)' text-anchor='middle'>5/3</text><text x='147' y='194' font-size='11' fill='var(--red)' text-anchor='middle'>25/3</text><text x='310' y='194' font-size='11' fill='var(--mute)' text-anchor='middle'>20 分</text><text x='185' y='40' font-size='12' fill='var(--blue)'>h = 50 + 40 sin(πt/10)</text></svg>",
      figcap: "直徑 80 m、中心高 50 m、20 分鐘轉一圈；紅色區是高度不低於 70 m 的時段（5/3 到 25/3 分鐘）。",
      points: [
        "y = a sin(bx) + c：<b>振幅 |a|</b>、<b>週期 2π/|b|</b>、<b>中線 y = c</b>，最大值 c + |a|、最小值 c − |a|。",
        "看圖反推：最高減最低再除以 2 是振幅；最高加最低再除以 2 是中線；相鄰兩個最高點的距離是週期。",
        "解「高度 ≥ 某值」：先化成 sin θ ≥ k，在一個週期內找出 θ 的範圍，再換回時間。",
        "數 B 只考 sin 的圖形；cos、tan 的圖形與疊合是數 A 的事。"
      ],
      mnemonic: "振幅看上下，週期看左右，中線站中間。",
      trap: "週期是 2π/b 不是 b；題目給「每 20 分鐘轉一圈」時，b = 2π/20 = π/10，不要寫成 20。",
      joke: "sin 函數就像社團幹部的情緒：週期性高漲、週期性崩潰，但平均值永遠是中線。"
    },
    {
      topic: "圓錐截痕",
      hook: "同一個甜筒，切法不同就切出四種曲線。重點不是刀工，是刀子和軸的夾角。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='四個雙圓錐側視圖，分別被平面截出圓、橢圓、拋物線、雙曲線'><g stroke='var(--ink)' stroke-width='1.3'><line x1='4.6' y1='30' x2='85.4' y2='170'/><line x1='85.4' y1='30' x2='4.6' y2='170'/><line x1='87.6' y1='30' x2='168.4' y2='170'/><line x1='168.4' y1='30' x2='87.6' y2='170'/><line x1='171.6' y1='30' x2='252.4' y2='170'/><line x1='252.4' y1='30' x2='171.6' y2='170'/><line x1='254.6' y1='30' x2='335.4' y2='170'/><line x1='335.4' y1='30' x2='254.6' y2='170'/></g><g stroke='var(--mute)' stroke-dasharray='3 3'><line x1='45' y1='25' x2='45' y2='175'/><line x1='128' y1='25' x2='128' y2='175'/><line x1='212' y1='25' x2='212' y2='175'/><line x1='295' y1='25' x2='295' y2='175'/></g><g stroke='var(--red)' stroke-width='2.5'><line x1='15' y1='140' x2='75' y2='140'/><line x1='96' y1='125.1' x2='164' y2='156.8'/><line x1='243.5' y1='100' x2='203.1' y2='170'/><line x1='310' y1='30' x2='310' y2='170'/></g><g font-size='13' text-anchor='middle' font-weight='700'><text x='45' y='192' fill='var(--blue)'>圓</text><text x='128' y='192' fill='var(--green)'>橢圓</text><text x='212' y='192' fill='var(--purple)'>拋物線</text><text x='295' y='192' fill='var(--red)'>雙曲線</text></g><text x='45' y='16' font-size='11' fill='var(--mute)' text-anchor='middle'>垂直軸</text><text x='128' y='16' font-size='11' fill='var(--mute)' text-anchor='middle'>斜一點</text><text x='212' y='16' font-size='11' fill='var(--mute)' text-anchor='middle'>平行母線</text><text x='295' y='16' font-size='11' fill='var(--mute)' text-anchor='middle'>切到上下兩錐</text></svg>",
      figcap: "側視圖：交叉的兩條線是母線，虛線是軸，紅線是截面。截面與軸的夾角由 90° 逐漸變小，曲線由圓變橢圓、拋物線、雙曲線。",
      points: [
        "設圓錐半頂角為 α（母線與軸的夾角），截面與軸的夾角為 β（截面不過頂點）。",
        "β = 90°：<b>圓</b>；α < β < 90°：<b>橢圓</b>；β = α（截面平行某條母線）：<b>拋物線</b>；β < α：<b>雙曲線</b>（雙圓錐會切到兩支）。",
        "只有單一圓錐（例如手電筒的光錐、燈罩光）時，雙曲線只會出現<b>一支</b>。",
        "截面通過頂點時會退化成一點、一直線或兩相交直線。"
      ],
      mnemonic: "越斜越開：圓、橢、拋、雙。",
      trap: "比較的是「截面和軸」的夾角，不是截面和地面的夾角；地面水平而光錐軸傾斜時要自己換算。",
      joke: "甜筒切壞了別哭，你只是從橢圓切成了雙曲線，數學上叫做升級。"
    },
    {
      topic: "單點透視與平面比例",
      hook: "畫鐵軌時兩條平行線竟然在遠方相交？不是畫家喝醉，是單點透視。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='單點透視：道路兩側邊線交於消失點，同高的樹越遠越矮'><line x1='10' y1='60' x2='330' y2='60' stroke='var(--mute)' stroke-dasharray='6 4'/><text x='326' y='54' font-size='11' fill='var(--mute)' text-anchor='end'>地平線（視線高度）</text><polygon points='60,190 280,190 170,60' fill='var(--yellowsoft)'/><line x1='60' y1='190' x2='170' y2='60' stroke='var(--ink)' stroke-width='1.8'/><line x1='280' y1='190' x2='170' y2='60' stroke='var(--ink)' stroke-width='1.8'/><circle cx='170' cy='60' r='4' fill='var(--red)'/><text x='170' y='48' font-size='12' fill='var(--red)' text-anchor='middle' font-weight='700'>消失點 V</text><line x1='60' y1='110' x2='170' y2='60' stroke='var(--green)' stroke-dasharray='4 3'/><g stroke='var(--green)' stroke-width='4' stroke-linecap='round'><line x1='60' y1='190' x2='60' y2='110'/><line x1='104' y1='138' x2='104' y2='90'/><line x1='131.5' y1='105.5' x2='131.5' y2='77.5'/></g><text x='52' y='152' font-size='12' fill='var(--green)' text-anchor='end'>80</text><text x='98' y='118' font-size='12' fill='var(--green)' text-anchor='end'>48</text><text x='126' y='101' font-size='12' fill='var(--green)' text-anchor='end'>28</text><text x='336' y='82' font-size='12' fill='var(--ink)' text-anchor='end'>樹高 ∝ 到地平線的距離</text><text x='336' y='101' font-size='12' fill='var(--mute)' text-anchor='end'>80 : 48 : 28</text><text x='336' y='118' font-size='12' fill='var(--mute)' text-anchor='end'>= 130 : 78 : 45.5</text></svg>",
      figcap: "三棵一樣高的樹：樹根到地平線的距離是 130、78、45.5，畫面上的樹高 80、48、28 與之成正比。",
      points: [
        "<b>和畫面垂直</b>（往遠方延伸）的平行線，在畫面上都交於同一個<b>消失點</b>，消失點在地平線（視線高度）上。",
        "和畫面平行的線（例如枕木、窗台）在畫面上仍然平行，只是越遠越短。",
        "同樣高的物體排成一列，頂點連線也會通過消失點；所以畫面高度和「底部到地平線的距離」成正比。",
        "解題工具就是相似三角形與直線方程式：先求兩條線的交點（消失點），再用比例。"
      ],
      mnemonic: "往遠方的線，都去 V 報到。",
      trap: "近大遠小是「反比」不是「線性」：畫面上的高度和真實距離成反比（距離變 2 倍，高度變一半），不是每遠一段就少同樣的高度，所以等間距的樹在畫面上會越來越擠。",
      joke: "消失點是全畫面最有存在感的點，偏偏名字叫「消失」，跟期末考前的你一樣。"
    },
    {
      topic: "球面上的經線與緯線",
      hook: "地球不是平的，所以同一條緯線上走一圈，在赤道和在北極圈附近差很多。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='球面上北緯 60 度的緯線圈，半徑為 R cos 60 度'><circle cx='110' cy='100' r='80' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><ellipse cx='110' cy='100' rx='80' ry='16' fill='none' stroke='var(--ink)' stroke-dasharray='4 3'/><ellipse cx='110' cy='30.7' rx='40' ry='8' fill='none' stroke='var(--red)' stroke-width='2'/><line x1='110' y1='20' x2='110' y2='100' stroke='var(--mute)'/><line x1='110' y1='100' x2='190' y2='100' stroke='var(--ink)' stroke-width='1.5'/><line x1='110' y1='100' x2='150' y2='30.7' stroke='var(--ink)' stroke-width='1.5'/><line x1='110' y1='30.7' x2='150' y2='30.7' stroke='var(--red)' stroke-width='2.5'/><path d='M135,100 A25,25 0 0 0 122.5,78.3' fill='none' stroke='var(--green)' stroke-width='1.5'/><text x='141' y='81' font-size='12' fill='var(--green)'>60°</text><text x='136' y='111.5' font-size='11' fill='var(--ink)'>R</text><text x='141' y='64' font-size='12' fill='var(--ink)'>R</text><text x='156' y='22' font-size='11' fill='var(--red)'>R cos60°</text><circle cx='110' cy='20' r='3' fill='var(--ink)'/><text x='104' y='14' font-size='11' fill='var(--ink)' text-anchor='end'>北極</text><text x='196' y='104' font-size='11' fill='var(--mute)'>赤道</text><text x='210' y='44' font-size='12' fill='var(--ink)'>緯線圈半徑 = R cos φ</text><text x='210' y='70' font-size='12' fill='var(--ink)'>沿緯線走：</text><text x='210' y='88' font-size='11' fill='var(--red)'>(Δ經度/360°)·2πR cos φ</text><text x='210' y='126' font-size='12' fill='var(--ink)'>沿經線走：</text><text x='210' y='144' font-size='11' fill='var(--blue)'>(Δ緯度/360°)·2πR</text></svg>",
      figcap: "北緯 φ 的緯線圈半徑是 R cos φ；經線都是大圓，半徑永遠是 R。",
      points: [
        "<b>經線</b>：連接南北極的半個大圓，半徑都是地球半徑 R。",
        "<b>緯線</b>：與赤道平行的圓，北緯 φ 的緯線圈半徑 = <b>R cos φ</b>；只有赤道是大圓。",
        "同一緯線上兩地經度差 Δλ：沿緯線距離 = (Δλ/360°) × 2πR cos φ。",
        "同一經線上兩地緯度差 Δφ：沿經線距離 = (Δφ/360°) × 2πR。經度相差 180° 的兩地，可以經過極點走經線。"
      ],
      mnemonic: "經線大圓不變心，緯線越靠近極點越縮水。",
      trap: "沿緯線走通常<b>不是</b>最短路徑（赤道除外），經過極點的經線可能更近；選項常拿這點設陷阱。",
      joke: "北緯 60 度的緯線圈只有赤道的一半長，在那邊繞地球一圈，運動量直接打五折。"
    },
    {
      topic: "長方體展開圖與最短路徑",
      hook: "螞蟻不會穿牆，但牠會「攤平」牆。把盒子展開，曲折路徑就變成一條直線。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='長 4 寬 3 高 2 的長方體展開兩個面，對角線長根號 41'><rect x='30' y='25' width='120' height='90' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><rect x='30' y='115' width='120' height='60' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><line x1='30' y1='175' x2='150' y2='25' stroke='var(--red)' stroke-width='2.5'/><circle cx='30' cy='175' r='4' fill='var(--red)'/><circle cx='150' cy='25' r='4' fill='var(--red)'/><text x='22' y='190' font-size='12' fill='var(--red)' font-weight='700'>A</text><text x='155' y='22' font-size='12' fill='var(--red)' font-weight='700'>G</text><text x='90' y='192' font-size='12' fill='var(--ink)' text-anchor='middle'>長 4</text><text x='146' y='166' font-size='12' fill='var(--blue)' text-anchor='end'>高 2（正面）</text><text x='37' y='45' font-size='12' fill='var(--green)'>寬 3（頂面）</text><text x='172' y='46' font-size='12' fill='var(--ink)' font-weight='700'>三種攤法比一比</text><text y='71' font-size='12' fill='var(--red)'><tspan x='179.4'>4² + (3 + 2)²</tspan><tspan x='245.6'>=</tspan><tspan x='262.4'>41</tspan><tspan x='279.8'>最短</tspan></text><path d='M172.5,67.4 l1.6,-0.8 L176,71.7 L178.7,59 H242.2' fill='none' stroke='var(--red)' stroke-width='1.2' stroke-linejoin='round'/><path d='M255.4,67.4 l1.6,-0.8 L258.9,71.7 L261.7,60.2 H276.4' fill='none' stroke='var(--red)' stroke-width='1.2' stroke-linejoin='round'/><text y='96' font-size='12' fill='var(--ink)'><tspan x='179.4'>3² + (4 + 2)²</tspan><tspan x='245.6'>=</tspan><tspan x='262.4'>45</tspan></text><path d='M172.5,92.4 l1.6,-0.8 L176,96.7 L178.7,84 H242.2' fill='none' stroke='var(--ink)' stroke-width='1.2' stroke-linejoin='round'/><path d='M255.4,92.4 l1.6,-0.8 L258.9,96.7 L261.7,85.2 H276.4' fill='none' stroke='var(--ink)' stroke-width='1.2' stroke-linejoin='round'/><text y='121' font-size='12' fill='var(--ink)'><tspan x='179.4'>2² + (4 + 3)²</tspan><tspan x='245.6'>=</tspan><tspan x='262.4'>53</tspan></text><path d='M172.5,117.4 l1.6,-0.8 L176,121.7 L178.7,109 H242.2' fill='none' stroke='var(--ink)' stroke-width='1.2' stroke-linejoin='round'/><path d='M255.4,117.4 l1.6,-0.8 L258.9,121.7 L261.7,110.2 H276.4' fill='none' stroke='var(--ink)' stroke-width='1.2' stroke-linejoin='round'/><text x='172' y='148' font-size='11' fill='var(--mute)'>最長邊單獨放，</text><text x='172' y='165' font-size='11' fill='var(--mute)'>另兩邊相加，路最短</text></svg>",
      figcap: "長 4、寬 3、高 2 的盒子，把正面和頂面攤成一個 4 × 5 的長方形，A 到 G 的直線長 √41。",
      points: [
        "表面最短路徑：把路徑經過的面<b>展開成平面</b>，兩點連直線。",
        "長方體 a、b、c 從一頂點到對角頂點：三種展開長度是 √(a² + (b + c)²)、√(b² + (a + c)²)、√(c² + (a + b)²)。",
        "三者中最短的是「<b>最長邊單獨，另兩邊相加</b>」那一種。",
        "起點或終點不在頂點時，要把所有可能經過的面組合都畫出來比較。"
      ],
      mnemonic: "攤平再拉直，大邊自己站。",
      trap: "只算一種展開就交卷最危險；三種長度都要算，還要確認直線真的落在展開圖的面上。",
      joke: "螞蟻的人生哲學：遇到轉角不要轉彎，把世界攤平就好。"
    },
    {
      topic: "連續複利與 e",
      hook: "銀行說每天幫你複利，聽起來很賺；其實再怎麼切，本利和都被 e 這個天花板擋住。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='(1+1/n)^n 隨 n 增加遞增並逼近 e 約 2.718'><line x1='30' y1='180' x2='320' y2='180' stroke='var(--ink)' stroke-width='1.5'/><line x1='30' y1='20' x2='30' y2='180' stroke='var(--ink)' stroke-width='1.5'/><line x1='30' y1='36.3' x2='320' y2='36.3' stroke='var(--red)' stroke-dasharray='6 4' stroke-width='1.5'/><text x='316' y='30' font-size='12' fill='var(--red)' text-anchor='end'>e ≈ 2.718</text><line x1='26' y1='80' x2='34' y2='80' stroke='var(--ink)'/><text x='22' y='84' font-size='11' fill='var(--mute)' text-anchor='end'>2.5</text><text x='22' y='184' font-size='11' fill='var(--mute)' text-anchor='end'>2</text><g fill='var(--blue)'><circle cx='52' cy='180' r='4'/><circle cx='74' cy='130' r='4'/><circle cx='96' cy='105.9' r='4'/><circle cx='118' cy='91.7' r='4'/><circle cx='140' cy='82.3' r='4'/><circle cx='162' cy='75.7' r='4'/><circle cx='206' cy='66.8' r='4'/><circle cx='250' cy='61.3' r='4'/><circle cx='294' cy='57.4' r='4'/></g><g font-size='11' fill='var(--mute)' text-anchor='middle'><text x='52' y='196'>1</text><text x='74' y='196'>2</text><text x='96' y='196'>3</text><text x='118' y='196'>4</text><text x='162' y='196'>6</text><text x='206' y='196'>8</text><text x='250' y='196'>10</text><text x='294' y='196'>12</text></g><text x='60' y='124' font-size='11' fill='var(--blue)'>2.25</text><text x='280' y='76' font-size='11' fill='var(--blue)'>2.613</text><text y='150' font-size='13' fill='var(--ink)'><tspan x='120'>(1 + 1/n)</tspan><tspan x='169.3' dy='-4.7' font-size='9.8'>n</tspan><tspan x='175.2' dy='4.7'>，n = 一年複利次數</tspan></text></svg>",
      figcap: "年利率 100% 時，一年複利 n 次的本利和倍數 (1 + 1/n)ⁿ 一路增加，但永遠追不上 e。",
      points: [
        "年利率 r、一年複利 n 次、t 年：本利和 = P(1 + r/n)<sup>nt</sup>；n 越大越多，但有上限。",
        "<b>連續複利</b>：本利和 = P·e<sup>rt</sup>，e ≈ 2.718；(1 + r/n)<sup>n</sup> 遞增且小於 e<sup>r</sup>。",
        "<b>自然對數</b> ln x = log<sub>e</sub> x：e<sup>rt</sup> = 2 ⇔ t = ln2 / r（ln2 ≈ 0.693）。",
        "倍增時間固定：若 10 年變 2 倍，20 年就 4 倍、30 年 8 倍。"
      ],
      mnemonic: "切得再碎，也碎不過 e。",
      trap: "連續複利是 Pe<sup>rt</sup>，不是 P(1 + e)<sup>rt</sup>，也不是 P·e·rt；利率要用小數（5% 寫 0.05）。",
      joke: "e 就像你的零用錢上限：爸媽怎麼分次給，總額都不會超過那個數。"
    },
    {
      topic: "指數與對數",
      hook: "對數是指數的「反向操作」：指數問「乘幾次變多大」，對數問「要乘幾次」。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='y=2^x 與 y=log2 x 對稱於 y=x'><line x1='60' y1='120' x2='330' y2='120' stroke='var(--ink)' stroke-width='1.3'/><line x1='150' y1='5' x2='150' y2='195' stroke='var(--ink)' stroke-width='1.3'/><line x1='80' y1='190' x2='265' y2='5' stroke='var(--mute)' stroke-dasharray='5 4'/><path d='M75,116.9 L80,116.4 L85,115.9 L90,115.3 L95,114.6 L100,113.8 L105,112.8 L110,111.8 L115,110.5 L120,109.1 L125,107.5 L130,105.6 L135,103.5 L140,101.1 L145,98.2 L150,95 L155,91.3 L160,87 L165,82.1 L170,76.5 L175,70 L180,62.6 L185,54 L190,44.2 L195,32.9 L200,20 L205,5.1' fill='none' stroke='var(--blue)' stroke-width='2.5'/><path d='M153.1,195 L153.6,190 L154.1,185 L154.7,180 L155.4,175 L156.2,170 L157.2,165 L158.2,160 L159.5,155 L160.9,150 L162.5,145 L164.4,140 L166.5,135 L168.9,130 L171.8,125 L175,120 L178.7,115 L183,110 L187.9,105 L193.5,100 L200,95 L207.4,90 L216,85 L225.8,80 L237.1,75 L250,70 L264.9,65' fill='none' stroke='var(--green)' stroke-width='2.5'/><circle cx='150' cy='95' r='3.5' fill='var(--blue)'/><circle cx='175' cy='70' r='3.5' fill='var(--blue)'/><circle cx='175' cy='120' r='3.5' fill='var(--green)'/><circle cx='200' cy='95' r='3.5' fill='var(--green)'/><text x='144' y='92' font-size='11' fill='var(--blue)' text-anchor='end'>(0,1)</text><text x='176' y='59' font-size='11' fill='var(--blue)' text-anchor='end'>(1,2)</text><text x='178' y='136' font-size='11' fill='var(--green)'>(1,0)</text><text x='204' y='108' font-size='11' fill='var(--green)'>(2,1)</text><text y='22' font-size='12' fill='var(--blue)'><tspan x='208'>y = 2</tspan><tspan x='233' dy='-4.3' font-size='9'>x</tspan></text><text x='270' y='60' font-size='12' fill='var(--green)'>y = log₂x</text><text x='254' y='34' font-size='12' fill='var(--mute)'>y = x</text></svg>",
      figcap: "y = 2ˣ 與 y = log₂x 對稱於 y = x：一個過 (0,1)，一個過 (1,0)。",
      points: [
        "a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup>，(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>，a<sup>−n</sup> = 1/a<sup>n</sup>。",
        "log(MN) = logM + logN，log(M/N) = logM − logN，log(M<sup>k</sup>) = k logM。",
        "<b>位數</b>：若 logN = k + 0.xxx（k 為整數、N > 1），N 是 <b>k + 1 位數</b>。log2 ≈ 0.3010、log3 ≈ 0.4771。",
        "比例成長／衰退：每期乘 r，n 期後乘 r<sup>n</sup>；求「幾期後超過」取對數。"
      ],
      mnemonic: "首數加一就是位數。",
      trap: "log(M + N) ≠ logM + logN；2<sup>30</sup> 的 log 值是 9.03，是 10 位數，不是 9 位數。",
      joke: "一則八卦每人轉給 2 個朋友，轉 30 輪就超過 10 億則，這就是為什麼你的祕密活不過一節下課。"
    },
    {
      topic: "等差與等比",
      hook: "等差是每天多存 10 元的乖孩子，等比是每天翻倍的投機客。短期看不出差別，長期差很大。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='等差數列 3,5,7,9,11 與等比數列 1,2,4,8,16 長條比較'><line x1='20' y1='170' x2='320' y2='170' stroke='var(--ink)' stroke-width='1.3'/><g fill='var(--bluesoft)' stroke='var(--blue)'><rect x='30' y='146' width='18' height='24'/><rect x='55' y='130' width='18' height='40'/><rect x='80' y='114' width='18' height='56'/><rect x='105' y='98' width='18' height='72'/><rect x='130' y='82' width='18' height='88'/></g><g fill='var(--redsoft)' stroke='var(--red)'><rect x='190' y='162' width='18' height='8'/><rect x='215' y='154' width='18' height='16'/><rect x='240' y='138' width='18' height='32'/><rect x='265' y='106' width='18' height='64'/><rect x='290' y='42' width='18' height='128'/></g><g font-size='11' text-anchor='middle' fill='var(--ink)'><text x='39' y='141'>3</text><text x='64' y='125'>5</text><text x='89' y='109'>7</text><text x='114' y='93'>9</text><text x='139' y='77'>11</text><text x='199' y='157'>1</text><text x='224' y='149'>2</text><text x='249' y='133'>4</text><text x='274' y='101'>8</text><text x='299' y='37'>16</text></g><text x='89' y='190' font-size='12' fill='var(--blue)' text-anchor='middle'>等差：每次 +2</text><text x='249' y='190' font-size='12' fill='var(--red)' text-anchor='middle'>等比：每次 ×2</text><text y='30' font-size='12' fill='var(--ink)'><tspan x='30'>S = n(a</tspan><tspan x='67.3' dy='2.6' font-size='9'>1</tspan><tspan x='75' dy='-2.6'>+ a</tspan><tspan x='91.1' dy='2.6' font-size='9'>n</tspan><tspan x='96.6' dy='-2.6'>)/2</tspan></text><text y='52' font-size='12' fill='var(--ink)'><tspan x='30'>S = a</tspan><tspan x='56' dy='2.6' font-size='9'>1</tspan><tspan x='61' dy='-2.6'>(1 − r</tspan><tspan x='88.4' dy='-4.3' font-size='9'>n</tspan><tspan x='93.9' dy='4.3'>)/(1 − r)</tspan></text></svg>",
      figcap: "等差一階一階往上爬，等比一開始很慢，後面像火箭。",
      points: [
        "等差：a<sub>n</sub> = a<sub>1</sub> + (n − 1)d，S<sub>n</sub> = n(a<sub>1</sub> + a<sub>n</sub>)/2。",
        "等比：a<sub>n</sub> = a<sub>1</sub>r<sup>n−1</sup>，S<sub>n</sub> = a<sub>1</sub>(1 − r<sup>n</sup>)/(1 − r)（r ≠ 1）。",
        "遞迴 a<sub>n</sub> = r·a<sub>n−1</sub> + k（例如每 12 小時代謝一半再補藥）：先算前幾項找規律，常會變成等比級數。",
        "Σ 符號：Σ<sub>k=1</sub><sup>n</sup> k = n(n + 1)/2，Σ k<sup>2</sup> = n(n + 1)(2n + 1)/6。"
      ],
      mnemonic: "差是加，比是乘；首加末，乘項數除以二。",
      trap: "等比級數的項數 n 和指數 n − 1 常搞混；先寫出前 3 項驗證公式。",
      joke: "每天進步 1% 和每天退步 1%，一年後差了大約 1500 倍；所以今天先把這張卡看完。"
    },
    {
      topic: "排列組合",
      hook: "排列在乎順序，組合不在乎。拍團體照是排列，選幹部名單是組合。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='綑綁法：相鄰的兩人綁成一包，先排 5 個單位再內部排列'><g fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'><rect x='20' y='40' width='40' height='40' rx='6'/><rect x='150' y='40' width='40' height='40' rx='6'/><rect x='200' y='40' width='40' height='40' rx='6'/><rect x='250' y='40' width='40' height='40' rx='6'/></g><rect x='65' y='35' width='80' height='50' rx='8' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2.5'/><rect x='70' y='40' width='32' height='40' rx='6' fill='var(--bluesoft)' stroke='var(--blue)'/><rect x='108' y='40' width='32' height='40' rx='6' fill='var(--bluesoft)' stroke='var(--blue)'/><text x='86' y='65' font-size='13' fill='var(--blue)' text-anchor='middle'>甲</text><text x='124' y='65' font-size='13' fill='var(--blue)' text-anchor='middle'>乙</text><g font-size='13' fill='var(--ink)' text-anchor='middle'><text x='40' y='65'>丙</text><text x='170' y='65'>丁</text><text x='220' y='65'>戊</text><text x='270' y='65'>己</text></g><text x='105' y='105' font-size='12' fill='var(--ink)' font-weight='700' text-anchor='middle'>綁成一包，包內 2! 種</text><text x='20' y='140' font-size='13' fill='var(--ink)'>相鄰：先綁再排 → 5! × 2!</text><text x='20' y='165' font-size='13' fill='var(--ink)'>不相鄰：先排別人，再插空隙</text><text x='20' y='190' font-size='13' fill='var(--red)'>「不可…」：全部 − 違規的</text></svg>",
      figcap: "6 人排一列、甲乙相鄰：把甲乙綁成一包，共 5 個單位排 5!，包內再排 2!，共 240 種。",
      points: [
        "乘法原理：分步驟相乘；加法原理：分情況相加（情況不能重疊）。",
        "n 個相異物排成一列 n!；取 k 個排列 P(n,k) = n!/(n − k)!；取 k 個組合 C(n,k) = n!/(k!(n − k)!)。",
        "<b>相鄰綑綁、不相鄰插空、有限制先排限制、「至少」用補集</b>。",
        "有相同物：n!/(p!q!…)；分組時組別無名要除以相同組數的階乘。"
      ],
      mnemonic: "相鄰綁，不鄰插，至少就用全減它。",
      trap: "綑綁後別忘了包內的排列數；同時有「相鄰」和「不在兩端」時，用「相鄰的總數 − 相鄰且違規的」最不容易漏。",
      joke: "排畢業照最難的不是數學，是確保每個人都站在自己覺得最上相的那一側。"
    },
    {
      topic: "條件機率與列聯表",
      hook: "「有運動的人中睡滿的比例」和「睡滿的人中有運動的比例」是兩回事，分母不一樣。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='列聯表，已知條件就是把分母縮到那一列'><rect x='20' y='60' width='300' height='40' fill='var(--yellowsoft)'/><g stroke='var(--ink)' stroke-width='1.2' fill='none'><rect x='20' y='20' width='300' height='120'/><line x1='20' y1='60' x2='320' y2='60'/><line x1='20' y1='100' x2='320' y2='100'/><line x1='100' y1='20' x2='100' y2='140'/><line x1='180' y1='20' x2='180' y2='140'/><line x1='260' y1='20' x2='260' y2='140'/></g><g font-size='13' text-anchor='middle' fill='var(--ink)'><text x='140' y='45'>B</text><text x='220' y='45'>非 B</text><text x='290' y='45'>合計</text><text x='60' y='85'>A</text><text x='60' y='125'>非 A</text><text x='220' y='85'>20</text><text x='140' y='125'>10</text><text x='220' y='125'>40</text><text x='290' y='125'>50</text></g><text x='140' y='85' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>30</text><text x='290' y='85' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='700'>50</text><text x='20' y='168' font-size='13' fill='var(--ink)'>P(B | A) = <tspan fill='var(--red)'>30</tspan> / <tspan fill='var(--blue)'>50</tspan> = 0.6　（只看 A 那一列）</text><text x='20' y='190' font-size='13' fill='var(--ink)'>P(A | B) = 30 / 40 = 0.75　（只看 B 那一行）</text></svg>",
      figcap: "已知 A 發生，就只看 A 那一列：分母變成 A 的合計 50。",
      points: [
        "P(B | A) = P(A ∩ B) / P(A)；列聯表上就是「交集格 ÷ 條件那一列或那一行的合計」。",
        "乘法公式：P(A ∩ B) = P(A)·P(B | A)。",
        "<b>獨立</b> ⇔ P(A ∩ B) = P(A)·P(B) ⇔ P(B | A) = P(B)；列聯表上就是各列的比例都一樣。",
        "貝氏定理：P(A | B) = P(A)P(B | A) / [P(A)P(B | A) + P(A′)P(B | A′)]，數 B 以兩事件為原則。",
        "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)，交集別加兩次。"
      ],
      mnemonic: "已知誰，誰當分母。",
      trap: "「互斥」和「獨立」不同：互斥是 P(A ∩ B) = 0；兩個機率都大於 0 的事件若互斥，一定不獨立。",
      joke: "已知你昨晚熬夜，今天上課打瞌睡的條件機率，大概就是 1。"
    },
    {
      topic: "標準差與迴歸直線",
      hook: "平均數告訴你大家在哪裡，標準差告訴你大家有多散，迴歸直線告訴你「大概會怎樣」。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='散布圖與最適直線，直線通過平均點'><line x1='30' y1='180' x2='320' y2='180' stroke='var(--ink)' stroke-width='1.3'/><line x1='30' y1='20' x2='30' y2='180' stroke='var(--ink)' stroke-width='1.3'/><line x1='40' y1='162.4' x2='290' y2='45.6' stroke='var(--red)' stroke-width='2'/><g fill='var(--blue)'><circle cx='60' cy='150' r='5'/><circle cx='100' cy='138' r='5'/><circle cx='140' cy='112' r='5'/><circle cx='180' cy='104' r='5'/><circle cx='220' cy='76' r='5'/><circle cx='260' cy='58' r='5'/></g><circle cx='160' cy='106.3' r='7' fill='none' stroke='var(--green)' stroke-width='2.5'/><text y='126' font-size='12' fill='var(--green)'><tspan x='168'>(</tspan><tspan x='172.1'>x</tspan><tspan x='178'>,</tspan><tspan x='184.1'>y</tspan><tspan x='190.3'>)</tspan></text><rect x='172.4' y='117.4' width='5.3' height='1' fill='var(--green)'/><rect x='184.4' y='117.4' width='5.5' height='1' fill='var(--green)'/><text y='30' font-size='12' fill='var(--red)'><tspan x='206.3'>y −</tspan><tspan x='224.5'>y</tspan><tspan x='233.5'>= r(σ</tspan><tspan x='258.8' dy='2.6' font-size='9'>y</tspan><tspan x='263.5' dy='-2.6'>/σ</tspan><tspan x='275.3' dy='2.6' font-size='9'>x</tspan><tspan x='279.8' dy='-2.6'>)(x −</tspan><tspan x='306'>x</tspan><tspan x='311.9'>)</tspan></text><rect x='224.9' y='21.4' width='5.5' height='1' fill='var(--red)'/><rect x='306.3' y='21.4' width='5.3' height='1' fill='var(--red)'/><text x='40' y='40' font-size='12' fill='var(--ink)'>r 接近 1：強正相關</text><text x='290' y='196' font-size='11' fill='var(--mute)'>x</text></svg>",
      figcap: "最適直線一定通過平均點 (x̄, ȳ)；斜率 = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²。",
      points: [
        "標準差 σ = √[Σ(x − x̄)²/n]；資料 y = ax + b：ȳ = ax̄ + b，σ<sub>y</sub> = |a|σ<sub>x</sub>（加減常數不影響標準差）。",
        "相關係數 r = Σ(x − x̄)(y − ȳ) / √[Σ(x − x̄)²·Σ(y − ȳ)²]，−1 ≤ r ≤ 1；做 y = ax + b（a > 0）的變換 r 不變，a < 0 時 r 變號。",
        "y 對 x 的迴歸直線：斜率 m = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² = r·σ<sub>y</sub>/σ<sub>x</sub>，且通過 (x̄, ȳ)。",
        "標準化：z = (x − x̄)/σ，表示比平均高幾個標準差。"
      ],
      mnemonic: "加減不動散，乘多少散多少；直線必過平均點。",
      trap: "r 接近 1 只代表「接近直線」，不代表斜率大，也不代表因果關係；全部點都在直線上才有 r = ±1。",
      joke: "老師把全班分數「開根號乘以十」，標準差變小了，大家的心情變好了，這就是統計學的溫柔。"
    },
    {
      topic: "直線與圓",
      hook: "直線和圓的關係只看一個數：圓心到直線的距離 d，跟半徑 r 比大小。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='圓心到直線距離與半徑比較：相割、相切、不相交'><circle cx='170' cy='100' r='60' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><circle cx='170' cy='100' r='3' fill='var(--ink)'/><text x='160' y='96' font-size='12' fill='var(--ink)' text-anchor='end'>O</text><line x1='172.4' y1='17.6' x2='282.4' y2='127.6' stroke='var(--green)' stroke-width='2'/><line x1='170' y1='100' x2='212.4' y2='57.6' stroke='var(--green)' stroke-dasharray='4 3'/><circle cx='212.4' cy='57.6' r='3.5' fill='var(--green)'/><line x1='90' y1='130' x2='250' y2='130' stroke='var(--red)' stroke-width='2'/><line x1='170' y1='100' x2='170' y2='130' stroke='var(--red)' stroke-dasharray='4 3'/><line x1='60' y1='182' x2='280' y2='182' stroke='var(--purple)' stroke-width='2'/><text x='250' y='144' font-size='12' fill='var(--red)'>d &lt; r 割線</text><text x='230' y='62' font-size='12' fill='var(--green)'>d = r 切線</text><text x='282' y='178' font-size='12' fill='var(--purple)'>d &gt; r</text><text y='30' font-size='12' fill='var(--ink)'><tspan x='20'>d = |ax₀+by₀+c| /</tspan><tspan x='121.2'>a²+b²</tspan></text><path d='M114.2,26.4 l1.6,-0.8 L117.7,30.7 L120.5,18 H152.6' fill='none' stroke='var(--ink)' stroke-width='1.2' stroke-linejoin='round'/><text x='20' y='50' font-size='12' fill='var(--mute)'>切線 ⊥ 半徑</text></svg>",
      figcap: "綠色切線與半徑垂直；紅線 d < r 交兩點；紫線 d > r 不相交。",
      points: [
        "圓 x² + y² + Dx + Ey + F = 0 配方得圓心 (−D/2, −E/2)、半徑 √(D² + E² − 4F)/2。",
        "點 (x<sub>0</sub>, y<sub>0</sub>) 到直線 ax + by + c = 0 的距離 d = |ax<sub>0</sub> + by<sub>0</sub> + c| / √(a² + b²)。",
        "d < r 相割、d = r 相切、d > r 不相交；弦長 = 2√(r² − d²)。",
        "過圓上一點的切線<b>垂直於該點的半徑</b>：切線斜率 × 半徑斜率 = −1。"
      ],
      mnemonic: "比距離，看半徑；切線半徑永垂直。",
      trap: "配方時常把圓心正負號弄反：x² − 6x 的圓心 x 坐標是 +3；直線式記得先移項成 ax + by + c = 0 再代公式。",
      joke: "切線和圓的關係就像點頭之交：只碰一下，而且角度永遠剛好 90 度。"
    },
    {
      topic: "平面向量",
      hook: "向量是有方向的箭頭；內積則是在問：「你朝我的方向出了多少力？」",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='向量 b 在向量 a 上的正射影'><line x1='40' y1='160' x2='292' y2='160' stroke='var(--blue)' stroke-width='2.5'/><polygon points='300,160 288,154 288,166' fill='var(--blue)'/><line x1='40' y1='160' x2='173' y2='65' stroke='var(--red)' stroke-width='2.5'/><polygon points='180,60 174.8,69.9 169,61.7' fill='var(--red)'/><line x1='180' y1='60' x2='180' y2='160' stroke='var(--mute)' stroke-dasharray='4 3'/><path d='M180,150 L170,150 L170,160' fill='none' stroke='var(--mute)'/><line x1='40' y1='172' x2='180' y2='172' stroke='var(--green)' stroke-width='4'/><path d='M80,160 A40,40 0 0 0 72.6,136.7' fill='none' stroke='var(--ink)'/><text x='86' y='148' font-size='13' fill='var(--ink)'>θ</text><text x='305' y='164' font-size='14' fill='var(--blue)' font-weight='700'>a</text><text x='110' y='96' font-size='14' fill='var(--red)' font-weight='700'>b</text><text x='110' y='190' font-size='12' fill='var(--green)' text-anchor='middle'>|b| cosθ（正射影長）</text><text x='200' y='40' font-size='12' fill='var(--ink)'>a·b = |a||b| cosθ</text><text x='200' y='60' font-size='12' fill='var(--ink)'>= x₁x₂ + y₁y₂</text></svg>",
      figcap: "b 在 a 上的正射影：從 b 的箭頭垂直落到 a 上；長度 |b|cosθ，向量 = (a·b/|a|²)a。",
      points: [
        "a = (x<sub>1</sub>, y<sub>1</sub>)、b = (x<sub>2</sub>, y<sub>2</sub>)：a·b = x<sub>1</sub>x<sub>2</sub> + y<sub>1</sub>y<sub>2</sub> = |a||b|cosθ。",
        "a·b > 0 夾角銳角、= 0 垂直、< 0 鈍角。",
        "b 在 a 上的正射影 = (a·b / |a|²) a。",
        "兩個不平行的平面向量可以線性組合出平面上<b>任何</b>向量；|a + b| = |a| + |b| 只在同方向時成立。"
      ],
      mnemonic: "內積同向正，垂直剛好零。",
      trap: "正射影是向量，正射影長才是數；別把 a·b/|a| 和 a·b/|a|² 搞混。",
      joke: "兩個人合力推車卻一個往東一個往北，內積是 0，誰的力都沒幫到對方的方向，車子只好斜斜地走，友情也是。"
    }
  ],

  passages: {
    p1: {
      title: "閱讀下文，回答第 18–20 題",
      html: "<p>某校園咖啡店店長想知道天氣熱不熱會不會影響冰咖啡的生意，記錄了 5 個營業日的當日最高氣溫 x（°C）與冰咖啡銷量 y（杯），如下表：</p><table><thead><tr><th>日期</th><th>週一</th><th>週二</th><th>週三</th><th>週四</th><th>週五</th></tr></thead><tbody><tr><td>最高氣溫 x（°C）</td><td>20</td><td>22</td><td>25</td><td>28</td><td>30</td></tr><tr><td>銷量 y（杯）</td><td>42</td><td>46</td><td>56</td><td>64</td><td>72</td></tr></tbody></table><p>（參考公式：y 對 x 的迴歸直線為 y − ȳ = m(x − x̄)，其中 m = Σ(x<sub>i</sub> − x̄)(y<sub>i</sub> − ȳ) / Σ(x<sub>i</sub> − x̄)²；相關係數 r = Σ(x<sub>i</sub> − x̄)(y<sub>i</sub> − ȳ) / √[Σ(x<sub>i</sub> − x̄)²·Σ(y<sub>i</sub> − ȳ)²]。）</p>"
    }
  },

  questions: [
    {
      section: "第壹部分、選擇（填）題（占 85 分）　一、單選題（占 35 分）",
      sectionNote: "第 1 題至第 7 題，每題 5 分。每題有 5 個選項，其中只有一個是正確或最適當的選項。各題答對者，得該題全部的分數；答錯、未作答或劃記多於一個選項者，該題以零分計算。",
      points: 5,
      topic: "數與式・指數對數",
      level: "易",
      stem: "某則網路謠言的傳播方式是：第 1 輪由 1 人傳給 2 人，之後每個剛收到的人都再各傳給 2 個從未收過的人。第 30 輪時剛收到謠言的人數為 2<sup>30</sup> 人。已知 log2 ≈ 0.3010，則 2<sup>30</sup> 是幾位數？",
      options: ["8 位數", "9 位數", "10 位數", "11 位數", "12 位數"],
      answer: 2,
      explain: "log 2<sup>30</sup> = 30 × 0.3010 = 9.03，首數為 9，所以 2<sup>30</sup> 是 9 + 1 = <b>10 位數</b>（實際上 2<sup>30</sup> = 1,073,741,824）。選 (B) 的人是把首數 9 直接當位數。"
    },
    {
      points: 5,
      topic: "正弦函數與週期",
      level: "中",
      stem: "某摩天輪直徑 80 公尺，中心離地 50 公尺，等速旋轉一圈需 20 分鐘。小芳在 t = 0 時所在車廂恰在與中心等高處且正在上升，t 分鐘後車廂離地高度為 h(t) = 50 + 40 sin(πt/10) 公尺。在第一圈（0 ≤ t ≤ 20）中，車廂離地高度<b>至少 70 公尺</b>的時間共有多少分鐘？",
      options: ["10/3 分鐘", "5 分鐘", "16/3 分鐘", "20/3 分鐘", "25/3 分鐘"],
      answer: 3,
      explain: "h(t) ≥ 70 ⇔ sin(πt/10) ≥ 1/2。在 0 ≤ πt/10 ≤ 2π 內，sin θ ≥ 1/2 ⇔ π/6 ≤ θ ≤ 5π/6，即 5/3 ≤ t ≤ 25/3，共 25/3 − 5/3 = <b>20/3 分鐘</b>（約 6 分 40 秒）。(E) 25/3 是結束時刻，不是時間長度。"
    },
    {
      points: 5,
      topic: "多項式",
      level: "易",
      stem: "設多項式 f(x) 除以 x − 1 的餘式為 3，除以 x − 2 的餘式為 5。則 f(x) 除以 (x − 1)(x − 2) 的餘式為下列哪一個？",
      options: ["x + 2", "2x − 1", "2x + 1", "3x", "5x − 2"],
      answer: 2,
      explain: "除式為二次，設餘式 ax + b。由餘式定理 f(1) = a + b = 3、f(2) = 2a + b = 5，得 a = 2、b = 1，餘式為 <b>2x + 1</b>。驗算其他選項：x + 2 在 x = 2 時為 4 ≠ 5；3x 在 x = 1 時為 3 但在 x = 2 時為 6 ≠ 5。"
    },
    {
      points: 5,
      topic: "圓錐截痕・透視",
      level: "中",
      stem: "手電筒射出的光可視為一個直圓錐（單一圓錐，不含頂點另一側），圓錐的半頂角（母線與軸的夾角）為 15°。將手電筒對著水平地面照射，光錐的軸與地面的夾角為 θ（0° < θ ≤ 90°），地面上被照亮區域的邊界為一條曲線。下列敘述何者正確？",
      fig: "<svg viewBox='0 40 340 150' width='340' role='img' aria-label='手電筒光錐斜照地面示意圖'><line x1='10' y1='170' x2='330' y2='170' stroke='var(--ink)' stroke-width='2'/><polygon points='70,70 286.6,170 140.6,170' fill='var(--yellowsoft)'/><line x1='70' y1='70' x2='286.6' y2='170' stroke='var(--yellow)' stroke-width='1.5'/><line x1='70' y1='70' x2='140.6' y2='170' stroke='var(--yellow)' stroke-width='1.5'/><line x1='70' y1='70' x2='190' y2='170' stroke='var(--ink)' stroke-dasharray='5 4'/><rect x='46' y='58' width='28' height='16' rx='3' fill='var(--mute)' transform='rotate(39.8 70 70)'/><path d='M160,170 A30,30 0 0 1 166.9,150.8' fill='none' stroke='var(--red)' stroke-width='1.5'/><text x='145' y='160' font-size='13' fill='var(--red)'>θ</text><path d='M110.9,88.9 A45,45 0 0 1 104.6,98.8' fill='none' stroke='var(--ink)'/><text x='163' y='133' text-anchor='middle' font-size='12' fill='var(--ink)'>15°</text><text x='200' y='186' font-size='11' fill='var(--mute)'>地面</text><text x='190' y='161' font-size='11' fill='var(--mute)'>光錐的軸</text></svg>",
      options: [
        "θ = 90° 時，邊界為橢圓（不是圓）",
        "θ = 60° 時，邊界為拋物線",
        "θ = 30° 時，邊界為雙曲線的一支",
        "θ = 15° 時，邊界為橢圓",
        "θ = 10° 時，邊界為雙曲線的一支"
      ],
      answer: 4,
      explain: "地面是截面，光錐的軸與截面夾角為 θ，半頂角 α = 15°。θ = 90° 為圓；15° < θ < 90° 為橢圓；θ = 15°（截面平行一條母線）為拋物線；θ < 15° 為雙曲線，因為只有單一光錐，所以只出現一支。逐項：(A) 應為圓；(B) 60° > 15°，是橢圓；(C) 30° > 15°，是橢圓；(D) θ = 15° 是拋物線；(E) 10° < 15°，是<b>雙曲線的一支</b>，正確。"
    },
    {
      points: 5,
      topic: "排列組合",
      level: "中",
      stem: "熱舞社 7 名社員（含社長、副社長與小甲，三人為不同人）排成一列拍照。若社長與副社長必須相鄰，且小甲不能站在最左或最右端，則共有幾種排法？",
      options: ["720", "960", "1008", "1200", "1440"],
      answer: 1,
      explain: "社長、副社長綁成一包：6 個單位排列 6! × 2! = 1440 種。扣掉其中小甲站在端點的：小甲站最左端時，其餘 5 個單位（含那一包）排 5! × 2! = 240，最右端同理 240。所求 = 1440 − 480 = <b>960</b>。(E) 1440 是忘了扣除小甲的限制。"
    },
    {
      points: 5,
      topic: "圓錐截痕・透視",
      level: "中",
      stem: "小安用單點透視法畫一條筆直道路與路旁的行道樹，畫面上取坐標（單位：公分）。道路左邊線由 (−6, 0) 畫向消失點 V(0, 10)。路邊第一棵樹的樹根在 (−6, 0)、樹頂在 (−6, 6)。另一棵和它<b>一樣高</b>的樹也種在道路左邊線上，畫面中樹根位於左邊線上縱坐標為 4 的點。依單點透視法，這棵樹在畫面中應畫多高（公分）？",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='單點透視畫面：道路左邊線從 (-6,0) 到 V(0,10)，第一棵樹高 6'><line x1='10' y1='40' x2='330' y2='40' stroke='var(--mute)' stroke-dasharray='6 4'/><text x='326' y='34' font-size='11' fill='var(--mute)' text-anchor='end'>地平線 y = 10</text><line x1='50' y1='190' x2='170' y2='40' stroke='var(--ink)' stroke-width='1.8'/><line x1='290' y1='190' x2='170' y2='40' stroke='var(--ink)' stroke-width='1.8'/><circle cx='170' cy='40' r='4' fill='var(--red)'/><text x='178' y='32' font-size='12' fill='var(--red)'>V(0, 10)</text><line x1='50' y1='190' x2='50' y2='100' stroke='var(--green)' stroke-width='4' stroke-linecap='round'/><text x='56' y='104' font-size='12' fill='var(--green)'>(−6, 6)</text><text x='44' y='194' text-anchor='end' font-size='12' fill='var(--ink)'>(−6, 0)</text><circle cx='98' cy='130' r='4' fill='var(--green)'/><line x1='98' y1='126' x2='98' y2='76' stroke='var(--green)' stroke-dasharray='3 3'/><text x='104' y='112' font-size='13' fill='var(--green)' font-weight='700'>?</text><text x='104' y='140' font-size='11' fill='var(--ink)'>樹根（縱坐標 4）</text></svg>",
      options: ["2.4", "3", "3.6", "4", "4.8"],
      answer: 2,
      explain: "同高的樹排在同一條往遠方的直線上，樹頂的連線也通過消失點 V。左邊線：由 (−6,0) 到 (0,10)，縱坐標 4 處 x = −6 + 6 × 0.4 = −3.6。樹頂線：由 (−6,6) 到 (0,10)，在 x = −3.6 時參數 0.4，y = 6 + 4 × 0.4 = 7.6。樹高 = 7.6 − 4 = <b>3.6</b>。也可用比例：樹高與樹根到地平線的距離成正比，6 × (10 − 4)/10 = 3.6。(A) 2.4 是誤用 6 × 4/10。"
    },
    {
      points: 5,
      topic: "空間・經緯線・展開圖",
      level: "難",
      stem: "將地球視為半徑 R 的球。甲、乙兩地都在北緯 60°，經度相差 180°。若從甲地出發，沿著北緯 60° 的緯線走到乙地，走的距離為 L<sub>1</sub>；若改為沿經線經過北極再沿另一條經線走到乙地，走的距離為 L<sub>2</sub>。則 L<sub>1</sub> / L<sub>2</sub> 為何？",
      fig: "<svg viewBox='0 0 220 200' width='220' role='img' aria-label='北緯60度上經度相差180度的兩地與北極'><circle cx='110' cy='100' r='80' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><ellipse cx='110' cy='100' rx='80' ry='16' fill='none' stroke='var(--mute)' stroke-dasharray='4 3'/><ellipse cx='110' cy='30.7' rx='40' ry='8' fill='none' stroke='var(--red)' stroke-width='2'/><circle cx='70' cy='30.7' r='4' fill='var(--ink)'/><circle cx='150' cy='30.7' r='4' fill='var(--ink)'/><circle cx='110' cy='20' r='3' fill='var(--ink)'/><text x='62' y='28' font-size='13' fill='var(--ink)' text-anchor='end'>甲</text><text x='158' y='28' font-size='13' fill='var(--ink)'>乙</text><text x='110' y='13' font-size='11' fill='var(--ink)' text-anchor='middle'>北極</text><text x='110' y='60' font-size='11' fill='var(--red)' text-anchor='middle'>北緯 60°</text><text x='110' y='131' font-size='11' fill='var(--mute)' text-anchor='middle'>赤道</text></svg>",
      options: ["3/2", "√3", "2", "π/2", "3"],
      answer: 0,
      explain: "北緯 60° 的緯線圈半徑 R cos60° = R/2，經度差 180° 是半圈：L<sub>1</sub> = π·(R/2) = πR/2。經線是半徑 R 的大圓：甲到北極緯度差 30°，北極到乙又 30°，共 60°：L<sub>2</sub> = (60°/360°)·2πR = πR/3。L<sub>1</sub>/L<sub>2</sub> = (πR/2)/(πR/3) = <b>3/2</b>。沿緯線反而比較遠。"
    },
    {
      section: "二、多選題（占 25 分）",
      sectionNote: "第 8 題至第 12 題，每題 5 分。每題有 5 個選項，其中至少有一個是正確的選項。各題之選項獨立判定，所有選項均答對者，得 5 分；答錯 1 個選項者，得 3 分；答錯 2 個選項者，得 1 分；答錯多於 2 個選項或所有選項均未作答者，該題以零分計算。",
      type: "multi",
      points: 5,
      topic: "數據分析",
      level: "易",
      stem: "某班數學小考原始分數 x 的平均為 50 分、標準差為 15 分。老師將每位同學的分數調整為 y = 0.8x + 20。下列哪些選項是正確的？",
      options: [
        "調整後分數 y 的平均為 60 分",
        "調整後分數 y 的標準差為 32 分",
        "原始分數 65 分的同學，調整後分數仍比調整後的平均高 1 個標準差",
        "x 與 y 的相關係數為 0.8",
        "原始分數低於 60 分的同學，調整後分數都低於 60 分"
      ],
      answer: [0, 2],
      explain: "(A) ȳ = 0.8 × 50 + 20 = 60，正確。(B) σ<sub>y</sub> = 0.8 × 15 = 12，加 20 不影響標準差，錯誤。(C) 65 = 50 + 15 是平均以上 1 個標準差；調整後 0.8 × 65 + 20 = 72 = 60 + 12，仍是平均以上 1 個標準差，正確。(D) y 是 x 的正斜率一次函數，所有點落在同一直線上，相關係數為 1，錯誤。(E) y < 60 ⇔ x < 50；例如原始 55 分調整後為 64 分，錯誤。"
    },
    {
      type: "multi",
      points: 5,
      topic: "數與式・指數對數",
      level: "中",
      stem: "關於複利與連續複利，設本金 P > 0、年利率 r > 0。下列哪些選項是正確的？（ln2 ≈ 0.693）",
      options: [
        "年利率 6%，按月複利一年後的本利和，大於以連續複利計算一年後的本利和",
        "一年複利 n 次時，一年後本利和 P(1 + r/n)<sup>n</sup> 隨 n 增加而增加，但都小於 Pe<sup>r</sup>",
        "以連續複利、年利率 5% 計算，本利和成為本金 2 倍約需 20 年",
        "以連續複利計算，若 10 年後本利和為本金的 2 倍，則 30 年後本利和為本金的 8 倍",
        "ln(e<sup>2</sup>·√e) = 5/2"
      ],
      answer: [1, 3, 4],
      explain: "(A) (1 + 0.06/12)<sup>12</sup> ≈ 1.06168 < e<sup>0.06</sup> ≈ 1.06184，連續複利最多，錯誤。(B) (1 + r/n)<sup>n</sup> 隨 n 遞增並趨近 e<sup>r</sup>，且恆小於 e<sup>r</sup>，正確。(C) e<sup>0.05t</sup> = 2 ⇒ t = ln2/0.05 ≈ 13.9 年，錯誤。(D) e<sup>10r</sup> = 2 ⇒ e<sup>30r</sup> = 2<sup>3</sup> = 8，正確。(E) ln(e<sup>2</sup>·e<sup>1/2</sup>) = 2 + 1/2 = 5/2，正確。"
    },
    {
      type: "multi",
      points: 5,
      topic: "平面向量",
      level: "中",
      stem: "坐標平面上，設向量 a = (3, 4)、b = (4, −2)。下列哪些選項是正確的？",
      options: [
        "a 與 b 互相垂直",
        "|a + b| = |a| + |b|",
        "b 在 a 上的正射影為 (12/25, 16/25)",
        "a 與 b 的夾角為銳角",
        "向量 (10, 5) 不能表示成 a 與 b 的線性組合"
      ],
      answer: [2, 3],
      explain: "a·b = 12 − 8 = 4。(A) 內積不為 0，錯誤。(B) a、b 不同方向，|a + b| = |(7, 2)| = √53 ≈ 7.28，而 |a| + |b| = 5 + 2√5 ≈ 9.47，錯誤。(C) 正射影 = (a·b/|a|²)a = (4/25)(3, 4) = (12/25, 16/25)，正確。(D) 內積 4 > 0，夾角為銳角，正確。(E) a、b 不平行（3 × (−2) − 4 × 4 = −22 ≠ 0），平面上任何向量都能寫成它們的線性組合：解 3s + 4t = 10、4s − 2t = 5 得 s = 20/11、t = 25/22，錯誤。"
    },
    {
      type: "multi",
      points: 5,
      topic: "機率與列聯表",
      level: "易",
      stem: "某高中調查 200 名學生「是否每天運動 30 分鐘以上」與「是否每晚睡滿 7 小時」，結果如下表。從這 200 人中隨機抽出 1 人，下列哪些選項是正確的？<table><thead><tr><th></th><th>睡滿 7 小時</th><th>未睡滿</th><th>合計</th></tr></thead><tbody><tr><td>每天運動</td><td>48</td><td>32</td><td>80</td></tr><tr><td>未每天運動</td><td>42</td><td>78</td><td>120</td></tr><tr><td>合計</td><td>90</td><td>110</td><td>200</td></tr></tbody></table>",
      options: [
        "已知抽到每天運動的學生，他睡滿 7 小時的機率為 0.6",
        "已知抽到睡滿 7 小時的學生，他每天運動的機率大於 1/2",
        "「每天運動」與「睡滿 7 小時」這兩個事件獨立",
        "抽到「每天運動或睡滿 7 小時」的機率為 0.85",
        "未每天運動的學生中睡滿 7 小時的比例，低於每天運動的學生中睡滿 7 小時的比例"
      ],
      answer: [0, 1, 4],
      explain: "(A) 48/80 = 0.6，正確。(B) 48/90 = 8/15 ≈ 0.533 > 1/2，正確。(C) P(運動) = 0.4、P(睡滿) = 0.45，乘積 0.18；但 P(兩者) = 48/200 = 0.24 ≠ 0.18，不獨立，錯誤。(D) (80 + 90 − 48)/200 = 122/200 = 0.61，0.85 是忘了扣交集，錯誤。(E) 42/120 = 0.35 < 0.6，正確。"
    },
    {
      type: "multi",
      points: 5,
      topic: "矩陣資料表",
      level: "難",
      stem: "甲、乙兩間早餐店某日三種餐點的銷售量（份）以矩陣 Q 表示，三種餐點的每份售價與成本（元）以矩陣 P 表示：<table><thead><tr><th>Q（2×3）</th><th>蛋餅</th><th>三明治</th><th>奶茶</th></tr></thead><tbody><tr><td>甲店</td><td>30</td><td>20</td><td>50</td></tr><tr><td>乙店</td><td>25</td><td>40</td><td>30</td></tr></tbody></table><table><thead><tr><th>P（3×2）</th><th>售價</th><th>成本</th></tr></thead><tbody><tr><td>蛋餅</td><td>35</td><td>20</td></tr><tr><td>三明治</td><td>40</td><td>25</td></tr><tr><td>奶茶</td><td>25</td><td>10</td></tr></tbody></table>下列哪些選項是正確的？",
      options: [
        "矩陣乘積 PQ 為 2×2 矩陣",
        "矩陣乘積 QP 第 1 列第 2 行的元，代表甲店當日的總成本，其值為 1600",
        "乙店當日的總營業額比甲店多 125 元",
        "將 QP 乘上 2×1 矩陣（第 1 列為 1、第 2 列為 −1），所得兩個元依序為甲、乙兩店當日的毛利（營業額減成本），且甲店的毛利比乙店高",
        "將 Q 乘上 2×1 矩陣（兩個元都是 1），所得結果代表兩店各種餐點的銷售總量"
      ],
      answer: [1, 2, 3],
      explain: "QP = [[30·35 + 20·40 + 50·25, 30·20 + 20·25 + 50·10], [25·35 + 40·40 + 30·25, 25·20 + 40·25 + 30·10]] = [[3100, 1600], [3225, 1800]]。(A) P 為 3×2、Q 為 2×3，PQ 為 3×3，錯誤。(B) 第 1 列（甲店）第 2 行（成本）= 1600，正確。(C) 3225 − 3100 = 125，正確。(D) 甲 3100 − 1600 = 1500，乙 3225 − 1800 = 1425，甲較高，正確。(E) Q 是 2×3，無法乘 2×1 矩陣（行數 3 ≠ 列數 2）；要算各餐點總量應用 1×2 矩陣 [1 1] 左乘 Q，錯誤。"
    },
    {
      section: "三、選填題（占 25 分）",
      sectionNote: "第 13 題至第 17 題，每題 5 分。每題完全答對給 5 分，答錯不倒扣，未完全答對不給分。",
      type: "fill",
      points: 5,
      topic: "直線與圓",
      level: "中",
      stem: "某公園的圓形步道在坐標平面上可表示為 x<sup>2</sup> + y<sup>2</sup> − 6x + 8y = 0，原點 O 恰在步道上。小華從 O 沿著與步道<b>相切</b>的直線方向走出去，則這條切線的斜率為＿＿＿。（化為最簡分數）",
      answer: ["3/4|0.75"],
      explain: "配方：(x − 3)<sup>2</sup> + (y + 4)<sup>2</sup> = 25，圓心 C(3, −4)、半徑 5，O 代入為 0，確實在圓上。半徑 CO 的斜率 = (0 − (−4))/(0 − 3) = −4/3；切線垂直於半徑，斜率 = <b>3/4</b>（切線方程式 3x − 4y = 0）。"
    },
    {
      type: "fill",
      points: 5,
      topic: "機率與列聯表",
      level: "中",
      stem: "園遊會的抽獎箱中有 10 張獎券：1 張獎金 500 元、3 張獎金 100 元、其餘 6 張沒有獎金。小明一次隨機抽出 2 張（不放回）。則小明所得獎金總額的期望值為＿＿＿元；所得獎金總額至少 200 元的機率為＿＿＿。（機率化為最簡分數）",
      blanks: ["期望值（元）", "機率"],
      answer: ["160", "4/15"],
      explain: "每一張被抽到的機率都是 2/10，期望值 = (500 + 3 × 100) × 2/10 = <b>160</b> 元（或：每抽一張的期望值 80 元，兩張 160 元）。總抽法 C(10,2) = 45。至少 200 元：含 500 元那張的有 9 種；兩張都是 100 元的有 C(3,2) = 3 種；共 12 種，機率 12/45 = <b>4/15</b>。"
    },
    {
      type: "fill",
      points: 5,
      topic: "空間・經緯線・展開圖",
      level: "中",
      stem: "倉庫裡有一個長 9 公尺、寬 5 公尺、高 3 公尺的長方體貨櫃。一隻螞蟻從貨櫃的頂點 A 出發，只能沿著貨櫃外表面爬行，到達離 A 最遠的頂點 G（A 與 G 為長方體對角線的兩端）。若螞蟻爬行的最短路徑長為 √k 公尺，則 k = ＿＿＿。",
      fig: "<svg viewBox='0 56 300 136' width='300' role='img' aria-label='長 9 寬 5 高 3 的長方體，A 為前下左頂點，G 為後上右頂點'><polygon points='40,170 220,170 220,110 40,110' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><polygon points='40,110 220,110 255,75 75,75' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><polygon points='220,170 255,135 255,75 220,110' fill='var(--purplesoft)' stroke='var(--purple)' stroke-width='1.5'/><g stroke='var(--mute)' stroke-dasharray='4 3'><line x1='40' y1='170' x2='75' y2='135'/><line x1='75' y1='135' x2='255' y2='135'/><line x1='75' y1='135' x2='75' y2='75'/></g><circle cx='40' cy='170' r='4' fill='var(--red)'/><circle cx='255' cy='75' r='4' fill='var(--red)'/><text x='30' y='184' font-size='13' fill='var(--red)' font-weight='700'>A</text><text x='262' y='72' font-size='13' fill='var(--red)' font-weight='700'>G</text><text x='130' y='186' font-size='12' fill='var(--ink)' text-anchor='middle'>9</text><text x='30' y='144' font-size='12' fill='var(--ink)' text-anchor='middle'>3</text><text x='246' y='162' font-size='12' fill='var(--ink)'>5</text></svg>",
      answer: ["145"],
      explain: "把螞蟻經過的兩個相鄰面展開成一個長方形，A、G 連直線。三種展開：9² + (5 + 3)² = 81 + 64 = 145；5² + (9 + 3)² = 25 + 144 = 169；3² + (9 + 5)² = 9 + 196 = 205。最短為 √145，k = <b>145</b>。（最長邊 9 單獨放、另兩邊相加，最短。）"
    },
    {
      type: "fill",
      points: 5,
      topic: "三角比",
      level: "易",
      stem: "為了測量湖兩端 A、B 之間的距離，測量員站在湖邊的 C 點，量得 CA = 60 公尺、CB = 100 公尺，且 ∠ACB = 120°。則 A、B 兩點的距離為＿＿＿公尺。",
      fig: "<svg viewBox='0 78 280 108' width='280' role='img' aria-label='三角形 ABC，CA=60，CB=100，角 C=120 度，AB 跨越湖面'><ellipse cx='146' cy='122' rx='56' ry='18' transform='rotate(21.8 146 122)' fill='var(--bluesoft)' stroke='var(--blue)'/><text x='150' y='120' font-size='11' fill='var(--blue)' text-anchor='middle'>湖</text><polygon points='100,160 220,160 64,97.6' fill='none' stroke='var(--ink)' stroke-width='1.5'/><path d='M116,160 A16,16 0 0 0 92,146.1' fill='none' stroke='var(--red)'/><text x='116' y='154' font-size='12' fill='var(--red)'>120°</text><text x='100' y='178' font-size='13' fill='var(--ink)' text-anchor='middle'>C</text><text x='226' y='166' font-size='13' fill='var(--ink)'>B</text><text x='56' y='94' font-size='13' fill='var(--ink)' text-anchor='end'>A</text><text x='160' y='176' font-size='12' fill='var(--mute)' text-anchor='middle'>100</text><text x='70' y='136' font-size='12' fill='var(--mute)' text-anchor='end'>60</text></svg>",
      answer: ["140"],
      explain: "餘弦定理：AB² = 60² + 100² − 2 × 60 × 100 × cos120° = 3600 + 10000 + 6000 = 19600，AB = <b>140</b> 公尺。注意 cos120° = −1/2，所以是加 6000。"
    },
    {
      type: "fill",
      points: 5,
      topic: "數列級數",
      level: "難",
      stem: "某藥物每 12 小時服用一次，每次 100 毫克。藥物在體內每經過 12 小時，殘留量變為原來的一半。設第 1 次服藥前體內無此藥物，令 a<sub>n</sub> 表示第 n 次服藥<b>剛服完</b>時體內的藥量（毫克），例如 a<sub>1</sub> = 100、a<sub>2</sub> = 150。則最少要到第＿＿＿次服藥剛服完時，體內藥量才會超過 199 毫克。",
      answer: ["8"],
      explain: "a<sub>n</sub> = a<sub>n−1</sub>/2 + 100，所以 a<sub>n</sub> = 100(1 + 1/2 + … + 1/2<sup>n−1</sup>) = 200(1 − 1/2<sup>n</sup>)。a<sub>n</sub> > 199 ⇔ 1/2<sup>n</sup> < 1/200 ⇔ 2<sup>n</sup> > 200。2<sup>7</sup> = 128 < 200 < 256 = 2<sup>8</sup>，所以 n = <b>8</b>。驗算：a<sub>7</sub> = 198.4375、a<sub>8</sub> = 199.21875。"
    },
    {
      section: "第貳部分、混合題或非選擇題（占 15 分）",
      sectionNote: "第 18 題至第 20 題為題組。第 18 題為單選題 3 分；第 19、20 題為非選擇題，各 6 分，須寫出推理或計算過程，過程與答案都正確才給滿分。",
      passage: "p1",
      points: 3,
      topic: "數據分析",
      level: "易",
      stem: "根據表中 5 筆資料（散布圖如下），x 與 y 的相關係數 r 落在下列哪一個範圍？",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='最高氣溫與冰咖啡銷量散布圖，5 點呈正相關但不完全共線'><line x1='40' y1='180' x2='325' y2='180' stroke='var(--ink)' stroke-width='1.3'/><line x1='40' y1='20' x2='40' y2='180' stroke='var(--ink)' stroke-width='1.3'/><g stroke='var(--mute)'><line x1='80' y1='176' x2='80' y2='184'/><line x1='120' y1='176' x2='120' y2='184'/><line x1='180' y1='176' x2='180' y2='184'/><line x1='240' y1='176' x2='240' y2='184'/><line x1='280' y1='176' x2='280' y2='184'/><line x1='36' y1='150' x2='44' y2='150'/><line x1='36' y1='120' x2='44' y2='120'/><line x1='36' y1='90' x2='44' y2='90'/><line x1='36' y1='60' x2='44' y2='60'/><line x1='36' y1='30' x2='44' y2='30'/></g><g font-size='11' fill='var(--mute)' text-anchor='middle'><text x='80' y='196'>20</text><text x='120' y='196'>22</text><text x='180' y='196'>25</text><text x='240' y='196'>28</text><text x='280' y='196'>30</text></g><g font-size='11' fill='var(--mute)' text-anchor='end'><text x='32' y='154'>40</text><text x='32' y='124'>50</text><text x='32' y='94'>60</text><text x='32' y='64'>70</text><text x='32' y='34'>80</text></g><g fill='var(--blue)'><circle cx='80' cy='144' r='5'/><circle cx='120' cy='132' r='5'/><circle cx='180' cy='102' r='5'/><circle cx='240' cy='78' r='5'/><circle cx='280' cy='54' r='5'/></g><path d='M50,176 L54,184 M56,176 L60,184' stroke='var(--ink)' stroke-width='1.3'/><path d='M36,170 L44,166 M36,164 L44,160' stroke='var(--ink)' stroke-width='1.3'/><text x='320' y='172' font-size='11' fill='var(--mute)' text-anchor='end'>x（°C）</text><text x='48' y='18' font-size='11' fill='var(--mute)'>y（杯）</text></svg>",
      options: ["r < 0", "0.9 < r < 1", "0 < r ≤ 0.5", "r = 0", "r = 1"],
      answer: 1,
      explain: "x̄ = 125/5 = 25，ȳ = 280/5 = 56。x − x̄：−5, −3, 0, 3, 5；y − ȳ：−14, −10, 0, 8, 16。Σ(x − x̄)(y − ȳ) = 70 + 30 + 0 + 24 + 80 = 204，Σ(x − x̄)² = 68，Σ(y − ȳ)² = 196 + 100 + 0 + 64 + 256 = 616。r = 204/√(68 × 616) = 204/√41888 ≈ 204/204.67 ≈ 0.997。5 點不完全共線（例如 x = 20 時 3x − 19 = 41 ≠ 42），所以 r ≠ 1，答案 <b>0.9 < r < 1</b>。"
    },
    {
      passage: "p1",
      type: "open",
      points: 6,
      topic: "數據分析",
      level: "中",
      stem: "求 y 對 x 的迴歸直線方程式（寫成 y = mx + k 的形式）。（非選擇題，6 分）",
      tips: ["先算 x̄、ȳ，再列出每筆的 x − x̄ 與 y − ȳ。", "斜率 m = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²，直線通過 (x̄, ȳ)。"],
      rubric: [
        "6 分：正確算出 x̄ = 25、ȳ = 56、Σ(x − x̄)(y − ȳ) = 204、Σ(x − x̄)² = 68，得斜率 3，並寫出 y = 3x − 19，過程完整。",
        "5 分：過程與斜率、截距都正確，但只寫到 y − 56 = 3(x − 25)，未化成題目要求的 y = mx + k 形式。",
        "4 分：斜率 3 正確且過程正確，但截距算錯。",
        "2 分：正確求出 x̄、ȳ，並正確寫出斜率公式或算對其中一個總和（204 或 68），但斜率未求出或算錯。",
        "0 分：只寫答案沒有過程、用錯公式（例如把 x、y 對調求 x 對 y 的迴歸直線），或空白。"
      ],
      sample: "x̄ = (20 + 22 + 25 + 28 + 30)/5 = 25，ȳ = (42 + 46 + 56 + 64 + 72)/5 = 56。<br>x − x̄：−5, −3, 0, 3, 5；y − ȳ：−14, −10, 0, 8, 16。<br>Σ(x − x̄)(y − ȳ) = 70 + 30 + 0 + 24 + 80 = 204；Σ(x − x̄)² = 25 + 9 + 0 + 9 + 25 = 68。<br>斜率 m = 204/68 = 3，迴歸直線通過 (25, 56)：y − 56 = 3(x − 25)，即 <b>y = 3x − 19</b>。"
    },
    {
      passage: "p1",
      type: "open",
      points: 6,
      topic: "數據分析",
      level: "難",
      stem: "(1) 依第 19 題的迴歸直線，預測當日最高氣溫 32°C 時的冰咖啡銷量。(2) 店長的國外合夥人習慣用華氏溫度，將每筆氣溫改記為 F = 1.8x + 32（°F）。求 y 對 F 的迴歸直線方程式（寫成 y = aF + b，a、b 化為最簡分數），並說明 y 與 F 的相關係數和 y 與 x 的相關係數是否相同、理由為何。（非選擇題，6 分）",
      tips: ["F 是 x 的正斜率一次函數：F̄ 與 σ<sub>F</sub> 怎麼變？", "也可以直接把 x = (F − 32)/1.8 代入第 19 題求出的迴歸直線。"],
      rubric: [
        "本題分三部分累加計分，滿分 6 分：",
        "(1) 預測銷量 2 分：寫出代入 y = 3 × 32 − 19 並得 77 杯，2 分；只寫 77 沒有代入過程，0 分。",
        "(2) 迴歸直線 2 分：正確得 y = (5/3)F − 217/3 且有推導過程（代換 x = (F − 32)/1.8，或用 F − F̄ = 1.8(x − x̄) 重算斜率），2 分；斜率 5/3 正確但截距算錯或未化為最簡分數，1 分。",
        "(2) 相關係數 2 分：判斷「相同」並說明理由（F 是 x 的正斜率一次函數，偏差同乘 1.8 > 0，r 的分子、分母同乘 1.8 抵銷），2 分；只寫「相同」但理由不完整，1 分；只寫答案無理由或認為 r 變成 1.8 倍等錯誤推論，0 分。"
      ],
      sample: "(1) y = 3 × 32 − 19 = <b>77</b>（杯）。<br>(2) 由 F = 1.8x + 32 得 x = (F − 32)/1.8 = 5(F − 32)/9。代入 y = 3x − 19：y = (5/3)(F − 32) − 19 = (5/3)F − 160/3 − 57/3 = <b>(5/3)F − 217/3</b>。<br>驗算：F̄ = 1.8 × 25 + 32 = 77，(5/3) × 77 − 217/3 = 168/3 = 56 = ȳ。<br>（另解：F − F̄ = 1.8(x − x̄)，所以 Σ(F − F̄)(y − ȳ) = 1.8 × 204、Σ(F − F̄)² = 1.8² × 68，斜率 = 3/1.8 = 5/3。）<br>相關係數<b>相同</b>：r 的分子乘 1.8，分母 √[Σ(F − F̄)²·Σ(y − ȳ)²] 也乘 |1.8| = 1.8，互相抵消；換單位（正斜率線性變換）不會改變兩變量的相關程度，r 仍約為 0.997。",
      explain: "數 B 很愛考「換單位」：平均數與標準差跟著變，迴歸直線斜率除以 1.8，但相關係數不變。"
    }
  ]
};
