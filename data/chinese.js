(window.SUBJECTS = window.SUBJECTS || {}).chinese = {
  id: "chinese",
  name: "國語文綜合能力測驗",
  minutes: 90,
  format: "單選 24 題（每題 2 分）、多選 7 題（每題 4 分）、混合題 1 個題組（24 分），滿分 100 分",
  scope: "108 課綱高中國文：字音字形、詞語、修辭語法、應用文、國學與文學常識、白話與文言閱讀、古今對讀、圖表與跨領域閱讀",

  formatTable: "<table><thead><tr><th>學年度</th><th>單選題</th><th>多選題</th><th>選擇題小計</th><th>第貳部分（混合題／非選擇題）</th><th>總題號</th></tr></thead><tbody>"
    + "<tr><td>111</td><td>25 題 × 2 分 = 50</td><td>7 題 × 4 分 = 28</td><td>78</td><td>2 個題組共 22 分（8＋14）；非選 18 分，字數 10–40 字</td><td>37</td></tr>"
    + "<tr><td>112</td><td>25 題 × 2 分 = 50</td><td>7 題 × 4 分 = 28</td><td>78</td><td>2 個題組共 22 分（14＋8）；非選 18 分，有題目註明「不可抄錄原文」</td><td>37</td></tr>"
    + "<tr><td>113</td><td>24 題 × 2 分 = 48</td><td>7 題 × 4 分 = 28</td><td>76</td><td>1 個題組 24 分：選擇 2 題 × 2 分＋非選 20 分（10、20、30 字以內）</td><td>36</td></tr>"
    + "<tr><td>114</td><td>24 題 × 2 分 = 48</td><td>7 題 × 4 分 = 28</td><td>76</td><td>1 個題組 24 分：選擇 2 題 × 2 分＋非選 20 分（10、15、20、30 字以內）</td><td>36</td></tr>"
    + "<tr><td>115</td><td>24 題 × 2 分 = 48</td><td>7 題 × 4 分 = 28</td><td>76</td><td>1 個題組 24 分：選擇 2 題 × 2 分＋非選 20 分（10 字、各 15 字、合計 30／40 字以內）</td><td>36</td></tr>"
    + "</tbody></table><p class='small mute'>單選 4 個選項、多選 5 個選項，五年都一樣；考試時間 90 分鐘、滿分 100 分。資料來源：大考中心 111–115 學測國綜試卷「說明」欄。</p>",

  scoring: [
    "單選題：每題 4 個選項，答對得 2 分；答錯、未作答或劃記多於 1 個選項，該題 0 分。不倒扣。",
    "多選題：每題 5 個選項、4 分，至少 1 個正確。選項獨立判定：全對 4 分；錯 1 個得 (5−2)/5 × 4 = 2.4 分；錯 2 個得 0.8 分；錯 3 個以上或全部未作答得 0 分。「錯」包含該選沒選、不該選卻選。",
    "混合題的選擇子題：單選 4 個選項，每題 2 分，用 2B 鉛筆劃記。",
    "混合題的非選子題：用黑色墨水筆寫在答題卷指定作答區，每題題末標明配分與「作答字數：○字以內」。",
    "2 分題：能正確寫出參考答案文句得 2 分，否則 0 分；少數「兩項各 1 分」的題目可給 1 分。",
    "4 分題：寫出參考答案大意且敘述完整得 4 分；部分錯誤或不完整得 2 分；未作答或完全錯誤得 0 分。",
    "錯別字：關鍵字詞、專有名詞寫錯，或錯字影響答案正確性，會酌予扣分。抄錄原文題一個字都不能抄錯。",
    "換算國文成績：國文原得總分 ＝ 國綜 × 0.5 ＋ 國寫（滿分 50），再依國文級分表換級分；國綜本身沒有級分。"
  ],

  scale: [
    {g:15, min:71.48}, {g:14, min:66.38}, {g:13, min:61.27}, {g:12, min:56.17}, {g:11, min:51.06},
    {g:10, min:45.95}, {g:9, min:40.85}, {g:8, min:35.74}, {g:7, min:30.64}, {g:6, min:25.53},
    {g:5, min:20.42}, {g:4, min:15.32}, {g:3, min:10.21}, {g:2, min:5.11}, {g:1, min:0}
  ],
  scaleNote: "國綜沒有自己的級分，學測是「國文 ＝ 國綜 × 0.5 ＋ 國寫」合併換級分。這裡假設你的國寫表現與國綜同比例（例如國綜 80 分、國寫就是 40/50），此時國文原得總分約等於國綜原始分數，所以直接套用 115 學年度國文級分下限（級距 5.106，15 級分需高於 71.48）。實際級分會隨國寫表現與當年考生成績而變動，僅供參考。",

  trends: [
    { title: "混合題併成一個大題組，24 分一次決勝", body: "111、112 年是 2 個題組共 22 分；113 年起改為 1 個題組 24 分（選擇 2 題＋非選 20 分），單選同步從 25 題減為 24 題，113–115 三年完全相同。115 年以「她的聲音」一個主題串起多篇文本。根據：大考中心 111–115 國綜試卷、1111 新聞報導。" },
    { title: "閱讀理解約占八成，基礎知識題越來越少", body: "大考中心說明 115 年「命題仍以閱讀理解為主，強化推論研判、文本識讀與跨領域統整能力」，難度中間偏難。教師評析篇章閱讀約占八成；補教業估計字音、字形、詞語等基礎題不到一成（非官方估計）。根據：1111 新聞、聯合新聞網評析。" },
    { title: "文白比例趨於均衡，課內古文要讀熟", body: "大考中心稱 115 年文言與白話比例「更為均衡」，教師估計約 4：6。多題把課內古文的觀點拿來和其他文本比較，只背翻譯不夠，要能說出作者的主張。根據：1111 新聞。" },
    { title: "跨領域、多文本對讀成為常態", body: "近年取材有植物學科普、書法名帖配白話評論、口述歷史、腦科學（113 混合題談記憶）、古典小說人物身分（114）、女性口述史（115）。同一題組常給 2–3 篇文本，要求比較與統整。根據：各年試卷與新聞評析。" },
    { title: "閱讀量約一萬字，時間管理就是分數", body: "由試卷統計的漢字數（不含標點）：111 約 9,300、112 約 9,900、113 約 10,500、114 約 10,100、115 約 10,300（自行統計，估計值）。90 分鐘要讀完寫完，建議選擇題 60 分鐘內完成，留 25 分鐘給混合題。" },
    { title: "新設計：多項推論同時判斷、文法回歸", body: "115 年出現「三項推論同時判斷」的題目，也有用表格歸納量詞用法的文法題。選項判斷要逐項檢核，不能憑整體印象作答。根據：1111 新聞評析。" }
  ],

  blueprint: [
    { topic: "字音字形", count: 2 },
    { topic: "詞語成語", count: 2 },
    { topic: "語法修辭", count: 2 },
    { topic: "篇章組織", count: 1 },
    { topic: "應用文", count: 1 },
    { topic: "文學與國學常識", count: 2 },
    { topic: "文言字詞", count: 2 },
    { topic: "白話閱讀", count: 6 },
    { topic: "圖表閱讀", count: 2 },
    { topic: "文言閱讀", count: 3 },
    { topic: "古今對讀", count: 6 },
    { topic: "詩詞", count: 2 },
    { topic: "混合題", count: 5 }
  ],

  sources: [
    { title: "大考中心 歷年學測試題列表", url: "https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634" },
    { title: "大考中心 115 學測國綜試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054337448417166461/01-115%e5%ad%b8%e6%b8%ac%e5%9c%8b%e7%b6%9c%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心 114 學測國綜試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0p056424313827932684/01-114%e5%ad%b8%e6%b8%ac%e5%9c%8b%e7%b6%9c%e8%a9%a6%e9%a1%8c.pdf" },
    { title: "大考中心 113 學測國綜試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0o051429609806157906/01-113%e5%ad%b8%e6%b8%ac%e5%9c%8b%e7%b6%9c%e8%a9%a6%e9%a1%8c%e5%ae%9a%e7%a8%bf.pdf" },
    { title: "大考中心 112 學測國綜試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0n045361284386617720/01-1-112%e5%ad%b8%e6%b8%ac%e5%9c%8b%e6%96%87%28%e5%9c%8b%e7%b6%9c%29%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心 111 學測國綜試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0m053395009167828203/01-1-111%e5%ad%b8%e6%b8%ac%e5%9c%8b%e7%b6%9c%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心 115 學測國綜非選擇題參考答案與評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054334089673796864/115%e5%ad%b8%e6%b8%ac%e5%9c%8b%e6%96%87%e8%80%83%e7%a7%91%28%e5%9c%8b%e7%b6%9c%29%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心 114 學測國綜非選擇題參考答案與評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0p055377938076732468/01-114%e5%ad%b8%e6%b8%ac%e5%9c%8b%e7%b6%9c%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心 115 學年度學科能力測驗簡章（國文計分方式）", url: "https://www.ceec.edu.tw/files/file_pool/1/0p217324423450953093/115%E5%AD%B8%E5%B9%B4%E5%BA%A6%E7%B0%A1%E7%AB%A0.pdf" },
    { title: "大考中心 115 學測原得總分與級分對照表", url: "https://www.ceec.edu.tw/files/file_pool/1/0Q056292163413040721/%E5%8E%9F%E5%BE%97%E7%B8%BD%E5%88%86%E8%88%87%E7%B4%9A%E5%88%86%E5%B0%8D%E7%85%A7%E8%A1%A8.pdf" },
    { title: "1111 新聞：115 學測國文以「聲音」為主軸", url: "https://www.1111.com.tw/news/jobns/164150" },
    { title: "聯合新聞網：115 學測國文評析", url: "https://udn.com/news/story/6925/9232603" },
    { title: "中央社：115 學測成績報導", url: "https://www.cna.com.tw/news/ahel/202602250037.aspx" }
  ],

  notes: [
    {
      topic: "字音：聲旁會說謊",
      hook: "「有邊讀邊」是國文界最成功的詐騙話術，受害者遍布全國考場。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='同樣以耑為聲旁的湍、端、揣、喘，讀音各不相同'><line x1='170' y1='100' x2='70' y2='42' style='stroke:var(--line);stroke-width:2'/><line x1='170' y1='100' x2='270' y2='42' style='stroke:var(--line);stroke-width:2'/><line x1='170' y1='100' x2='70' y2='158' style='stroke:var(--line);stroke-width:2'/><line x1='170' y1='100' x2='270' y2='158' style='stroke:var(--line);stroke-width:2'/><rect x='132' y='74' width='76' height='52' rx='10' style='fill:var(--yellowsoft);stroke:var(--yellow);stroke-width:2'/><text x='170' y='108' font-size='26' text-anchor='middle' font-weight='700' style='fill:var(--ink)'>耑</text><rect x='20' y='20' width='100' height='44' rx='8' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.5'/><text x='70' y='48' font-size='16' text-anchor='middle' style='fill:var(--ink)'>湍　ㄊㄨㄢ</text><rect x='220' y='20' width='100' height='44' rx='8' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.5'/><text x='270' y='48' font-size='16' text-anchor='middle' style='fill:var(--ink)'>端　ㄉㄨㄢ</text><rect x='20' y='136' width='100' height='44' rx='8' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.5'/><text x='70' y='164' font-size='16' text-anchor='middle' style='fill:var(--ink)'>揣　ㄔㄨㄞˇ</text><rect x='220' y='136' width='100' height='44' rx='8' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.5'/><text x='270' y='164' font-size='16' text-anchor='middle' style='fill:var(--ink)'>喘　ㄔㄨㄢˇ</text><text x='170' y='196' font-size='12' text-anchor='middle' style='fill:var(--mute)'>同一個聲旁，四種讀音</text></svg>",
      figcap: "同樣長著「耑」，湍、端、揣、喘四個字各念各的。",
      points: [
        "形聲字的聲旁只是「古代大概的音」，今天常常對不上，<b>湍</b>急（ㄊㄨㄢ）、<b>揣</b>測（ㄔㄨㄞˇ）就是經典對照。",
        "同音組要背：<b>棧</b>道／<b>綻</b>放（ㄓㄢˋ）；不同音組也要背：<b>贍</b>養（ㄕㄢˋ）／<b>瞻</b>仰（ㄓㄢ）、<b>縝</b>密（ㄓㄣˇ）／<b>慎</b>重（ㄕㄣˋ）。",
        "破音字看意思：天地<b>曾</b>不能以一瞬（ㄗㄥ，竟然）／<b>曾</b>經（ㄘㄥˊ）；<b>樂</b>山樂水（ㄧㄠˋ，喜愛）。",
        "比對時連聲調一起比，ㄔㄨㄞˇ 和 ㄔㄨㄢˇ 差一個介音就是兩個世界。"
      ],
      mnemonic: "聲旁只是參考，字典才是法律",
      trap: "題目問「讀音相同」時，常放一組「韻母相同、聲調不同」的選項，專門收割看太快的人。",
      joke: "老師碎碎念：你把「揣測」念成「ㄊㄨㄢ測」，揣字本人在字典裡揣測了半天，還是想不通你從哪裡學的。"
    },
    {
      topic: "字形：成語錯字黑名單",
      hook: "成語的字是祖傳的，不能因為你覺得「勵」比較勵志就換掉。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='常見成語錯字與正確寫法對照'><text x='80' y='20' font-size='14' text-anchor='middle' font-weight='700' style='fill:var(--red)'>常見錯法</text><text x='255' y='20' font-size='14' text-anchor='middle' font-weight='700' style='fill:var(--green)'>正確寫法</text><g font-size='15'><rect x='20' y='32' width='120' height='30' rx='6' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.2'/><text x='80' y='52' text-anchor='middle' style='fill:var(--ink)'>按步就班</text><rect x='195' y='32' width='120' height='30' rx='6' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.2'/><text x='255' y='52' text-anchor='middle' style='fill:var(--ink)'>按部就班</text><rect x='20' y='70' width='120' height='30' rx='6' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.2'/><text x='80' y='90' text-anchor='middle' style='fill:var(--ink)'>一股作氣</text><rect x='195' y='70' width='120' height='30' rx='6' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.2'/><text x='255' y='90' text-anchor='middle' style='fill:var(--ink)'>一鼓作氣</text><rect x='20' y='108' width='120' height='30' rx='6' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.2'/><text x='80' y='128' text-anchor='middle' style='fill:var(--ink)'>再接再勵</text><rect x='195' y='108' width='120' height='30' rx='6' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.2'/><text x='255' y='128' text-anchor='middle' style='fill:var(--ink)'>再接再厲</text><rect x='20' y='146' width='120' height='30' rx='6' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.2'/><text x='80' y='166' text-anchor='middle' style='fill:var(--ink)'>迫不急待</text><rect x='195' y='146' width='120' height='30' rx='6' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.2'/><text x='255' y='166' text-anchor='middle' style='fill:var(--ink)'>迫不及待</text></g><g style='stroke:var(--mute);stroke-width:1.5;fill:none'><path d='M148 47 h38 l-6 -5 M186 47 l-6 5'/><path d='M148 85 h38 l-6 -5 M186 85 l-6 5'/><path d='M148 123 h38 l-6 -5 M186 123 l-6 5'/><path d='M148 161 h38 l-6 -5 M186 161 l-6 5'/></g><text x='170' y='200' font-size='12' text-anchor='middle' style='fill:var(--mute)'>部＝部署；鼓＝擊鼓；厲＝磨利；及＝趕上</text></svg>",
      figcap: "每個正確字背後都有一個典故，記意思比死背字形牢靠。",
      points: [
        "按<b>部</b>就班：部是門類、班是次序，依門類次序行事，不是「一步一步」。",
        "一<b>鼓</b>作氣：出自《左傳》曹劌論戰，擊第一通鼓時士氣最盛。",
        "再接再<b>厲</b>：厲是「礪」，磨利鳥嘴再戰；美<b>輪</b>美奐：輪是高大，奐是眾多華美。",
        "題目常給一段話，要你挑「沒有錯別字」的選項，四個選項只有一個乾淨，其餘各藏一個。"
      ],
      mnemonic: "成語錯字先問「這個字在這裡是什麼意思」",
      trap: "學測愛把錯字放在第二個成語，第一個成語寫對讓你放鬆戒心。",
      joke: "老師碎碎念：「迫不急待」的人真的很急，急到連「及」都來不及寫。"
    },
    {
      topic: "成語：先看褒貶，再看對象",
      hook: "成語就像流行語，用錯場合的尷尬程度跟在喪禮上說「恭喜」差不多。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='成語褒貶光譜'><defs><marker id='ar3' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0 0 L8 4 L0 8 z' style='fill:var(--mute)'/></marker></defs><line x1='20' y1='100' x2='320' y2='100' style='stroke:var(--mute);stroke-width:2' marker-end='url(#ar3)'/><line x1='320' y1='100' x2='20' y2='100' style='stroke:var(--mute);stroke-width:2' marker-end='url(#ar3)'/><text x='24' y='124' font-size='14' font-weight='700' style='fill:var(--red)'>貶義</text><text x='170' y='124' font-size='14' text-anchor='middle' font-weight='700' style='fill:var(--mute)'>中性</text><text x='316' y='124' font-size='14' text-anchor='end' font-weight='700' style='fill:var(--green)'>褒義</text><rect x='14' y='40' width='92' height='30' rx='6' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.2'/><text x='60' y='60' font-size='14' text-anchor='middle' style='fill:var(--ink)'>無所不至</text><rect x='124' y='40' width='92' height='30' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow);stroke-width:1.2'/><text x='170' y='60' font-size='14' text-anchor='middle' style='fill:var(--ink)'>首當其衝</text><rect x='234' y='40' width='92' height='30' rx='6' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.2'/><text x='280' y='60' font-size='14' text-anchor='middle' style='fill:var(--ink)'>言簡意賅</text><rect x='74' y='140' width='92' height='30' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow);stroke-width:1.2'/><text x='120' y='160' font-size='14' text-anchor='middle' style='fill:var(--ink)'>鱗次櫛比</text><rect x='184' y='140' width='92' height='30' rx='6' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.2'/><text x='230' y='160' font-size='14' text-anchor='middle' style='fill:var(--ink)'>差強人意</text><text x='230' y='184' font-size='11' text-anchor='middle' style='fill:var(--mute)'>＝大致還可以</text></svg>",
      figcap: "先把成語放上褒貶光譜，再檢查它能不能用在這個對象身上。",
      points: [
        "<b>首當其衝</b>：最先受到攻擊或災害，不是「第一個衝上去」。",
        "<b>差強人意</b>：大致令人滿意，帶點「還可以」，不能用在全場起立鼓掌。",
        "<b>無所不至</b>：常指壞事什麼都做得出來（貶義），另有「沒有到不了的地方」之義，都不能形容情節精彩；<b>鱗次櫛比</b>：房屋密集排列，描寫建築用。",
        "<b>目無全牛</b>：出自庖丁解牛，形容技藝純熟，不是「看不懂」；<b>蓬蓽生輝</b>是主人自謙的話，只能用在自己家。"
      ],
      mnemonic: "一查褒貶、二查對象、三查前後文有沒有打架",
      trap: "選項常把褒義成語放在負面語境，或把謙詞用在稱讚別人。",
      joke: "老師碎碎念：同學說他的作文「差強人意」，我說很好啊，他說不是，他是說「超強」。我們都沉默了。"
    },
    {
      topic: "修辭：看穿句子的變裝",
      hook: "修辭是句子的戲服。學測不問你衣服好不好看，只問它扮的是誰。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='五種常考修辭的辨認方式'><g font-size='13'><rect x='8' y='10' width='158' height='56' rx='8' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.2'/><text x='18' y='32' font-weight='700' style='fill:var(--blue)'>譬喻</text><text x='18' y='54' style='fill:var(--ink)'>A 像 B（有喻體喻依）</text><rect x='174' y='10' width='158' height='56' rx='8' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.2'/><text x='184' y='32' font-weight='700' style='fill:var(--green)'>轉化（擬人）</text><text x='184' y='54' style='fill:var(--ink)'>舉杯邀明月</text><rect x='8' y='74' width='158' height='56' rx='8' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.2'/><text x='18' y='96' font-weight='700' style='fill:var(--red)'>誇飾</text><text x='18' y='118' style='fill:var(--ink)'>白髮三千丈</text><rect x='174' y='74' width='158' height='56' rx='8' style='fill:var(--yellowsoft);stroke:var(--yellow);stroke-width:1.2'/><text x='184' y='96' font-weight='700' style='fill:var(--ink)'>轉品</text><text x='184' y='118' style='fill:var(--ink)'>春風又綠江南岸</text><rect x='8' y='138' width='324' height='52' rx='8' style='fill:var(--purplesoft);stroke:var(--purple);stroke-width:1.2'/><text x='18' y='160' font-weight='700' style='fill:var(--purple)'>映襯</text><text x='18' y='180' style='fill:var(--ink)'>兩種相反的事物並列，讓主題更鮮明</text></g></svg>",
      figcap: "先找「誰被當成了誰」，再找「誰被放大了」，最後看詞性有沒有偷換。",
      points: [
        "<b>譬喻</b>有比較的兩物；<b>擬人</b>是把物當人寫（會邀請、會哭、會思考）。",
        "<b>轉品</b>是詞性改變：「綠」本為形容詞，在「又綠江南岸」當動詞用；「衣錦還鄉」的「衣」是動詞「穿」。",
        "<b>誇飾</b>：言過其實，數字誇張是最常見的訊號（三千丈、九萬里）。",
        "一句話可以同時用兩種以上修辭，題目問的是「題幹指定的那一種」。"
      ],
      mnemonic: "像是譬喻，人是轉化，大是誇飾，變身是轉品",
      trap: "「感時花濺淚」這類句子有不同解讀，學測多半避開爭議句，選項要找「最典型」的那一個。",
      joke: "老師碎碎念：你說你的成績「一落千丈」是誇飾，老師看了成績單，覺得是寫實。"
    },
    {
      topic: "文意判讀：三步驟抓作者真心話",
      hook: "選項最愛做的事：把作者沒說的話塞進他嘴裡，再問你他有沒有說。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='文意判讀三步驟流程'><defs><marker id='ar5' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0 0 L8 4 L0 8 z' style='fill:var(--mute)'/></marker></defs><rect x='6' y='20' width='96' height='70' rx='10' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.5'/><text x='54' y='48' font-size='14' text-anchor='middle' font-weight='700' style='fill:var(--blue)'>1 圈主語</text><text x='54' y='72' font-size='12' text-anchor='middle' style='fill:var(--ink)'>誰在說話？</text><rect x='122' y='20' width='96' height='70' rx='10' style='fill:var(--yellowsoft);stroke:var(--yellow);stroke-width:1.5'/><text x='170' y='48' font-size='14' text-anchor='middle' font-weight='700' style='fill:var(--ink)'>2 找轉折</text><text x='170' y='72' font-size='12' text-anchor='middle' style='fill:var(--ink)'>但、其實、然而</text><rect x='238' y='20' width='96' height='70' rx='10' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.5'/><text x='286' y='48' font-size='14' text-anchor='middle' font-weight='700' style='fill:var(--green)'>3 比選項</text><text x='286' y='72' font-size='12' text-anchor='middle' style='fill:var(--ink)'>逐字對回原文</text><line x1='104' y1='55' x2='118' y2='55' style='stroke:var(--mute);stroke-width:2' marker-end='url(#ar5)'/><line x1='220' y1='55' x2='234' y2='55' style='stroke:var(--mute);stroke-width:2' marker-end='url(#ar5)'/><rect x='30' y='112' width='280' height='64' rx='10' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.5'/><text x='170' y='136' font-size='13' text-anchor='middle' font-weight='700' style='fill:var(--red)'>危險字眼：必然、唯一、全部、證明</text><text x='170' y='160' font-size='12' text-anchor='middle' style='fill:var(--ink)'>原文說「可能」，選項說「必然」就是過度推論</text></svg>",
      figcap: "讀完一段先問「誰在說」，再找「但是」後面那句，那通常才是重點。",
      points: [
        "<b>人物觀點 ≠ 作者觀點</b>：文中「有人批評……」只是轉述，作者未必同意。",
        "<b>轉折詞後面是重點</b>：「但」「其實」「換句話說」常接作者的主張。",
        "<b>過度推論</b>：原文「未必縮短」，選項寫「有效縮短」，方向相反直接刪。",
        "<b>偷換範圍</b>：原文「有些博物館」，選項寫「博物館都」，一字之差就錯。"
      ],
      mnemonic: "主語、轉折、對原文；看到「必然」要警覺",
      trap: "選項常把文中兩個不同段落的資訊拼在一起，每半句都對，合起來卻錯。",
      joke: "老師碎碎念：作者說「也許」，你在選項看到「一定」還選它，這叫替作者發言，作者沒有授權。"
    },
    {
      topic: "文言虛詞：之、而、於、以、所以",
      hook: "虛詞是文言文的螺絲釘，本身沒什麼意思，掉了整句就散架。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='常考文言虛詞用法表'><g font-size='13'><rect x='6' y='6' width='60' height='196' rx='6' style='fill:var(--paper);stroke:var(--line);stroke-width:1'/><rect x='70' y='6' width='264' height='196' rx='6' style='fill:var(--paper);stroke:var(--line);stroke-width:1'/><text x='36' y='34' text-anchor='middle' font-size='18' font-weight='700' style='fill:var(--blue)'>之</text><text x='80' y='34' style='fill:var(--ink)'>代詞（從之）／的／到（之市）</text><line x1='10' y1='46' x2='330' y2='46' style='stroke:var(--line)'/><text x='36' y='72' text-anchor='middle' font-size='18' font-weight='700' style='fill:var(--green)'>而</text><text x='80' y='72' style='fill:var(--ink)'>順承／轉折（青於藍）／修飾</text><line x1='10' y1='84' x2='330' y2='84' style='stroke:var(--line)'/><text x='36' y='110' text-anchor='middle' font-size='18' font-weight='700' style='fill:var(--red)'>於</text><text x='80' y='110' style='fill:var(--ink)'>在／從（取之於藍）／比（寒於水）</text><line x1='10' y1='122' x2='330' y2='122' style='stroke:var(--line)'/><text x='36' y='148' text-anchor='middle' font-size='18' font-weight='700' style='fill:var(--purple)'>以</text><text x='80' y='148' style='fill:var(--ink)'>用、憑藉／因為／來（表目的）</text><line x1='10' y1='160' x2='330' y2='160' style='stroke:var(--line)'/><text x='36' y='186' text-anchor='middle' font-size='15' font-weight='700' style='fill:var(--ink)'>所以</text><text x='80' y='186' style='fill:var(--ink)'>用來……的（傳道）／……的原因</text></g></svg>",
      figcap: "看到虛詞先問：它前後連的是名詞還是動作？答案通常就出來了。",
      points: [
        "「青，取之<b>於</b>藍，而青<b>於</b>藍」：前一個「從」，後一個「比」，同一句就考兩種用法。",
        "「師者，<b>所以</b>傳道、受業、解惑也」：所以＝用來……的人；「吾<b>所以</b>為此者」：所以＝……的原因。",
        "「先自度其足，而置<b>之</b>其坐」：之＝代詞，指量好的尺碼；「至<b>之</b>市」：之＝到、往。",
        "判斷方法：把候選意思代進去翻成白話，通順又合理的才是答案。"
      ],
      mnemonic: "之代的到，而順轉修，於在從比，以用因來",
      trap: "題目常問「意義相同的一組」，兩句看起來都很熟，偏偏一句是「從」、一句是「比」。",
      joke: "老師碎碎念：「之乎者也」被你一起當成「的」，古人在九泉之下集體搖頭，搖得「然」了。"
    },
    {
      topic: "核心古文：課內選文的大局觀",
      hook: "課內古文是送分題，前提是你讀的是「觀點」，不是只背「翻譯」。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='108 課綱高中推薦選文（部分）依朝代排列'><line x1='20' y1='100' x2='320' y2='100' style='stroke:var(--mute);stroke-width:2'/><g font-size='12'><circle cx='30' cy='100' r='6' style='fill:var(--blue)'/><text x='30' y='122' text-anchor='middle' font-weight='700' style='fill:var(--blue)'>先秦</text><text x='30' y='140' text-anchor='middle' style='fill:var(--ink)'>燭之武</text><text x='30' y='156' text-anchor='middle' style='fill:var(--ink)'>大同小康</text><circle cx='90' cy='100' r='6' style='fill:var(--green)'/><text x='90' y='86' text-anchor='middle' font-weight='700' style='fill:var(--green)'>漢</text><text x='90' y='68' text-anchor='middle' style='fill:var(--ink)'>鴻門宴</text><circle cx='140' cy='100' r='6' style='fill:var(--yellow)'/><text x='140' y='122' text-anchor='middle' font-weight='700' style='fill:var(--ink)'>晉</text><text x='140' y='140' text-anchor='middle' style='fill:var(--ink)'>桃花源記</text><circle cx='190' cy='100' r='6' style='fill:var(--red)'/><text x='190' y='86' text-anchor='middle' font-weight='700' style='fill:var(--red)'>唐</text><text x='190' y='68' text-anchor='middle' style='fill:var(--ink)'>師說</text><text x='190' y='52' text-anchor='middle' style='fill:var(--ink)'>虯髯客傳</text><circle cx='240' cy='100' r='6' style='fill:var(--purple)'/><text x='240' y='122' text-anchor='middle' font-weight='700' style='fill:var(--purple)'>宋</text><text x='240' y='140' text-anchor='middle' style='fill:var(--ink)'>赤壁賦</text><circle cx='290' cy='100' r='6' style='fill:var(--blue)'/><text x='290' y='86' text-anchor='middle' font-weight='700' style='fill:var(--blue)'>明以後</text><text x='290' y='68' text-anchor='middle' style='fill:var(--ink)'>項脊軒志</text><text x='290' y='52' text-anchor='middle' style='fill:var(--ink)'>勸和論</text></g><text x='170' y='194' font-size='12' text-anchor='middle' style='fill:var(--mute)'>每篇記一句「作者主張」，對讀題就有武器</text></svg>",
      figcap: "把 108 課綱推薦選文排上時間軸（圖中只列部分篇目），各記一句核心主張。",
      points: [
        "108 課綱國語文領綱附錄列高中文言文<b>推薦選文 15 篇</b>（舊課綱為 30 篇核心古文），如〈燭之武退秦師〉〈鴻門宴〉〈師說〉〈赤壁賦〉〈項脊軒志〉〈勸和論〉；考題常把這些篇章拿來和課外文本對讀。",
        "〈師說〉：聞道有先後，術業有專攻，<b>能者為師</b>，不論年紀地位。",
        "〈岳陽樓記〉（舊課綱核心古文，不在 108 推薦 15 篇內，名句仍要認得）：不以物喜，不以己悲；<b>先天下之憂而憂，後天下之樂而樂</b>。",
        "〈赤壁賦〉：自其變者而觀之、自其不變者而觀之，<b>換個角度看變與不變</b>。",
        "《荀子．勸學》（常見補充選文）：青出於藍、<b>善假於物</b>，學習與借力能讓人超越先天。"
      ],
      mnemonic: "一篇一句主張，對讀題靠它拆",
      trap: "對讀題的錯誤選項，常把甲文的觀點硬套到乙文，或把乙文人物的話當成甲文作者的主張。",
      joke: "老師碎碎念：你把〈赤壁賦〉的作者寫成蘇洵，蘇洵很高興，因為他兒子的作品掛到他名下了。蘇軾不太高興。"
    },
    {
      topic: "詩詞格律：律詩的身體檢查",
      hook: "律詩是有體檢表的：八句、對仗、押韻，少一項都不能出院。",
      fig: "<svg viewBox='0 0 340 220' width='340' role='img' aria-label='五言律詩結構：首聯、頷聯、頸聯、尾聯與押韻位置'><g font-size='13'><text x='8' y='34' font-weight='700' style='fill:var(--mute)'>首聯</text><text x='8' y='82' font-weight='700' style='fill:var(--blue)'>頷聯</text><text x='8' y='130' font-weight='700' style='fill:var(--blue)'>頸聯</text><text x='8' y='178' font-weight='700' style='fill:var(--mute)'>尾聯</text></g><rect x='46' y='60' width='288' height='36' rx='6' style='fill:var(--bluesoft);stroke:none'/><rect x='46' y='108' width='288' height='36' rx='6' style='fill:var(--bluesoft);stroke:none'/><g style='fill:var(--paper);stroke:var(--line);stroke-width:1'><rect x='52' y='16' width='130' height='28'/><rect x='198' y='16' width='130' height='28'/><rect x='52' y='64' width='130' height='28'/><rect x='198' y='64' width='130' height='28'/><rect x='52' y='112' width='130' height='28'/><rect x='198' y='112' width='130' height='28'/><rect x='52' y='160' width='130' height='28'/><rect x='198' y='160' width='130' height='28'/></g><g font-size='14' style='fill:var(--ink)'><text x='60' y='36'>細草微風岸</text><text x='206' y='36'>危檣獨夜</text><text x='60' y='84'>星垂平野闊</text><text x='206' y='84'>月湧大江</text><text x='60' y='132'>名豈文章著</text><text x='206' y='132'>官應老病</text><text x='60' y='180'>飄飄何所似</text><text x='206' y='180'>天地一沙</text></g><g font-size='14' font-weight='700' style='fill:var(--red)'><text x='270' y='36'>舟</text><text x='270' y='84'>流</text><text x='270' y='132'>休</text><text x='270' y='180'>鷗</text></g><g style='fill:none;stroke:var(--red);stroke-width:1.5'><circle cx='277' cy='31' r='10'/><circle cx='277' cy='79' r='10'/><circle cx='277' cy='127' r='10'/><circle cx='277' cy='175' r='10'/></g><text x='170' y='212' font-size='12' text-anchor='middle' style='fill:var(--mute)'>杜甫〈旅夜書懷〉：偶數句押韻，頷聯、頸聯必對仗</text></svg>",
      figcap: "近體律詩：偶數句尾押韻（紅圈），中間兩聯（藍底）一定對仗。",
      points: [
        "<b>絕句</b> 4 句、<b>律詩</b> 8 句；五言、七言看每句字數。律詩共四聯：首、頷、頸、尾。",
        "律詩<b>頷聯、頸聯必須對仗</b>；首聯、尾聯可對可不對（〈旅夜書懷〉首聯也對仗）。",
        "押韻在<b>偶數句尾</b>，首句可押可不押，且一韻到底。",
        "古體詩不講平仄與對仗，可換韻，句數不限；詞有詞牌、長短句；元曲分散曲與雜劇，雜劇有科白、可上臺演出，散曲沒有。"
      ],
      mnemonic: "八句四聯，中間成對，偶數押韻，一韻到底",
      trap: "選項說「首聯不對仗」時要親自檢查，有些律詩首聯也對得整整齊齊。",
      joke: "老師碎碎念：你說杜甫的「天地一沙鷗」是在海邊度假，杜甫表示他在漂泊，不是在打卡。"
    },
    {
      topic: "應用文：題辭與書信不要送錯",
      hook: "題辭送錯場合的殺傷力，大概等於在朋友婚禮上致贈「教澤長存」。",
      fig: "<svg viewBox='0 0 340 220' width='340' role='img' aria-label='常見題辭與使用場合配對'><g font-size='13'><text x='80' y='18' text-anchor='middle' font-weight='700' style='fill:var(--mute)'>場合</text><text x='255' y='18' text-anchor='middle' font-weight='700' style='fill:var(--mute)'>題辭</text></g><g font-size='14'><rect x='20' y='28' width='120' height='28' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='80' y='47' text-anchor='middle' style='fill:var(--ink)'>新居落成</text><rect x='195' y='28' width='120' height='28' rx='6' style='fill:var(--greensoft);stroke:var(--green)'/><text x='255' y='47' text-anchor='middle' style='fill:var(--ink)'>美輪美奐</text><rect x='20' y='62' width='120' height='28' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='80' y='81' text-anchor='middle' style='fill:var(--ink)'>醫院開業</text><rect x='195' y='62' width='120' height='28' rx='6' style='fill:var(--greensoft);stroke:var(--green)'/><text x='255' y='81' text-anchor='middle' style='fill:var(--ink)'>杏林春暖</text><rect x='20' y='96' width='120' height='28' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='80' y='115' text-anchor='middle' style='fill:var(--ink)'>結婚</text><rect x='195' y='96' width='120' height='28' rx='6' style='fill:var(--greensoft);stroke:var(--green)'/><text x='255' y='115' text-anchor='middle' style='fill:var(--ink)'>鴻案相莊</text><rect x='20' y='130' width='120' height='28' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='80' y='149' text-anchor='middle' style='fill:var(--ink)'>生男／生女</text><rect x='195' y='130' width='120' height='28' rx='6' style='fill:var(--greensoft);stroke:var(--green)'/><text x='255' y='149' text-anchor='middle' style='fill:var(--ink)'>弄璋／弄瓦</text><rect x='20' y='164' width='120' height='28' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='80' y='183' text-anchor='middle' style='fill:var(--ink)'>男喪／女喪</text><rect x='195' y='164' width='120' height='28' rx='6' style='fill:var(--purplesoft);stroke:var(--purple)'/><text x='255' y='183' text-anchor='middle' style='fill:var(--ink)'>福壽全歸／駕返瑤池</text></g><g style='stroke:var(--mute);stroke-width:1.4'><line x1='142' y1='42' x2='193' y2='42'/><line x1='142' y1='76' x2='193' y2='76'/><line x1='142' y1='110' x2='193' y2='110'/><line x1='142' y1='144' x2='193' y2='144'/><line x1='142' y1='178' x2='193' y2='178'/></g><text x='170' y='212' font-size='12' text-anchor='middle' style='fill:var(--mute)'>璋是玉器（男），瓦是紡錘（女）</text></svg>",
      figcap: "題辭配對：先分喜慶、哀輓，再分對象性別與身分。",
      points: [
        "喜慶：喬遷「鶯遷喬木」、新居「美輪美奐」、開業「鴻圖大展」、醫界「杏林春暖」「懸壺濟世」、婚嫁「鴻案相莊」「宜室宜家」。",
        "生子「弄璋之喜」、生女「弄瓦之喜」；哀輓：男喪「福壽全歸」、女喪「駕返瑤池」、師長「教澤長存」。",
        "書信提稱語：父母「膝下」、師長「函丈」、平輩「台鑒」；啟事敬辭：對尊長「敬稟者」，對平輩「敬啟者」。",
        "信封中路的稱呼是寫給郵差看的，寫「王大明先生」，不寫「爸爸」「恩師」；啟封詞對尊長用「安啟」，對平輩用「大啟」，對晚輩用「收啟」。"
      ],
      mnemonic: "先分喜喪、再分男女、最後看身分",
      trap: "選項常把「弄璋」用在千金，或把男喪題辭用在女性長輩。",
      joke: "老師碎碎念：送醫院「鴻案相莊」，院長會以為你要介紹對象給他。"
    },
    {
      topic: "文學史：一條時間軸串到底",
      hook: "文學史不是背名單，是看每個朝代流行什麼「格式」，就像看手機從翻蓋機演化到智慧型手機。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='中國文學主流文體演變時間軸'><defs><marker id='ar10' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0 0 L8 4 L0 8 z' style='fill:var(--mute)'/></marker></defs><line x1='14' y1='96' x2='330' y2='96' style='stroke:var(--mute);stroke-width:2' marker-end='url(#ar10)'/><g font-size='13' text-anchor='middle'><rect x='8' y='40' width='68' height='40' rx='8' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='42' y='58' font-weight='700' style='fill:var(--ink)'>詩經</text><text x='42' y='74' font-size='11' style='fill:var(--mute)'>先秦・四言</text><rect x='86' y='112' width='68' height='40' rx='8' style='fill:var(--greensoft);stroke:var(--green)'/><text x='120' y='130' font-weight='700' style='fill:var(--ink)'>楚辭</text><text x='120' y='146' font-size='11' style='fill:var(--mute)'>戰國・騷體</text><rect x='86' y='40' width='68' height='40' rx='8' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='120' y='58' font-weight='700' style='fill:var(--ink)'>漢賦樂府</text><text x='120' y='74' font-size='11' style='fill:var(--mute)'>兩漢</text><rect x='164' y='112' width='68' height='40' rx='8' style='fill:var(--redsoft);stroke:var(--red)'/><text x='198' y='130' font-weight='700' style='fill:var(--ink)'>唐詩</text><text x='198' y='146' font-size='11' style='fill:var(--mute)'>近體成熟</text><rect x='164' y='40' width='68' height='40' rx='8' style='fill:var(--purplesoft);stroke:var(--purple)'/><text x='198' y='58' font-weight='700' style='fill:var(--ink)'>宋詞</text><text x='198' y='74' font-size='11' style='fill:var(--mute)'>長短句</text><rect x='242' y='112' width='68' height='40' rx='8' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='276' y='130' font-weight='700' style='fill:var(--ink)'>元曲</text><text x='276' y='146' font-size='11' style='fill:var(--mute)'>散曲＋雜劇</text><rect x='242' y='40' width='84' height='40' rx='8' style='fill:var(--greensoft);stroke:var(--green)'/><text x='284' y='58' font-weight='700' style='fill:var(--ink)'>明清小說</text><text x='284' y='74' font-size='11' style='fill:var(--mute)'>章回</text></g><text x='170' y='186' font-size='12' text-anchor='middle' style='fill:var(--mute)'>史書另一條線：《左傳》編年、《史記》紀傳</text></svg>",
      figcap: "主流文體一路往前換代；史書體例另外記：編年看時間、紀傳看人物。",
      points: [
        "《詩經》：現存最早的詩歌總集，四言為主，分風、雅、頌。《楚辭》：屈原等人作品，多用「兮」字。",
        "唐代古文運動：<b>韓愈、柳宗元</b>領導，反對駢文，主張文以明道；宋代<b>歐陽脩</b>繼起，「唐宋古文八大家」含三蘇。",
        "《史記》：司馬遷，<b>紀傳體</b>通史；《左傳》：編年體；《資治通鑑》：司馬光，編年體。",
        "三蘇：父蘇洵、子蘇軾、蘇轍；〈赤壁賦〉是<b>蘇軾</b>的作品。"
      ],
      mnemonic: "詩騷賦樂府，唐詩宋詞元曲，明清看小說",
      trap: "選項愛把人換掉：古文運動換成歐陽脩領導、〈赤壁賦〉換成蘇洵，或把散曲說成有科白。",
      joke: "老師碎碎念：你說《史記》是編年體，司馬遷在牢裡寫了一百三十篇人物傳記，聽到會想再上訴。"
    },
    {
      topic: "圖表與跨領域閱讀：先看單位再看高度",
      hook: "圖表最會騙人的地方不是數字，是縱軸。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='同一組數據，縱軸從零開始與從四十開始的視覺差異'><g font-size='12'><text x='85' y='16' text-anchor='middle' font-weight='700' style='fill:var(--green)'>縱軸從 0 開始</text><text x='255' y='16' text-anchor='middle' font-weight='700' style='fill:var(--red)'>縱軸從 40 開始</text><line x1='30' y1='160' x2='150' y2='160' style='stroke:var(--ink);stroke-width:1.2'/><line x1='30' y1='30' x2='30' y2='160' style='stroke:var(--ink);stroke-width:1.2'/><rect x='50' y='68' width='36' height='92' style='fill:var(--blue)'/><rect x='100' y='60' width='36' height='100' style='fill:var(--green)'/><text x='68' y='62' text-anchor='middle' style='fill:var(--ink)'>46</text><text x='118' y='54' text-anchor='middle' style='fill:var(--ink)'>50</text><text x='24' y='164' text-anchor='end' style='fill:var(--mute)'>0</text><line x1='200' y1='160' x2='320' y2='160' style='stroke:var(--ink);stroke-width:1.2'/><line x1='200' y1='30' x2='200' y2='160' style='stroke:var(--ink);stroke-width:1.2'/><rect x='220' y='112' width='36' height='48' style='fill:var(--blue)'/><rect x='270' y='40' width='36' height='120' style='fill:var(--green)'/><text x='238' y='106' text-anchor='middle' style='fill:var(--ink)'>46</text><text x='288' y='34' text-anchor='middle' style='fill:var(--ink)'>50</text><text x='194' y='164' text-anchor='end' style='fill:var(--mute)'>40</text><text x='170' y='186' text-anchor='middle' style='fill:var(--mute)'>同樣差 4，右圖看起來像差了兩倍多</text></g></svg>",
      figcap: "先看縱軸起點、單位、總數，再比較高低。",
      points: [
        "讀圖四步：<b>標題</b>（調查誰、什麼時候）→ <b>單位</b>（人、%、千冊）→ <b>軸線起點</b> → 再比數字。",
        "「占比」要用總數算：5／150 約 3.3%，不到一成；別用感覺估。",
        "「倍數」與「多幾個」不同：30 是 15 的兩倍，也是多 15。",
        "跨領域文本（科普、社會、藝術）不考專業知識，考的是<b>從文本找證據</b>：答案一定能在文中或圖中找到依據。"
      ],
      mnemonic: "標題、單位、起點、再比較",
      trap: "選項常偷換「比例」與「數量」，或把單一年級的現象推論成「隨年級增加」。",
      joke: "老師碎碎念：你看到長條很高就選「大幅成長」，縱軸在旁邊默默從 40 開始，它覺得你很好騙。"
    },
    {
      topic: "混合題簡答作答術：短短幾十字的生存法則",
      hook: "混合題 20 分的非選，是學測國綜最貴的格子，一個格子比你的手搖飲還貴。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='簡答題作答四步驟與字數格'><g font-size='13'><rect x='6' y='8' width='160' height='36' rx='8' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='86' y='31' text-anchor='middle' style='fill:var(--ink)'>1 圈動詞：說明／抄錄</text><rect x='174' y='8' width='160' height='36' rx='8' style='fill:var(--greensoft);stroke:var(--green)'/><text x='254' y='31' text-anchor='middle' style='fill:var(--ink)'>2 找原文證據</text><rect x='6' y='52' width='160' height='36' rx='8' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='86' y='75' text-anchor='middle' style='fill:var(--ink)'>3 關鍵詞放最前面</text><rect x='174' y='52' width='160' height='36' rx='8' style='fill:var(--redsoft);stroke:var(--red)'/><text x='254' y='75' text-anchor='middle' style='fill:var(--ink)'>4 數字數、查錯字</text></g><g style='fill:var(--paper);stroke:var(--line);stroke-width:1'><rect x='20' y='110' width='30' height='30'/><rect x='50' y='110' width='30' height='30'/><rect x='80' y='110' width='30' height='30'/><rect x='110' y='110' width='30' height='30'/><rect x='140' y='110' width='30' height='30'/><rect x='170' y='110' width='30' height='30'/><rect x='200' y='110' width='30' height='30'/><rect x='230' y='110' width='30' height='30'/><rect x='260' y='110' width='30' height='30'/><rect x='290' y='110' width='30' height='30'/></g><g font-size='17' text-anchor='middle' style='fill:var(--ink)'><text x='35' y='132'>兩</text><text x='65' y='132'>板</text><text x='95' y='132'>輪</text><text x='125' y='132'>替</text><text x='155' y='132'>，</text><text x='185' y='132'>排</text><text x='215' y='132'>印</text><text x='245' y='132'>同</text><text x='275' y='132'>時</text><text x='305' y='132'>。</text></g><text x='170' y='166' font-size='12' text-anchor='middle' style='fill:var(--mute)'>標點也算一格；關鍵詞「兩板輪替」先寫，閱卷老師第一眼就看到</text><text x='170' y='190' font-size='12' text-anchor='middle' style='fill:var(--red)'>超過字數限制，寫得再好也可能被扣分</text></svg>",
      figcap: "簡答像寫推文：字數有限，重點放最前面。",
      points: [
        "<b>看清題目動詞</b>：「抄錄原文」就一字不改地抄；「說明」要用自己的話；「不可抄錄原文」就換句話說。",
        "2 分題多半「對就給、錯就零」，關鍵詞一定要出現；4 分題要「大意＋完整」，缺一半只拿 2 分。",
        "要求「並指出依據」的題目，答案要有<b>主張＋證據</b>兩部分，少一部分就是部分給分。",
        "專有名詞寫錯字會被扣分，抄錄題錯一字就可能 0 分；寫完一定回頭核對原文。"
      ],
      mnemonic: "圈動詞、找證據、關鍵在前、數字查錯",
      trap: "題目要你「說明作用」，你卻只把原文翻成白話；翻譯不是說明，要講出「它造成了什麼效果」。",
      joke: "老師碎碎念：30 字的題目你寫了 80 字，閱卷老師只想問：你是不是把國寫的字數借來這裡用了？"
    }
  ],

  passages: {
    p1: {
      title: "閱讀下文，回答第 10–11 題",
      html: "<p>超市結帳時，你挑了一條看起來最短的隊伍，站定不到一分鐘，就發現隔壁的人一個個往前移動，自己這排卻停在原地。這種「選哪排都輸」的感覺幾乎人人都有，但它未必是運氣差，而可能是機率、注意力和記憶聯手製造的結果。</p><p>先從機率說起。假設有三條隊伍，速度大致相同，那麼你這排剛好最快的機率只有三分之一；換句話說，有三分之二的時候，至少有一排比你快。只要你環顧左右，就很容易找到「贏過你的那一排」。</p><p>其次是注意力。排隊時人處於等待狀態，時間感會被拉長；當我們盯著某件事遲遲不發生，每一秒都顯得特別清楚。相反地，隔壁隊伍前進時，我們只是偶爾抬頭瞥一眼，看見的恰好是它移動的瞬間，而它停滯的那些時刻，我們並沒有在看。</p><p>最後是記憶。研究情緒記憶的學者指出，帶有挫折感的經驗比平順的經驗更容易被記住。你那排順利通過的那幾次，很快被遺忘；被卡住的那一次，卻成了「我每次都選錯」的證據。於是，一個由機率、注意力與記憶拼成的印象，就被我們當成了生活的定律。</p><p>有些賣場改採「單一長隊、多個櫃檯」的設計：所有人排成一列，哪個櫃檯空了就去哪裡。據一些經營者觀察，平均等待時間未必因此縮短，但抱怨卻明顯減少——因為再也沒有隔壁那一排可以比較了。</p>"
    },
    p3: {
      title: "閱讀下列甲、乙二文，回答第 13–14 題",
      html: "<p><b>甲</b>　王子猷居山陰，夜大雪，眠覺，開室，命酌酒，四望皎然。因起彷徨，詠左思〈招隱〉詩。忽憶戴安道，時戴在剡，即便夜乘小船就之。經宿方至，造門不前而返。人問其故，王曰：「吾本乘興而行，興盡而返，何必見戴？」（《世說新語．任誕》）</p><p><b>乙</b>　王子猷嘗暫寄人空宅住，便令種竹。或問：「暫住何煩爾？」王嘯詠良久，直指竹曰：「何可一日無此君？」（《世說新語．任誕》）</p><p class='small mute'>注：王子猷，即王徽之，王羲之之子。戴安道，即戴逵，東晉隱士、藝術家。剡，今浙江嵊州一帶。</p>"
    },
    p4: {
      title: "閱讀下列甲、乙、丙三文，回答第 15–16 題",
      html: "<p><b>甲</b>　鄭人有欲買履者，先自度其足，而置之其坐。至之市，而忘操之。已得履，乃曰：「吾忘持度。」反歸取之。及反，市罷，遂不得履。人曰：「何不試之以足？」曰：「寧信度，無自信也。」（《韓非子．外儲說左上》）</p><p><b>乙</b>　楚人有涉江者，其劍自舟中墜於水，遽契其舟，曰：「是吾劍之所從墜。」舟止，從其所契者入水求之。舟已行矣，而劍不行，求劍若此，不亦惑乎？（《呂氏春秋．察今》）</p><p><b>丙</b>　小林買了一支能偵測睡眠的智慧手錶。第一個星期，他每天早上醒來的第一件事，就是打開手機看「睡眠分數」。</p><p>某個週六，他一覺睡到自然醒，伸個懶腰，覺得渾身輕鬆，正盤算著下午去河堤跑步。打開手機，分數卻只有 62 分，「深層睡眠不足」幾個紅字格外醒目。他愣了一下，忽然覺得眼皮有點重，肩膀也開始痠。那天下午，他取消了跑步，窩在沙發上補眠，晚上還提早一小時上床，結果翻來覆去睡不著。</p><p>回診時，醫師聽完他的描述，笑著說：「穿戴裝置的數字可以參考，但它是用手腕的動作和心跳去推估，不是直接量你的腦波。你自己醒來的感覺，也是很重要的資料。」醫師建議他睡前少看手機，固定起床時間，並且一週只看一次分數就好。</p><p>有睡眠研究者注意到，有些人因為過度追求漂亮的睡眠數據，反而更焦慮、更難入睡。工具原本是為了讓人更了解自己，用到最後，卻有人只相信工具，不相信自己。</p>"
    },
    p5: {
      title: "閱讀下列甲、乙二詩，回答第 17–18 題",
      html: "<p><b>甲</b>　細草微風岸，危檣獨夜舟。星垂平野闊，月湧大江流。名豈文章著，官應老病休。飄飄何所似，天地一沙鷗。（杜甫〈旅夜書懷〉）</p><p><b>乙</b>　空山新雨後，天氣晚來秋。明月松間照，清泉石上流。竹喧歸浣女，蓮動下漁舟。隨意春芳歇，王孫自可留。（王維〈山居秋暝〉）</p><p class='small mute'>注：危檣，高高的桅杆。「王孫自可留」反用《楚辭．招隱士》「王孫兮歸來，山中兮不可以久留」之意。</p>"
    },
    p6: {
      title: "閱讀下文，回答第 19–20 題",
      html: "<p>外婆的縫紉機擺在客廳角落，罩著一塊洗到發白的碎花布。小時候我以為那是一張桌子，直到某個午後，外婆掀開布，踩動底下的鐵踏板，整張「桌子」忽然喀噠喀噠地活了過來。</p><p>那台機器比我母親年紀還大。外婆說，當年家裡窮，她靠替鄰居改褲腳、縫制服，一件一件把三個孩子的學費「車」出來。她說「車」這個字的時候，腳下正好踩了一圈，針頭上下跳動，好像在替她點頭。</p><p>我上國中那年，外婆的眼睛開始不好，穿針要試好幾次。她把線頭含在嘴裡抿尖，瞇著眼對準針孔，線卻總是從旁邊滑過去。我說：「我幫妳。」她把線交給我，又搶了回去：「妳穿，下次我還是不會。」</p><p>後來是我先學會放棄。高中課業忙，假日回外婆家，我只顧低頭滑手機。縫紉機的喀噠聲成了背景，跟電視、跟窗外的機車聲混在一起，我再也分辨不出它。</p><p>外婆過世後，舅舅們討論怎麼處理那台機器。有人說可以賣給收舊貨的，有人說留著占空間。我沒有說話，只是掀開那塊碎花布。踏板上有兩塊明顯的凹痕，是她的腳掌幾十年來踩在同一個位置磨出來的。我把腳放上去，大小不合，凹痕比我的腳短了一截。</p><p>我最後把它搬回宿舍。室友問我會不會用，我說不會。她又問那要它做什麼，我想了很久，說：「讓它在。」</p><p>現在我偶爾會掀開那塊布，學著把線頭抿尖，瞇著眼穿針。十次裡大概能成功三次。每成功一次，我就踩幾下踏板，讓針空空地跳一陣——沒有布，沒有要縫的東西，只是聽那喀噠喀噠的聲音，像聽一個人在很遠的地方，一針一針地，把什麼縫回來。</p>"
    },
    p7: {
      title: "閱讀下列甲、乙二文，回答第 21–22 題",
      html: "<p><b>甲</b>　蘇子曰：「客亦知夫水與月乎？逝者如斯，而未嘗往也；盈虛者如彼，而卒莫消長也。蓋將自其變者而觀之，則天地曾不能以一瞬；自其不變者而觀之，則物與我皆無盡也，而又何羨乎？且夫天地之間，物各有主，苟非吾之所有，雖一毫而莫取。惟江上之清風，與山間之明月，耳得之而為聲，目遇之而成色，取之無禁，用之不竭，是造物者之無盡藏也，而吾與子之所共適。」（蘇軾〈赤壁賦〉）</p><p><b>乙</b>　古希臘傳記作家普魯塔克記載，雅典人長年保存英雄忒修斯航行歸來的船，木板一旦朽壞，就拆下換上新木。日子久了，哲學家們爭論起來：當船上每一塊木板都換過一次，它還是忒修斯的那艘船嗎？如果有人把拆下的舊木板收集起來，重新拼成一艘船，哪一艘才是「真的」？</p><p>這個難題後來常被拿來問人自己。我們身體裡的細胞不斷汰換，例如紅血球的壽命約一百二十天，皮膚表層也持續剝落更新；不過，流傳甚廣的「人體每七年全部換新」並不精確，大腦中多數神經元會伴隨我們一生。即使如此，十年前的你與今天的你，構成身體的物質也已大不相同。那麼，「我」究竟是什麼？</p><p>一種回答是：同一性不在材料，而在延續。船之所以還是那艘船，是因為它一直被同一群人用同一種方式照料、命名、紀念；人之所以還是同一個人，是因為記憶與經驗一天接著一天，沒有斷線。換句話說，問「它是不是原來那一個」，或許比不上問「它和過去之間，有沒有一條沒有斷掉的線」。</p><p>另一種回答則乾脆拆掉問題：同一或不同，取決於我們用什麼尺度去看。若以每一塊木板為單位，它早已面目全非；若以「雅典人紀念英雄的那艘船」為單位，它從未改變。</p>"
    },
    p8: {
      title: "閱讀下列甲、乙、丙三文，回答第 23–24 題",
      html: "<p><b>甲</b>　古之學者必有師。師者，所以傳道、受業、解惑也。人非生而知之者，孰能無惑？惑而不從師，其為惑也，終不解矣。……是故弟子不必不如師，師不必賢於弟子，聞道有先後，術業有專攻，如是而已。（韓愈〈師說〉）</p><p><b>乙</b>　吾嘗終日而思矣，不如須臾之所學也；吾嘗跂而望矣，不如登高之博見也。登高而招，臂非加長也，而見者遠；順風而呼，聲非加疾也，而聞者彰。假輿馬者，非利足也，而致千里；假舟楫者，非能水也，而絕江河。君子生非異也，善假於物也。（《荀子．勸學》）</p><p><b>丙</b>　一位高中老師在課堂上做了一個小實驗。她讓兩組學生寫同一篇關於家鄉河川的報告：第一組可以使用生成式 AI，第二組只能查閱圖書館資料、訪談社區長輩。一週後，第一組的報告結構工整、文句流暢；第二組的報告錯字較多，段落也較鬆散。</p><p>第二週，老師請每位學生不看稿，向全班說明「這條河為什麼在二十年前改道」。第二組多數人能說出訪談中聽到的細節，甚至補充長輩口中的洪水記憶；第一組有不少人支吾其詞，只記得報告裡的幾個關鍵詞。</p><p>老師在黑板上寫下：「借來的翅膀，也要自己學會拍。」她說，工具能把人送到遠方，但能不能在遠方站穩，取決於出發前自己準備了什麼。她並不禁止學生使用 AI，只要求一件事：先自己想過、查過、寫過一次，再讓工具幫忙修改，並在報告末尾註明哪些地方用了它、為什麼用。</p>"
    },
    p9: {
      title: "閱讀下文，回答第 27 題",
      html: "<p>多數人走進博物館，第一眼看的是展品，第二眼看的是說明牌。說明牌通常只有短短幾行：名稱、年代、材質、出土地點。這些資訊看似客觀，其實每一行都是選擇的結果。</p><p>以一只清代的瓷碗為例，說明牌若寫「官窯，乾隆年製」，觀眾的目光便被引向工藝與皇權；若寫「打撈自某港口外的沉船，同批貨物尚有茶葉與絲綢」，觀眾想到的則是海上貿易與遠方的買家。碗沒有改變，改變的是它被放進哪一個故事。</p><p>近年有些博物館開始在說明牌上留白，或並列不同來源的說法，甚至邀請觀眾寫下自己的解讀。有人批評這是策展人放棄責任；也有人認為，承認「說明」本身帶有立場，反而是對觀眾最誠實的尊重。</p><p>說明牌的字數總是有限，沒寫出來的部分，往往比寫出來的更多。懂得追問「還有什麼沒說」，才算真正開始參觀。</p>"
    },
    p10: {
      title: "閱讀下文，回答第 31 題",
      html: "<p>一九六〇年代末，加拿大作曲家謝弗（R. Murray Schafer）發起「世界聲景計畫」，主張像研究地景一樣研究「聲景」：一個地方的聲音，如何構成居民對那裡的感受。他把聲音大致分成三類：作為背景、持續存在而少被察覺的「基調音」；會引起注意、帶有訊號作用的「信號音」；以及具有地方特色、被社群珍視的「標誌音」。</p><p>用這套眼光聽臺灣，許多日常聲音忽然有了意義。冷氣機與機車引擎的低鳴是城市的基調音，我們早已充耳不聞；平交道的噹噹聲、捷運關門前的提示音則是信號音，一響起，身體便自動反應。至於標誌音，最常被舉例的恐怕是垃圾車播放的〈給愛麗絲〉與〈少女的祈禱〉——對許多旅居海外的人來說，這兩段旋律比任何地標都更像「家」。</p><p>聲景研究提醒我們，噪音管制只是聲音政策的一半。降低分貝固然重要，但一座城市若只追求安靜，可能也會把值得保存的聲音一併抹去。有些地方開始為老市場的叫賣聲、廟埕的鑼鼓聲錄音存檔，有些學校讓學生帶著錄音機走進社區，畫出自己的「聲音地圖」。</p><p>當然，同一種聲音在不同人耳中，身分可能完全不同。對附近居民而言，夜市的喧鬧也許是擾人的噪音；對遠道而來的遊客，它卻是旅行記憶裡的標誌音。聲音沒有固定的分類，分類取決於傾聽的人，以及他和那個地方的關係。</p>"
    },
    p11: {
      title: "第貳部分　混合題：閱讀下列甲、乙二文，回答第 32–36 題",
      html: "<p><b>甲</b>　板印書籍，唐人尚未盛為之。自馮瀛王始印五經，已後典籍皆為板本。慶曆中，有布衣畢昇，又為活板。其法用膠泥刻字，薄如錢脣，每字為一印，火燒令堅。先設一鐵板，其上以松脂、蠟和紙灰之類冒之。欲印，則以一鐵範置鐵板上，乃密布字印。滿鐵範為一板，持就火煬之；藥稍鎔，則以一平板按其面，則字平如砥。若止印三二本，未為簡易；若印數十百千本，則極為神速。常作二鐵板，一板印刷，一板已自布字，此印者纔畢，則第二板已具，更互用之，瞬息可就。每一字皆有數印，如之、也等字，每字有二十餘印，以備一板內有重複者。不用，則以紙帖之，每韻為一帖，木格貯之。有奇字素無備者，旋刻之，以草火燒，瞬息可成。不以木為之者，文理有疏密，沾水則高下不平，兼與藥相粘，不可取；不若燔土，用訖再火令藥鎔，以手拂之，其印自落，殊不沾汙。昇死，其印為予群從所得，至今保藏。（沈括《夢溪筆談．活板》）</p><p class='small mute'>注：冒，覆蓋。鐵範，鐵製的框子。煬，烘烤。砥，磨刀石，形容平整。燔土，燒過的泥土。群從，堂兄弟及姪輩。</p><p><b>乙</b>　（以下為擬作的鑄字行老師傅口述紀錄）</p><p>我十六歲進鑄字行當學徒，第一年不准碰鉛，只准「撿字」。師傅給我一張稿子，我得在幾萬個鉛字的架子之間來回走，把字一個一個撿進字盤。架子不是照筆畫排，是照「常用不常用」排：「的」「是」「一」擺在伸手就到的地方，一格就塞了好幾百個；冷僻字放在最上層、最角落，要墊腳才拿得到。</p><p>撿完字要排版，排完要印，印完還得「還字」——把每個字放回原來的格子。年輕人最討厭還字，覺得是做白工，可是師傅說，還字還錯一個，下一個撿字的人就會撿錯一個，錯誤是會傳下去的。</p><p>最忙的年代，我們同時排兩副版：這副在印，那副在排，印好了立刻換上，機器幾乎不停。客人來拿東西，常問怎麼這麼快，我說不是我們快，是我們不讓機器等人。</p><p>後來電腦排版來了，訂單一年少過一年。有人勸我把鉛字當廢金屬賣掉。我捨不得，不是因為值錢，是因為每個字的「肩膀」都被手指磨亮了，那是好幾代撿字工的手。現在偶爾有設計系的學生來，說想做「有溫度的字」。我教他們撿字，他們撿不到十分鐘就喊累。我跟他們說，溫度不是字給你的，是你花時間給字的。</p>"
    }
  },

  questions: [
    {
      section: "第壹部分、選擇題（占 76 分）　一、單選題（占 48 分）",
      sectionNote: "說明：第 1 題至第 24 題，每題 4 個選項，其中只有 1 個是正確或最適當的選項，請劃記在答題卷之「選擇題答案區」。各題答對者，得 2 分；答錯、未作答或劃記多於 1 個選項者，該題以零分計算。",
      points: 2, topic: "字音字形", level: "易",
      stem: "下列各組「」內的字，讀音相同的是：",
      options: ["水流「湍」急／「揣」測心意", "思慮「縝」密／「填」補空缺", "古道「棧」橋／笑容「綻」放", "「贍」養父母／「瞻」仰遺容"],
      answer: 2,
      explain: "(C) 棧、綻都念 ㄓㄢˋ，讀音相同。(A) 湍 ㄊㄨㄢ／揣 ㄔㄨㄞˇ，聲旁相同但讀音不同。(B) 縝 ㄓㄣˇ／填 ㄊㄧㄢˊ。(D) 贍 ㄕㄢˋ／瞻 ㄓㄢ，一個是去聲、聲母也不同。"
    },
    {
      points: 2, topic: "字音字形", level: "易",
      stem: "下列文句，完全沒有錯別字的是：",
      options: ["他做事向來按步就班，從不心存僥倖", "面對突如其來的質疑，她不卑不亢地說明立場，令在場者刮目相看", "球隊趁著對手體力下滑，一股作氣連得五分", "這次比賽雖然落敗，但只要再接再勵，明年仍大有可為"],
      answer: 1,
      explain: "(B) 全句用字正確。(A)「按步就班」應作「按部就班」，部指門類，班指次序。(C)「一股作氣」應作「一鼓作氣」，典出《左傳》曹劌論戰，擊第一通鼓時士氣最盛。(D)「再接再勵」應作「再接再厲」，厲通「礪」，磨利之意。"
    },
    {
      points: 2, topic: "詞語成語", level: "中",
      stem: "下列文句「」內的成語，使用最恰當的是：",
      options: ["他的演講內容「差強人意」，全場聽眾起立鼓掌，掌聲久久不歇", "這部推理小說情節「無所不至」，讀者一翻開就欲罷不能", "老街兩旁的店家「鱗次櫛比」，假日總是擠滿了遊客", "颱風來襲前，他「首當其衝」地報名救災志工，成為班上第一位"],
      answer: 2,
      explain: "(C) 鱗次櫛比：像魚鱗、梳齒般密密排列，形容房屋密集，用於老街店家恰當。(A) 差強人意：大致還能令人滿意，程度只是「還可以」，與「全場起立鼓掌」矛盾。(B) 無所不至：常指什麼壞事都做得出來（含貶義），另一義為「無處不到」，兩義都不能形容情節精彩。(D) 首當其衝：最先受到衝擊或災害，不是「搶第一個去做」。"
    },
    {
      points: 2, topic: "語法修辭", level: "中",
      stem: "「春風風人」的第二個「風」字，原為名詞，在此作動詞用，意為「吹拂」。下列「」內的字，同樣由名詞轉作動詞使用的是：",
      options: ["「衣」錦還鄉", "「水」陸草木之花", "「一」夫當關", "「綠」水青山"],
      answer: 0,
      explain: "(A)「衣」原為名詞「衣服」，在「衣錦還鄉」中作動詞「穿」（音 ㄧˋ），屬名詞轉動詞。(B)「水陸」為名詞，指水中與陸上，仍是名詞。(C)「一」是數詞，修飾「夫」。(D)「綠」是形容詞，修飾「水」，詞性未轉變。"
    },
    {
      points: 2, topic: "篇章組織", level: "中",
      stem: "閱讀下文，選出依序最適合填入□內的選項：<br>走進一座陌生城市，多數人會先打開手機地圖。□□□□<br>甲、於是我們抵達了每一個目的地，卻說不出沿途經過什麼<br>乙、它總是用最短的路線，把我們從一個點送到另一個點<br>丙、偶爾關掉導航，迷一點路，城市才會用街角與氣味回答我們<br>丁、地圖很少出錯，錯的是我們把「到達」誤認為「認識」",
      options: ["甲乙丙丁", "丁乙丙甲", "乙甲丁丙", "丙乙甲丁"],
      answer: 2,
      explain: "(C) 乙句的「它」承接前文的「手機地圖」，必須接在最前；甲句「於是」說明乙的結果——只抵達、不認識；丁句由此下判斷，指出錯在把「到達」當「認識」；丙句提出解方作結，順序為乙甲丁丙。(A) 甲句「於是」放在開頭沒有前因。(B) 丁句開頭先下結論，「它」字卻要等到乙句才出現，指代不清。(D) 丙句的解方放在最前，缺少問題的鋪陳。"
    },
    {
      points: 2, topic: "應用文", level: "易",
      stem: "下列題辭與使用場合的搭配，最恰當的是：",
      options: ["賀醫院開業：鴻案相莊", "賀友人喜獲千金：弄璋之喜", "輓女性長輩：福壽全歸", "賀友人新居落成：美輪美奐"],
      answer: 3,
      explain: "(D) 美輪美奐形容房屋高大華美，可賀新居落成。(A) 鴻案相莊出自梁鴻、孟光夫妻相敬，用於賀婚；賀醫院開業宜用「杏林春暖」「懸壺濟世」。(B) 璋為玉器，古人生男孩給他玩玉，「弄璋」賀生男；生女應用「弄瓦之喜」。(C) 福壽全歸用於男性長輩之喪；女喪宜用「駕返瑤池」「懿德長昭」等。"
    },
    {
      points: 2, topic: "文學與國學常識", level: "易",
      stem: "下列關於文學與典籍的敘述，正確的是：",
      options: ["《史記》依年月先後記事，是中國第一部編年體通史", "唐代古文運動由歐陽脩領導，主張廢棄駢文、文以明道", "《詩經》以四言為主，依性質分為風、雅、頌，是現存最早的詩歌總集", "元曲包含散曲與雜劇，其中散曲有科白，可登臺演出"],
      answer: 2,
      explain: "(C) 正確。(B) 唐代古文運動由韓愈、柳宗元領導；歐陽脩是宋代古文運動的領袖。(A)《史記》是紀傳體通史，以人物傳記為中心；編年體的代表如《左傳》《資治通鑑》。(D) 雜劇有科（動作）、白（說白），可上臺演出；散曲只供清唱，沒有科白。"
    },
    {
      points: 2, topic: "語法修辭", level: "中",
      stem: "下列詩文，使用「擬人」手法的是：",
      options: ["白髮三千丈，緣愁似箇長", "舉杯邀明月，對影成三人", "隨意春芳歇，王孫自可留", "山不在高，有仙則名"],
      answer: 1,
      explain: "(B) 李白把明月當作可以「邀請」的朋友，與影子合成「三人」，是將物擬作人的轉化手法。(A) 以「三千丈」形容白髮之長，屬誇飾。(C) 寫春花雖謝、山居仍可久留，是直敘並化用典故，沒有擬人。(D) 以山不在高而有仙則名作類比，引出陋室因主人德行而可貴，並未把山寫成人。"
    },
    {
      points: 2, topic: "文言字詞", level: "中",
      stem: "下列各組「」內的字，前後意義相同的是：",
      options: ["師者，「所以」傳道、受業、解惑也／吾「所以」為此者，以先國家之急而後私讎也", "青，取之「於」藍／苛政猛「於」虎也", "君子生非異也，善假「於」物也／冰，水為之，而寒「於」水", "先自度其足，而置「之」其坐／擇其善者而從「之」"],
      answer: 3,
      explain: "(D) 兩個「之」都是代詞：前者指量好的尺碼，後者指「善者」，意義相同。(A) 前者「所以」＝用來……的（人）；後者「所以」＝……的原因。(B) 前者「於」＝從；後者「於」＝比。(C) 前者「於」引介憑藉的對象，善假於物＝善於借助外物；後者「於」＝比。"
    },
    {
      passage: "p1", points: 2, topic: "白話閱讀", level: "中",
      stem: "依據上文，下列敘述最符合作者觀點的是：",
      options: ["等待時時間感會被縮短，因此人們低估了自己隊伍的速度", "三條隊伍速度相同時，自己所排的隊伍最慢的機率為三分之二", "「選哪排都輸」的感受，部分來自人們較常注意並記住對自己不利的時刻", "「單一長隊、多個櫃檯」的設計能有效縮短顧客的平均等待時間"],
      answer: 2,
      explain: "(C) 第三段說我們看見的恰好是隔壁移動的瞬間，第四段說挫折經驗更容易被記住，合起來正是「較常注意並記住對自己不利的時刻」。(B) 文中說「至少有一排比你快」的機率是三分之二，不是「自己最慢」；三排速度相同時自己最慢的機率是三分之一。(A) 文中說時間感會被「拉長」，不是縮短。(D) 末段明言平均等待時間「未必因此縮短」，減少的是抱怨。"
    },
    {
      passage: "p1", points: 2, topic: "白話閱讀", level: "易",
      stem: "文末提到改為「單一長隊」後抱怨明顯減少，依上文脈絡，最能說明其原因的是：",
      options: ["顧客對等待時間的感受因而變得準確", "消除了可供比較的對象，挫折感失去了參照", "每個櫃檯的結帳速度變得完全一致", "顧客記憶中不愉快的排隊經驗因此被刪除"],
      answer: 1,
      explain: "(B) 末段破折號後直接說明：「再也沒有隔壁那一排可以比較了」。沒有比較對象，「選錯隊」的挫折感就無從產生。(A) 文中沒有說單一長隊能讓時間感變準確，等待時時間感被拉長的現象依然存在。(C) 文中未提櫃檯速度一致，而且單一長隊的設計本來就是「哪個櫃檯空了就去哪裡」，不需速度一致。(D) 記憶不會被「刪除」，文中也無此說法。"
    },
    {
      points: 2, topic: "圖表閱讀", level: "易",
      stem: "下圖為某市一項（虛構）調查：高一與高三學生平日每天花在三類讀物上的平均時間。依據圖中資料，下列推論最合理的是：",
      fig: "<svg viewBox='0 0 340 232' width='340' role='img' aria-label='高一與高三學生每日閱讀時間長條圖：高一紙本書18分、電子書12分、社群貼文45分；高三紙本書25分、電子書10分、社群貼文30分'><g style='stroke:var(--line);stroke-width:1'><line x1='44' y1='160' x2='300' y2='160'/><line x1='44' y1='130' x2='300' y2='130'/><line x1='44' y1='100' x2='300' y2='100'/><line x1='44' y1='70' x2='300' y2='70'/><line x1='44' y1='40' x2='300' y2='40'/></g><line x1='44' y1='190' x2='300' y2='190' style='stroke:var(--ink);stroke-width:1.2'/><line x1='44' y1='40' x2='44' y2='190' style='stroke:var(--ink);stroke-width:1.2'/><g font-size='11' text-anchor='end' style='fill:var(--mute)'><text x='38' y='194'>0</text><text x='38' y='164'>10</text><text x='38' y='134'>20</text><text x='38' y='104'>30</text><text x='38' y='74'>40</text><text x='38' y='44'>50</text></g><text x='8' y='30' font-size='11' style='fill:var(--mute)'>分鐘／日</text><rect x='62' y='136' width='26' height='54' style='fill:var(--blue)'/><rect x='92' y='154' width='26' height='36' style='fill:var(--green)'/><rect x='122' y='55' width='26' height='135' style='fill:var(--yellow)'/><rect x='192' y='115' width='26' height='75' style='fill:var(--blue)'/><rect x='222' y='160' width='26' height='30' style='fill:var(--green)'/><rect x='252' y='100' width='26' height='90' style='fill:var(--yellow)'/><g font-size='11' text-anchor='middle' style='fill:var(--ink)'><text x='75' y='131'>18</text><text x='105' y='149'>12</text><text x='135' y='50'>45</text><text x='205' y='110'>25</text><text x='235' y='155'>10</text><text x='265' y='95'>30</text></g><g font-size='13' text-anchor='middle' font-weight='700' style='fill:var(--ink)'><text x='105' y='208'>高一</text><text x='235' y='208'>高三</text></g><g font-size='11' style='fill:var(--ink)'><rect x='176' y='14' width='10' height='10' style='fill:var(--blue)'/><text x='190' y='23'>紙本書</text><rect x='230' y='14' width='10' height='10' style='fill:var(--green)'/><text x='244' y='23'>電子書</text><rect x='284' y='14' width='10' height='10' style='fill:var(--yellow)'/><text x='298' y='23'>社群</text></g><text x='170' y='226' font-size='11' text-anchor='middle' style='fill:var(--mute)'>社群＝社群平臺貼文；數據為命題用虛構資料</text></svg>",
      options: ["兩個年級中，社群貼文都是每天閱讀時間最長的類型", "高三學生每天的閱讀總時間多於高一學生", "高三學生閱讀紙本書的時間是高一學生的兩倍", "電子書的閱讀時間隨年級升高而增加"],
      answer: 0,
      explain: "(A) 高一社群 45 分鐘，多於紙本 18、電子 12；高三社群 30 分鐘，多於紙本 25、電子 10，兩個年級都以社群貼文最長。(B) 高一總計 18＋12＋45＝75 分鐘，高三 25＋10＋30＝65 分鐘，高三較少。(C) 25 不到 18 的兩倍（36）。(D) 電子書由 12 分鐘降為 10 分鐘，是減少。"
    },
    {
      passage: "p3", points: 2, topic: "文言閱讀", level: "中",
      stem: "關於甲文王子猷「造門不前而返」，下列解讀最恰當的是：",
      options: ["行舟整夜，天明後雪勢轉大，只得折返", "戴安道恰巧外出，王子猷撲空而回", "王子猷擔心深夜造訪失禮，到了門口才猶豫退縮", "他看重的是一路乘興而行的心境，而不是見到友人的結果"],
      answer: 3,
      explain: "(D) 王子猷自己說「吾本乘興而行，興盡而返，何必見戴」，可見訪友的意義在於興致的實現，興致已盡，見不見面並不重要。(A) 文中沒有提到雪勢轉大，且「經宿方至」是已經抵達。(B) 文中沒有說戴安道不在家，是王子猷「不前」，主動不進門。(C) 他本來就是深夜出發，並無擔心失禮的描寫，返回的理由是「興盡」。"
    },
    {
      passage: "p3", points: 2, topic: "文言閱讀", level: "易",
      stem: "綜合甲、乙二文，最能概括王子猷形象的是：",
      options: ["任情適性，重視內心感受甚於世俗的合理考量", "謹慎持重，凡事三思而後行", "熱衷交遊，以結識名士為人生樂事", "生活簡樸，不願為小事麻煩他人"],
      answer: 0,
      explain: "(A) 甲文雪夜興起就乘船訪友、到門口又興盡而返；乙文只是暫住也要種竹，別人覺得多此一舉，他卻說「何可一日無此君」。兩事都顯示他依自己的興致與喜好行事，不理會一般人眼中是否「划算、合理」。(B) 夜半說走就走、興盡即返，與謹慎持重相反。(C) 到了友人門口卻不見，可見他在意的不是交遊。(D) 暫住別人的空宅也要令人種竹，正是不嫌麻煩，與「簡樸、不麻煩他人」不符。"
    },
    {
      passage: "p4", points: 2, topic: "古今對讀", level: "中",
      stem: "丙文中小林的哪一個表現，與甲文鄭人「寧信度，無自信也」的心態最相近？",
      options: ["醒來時明明精神飽滿，看到分數偏低，便認定自己沒睡好", "為了改善睡眠品質，決定固定每天起床的時間", "接受醫師建議，睡前減少使用手機", "回診時向醫師描述自己使用手錶的情形"],
      answer: 0,
      explain: "(A) 鄭人寧可相信量好的尺碼，也不相信自己的腳；小林寧可相信手錶的分數，也不相信自己醒來時「渾身輕鬆」的感受，兩者都是捨棄親身感受、盲信外在標準。(B)(C) 固定起床時間、睡前少用手機都是醫師的建議，屬合理調整，且 (B) 是醫師建議而非小林自發的偏執。(D) 向醫師描述情形是尋求專業意見，與盲信工具無關。"
    },
    {
      passage: "p4", points: 2, topic: "古今對讀", level: "中",
      stem: "乙文楚人「刻舟求劍」的錯誤，與下列何者最為相似？",
      options: ["因為一次失敗的經驗，便再也不敢嘗試同樣的事", "聽從多數人的意見，放棄了自己原本正確的判斷", "明知方法錯誤，仍為了面子堅持到底", "用多年前的道路資料規劃今天的行車路線，卻沒考慮道路早已改建"],
      answer: 3,
      explain: "(D) 楚人以船上的刻痕找劍，忽略「舟已行矣，而劍不行」，情況已變而方法不變；用舊資料規劃新路況，同樣是拿靜止的標記應付變動的現實，《呂氏春秋．察今》正是藉此說明治事要因時制宜。(A) 是因噎廢食式的畏縮，不是忽略變化。(B) 是盲從他人，楚人並未聽從誰。(C) 楚人並不自知方法錯誤，不是「明知仍堅持」。"
    },
    {
      passage: "p5", points: 2, topic: "詩詞", level: "難",
      stem: "關於甲、乙二詩的形式，下列敘述正確的是：",
      options: ["二詩皆為五言律詩，偶數句末的韻腳屬於同一韻部", "二詩皆為五言絕句，每首四聯，聯聯對仗", "甲詩首聯不對仗，乙詩首聯對仗工整", "二詩頷聯皆不對仗，至頸聯才開始對仗"],
      answer: 0,
      explain: "(A) 二詩皆八句、每句五字，為五言律詩。甲詩韻腳舟、流、休、鷗，乙詩韻腳秋、流、舟、留，都屬平聲「尤」韻。(B) 絕句只有四句（兩聯），二詩為八句的律詩。(C) 甲詩首聯「細草微風岸／危檣獨夜舟」對仗工整；乙詩首聯「空山新雨後／天氣晚來秋」並不對仗，敘述正好相反。(D) 律詩頷聯必須對仗：「星垂平野闊／月湧大江流」「明月松間照／清泉石上流」都是對仗句。"
    },
    {
      passage: "p5", points: 2, topic: "詩詞", level: "中",
      stem: "下列關於甲、乙二詩情意的說明，最恰當的是：",
      options: ["甲詩以「天地一沙鷗」表現詩人擺脫官場、自由無羈的得意", "乙詩以「竹喧歸浣女」寫浣女喧鬧，暗諷世俗的擾攘不休", "二詩皆藉月夜景色抒發思念故鄉之情", "甲詩以壯闊天地反襯個人的漂泊孤獨，乙詩則藉山居清景表達願意留居山中的心意"],
      answer: 3,
      explain: "(D) 甲詩「星垂平野闊，月湧大江流」景象壯闊，對照「危檣獨夜舟」「天地一沙鷗」，更顯一身孤零漂泊；乙詩寫雨後秋山的清新與村民生活的和樂，末句反用〈招隱士〉，表示山中可以久留。(A) 沙鷗在天地間飄飄無依，表現的是漂泊無依的悲涼，加上「官應老病休」的自嘲，並非得意。(B) 浣女歸來的笑語是山居生活的活潑生氣，與暗諷無關。(C) 乙詩寫的是安於山居，沒有思鄉之意。"
    },
    {
      passage: "p6", points: 2, topic: "白話閱讀", level: "中",
      stem: "關於本文的寫作手法，下列敘述最恰當的是：",
      options: ["開頭先寫外婆過世，再以倒敘追憶童年往事", "以「踏板上的凹痕」具體呈現外婆長年勞動的歲月痕跡", "藉由舅舅與室友的對話，凸顯作者與家人之間的激烈衝突", "結尾以縫紉機的聲音，象徵現代科技終將取代傳統手藝"],
      answer: 1,
      explain: "(B)「是她的腳掌幾十年來踩在同一個位置磨出來的」，凹痕把抽象的「辛勞歲月」化為看得見的實物；作者把腳放上去「凹痕比我的腳短了一截」，也帶出人已不在的失落。(A) 文章從童年「小時候」寫起，依時間順序推進，外婆過世在後半才出現，屬順敘。(C) 舅舅們只是討論處置方式，室友只是發問，並無激烈衝突。(D) 結尾「把什麼縫回來」寫的是對外婆的思念與情感的修補，不是科技取代傳統。"
    },
    {
      passage: "p6", points: 2, topic: "白話閱讀", level: "易",
      stem: "外婆把線交給作者後又搶回去，說：「妳穿，下次我還是不會。」這句話最可能透露外婆的心意是：",
      options: ["不信任孫女的能力，擔心她弄壞縫紉機", "不願依賴他人，想守住自己還能做到的事", "責怪孫女平日不肯幫忙，事到臨頭才出手", "想藉機教孫女穿針，把縫紉技藝傳下去"],
      answer: 1,
      explain: "(B) 外婆眼力衰退，卻堅持自己穿針，因為別人代勞一次，「下次我還是不會」，表現她不願依賴、想保有自理能力與尊嚴的心情。(A) 外婆擔心的是「自己不會」，不是孫女會弄壞機器。(C) 此時作者正主動幫忙，談不上「平日不肯」，文中也無責怪語氣；作者「學會放棄」是在之後的高中時期。(D) 外婆是把線「搶回去」自己穿，並非要教孫女。"
    },
    {
      passage: "p7", points: 2, topic: "古今對讀", level: "中",
      stem: "甲文中蘇軾以「水」與「月」為例說明的道理，下列詮釋最恰當的是：",
      options: ["從變動的角度看，天地萬物瞬息即逝；從不變的角度看，萬物與我都沒有窮盡", "江水日夜奔流而不曾減少，可見自然資源取之不盡，應積極開發利用", "月有盈虧而終歸消逝，人生亦當及時行樂", "清風明月屬於造物者所有，凡人只能遠觀而不可據為己有"],
      answer: 0,
      explain: "(A) 正是「自其變者而觀之，則天地曾不能以一瞬；自其不變者而觀之，則物與我皆無盡也」的意思：水一直流卻未曾流盡，月有圓缺卻沒有增減，觀看角度不同，結論就不同。(B) 蘇軾談的是看待變與不變的人生態度，並未主張開發資源。(C) 文中說月「卒莫消長」，最終並無增減，也沒有及時行樂之意。(D) 蘇軾說清風明月「取之無禁，用之不竭」，是「吾與子之所共適」，人人都能享有，並非只能遠觀。"
    },
    {
      passage: "p7", points: 2, topic: "古今對讀", level: "難",
      stem: "下列對甲、乙二文的比較，最恰當的是：",
      options: ["甲文主張萬物皆在變動，乙文則主張萬物恆常不變", "二文都以具體數據說明物質會不斷汰換更新", "乙文末段「取決於我們用什麼尺度去看」，與甲文「自其變者而觀之……自其不變者而觀之」的思考方式相近", "乙文的「延續說」，與甲文「物各有主，苟非吾之所有，雖一毫而莫取」的觀點一致"],
      answer: 2,
      explain: "(C) 乙文末段指出：以木板為單位，船已面目全非；以「紀念英雄的船」為單位，它從未改變。這與蘇軾「從變的角度看／從不變的角度看」相同，都是以觀看的角度或尺度決定「變或不變」的答案。(A) 甲文同時承認變與不變，乙文也沒有主張萬物不變。(B) 只有乙文提到紅血球約一百二十天等數據，甲文沒有。(D)「物各有主」談的是不取非分之物，與「同一性在於延續」無關。"
    },
    {
      passage: "p8", points: 2, topic: "古今對讀", level: "易",
      stem: "依據甲文，下列何者最符合韓愈對「師」的看法？",
      options: ["老師必須年長位尊，才有資格傳道授業", "只要在某方面聞道較早或術業專精，就可以成為他人的老師", "學生的學問終究無法超越老師，因此應終身從師", "求學者應先讓自己沒有疑惑，再去拜師學習"],
      answer: 1,
      explain: "(B)「聞道有先後，術業有專攻」，誰先懂、誰專精，誰就可以為師，與年齡地位無關。(A) 韓愈正是反對以年長、位尊作為從師的條件。(C) 文中說「弟子不必不如師，師不必賢於弟子」，學生可能勝過老師。(D) 文中說「人非生而知之者，孰能無惑」，正因有惑才要從師，順序相反。"
    },
    {
      passage: "p8", points: 2, topic: "古今對讀", level: "難",
      stem: "關於乙文「善假於物」與丙文老師的做法，下列敘述最恰當的是：",
      options: ["丙文老師禁止學生借助工具，與乙文的主張正好相反", "二者都肯定借助外物的價值，但丙文老師進一步強調使用者自身的準備與思考", "乙文認為外物比個人努力更重要，丙文老師也持相同看法", "丙文的實驗結果證明：使用工具的學生，學習成效必然較差"],
      answer: 1,
      explain: "(B) 荀子以輿馬、舟楫為喻，肯定君子「善假於物」；丙文老師也說「工具能把人送到遠方」、不禁止 AI，但要求先自己想過、查過、寫過，即「借來的翅膀，也要自己學會拍」，在肯定外物之外更強調自身準備。(A) 丙文明言老師「並不禁止學生使用 AI」。(C) 乙文開頭說「吾嘗終日而思矣，不如須臾之所學也」，強調的是學習，並未主張外物比努力重要；丙文老師更重視自己的準備。(D) 一個班級的小實驗不能證明「必然」，老師的結論也不是工具有害，而是使用方式的問題。"
    },
    {
      section: "二、多選題（占 28 分）",
      sectionNote: "說明：第 25 題至第 31 題，每題 5 個選項，其中至少有 1 個是正確的選項，請將正確選項劃記在答題卷之「選擇題答案區」。各題之選項獨立判定，所有選項均答對者，得 4 分；答錯 1 個選項者，得 2.4 分；答錯 2 個選項者，得 0.8 分；答錯多於 2 個選項或所有選項均未作答者，該題以零分計算。",
      type: "multi", points: 4, topic: "詞語成語", level: "中",
      stem: "下列文句「」內的詞語，使用恰當的是：",
      options: ["這位老匠師做了一輩子木工，談起榫卯結構總是「如數家珍」", "颱風過後，沿海許多房屋「付之一炬」，令人不忍卒睹", "她說話「言簡意賅」，三兩句就把問題的重點說清楚", "他「目無全牛」，連最基本的操作步驟都看不懂", "這座城市入夜後燈火通明，天際線「蓬蓽生輝」"],
      answer: [0, 2],
      explain: "(A) 如數家珍：像數自家珍寶一樣清楚熟悉，形容對事物十分了解，用於老匠師談榫卯恰當。(C) 言簡意賅：言語簡單而意思完備，恰當。(B) 付之一炬：被一把火燒光，颱風造成的是風災水患，不宜使用。(D) 目無全牛：出自庖丁解牛，形容技藝純熟，眼中只見牛的筋骨間隙，不是「看不懂」。(E) 蓬蓽生輝：謙稱貴客到訪使自己簡陋的家增添光彩，不能形容城市夜景。"
    },
    {
      type: "multi", points: 4, topic: "文言字詞", level: "難",
      stem: "下列各組「」內的字，前後意義相同的是：",
      options: ["兔「走」觸株，折頸而死／他「走」進教室，向老師問好", "登斯樓也，則有「去」國懷鄉／面對升學與就業，他「去」留兩難", "自其變者而觀之，則天地「曾」不能以一瞬／「曾」經滄海難為水", "親友相見，「涕」泗縱橫／收到這份援助，災民感激「涕」零", "雙方短「兵」相接／這場勝仗幾乎「兵」不血刃"],
      answer: [1, 3, 4],
      explain: "(B) 兩個「去」都是離開：去國＝離開國都，去留＝離開或留下。(D) 兩個「涕」都是眼淚（古代「泗」才指鼻涕）。(E) 兩個「兵」都是兵器：短兵相接＝用刀劍等短兵器近身搏鬥；兵不血刃＝兵器沒有沾血。(A)「兔走觸株」的「走」是跑；「走進教室」的「走」是步行，古今義不同。(C)「曾不能以一瞬」的「曾」音 ㄗㄥ，表示「竟然、簡直」；「曾經滄海」的「曾」音 ㄘㄥˊ，表示過去經歷，意義不同。"
    },
    {
      passage: "p9", type: "multi", points: 4, topic: "白話閱讀", level: "中",
      stem: "依據上文，下列敘述正確的是：",
      options: ["作者認為說明牌上的名稱、年代等資訊都是客觀事實，不涉及任何選擇", "作者主張博物館應全面取消說明牌，讓觀眾自由詮釋展品", "瓷碗的例子說明：相同展品可能因敘述角度不同，引導觀眾產生不同的聯想", "作者明確支持「留白是策展人放棄責任」的批評", "作者期待觀眾在閱讀說明之外，主動思考被省略的部分"],
      answer: [2, 4],
      explain: "(C) 第二段：同一只碗，寫「官窯」引向工藝皇權，寫「沉船貨物」引向海上貿易，「碗沒有改變，改變的是它被放進哪一個故事」。(E) 末段：「懂得追問『還有什麼沒說』，才算真正開始參觀。」(A) 第一段說這些資訊「看似客觀，其實每一行都是選擇的結果」，正好相反。(B) 文中只提到「有些博物館」嘗試留白或並列說法，作者並未主張全面取消說明牌。(D) 作者只是並陳兩種看法，從末段立場看，反而較傾向肯定承認立場的做法，並未支持批評。"
    },
    {
      type: "multi", points: 4, topic: "文學與國學常識", level: "易",
      stem: "下列關於古典作品的敘述，正確的是：",
      options: ["陶淵明〈桃花源記〉描繪一處與世隔絕、安和樂利的理想社會", "范仲淹〈岳陽樓記〉提出「先天下之憂而憂，後天下之樂而樂」的抱負", "歐陽脩〈醉翁亭記〉以「醉翁之意不在酒，在乎山水之間也」表達寄情山水之樂", "〈赤壁賦〉作者為蘇洵，他與兩個兒子蘇軾、蘇轍合稱「三蘇」", "歸有光〈項脊軒志〉以「庭有枇杷樹，吾妻死之年所手植也，今已亭亭如蓋矣」作結，寄寓對亡妻的思念"],
      answer: [0, 1, 2, 4],
      explain: "(A)(B)(C)(E) 皆正確。〈項脊軒志〉補記一段以枇杷樹作結，樹已亭亭如蓋，人卻已逝，借物寄情。(D)〈赤壁賦〉作者是蘇軾；蘇洵是蘇軾、蘇轍的父親，三人合稱三蘇，但作者寫錯。"
    },
    {
      type: "multi", points: 4, topic: "文言閱讀", level: "中",
      stem: "下列對古代典籍文句的詮釋，正確的是：",
      options: ["《論語》「君子和而不同」，意謂君子應附和眾人意見，以維持團體和諧", "《孟子》「生，亦我所欲也；義，亦我所欲也。二者不可得兼，舍生而取義者也」，表示生命與道義無法兼得時，應選擇道義", "《荀子．勸學》「青，取之於藍，而青於藍」，可用以說明後天的學習能使人超越原本的樣子", "〈師說〉「聖人無常師」，意謂聖人生而知之，無須向他人學習", "〈岳陽樓記〉「不以物喜，不以己悲」，意謂古仁人對外在事物與自身遭遇都冷漠無感"],
      answer: [1, 2],
      explain: "(B) 正確，這是孟子「舍生取義」的主張。(C) 正確，青色由藍草提煉卻比藍草更青，荀子用來比喻學習使人超越本來的自己。(A)「和而不同」是與人和諧相處，但不盲目附和；盲目附和是「同而不和」的小人。(D)「聖人無常師」指聖人沒有固定的老師，誰有所長就向誰學，下文舉孔子師郯子、萇弘、師襄、老聃為例，正是要說明聖人也從師。(E) 意思是不因外物好壞、個人得失而或喜或悲，是一種超然的胸襟，下文還說「居廟堂之高則憂其民」，並非冷漠。"
    },
    {
      type: "multi", points: 4, topic: "圖表閱讀", level: "難",
      stem: "下表為某市立圖書館（虛構）公布的年度借閱統計。依據表中數據，下列敘述正確的是：",
      fig: "<table><thead><tr><th>類別</th><th>紙本書借閱<br>（千次）</th><th>電子書借閱<br>（千次）</th></tr></thead><tbody><tr><td>文學小說</td><td>120</td><td>60</td></tr><tr><td>漫畫圖文</td><td>80</td><td>20</td></tr><tr><td>心理勵志</td><td>40</td><td>50</td></tr><tr><td>自然科普</td><td>30</td><td>15</td></tr><tr><td>歷史傳記</td><td>30</td><td>5</td></tr><tr><td><b>合計</b></td><td><b>300</b></td><td><b>150</b></td></tr></tbody></table>",
      options: ["紙本書借閱總量為電子書借閱總量的兩倍", "每一個類別的紙本書借閱量都高於電子書借閱量", "歷史傳記的電子書借閱，占電子書借閱總量的一成以上", "文學小說在紙本書與電子書兩種形式中，借閱量都居各類之冠", "自然科普的紙本書借閱量是其電子書借閱量的兩倍"],
      answer: [0, 3, 4],
      explain: "(A) 300 ÷ 150 ＝ 2，正確。(D) 文學小說紙本 120、電子 60，兩欄都是最高，正確。(E) 30 ÷ 15 ＝ 2，正確。(B) 心理勵志紙本 40 千次，少於電子書 50 千次。(C) 5 ÷ 150 ≈ 3.3%，不到一成（10%）。"
    },
    {
      passage: "p10", type: "multi", points: 4, topic: "白話閱讀", level: "難",
      stem: "依據上文，下列敘述正確的是：",
      options: ["謝弗主張聲音政策應以降低分貝為唯一目標", "「基調音」因長期存在，往往不被人們刻意察覺", "同一種聲音，可能因聆聽者與地方的關係不同，而被歸入不同類別", "作者認為聲音政策除了管制噪音，也應顧及保存具有地方意義的聲音", "依文中分類，捷運關門前的提示音屬於「標誌音」"],
      answer: [1, 2, 3],
      explain: "(B) 第一段定義基調音為「持續存在而少被察覺」，第二段也說城市低鳴「我們早已充耳不聞」。(C) 末段以夜市為例：對居民是噪音，對遊客是標誌音，「分類取決於傾聽的人，以及他和那個地方的關係」。(D) 第三段：「噪音管制只是聲音政策的一半」，並舉錄音存檔、聲音地圖等保存做法。(A) 謝弗主張研究聲景，第三段反而提醒只追求安靜會抹去值得保存的聲音。(E) 文中明確把捷運關門提示音歸為「信號音」，標誌音的例子是垃圾車音樂。"
    },
    {
      section: "第貳部分、混合題（占 24 分）",
      sectionNote: "說明：本部分共有 1 題組，選擇題每題 2 分，非選擇題配分標於各題末。限在答題卷標示題號的作答區內作答。選擇題使用 2B 鉛筆作答；非選擇題請由左而右橫式書寫，並使用筆尖較粗之黑色墨水的筆書寫，且不得使用鉛筆。",
      passage: "p11", points: 2, topic: "混合題", level: "易",
      stem: "依據甲文，畢昇不用木頭製作活字的原因是：",
      options: ["木材紋理疏密不一，沾水後高低不平，又容易和藥劑黏在一起", "木材取得不易，成本遠高於膠泥", "木字經火燒會焦裂，無法像膠泥一樣燒得堅硬", "木字刻製費時，遇到奇字無法立即補刻"],
      answer: 0,
      explain: "(A) 原文：「不以木為之者，文理有疏密，沾水則高下不平，兼與藥相粘，不可取。」文理即木材的紋理。(B) 文中沒有談到成本。(C) 文中沒有說木字會焦裂，「火燒令堅」是描述膠泥字的做法。(D)「旋刻之，以草火燒，瞬息可成」說的是膠泥字遇到奇字可以臨時補刻，並非用來比較木字。"
    },
    {
      passage: "p11", points: 2, topic: "混合題", level: "中",
      stem: "甲文「常作二鐵板，一板印刷，一板已自布字……更互用之，瞬息可就」所說的做法，與乙文哪一處敘述最相近？",
      options: ["「的」「是」「一」擺在伸手就到的地方", "印完還得「還字」，把每個字放回原來的格子", "冷僻字放在最上層、最角落，要墊腳才拿得到", "同時排兩副版：這副在印，那副在排，印好了立刻換上"],
      answer: 3,
      explain: "(D) 兩板輪流：一板印刷時另一板排字，印完立刻替換，與甲文「作二鐵板……更互用之」相同，都是讓排版與印刷同時進行，機器不必停下來等。(A)(C) 講的是依使用頻率安排字架位置，屬於撿字的效率，與兩板輪替無關；甲文中與此較接近的是「之、也等字，每字有二十餘印」。(B) 還字是印後歸位，與輪替排印無關。"
    },
    {
      passage: "p11", type: "open", points: 6, topic: "混合題", level: "中",
      stem: "依據甲文，將活板印刷的流程整理如下表。請完成表中（1）（2）（3）三個空格，用自己的話寫出該步驟的做法。<b>（每格 10 字以內，共 6 分）</b>",
      fig: "<table><thead><tr><th>步驟</th><th>做法</th></tr></thead><tbody><tr><td>製字</td><td>（1）</td></tr><tr><td>備版</td><td>鐵板上覆蓋松脂、蠟和紙灰</td></tr><tr><td>排字</td><td>（2）</td></tr><tr><td>固定</td><td>（3）</td></tr><tr><td>印刷</td><td>兩塊鐵板輪替，一印一排</td></tr><tr><td>拆版</td><td>再加熱使藥熔，以手拂落字印</td></tr></tbody></table>",
      limit: "每格 10 字以內",
      tips: ["三個空格都要找到原文對應句：「其法用膠泥刻字……」「欲印，則以一鐵範置鐵板上……」「滿鐵範為一板，持就火煬之……」", "題目要求用自己的話，關鍵動作（刻、燒、放框、排、加熱、壓平）不能漏"],
      rubric: [
        "（1）2 分：寫出「用膠泥刻字」及「用火燒硬」兩個要點；只寫出其中一點得 1 分。",
        "（2）2 分：寫出「把鐵框放在鐵板上」及「把字印緊密排入」兩個要點；只寫出其中一點得 1 分。",
        "（3）2 分：寫出「加熱使藥劑熔化」及「用平板壓平字面」兩個要點；只寫出其中一點得 1 分。",
        "超過字數限制、或關鍵字寫錯字（如膠泥、鐵範）者酌予扣分。"
      ],
      sample: "（1）膠泥刻字，再用火燒硬<br>（2）鐵框放鐵板上密排字印<br>（3）加熱鎔藥後以平板壓平",
      explain: "原文對應：（1）「其法用膠泥刻字，薄如錢脣，每字為一印，火燒令堅」；（2）「以一鐵範置鐵板上，乃密布字印」；（3）「持就火煬之；藥稍鎔，則以一平板按其面，則字平如砥」。藥指鐵板上的松脂、蠟和紙灰，加熱熔化後冷卻便能把字印固定住。"
    },
    {
      passage: "p11", type: "open", points: 6, topic: "混合題", level: "中",
      stem: "乙文老師傅說：「還字還錯一個，下一個撿字的人就會撿錯一個。」請回答：<br>（1）說明「還字」在整個鉛字印刷流程中的作用。（15 字以內，2 分）<br>（2）甲文中有一句話說明暫時不用的字印如何分類收存，以便日後取用，目的與「還字」相近。請抄錄該句原文。（2 分）<br>（3）綜合以上兩種做法，說明它們共同反映的工作原則。（15 字以內，2 分）",
      limit: "（1）（3）各 15 字以內；（2）抄錄原文",
      tips: ["（1）問「作用」：還字是為了下一次的撿字，不是為了這一次的印刷", "（2）找甲文中「不用」的字怎麼處理，抄錄要一字不差", "（3）把兩者的共同點抽象成一個原則：分類、歸位、方便取用、避免錯誤"],
      rubric: [
        "（1）2 分：答出「讓鉛字歸回原位，使下次能撿到正確的字」之意；只寫「把字放回去」而未說明對下次撿字的作用，或答案錯誤，得 0 分。",
        "（2）2 分：正確抄錄「不用，則以紙帖之，每韻為一帖，木格貯之」（未抄「不用，則」亦可；「帖」作「貼」亦可，二字相通）；有錯字、漏字或抄成拆版句（用訖再火令藥鎔……其印自落）得 0 分。",
        "（3）2 分：答出「分類歸位，以便取用並減少錯誤」之意；只答「整齊」「收好」等未觸及取用效率或正確性者得 0 分。"
      ],
      sample: "（1）讓字歸回原位，下次才撿得對<br>（2）不用，則以紙帖之，每韻為一帖，木格貯之<br>（3）分類歸位，方便取用又避免出錯",
      explain: "畢昇把暫時不用的字印依韻分類、貼上標籤、收進木格，與鉛字行把字放回原格，都是讓下一次取字又快又不會拿錯。題目要求「作用」與「原則」，只把原文翻成白話不夠，要說出對後續工作的影響。"
    },
    {
      passage: "p11", type: "open", points: 8, topic: "混合題", level: "難",
      stem: "請回答下列問題：<br>（1）乙文老師傅說「不是我們快，是我們不讓機器等人」。請依據甲文，說明活板印刷在什麼情況下才顯得「神速」，以及這種快的關鍵做法。（30 字以內，4 分）<br>（2）乙文末句「溫度不是字給你的，是你花時間給字的」，請說明這句話的意涵，並指出乙文中一個可以作為佐證的具體細節。（40 字以內，4 分）",
      limit: "（1）30 字以內；（2）40 字以內",
      tips: ["（1）要有兩個部分：情況（印量多寡）＋關鍵做法（兩板輪替）", "（2）也要兩個部分：意涵（溫度來自人的投入）＋證據（文中具體細節）", "證據要用乙文的細節，不要拿甲文來佐證"],
      rubric: [
        "（1）4 分：同時寫出「印數多（數十百千本）時才神速」與「二板輪替、排字與印刷同時進行」兩個要點，敘述完整。",
        "（1）2 分：只答出其中一個要點，或敘述不完整（如只寫「用兩塊板」未說明輪流使用）。",
        "（1）0 分：未作答或答案完全錯誤（如答「膠泥字很快燒成」）。",
        "（2）4 分：說明「字的溫度來自人長期投入的時間與勞動（心力）」，並舉出乙文具體細節為證，如「字的肩膀被幾代撿字工的手指磨亮」或「學生撿不到十分鐘就喊累」。",
        "（2）2 分：只寫出意涵或只舉出細節，或兩者關聯說明不清。",
        "（2）0 分：未作答或答案完全錯誤。"
      ],
      sample: "（1）印數多才顯神速；關鍵是兩板輪替，排與印同時進行。<br>（2）字的溫度來自人長期投入的心力；如字的「肩膀」被幾代撿字工的手指磨亮。",
      explain: "（1）甲文：「若止印三二本，未為簡易；若印數十百千本，則極為神速」，快不是無條件的；快的方法是「常作二鐵板……更互用之」，與乙文「不讓機器等人」同理。（2）老師傅認為「溫度」不是鉛字本身的特質，而是人投注時間與勞動後留下的痕跡；被磨亮的「肩膀」是時間的具體證據，學生「撿不到十分鐘就喊累」則從反面說明不肯花時間就得不到溫度，兩者都可作為佐證。"
    }
  ]
};
