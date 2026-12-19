// 116 學測衝刺站：英文考科。所有文章、題目、範文皆為原創；閱讀第 44–46 題的螢火蟲圖表與作文圖表數據為虛構。
(window.SUBJECTS = window.SUBJECTS || {}).english = {
  id: "english",
  name: "英文",
  minutes: 100,
  format: "詞彙 10、綜合測驗 10、文意選填 10、篇章結構 4（五選四）、閱讀測驗 12、混合題 1 題組、中譯英 2、英文作文 1，滿分 100",
  scope: "108 課綱必修英文；單字以大考中心高中英文參考詞彙表第 3–6 級為主，題型配分照 115 學年度架構",

  formatTable: "<table><thead><tr><th>學年度</th><th>詞彙</th><th>綜合測驗</th><th>文意選填</th><th>篇章結構</th><th>閱讀測驗</th><th>混合題</th><th>中譯英</th><th>英文作文</th><th>總分</th></tr></thead><tbody>" +
    "<tr><td>111</td><td>10 題×1</td><td>10 題×1</td><td>10 題×1</td><td>4 題×2（四選四）</td><td>12 題×2</td><td>10 分（第 47–49 題）</td><td>2 題×4</td><td>20 分</td><td>100</td></tr>" +
    "<tr><td>112</td><td>10 題×1</td><td>10 題×1</td><td>10 題×1</td><td>4 題×2（四選四）</td><td>12 題×2</td><td>10 分（第 47–50 題）</td><td>2 題×4</td><td>20 分</td><td>100</td></tr>" +
    "<tr><td>113</td><td>10 題×1</td><td>10 題×1</td><td>10 題×1</td><td>4 題×2（四選四）</td><td>12 題×2</td><td>10 分（第 47–50 題）</td><td>2 題×4</td><td>20 分</td><td>100</td></tr>" +
    "<tr><td>114</td><td>10 題×1</td><td>10 題×1</td><td>10 題×1</td><td>4 題×2（四選四）</td><td>12 題×2</td><td>10 分（第 47–50 題）</td><td>2 題×4</td><td>20 分</td><td>100</td></tr>" +
    "<tr><td>115</td><td>10 題×1</td><td>10 題×1</td><td>10 題×1</td><td><b>4 題×2（五選四）</b></td><td>12 題×2</td><td>10 分（第 47–50 題）</td><td>2 題×4</td><td>20 分</td><td>100</td></tr>" +
    "</tbody></table><p class='small mute'>混合題 10 分＝填充 4 分＋多選 4 分＋簡答 2 分。作答時間皆為 100 分鐘。來源：大考中心 111–115 學年度學測英文試卷「說明」欄、115 學年度起適用英文考試說明。</p>",

  scoring: [
    "單選題（詞彙、綜合測驗、文意選填、篇章結構、閱讀測驗）：答對得該題分數；答錯、未作答或畫記多於一個選項者，該題以零分計算。不倒扣。",
    "文意選填一篇文章 10 個空格共用 (A)–(J) 十個選項，每個選項只用一次；篇章結構 115 年起為 5 個選項填 4 個空格，有 1 個選項用不到。",
    "多選題（混合題第 49 題）：5 個選項獨立判定，全對得 4 分；答錯 k 個選項得 (5−2k)/5 × 4 分，錯 1 個得 2.4 分、錯 2 個得 0.8 分，錯 3 個以上 0 分。",
    "混合題填充與簡答：正式考試完全正確得 2 分，字形或拼字錯誤得 1 分，錯誤或空白 0 分。本站填充題自動批改只認完全正確（不分大小寫），拼錯請自行斟酌。",
    "中譯英每題 4 分，分前後兩部分各 2 分：每個錯誤扣 0.5 分，各部分獨立計算、扣完為止；相同錯誤只扣一次；句首未大寫或標點不妥扣 0.5 分，全題只扣一次。",
    "英文作文 20 分：依內容、組織、文法句構、字彙拼字四項評分（每項優 5–4、可 3、差 2–1、劣 0），整體給分；字數明顯不足扣 1 分，未分段扣 1 分，文不對題以零分計。",
    "本站模擬卷交卷後，中譯英、簡答與作文請對照評分原則與參考答案自評。"
  ],

  scale: [
    { g: 15, min: 85.36 }, { g: 14, min: 79.27 }, { g: 13, min: 73.17 }, { g: 12, min: 67.07 }, { g: 11, min: 60.97 },
    { g: 10, min: 54.88 }, { g: 9, min: 48.78 }, { g: 8, min: 42.68 }, { g: 7, min: 36.58 }, { g: 6, min: 30.49 },
    { g: 5, min: 24.39 }, { g: 4, min: 18.29 }, { g: 3, min: 12.19 }, { g: 2, min: 6.10 }, { g: 1, min: 0 }
  ],
  scaleNote: "依 115 學年度大考中心英文原得總分與級分對照表（級距 6.09733，15 級分須超過 85.36 分）；每年級距會隨考生表現變動，僅供參考",

  trends: [
    { title: "五年配分不變，115 年篇章結構改五選四", body: "111–115 年英文題數、配分完全相同；唯一的結構調整是 115 年起篇章結構以「一篇選文四個空格、五個選項」命題，多一個干擾句，用意是強化組卷功能與測驗效度。116 簡章未公布新變動，本卷沿用 115 架構（推估）。" },
    { title: "混合題定型為填充＋多選＋簡答", body: "混合題固定 10 分：從文中找單詞並做字形變化（4 分）、多選判斷（4 分）、找片語或簡答（2 分）。取材多為多文本或情境文本，例如論壇留言、聊天室、商店街介紹，考擷取、比較與整合。" },
    { title: "閱讀測驗重結構與推論，細節題變少", body: "教師觀察 114、115 年閱讀題更重文章結構、段落功能、指代與推論，也出現圖文整合題；只靠找相同字詞已不夠，要能辨認換句話說（paraphrase）。" },
    { title: "作文都是兩段式引導寫作，常搭配圖片", body: "111–115 年作文主題為公園、表情符號、青少年困擾、颱風假、寵物角色變化，多半看圖、貼近生活。第一段描述現象、第二段寫個人經驗或觀點，第二段的具體例子最拉分。" },
    { title: "全卷閱讀量約 3,400–3,600 個單詞", body: "由試卷統計，111–115 年英文全卷（含題幹與選項）約 3,350–3,600 個英文單詞，115 年略增。100 分鐘內讀完並寫作文，時間分配是關鍵：建議選擇題 60 分鐘內完成，留 35 分鐘給中譯英與作文。" },
    { title: "整體難度適中、不具突襲性", body: "大考中心與多數教師評 114、115 年英文難度適中。15 級分門檻約 85–87 分，高分區比的是穩定：詞彙量、轉折語判斷與作文的文法正確度。" }
  ],

  blueprint: [
    { topic: "詞彙", count: 10 },
    { topic: "綜合測驗", count: 10 },
    { topic: "文意選填", count: 10 },
    { topic: "篇章結構", count: 4 },
    { topic: "閱讀測驗", count: 12 },
    { topic: "混合題", count: 4 },
    { topic: "中譯英", count: 2 },
    { topic: "英文作文", count: 1 }
  ],

  sources: [
    { title: "大考中心：115 學年度學測英文試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054532302653501476/02-115%e5%ad%b8%e6%b8%ac%e8%8b%b1%e6%96%87%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心：114 學年度學測英文試題", url: "https://www.ceec.edu.tw/files/file_pool/1/0p056425554473267580/02-114%e5%ad%b8%e6%b8%ac%e8%8b%b1%e6%96%87%e8%a9%a6%e9%a1%8c.pdf" },
    { title: "大考中心：113 學年度學測英文試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0o051427482769341323/02-113%e5%ad%b8%e6%b8%ac%e8%8b%b1%e6%96%87%e7%a7%91%e5%ae%9a%e7%a8%bf.pdf" },
    { title: "大考中心：112 學年度學測英文試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0n045359274947649605/02-112%e5%ad%b8%e6%b8%ac%e8%8b%b1%e6%96%87%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心：111 學年度學測英文試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0m053357638065462325/02-111%e5%ad%b8%e6%b8%ac%e8%8b%b1%e6%96%87%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心：115 學測英文考科非選擇題參考答案與評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054335046832331817/115%e5%ad%b8%e6%b8%ac%e8%8b%b1%e6%96%87%e8%80%83%e7%a7%91%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心：114 學測英文考科非選擇題參考答案與評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0p055378620142741052/03-114%e5%ad%b8%e6%b8%ac%e8%8b%b1%e6%96%87%e8%80%83%e7%a7%91%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心：115 學年度起適用學測英文考科考試說明（篇章結構五選四）", url: "https://www.ceec.edu.tw/files/file_pool/1/0P091472305863258925/01_115%E5%AD%B8%E5%B9%B4%E5%BA%A6%E8%B5%B7%E9%81%A9%E7%94%A8%E5%AD%B8%E6%B8%AC%E8%8B%B1%E6%96%87%E8%80%83%E7%A7%91%E8%80%83%E8%A9%A6%E8%AA%AA%E6%98%8E.pdf" },
    { title: "大考中心：115 學測原得總分與級分對照表", url: "https://www.ceec.edu.tw/files/file_pool/1/0Q056292163413040721/%E5%8E%9F%E5%BE%97%E7%B8%BD%E5%88%86%E8%88%87%E7%B4%9A%E5%88%86%E5%B0%8D%E7%85%A7%E8%A1%A8.pdf" },
    { title: "大考中心：115 學測各科成績標準一覽表", url: "https://www.ceec.edu.tw/files/file_pool/1/0Q056292151056444721/%E5%90%84%E7%A7%91%E6%88%90%E7%B8%BE%E6%A8%99%E6%BA%96%E4%B8%80%E8%A6%BD%E8%A1%A8.pdf" },
    { title: "中央社：114 學測英文試題分析（2025-01-19）", url: "https://www.cna.com.tw/news/ahel/202501190105.aspx" },
    { title: "1111 新聞：115 學測英文題型穩定", url: "https://www.1111.com.tw/news/jobns/164149" }
  ],

  notes: [
    {
      topic: "高頻字根字首",
      hook: "背單字不靠字根，就像拼樂高不看說明書——拼得出來，但最後總會多出好幾塊。",
      fig: "<svg viewBox='0 0 340 170' width='340' role='img' aria-label='字首 dis 加字根 tract 加字尾 ion 拼成 distraction'><rect x='8' y='24' width='92' height='50' rx='8' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='54' y='56' font-size='19' font-weight='700' text-anchor='middle' fill='var(--ink)'>dis-</text><text x='54' y='94' font-size='12' text-anchor='middle' fill='var(--blue)'>字首：分開、離開</text><text x='112' y='56' font-size='20' text-anchor='middle' fill='var(--mute)'>+</text><rect x='124' y='24' width='92' height='50' rx='8' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='170' y='56' font-size='19' font-weight='700' text-anchor='middle' fill='var(--ink)'>tract</text><text x='170' y='94' font-size='12' text-anchor='middle' fill='var(--red)'>字根：拉</text><text x='228' y='56' font-size='20' text-anchor='middle' fill='var(--mute)'>+</text><rect x='240' y='24' width='92' height='50' rx='8' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='286' y='56' font-size='19' font-weight='700' text-anchor='middle' fill='var(--ink)'>-ion</text><text x='286' y='94' font-size='12' text-anchor='middle' fill='var(--green)'>字尾：名詞</text><line x1='20' y1='112' x2='320' y2='112' stroke='var(--line)' stroke-width='1.5'/><text x='170' y='140' font-size='17' font-weight='700' text-anchor='middle' fill='var(--ink)'>= distraction</text><text x='170' y='160' font-size='12' text-anchor='middle' fill='var(--mute)'>注意力被「拉走」的狀態 → 分心</text></svg>",
      figcap: "字首管方向、字根管意思、字尾管詞性：dis（離開）＋ tract（拉）＋ ion（名詞）＝ 被拉走的注意力。",
      points: [
        "<b>re-</b> 再、回：recover、recycle、reflect（光「彎回去」→ 反射）",
        "<b>dis- / un- / in-</b> 表否定：disagree、unaware、invisible；in- 遇 b/m/p 變 im-（impossible），遇 l 變 il-（illegal），遇 r 變 ir-（irregular）",
        "<b>spect</b> 看：inspect、respect、perspective；<b>port</b> 拿、運：import、transport、portable",
        "<b>tract</b> 拉：attract、distract、contract；<b>vis / vid</b> 看：visible、evidence、revise",
        "字尾定詞性：<span style='white-space:nowrap'>-tion</span> / <span style='white-space:nowrap'>-ment</span> / <span style='white-space:nowrap'>-ness</span> 名詞；<span style='white-space:nowrap'>-ive</span> / <span style='white-space:nowrap'>-ous</span> / <span style='white-space:nowrap'>-able</span> 形容詞；<span style='white-space:nowrap'>-ize</span> / <span style='white-space:nowrap'>-en</span> 動詞；<span style='white-space:nowrap'>-ly</span> 副詞——文意選填分類就靠它。例：The <b>reluctant</b> student finally agreed."
      ],
      mnemonic: "字首定方向、字根定意思、字尾定詞性",
      trap: "字根是線索不是證據：pretend 不是「預先伸展」而是「假裝」。用字根猜完一定要放回句子檢查。",
      joke: "學生說 distract 是「拉開」，所以 distracted 就是「靈魂被手機拉走」。答對了，但手機請交上來。"
    },
    {
      topic: "易混淆字",
      hook: "英文有一群長得像雙胞胎的字，專門在考場上冒充彼此，而且從不承認。",
      fig: "<svg viewBox='0 0 340 180' width='340' role='img' aria-label='affect 是動詞代表動作，effect 是名詞代表結果'><rect x='14' y='18' width='140' height='120' rx='12' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='84' y='52' font-size='22' font-weight='700' text-anchor='middle' fill='var(--ink)'><tspan fill='var(--blue)'>a</tspan>ffect</text><text x='84' y='78' font-size='13' text-anchor='middle' fill='var(--ink)'>動詞 v. 影響</text><text x='84' y='104' font-size='12' text-anchor='middle' fill='var(--mute)'>A = Action 動作</text><text x='84' y='124' font-size='11' text-anchor='middle' fill='var(--mute)'>Noise affects sleep.</text><rect x='186' y='18' width='140' height='120' rx='12' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='256' y='52' font-size='22' font-weight='700' text-anchor='middle' fill='var(--ink)'><tspan fill='var(--green)'>e</tspan>ffect</text><text x='256' y='78' font-size='13' text-anchor='middle' fill='var(--ink)'>名詞 n. 效果</text><text x='256' y='104' font-size='12' text-anchor='middle' fill='var(--mute)'>E = End 結果</text><text x='256' y='124' font-size='11' text-anchor='middle' fill='var(--mute)'>It had no effect.</text><line x1='156' y1='78' x2='182' y2='78' stroke='var(--red)' stroke-width='2'/><polygon points='184,78 176,73 176,83' fill='var(--red)'/><text x='170' y='164' font-size='13' text-anchor='middle' fill='var(--red)'>先有動作（affect），才有結果（effect）</text></svg>",
      figcap: "雙胞胎認人法：a 開頭的是動作，e 開頭的是結果。",
      points: [
        "<b>affect</b>（v. 影響）vs. <b>effect</b>（n. 效果）：Lack of sleep <b>affects</b> memory. / The new rule had little <b>effect</b>.",
        "<b>adapt</b>（適應）vs. <b>adopt</b>（採用；收養）：adapt to a new school / adopt a new policy",
        "<b>sensible</b>（明智的）vs. <b>sensitive</b>（敏感的）；<b>considerable</b>（相當多的）vs. <b>considerate</b>（體貼的）",
        "<b>economic</b>（經濟的）vs. <b>economical</b>（節省的）；<b>historic</b>（有歷史意義的）vs. <b>historical</b>（歷史上的）",
        "<b>lie-lay-lain</b>（躺）vs. <b>lay-laid-laid</b>（放置；下蛋）：The hen <b>laid</b> an egg and then <b>lay</b> down."
      ],
      mnemonic: "affect 動作（Action）、effect 結果（End）",
      trap: "詞彙題常把雙胞胎放進同一題的選項，答案通常就在其中一個——要靠詞性和語意分辨，不能憑「看起來眼熟」。",
      joke: "媽媽說你太 sensitive，你堅持自己很 sensible。兩個字只差幾個字母，差的是你今天有沒有洗碗。"
    },
    {
      topic: "時態與假設語氣",
      hook: "假設語氣就是英文版的「早知道」：動詞故意往過去退一格，告訴大家「這是在做夢」。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='假設語氣時間線：與現在相反用過去式，與過去相反用過去完成式'><line x1='20' y1='100' x2='320' y2='100' stroke='var(--ink)' stroke-width='2'/><polygon points='326,100 316,94 316,106' fill='var(--ink)'/><circle cx='90' cy='100' r='6' fill='var(--purple)'/><circle cx='250' cy='100' r='6' fill='var(--blue)'/><text x='90' y='126' font-size='13' text-anchor='middle' fill='var(--purple)'>過去事實</text><text x='250' y='126' font-size='13' text-anchor='middle' fill='var(--blue)'>現在事實</text><rect x='18' y='18' width='144' height='46' rx='8' fill='var(--purplesoft)' stroke='var(--purple)'/><text x='90' y='38' font-size='12' text-anchor='middle' fill='var(--ink)'>If + had p.p.,</text><text x='90' y='56' font-size='12' text-anchor='middle' fill='var(--ink)'>would have p.p.</text><rect x='178' y='18' width='144' height='46' rx='8' fill='var(--bluesoft)' stroke='var(--blue)'/><text x='250' y='38' font-size='12' text-anchor='middle' fill='var(--ink)'>If + 過去式（were）,</text><text x='250' y='56' font-size='12' text-anchor='middle' fill='var(--ink)'>would + V</text><path d='M90 64 L90 92' stroke='var(--purple)' stroke-width='1.5' stroke-dasharray='4 3'/><path d='M250 64 L250 92' stroke='var(--blue)' stroke-width='1.5' stroke-dasharray='4 3'/><text x='90' y='152' font-size='12' text-anchor='middle' fill='var(--red)'>退兩格</text><text x='250' y='152' font-size='12' text-anchor='middle' fill='var(--red)'>退一格</text><text x='170' y='178' font-size='12' text-anchor='middle' fill='var(--mute)'>混合假設：If I had slept, I would not be sleepy now.</text></svg>",
      figcap: "和現在事實相反退一格（過去式），和過去事實相反退兩格（had p.p.）；過去影響現在就混著用。",
      points: [
        "與現在事實相反：If + 過去式（be 動詞一律 were），S + would/could + V：If I <b>were</b> you, I <b>would apologize</b>.",
        "與過去事實相反：If + had p.p.，S + would have p.p.：If she <b>had left</b> earlier, she <b>would have caught</b> the train.",
        "混合假設（過去的事影響現在）：If I <b>had saved</b> money last year, I <b>would be</b> able to travel now.",
        "wish、as if、It is (high) time 也用假設：I wish I <b>knew</b> the answer. / It is high time we <b>went</b> home.",
        "省略 if 倒裝：<b>Had I known</b> the truth, I would have told you. / <b>Were I</b> you, I would accept the offer."
      ],
      mnemonic: "現在相反退一格，過去相反退兩格",
      trap: "看到 now 就以為是「與現在相反」：if 子句若有 last year、yesterday，前半句要用 had p.p.，這是混合假設。",
      joke: "If I had studied, I would have passed. 這句話學生每年都會說一次，而且文法都用得很標準。"
    },
    {
      topic: "關係子句",
      hook: "關係代名詞是句子界的媒人，負責把兩個本來不認識的句子湊成一對——但媒人也有規矩。",
      fig: "<svg viewBox='0 0 340 180' width='340' role='img' aria-label='關係代名詞 who 把兩個句子接起來'><rect x='10' y='16' width='132' height='40' rx='8' fill='var(--bluesoft)' stroke='var(--blue)'/><text x='76' y='41' font-size='12' text-anchor='middle' fill='var(--ink)'>I met a girl.</text><rect x='154' y='16' width='176' height='40' rx='8' fill='var(--greensoft)' stroke='var(--green)'/><text x='242' y='41' font-size='12' text-anchor='middle' fill='var(--ink)'>She speaks five languages.</text><path d='M76 58 Q76 86 150 96' fill='none' stroke='var(--mute)' stroke-width='1.5'/><path d='M242 58 Q242 86 190 96' fill='none' stroke='var(--mute)' stroke-width='1.5'/><circle cx='170' cy='100' r='18' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='170' y='105' font-size='13' font-weight='700' text-anchor='middle' fill='var(--red)'>who</text><rect x='10' y='130' width='320' height='38' rx='8' fill='var(--paper)' stroke='var(--ink)'/><text x='170' y='154' font-size='13' text-anchor='middle' fill='var(--ink)'>I met a girl <tspan font-weight='700' fill='var(--red)'>who</tspan> speaks five languages.</text></svg>",
      figcap: "She 和 a girl 是同一個人，所以 She 換成 who，兩句就合成一句。",
      points: [
        "who（人）、which（物）、that（人／物）、whose（所有格）：a writer <b>whose</b> novels were banned",
        "<b>逗號後、介系詞後不能用 that</b>：the house <b>in which</b> he lived（不是 in that）",
        "關係副詞 where / when / why = 介系詞 + which：the town <b>where</b> I grew up = the town <b>in which</b> I grew up",
        "非限定用法可用 which 指前面整句：He passed the test, <b>which</b> surprised everyone.",
        "<b>what</b> = the thing(s) that，本身包含先行詞：<b>What</b> you need is a good night's sleep."
      ],
      mnemonic: "逗號、介系詞，that 請迴避；what 自帶先行詞",
      trap: "空格前已有名詞還選 what（例如 the book what I read）是錯的；what 前面不能再有先行詞。",
      joke: "which 跟 that 搶著當媒人，結果逗號一出現，that 就被請出場——英文家族的規矩比你家還多。"
    },
    {
      topic: "分詞構句",
      hook: "分詞構句是句子在減肥：主詞一樣就刪、連接詞能省就省，只留下會動的那塊肌肉。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='分詞構句三步驟：刪連接詞、刪相同主詞、動詞改分詞'><rect x='10' y='14' width='320' height='40' rx='8' fill='var(--paper)' stroke='var(--line)'/><text x='22' y='39' font-size='13' fill='var(--mute)'><tspan text-decoration='line-through' fill='var(--red)'>When she</tspan> <tspan fill='var(--ink)'>heard the news, she cried.</tspan></text><text x='24' y='76' font-size='12' fill='var(--mute)'>① 刪連接詞　② 刪相同主詞　③ 主動改 V-ing</text><path d='M170 84 L170 104' stroke='var(--ink)' stroke-width='2'/><polygon points='170,110 164,100 176,100' fill='var(--ink)'/><rect x='10' y='114' width='320' height='40' rx='8' fill='var(--greensoft)' stroke='var(--green)'/><text x='170' y='139' font-size='14' text-anchor='middle' fill='var(--ink)'><tspan font-weight='700' fill='var(--green)'>Hearing</tspan> the news, she cried.</text><text x='170' y='178' font-size='12' text-anchor='middle' fill='var(--mute)'>被動改 p.p.：Written in haste, the report had errors.</text></svg>",
      figcap: "刪連接詞、刪相同主詞、動詞變分詞：主動用 <span style='white-space:nowrap'>V-ing</span>，被動用 p.p.。",
      points: [
        "三步驟：① 刪連接詞（想表達清楚也可保留，如 While reading...）② 主詞相同才能刪 ③ 主動改 V-ing、被動改 p.p.",
        "When she <b>heard</b> the news, she cried. → <b>Hearing</b> the news, she cried.",
        "Because it <b>was written</b> in haste, the report had errors. → <b>Written</b> in haste, the report had errors.",
        "動作明顯先完成：<b>Having finished</b> my homework, I went to bed.",
        "主詞不同要保留（獨立分詞構句）：<b>The weather being</b> fine, we went hiking."
      ],
      mnemonic: "主動 V-ing、被動 p.p.、先做 Having p.p.",
      trap: "Walking down the street, a car hit me. 意思變成「車子在街上散步」——分詞的意義主詞必須和主要子句主詞相同。",
      joke: "Seen from the sky, my house looks tiny. 房子是被看的，所以用 seen；你上課打瞌睡也是被看見的，所以被記名。"
    },
    {
      topic: "倒裝句",
      hook: "倒裝就是句子在耍帥：把否定詞甩到句首，助動詞就得立刻跳到主詞前面，不然會被扣分。",
      fig: "<svg viewBox='0 0 340 180' width='340' role='img' aria-label='否定副詞 never 移到句首，助動詞 have 移到主詞 I 前面'><text x='20' y='34' font-size='12' fill='var(--mute)'>一般句：</text><rect x='80' y='16' width='36' height='28' rx='6' fill='var(--bluesoft)'/><text x='98' y='35' font-size='14' text-anchor='middle' fill='var(--ink)'>I</text><rect x='122' y='16' width='52' height='28' rx='6' fill='var(--greensoft)'/><text x='148' y='35' font-size='14' text-anchor='middle' fill='var(--ink)'>have</text><rect x='180' y='16' width='60' height='28' rx='6' fill='var(--redsoft)'/><text x='210' y='35' font-size='14' text-anchor='middle' fill='var(--ink)'>never</text><text x='248' y='35' font-size='14' fill='var(--ink)'>seen ...</text><path d='M210 48 Q160 88 112 116' fill='none' stroke='var(--red)' stroke-width='1.5'/><path d='M148 48 Q160 90 178 116' fill='none' stroke='var(--green)' stroke-width='1.5'/><text x='20' y='142' font-size='12' fill='var(--mute)'>倒裝句：</text><rect x='80' y='124' width='60' height='28' rx='6' fill='var(--redsoft)'/><text x='110' y='143' font-size='14' text-anchor='middle' fill='var(--ink)'>Never</text><rect x='146' y='124' width='52' height='28' rx='6' fill='var(--greensoft)'/><text x='172' y='143' font-size='14' text-anchor='middle' fill='var(--ink)'>have</text><rect x='204' y='124' width='36' height='28' rx='6' fill='var(--bluesoft)'/><text x='222' y='143' font-size='14' text-anchor='middle' fill='var(--ink)'>I</text><text x='248' y='143' font-size='14' fill='var(--ink)'>seen ...</text><text x='170' y='174' font-size='12' text-anchor='middle' fill='var(--mute)'>否定詞到句首 → 助動詞跳到主詞前</text></svg>",
      figcap: "never 往前跑，have 跟著插隊到 I 前面，句子瞬間變得很有氣勢。",
      points: [
        "否定副詞放句首：<b>Never have I seen</b> such a sunset. / <b>Seldom does he</b> complain.",
        "<b>Not until</b> ... 主要子句倒裝：Not until midnight <b>did she finish</b> the report.",
        "<b>Only</b> + 副詞（片語、子句）放句首：Only then <b>did I realize</b> my mistake.",
        "<b>No sooner had</b> S + p.p. <b>than</b> ...；<b>Hardly had</b> S + p.p. <b>when</b> ...：No sooner had we arrived than it began to rain.",
        "地方副詞放句首、主詞是名詞時完全倒裝：On the hill <b>stands</b> an old temple."
      ],
      mnemonic: "否定在前，助動詞插隊到主詞前",
      trap: "Not until 的倒裝在後半句：Not until he came home <b>did I fall</b> asleep（不是 did he come）。",
      joke: "Never have I seen 一個學生考前一天才開始讀書——騙你的，Often have I seen。"
    },
    {
      topic: "克漏字與轉折訊號",
      hook: "克漏字是在玩大家來找碴：答案藏在空格前後一兩句，不藏在你的直覺裡。",
      fig: "<svg viewBox='0 0 340 180' width='340' role='img' aria-label='轉折語路標：however 迴轉、therefore 直行、moreover 加碼'><rect x='10' y='20' width='100' height='110' rx='10' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><path d='M74 104 L74 62 Q74 46 58 46 Q42 46 42 62 L42 84' fill='none' stroke='var(--red)' stroke-width='4'/><polygon points='42,94 34,80 50,80' fill='var(--red)'/><text x='60' y='150' font-size='13' font-weight='700' text-anchor='middle' fill='var(--red)'>however</text><text x='60' y='168' font-size='11' text-anchor='middle' fill='var(--mute)'>轉折：方向相反</text><rect x='120' y='20' width='100' height='110' rx='10' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><line x1='170' y1='110' x2='170' y2='52' stroke='var(--green)' stroke-width='4'/><polygon points='170,40 161,56 179,56' fill='var(--green)'/><text x='170' y='150' font-size='13' font-weight='700' text-anchor='middle' fill='var(--green)'>therefore</text><text x='170' y='168' font-size='11' text-anchor='middle' fill='var(--mute)'>因果：順著走</text><rect x='230' y='20' width='100' height='110' rx='10' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><line x1='280' y1='50' x2='280' y2='100' stroke='var(--blue)' stroke-width='5'/><line x1='255' y1='75' x2='305' y2='75' stroke='var(--blue)' stroke-width='5'/><text x='280' y='150' font-size='13' font-weight='700' text-anchor='middle' fill='var(--blue)'>moreover</text><text x='280' y='168' font-size='11' text-anchor='middle' fill='var(--mute)'>補充：再加一個</text></svg>",
      figcap: "轉折語就是路標：迴轉（however）、直走（therefore）、加碼（moreover）。看錯路標，整段就開錯方向。",
      points: [
        "解題順序：先讀全文抓主旨 → 判斷空格要的詞性 → 看前後句的邏輯關係 → 代回整句檢查",
        "轉折、對比：however、nevertheless、yet、in contrast、on the other hand、whereas",
        "因果：therefore、as a result、consequently、thus；讓步：although、even though、despite / in spite of + 名詞",
        "舉例、補充：for instance、moreover、in addition、besides；換句話說、總結：in other words、that is、in short",
        "固定搭配：be associated <b>with</b>、in exchange <b>for</b>、contribute <b>to</b>、result <b>in</b>"
      ],
      mnemonic: "先看詞性、再看邏輯、最後代回去",
      trap: "despite 和 although 最常被混用：Despite <b>the rain</b>（名詞），Although <b>it rained</b>（子句）。",
      joke: "however 一出現，前面的好話通常都不算數——就像家長會上老師說：「您的孩子很聰明，however...」"
    },
    {
      topic: "文意選填：詞性先分類",
      hook: "十個選項一字排開很嚇人，但先分詞性，就像先把衣服分成上衣、褲子、襪子——一下就好挑了。",
      fig: "<svg viewBox='0 0 340 180' width='340' role='img' aria-label='把十個選項依詞性分到名詞、動詞、形容詞、副詞四個籃子'><rect x='6' y='70' width='84' height='92' rx='8' fill='var(--bluesoft)' stroke='var(--blue)'/><text x='48' y='90' font-size='13' font-weight='700' text-anchor='middle' fill='var(--blue)'>名詞</text><text x='48' y='112' font-size='11' text-anchor='middle' fill='var(--ink)'>necessity</text><text x='48' y='130' font-size='11' text-anchor='middle' fill='var(--ink)'>consequences</text><rect x='94' y='70' width='90' height='92' rx='8' fill='var(--redsoft)' stroke='var(--red)'/><text x='139' y='90' font-size='13' font-weight='700' text-anchor='middle' fill='var(--red)'>動詞</text><text x='139' y='112' font-size='11' text-anchor='middle' fill='var(--ink)'>reflects</text><text x='139' y='130' font-size='11' text-anchor='middle' fill='var(--ink)'>outweigh</text><text x='139' y='148' font-size='11' text-anchor='middle' fill='var(--ink)'>experimenting</text><rect x='188' y='70' width='74' height='92' rx='8' fill='var(--greensoft)' stroke='var(--green)'/><text x='225' y='90' font-size='13' font-weight='700' text-anchor='middle' fill='var(--green)'>形容詞</text><text x='225' y='112' font-size='11' text-anchor='middle' fill='var(--ink)'>reluctant</text><text x='225' y='130' font-size='11' text-anchor='middle' fill='var(--ink)'>mysterious</text><rect x='266' y='70' width='68' height='92' rx='8' fill='var(--yellowsoft)' stroke='var(--yellow)'/><text x='300' y='90' font-size='13' font-weight='700' text-anchor='middle' fill='var(--ink)'>副詞</text><text x='300' y='112' font-size='11' text-anchor='middle' fill='var(--ink)'>gradually</text><rect x='96' y='12' width='148' height='34' rx='17' fill='var(--paper)' stroke='var(--ink)'/><text x='170' y='34' font-size='13' text-anchor='middle' fill='var(--ink)'>(A)–(J) 十個選項</text><path d='M120 48 L50 66 M150 48 L139 66 M190 48 L225 66 M220 48 L298 66' stroke='var(--mute)' stroke-width='1.2'/></svg>",
      figcap: "先分籃子再配對：空格要名詞，就只在藍色籃子裡挑。",
      points: [
        "第一步：把 10 個選項分成名詞（單數／複數）、動詞（原形／-s／-ed／-ing）、形容詞、副詞",
        "第二步：看空格的鄰居：冠詞 a / the 後接名詞（或形容詞＋名詞）；be 動詞後常接形容詞、V-ing 或 p.p.；to 後常接原形動詞；副詞修飾動詞或形容詞",
        "第三步：主詞動詞一致：單數主詞配 -s 動詞（a coating that <b>reflects</b>），複數主詞配原形（roofs <b>absorb</b>）",
        "第四步：先填最有把握的，剩下的再用語意配對；每個選項只用一次，用過就劃掉",
        "冠詞也是線索：an 後面接母音發音開頭的字（an <b>enormous</b> impact）"
      ],
      mnemonic: "分類、看鄰居、對單複數、刪去法",
      trap: "名詞空格要注意單複數：前面有 a 就不能填 consequences；動詞空格要注意主詞單複數，別把 reflects 塞給 roofs。",
      joke: "文意選填像相親大會：十個人、十個位子，每人只能配一次。配錯一對，最後剩下兩個人怎麼看都不合——所以先把最明顯的那對送作堆。"
    },
    {
      topic: "篇章結構：找接頭線索",
      hook: "篇章結構像拼拼圖，每塊句子都有凸起和凹槽；115 年起還多送你一塊根本不屬於這幅圖的拼圖。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='前句、選項、後句像拼圖一樣靠代名詞與關鍵字接起來，多餘選項接不上'><rect x='10' y='14' width='300' height='34' rx='6' fill='var(--paper)' stroke='var(--ink)'/><text x='20' y='36' font-size='12' fill='var(--ink)'>...has about 500 million <tspan font-weight='700' fill='var(--blue)'>neurons</tspan>.</text><rect x='30' y='68' width='300' height='34' rx='6' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='40' y='90' font-size='12' fill='var(--ink)'>...keeps <tspan font-weight='700' fill='var(--blue)'>these nerve cells</tspan> in its <tspan font-weight='700' fill='var(--red)'>arms</tspan>.</text><rect x='10' y='122' width='300' height='34' rx='6' fill='var(--paper)' stroke='var(--ink)'/><text x='20' y='144' font-size='12' fill='var(--ink)'><tspan font-weight='700' fill='var(--red)'>Each arm</tspan> can taste and touch...</text><path d='M177 48 V58 H134 V68' fill='none' stroke='var(--blue)' stroke-width='2'/><path d='M230 102 V112 H48 V122' fill='none' stroke='var(--red)' stroke-width='2'/><text x='170' y='180' font-size='12' text-anchor='middle' fill='var(--mute)'>上接 these（指 neurons），下接 Each arm，兩頭都接得上</text></svg>",
      figcap: "選項要「上接得住、下接得上」：these nerve cells 接住 neurons，arms 交棒給 Each arm。",
      points: [
        "<b>代名詞與指示詞</b>：this、these、such、they、it 一定要在前文找得到指涉對象",
        "<b>轉折與因果詞</b>：however、as a result、unlike 告訴你前後句的邏輯方向",
        "<b>關鍵字重複或換句話說</b>：前句說 neurons，選項說 nerve cells，就是在接力",
        "<b>段落第一句常是主題句</b>，要能概括後面的例子；空格在段首時，看整段在講什麼",
        "<b>五選四</b>：多出來的句子通常話題相關但邏輯不通（和主旨矛盾，或代名詞接不上）。填完把整段念一遍"
      ],
      mnemonic: "代名詞找前任、轉折詞看方向、關鍵字找接力",
      trap: "看到選項和前句有同一個名詞就直接放，結果放到干擾句。一定要檢查空格「後一句」也接得上。",
      joke: "多出來的選項就像班級合照裡的路人，乍看很融入，仔細一看——他穿的是別校制服。"
    },
    {
      topic: "閱讀測驗與混合題",
      hook: "閱讀測驗不是比誰讀得快，是比誰會「回文章找證據」——像律師，不像算命師。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='先看題目圈關鍵字，再回文章找同義改寫的證據'><rect x='10' y='14' width='170' height='162' rx='8' fill='var(--paper)' stroke='var(--ink)'/><line x1='24' y1='36' x2='166' y2='36' stroke='var(--line)' stroke-width='6'/><line x1='24' y1='56' x2='150' y2='56' stroke='var(--line)' stroke-width='6'/><line x1='24' y1='76' x2='166' y2='76' stroke='var(--yellow)' stroke-width='6'/><line x1='24' y1='96' x2='140' y2='96' stroke='var(--line)' stroke-width='6'/><line x1='24' y1='116' x2='160' y2='116' stroke='var(--line)' stroke-width='6'/><line x1='24' y1='136' x2='130' y2='136' stroke='var(--line)' stroke-width='6'/><circle cx='112' cy='76' r='28' fill='none' stroke='var(--blue)' stroke-width='3'/><line x1='132' y1='96' x2='152' y2='120' stroke='var(--blue)' stroke-width='4'/><rect x='200' y='14' width='130' height='70' rx='8' fill='var(--bluesoft)' stroke='var(--blue)'/><text x='265' y='43' font-size='12' text-anchor='middle' fill='var(--ink)'>① 先看題目</text><text x='265' y='63' font-size='12' text-anchor='middle' fill='var(--ink)'>圈關鍵字</text><rect x='200' y='104' width='130' height='70' rx='8' fill='var(--greensoft)' stroke='var(--green)'/><text x='265' y='133' font-size='12' text-anchor='middle' fill='var(--ink)'>② 回文找同義</text><text x='265' y='153' font-size='12' text-anchor='middle' fill='var(--ink)'>改寫的證據</text><path d='M199 139 H190 V76 H172' fill='none' stroke='var(--red)' stroke-width='2'/><polygon points='166,76 176,71 176,81' fill='var(--red)'/></svg>",
      figcap: "題目先看、關鍵字先圈，再回文章找「換句話說」的那一行——黃色那行才是證據。",
      points: [
        "<b>主旨題</b>（main idea / best title）：看首段、末段與各段第一句；太細或太廣的選項都不對",
        "<b>細節題</b>：拿題目關鍵字回文找同義改寫（paraphrase），不是找一模一樣的字",
        "<b>推論題</b>（infer / imply / most likely）：文中沒直接寫但一定有根據；always、only、all 這類絕對字常是過度推論",
        "<b>圖表題</b>：先看標題、單位、座標；倍數與比較一定要真的算，「約兩倍」和「兩倍以上」不一樣",
        "<b>混合題</b>：填充要「從文中找單詞並做字形變化」（名詞單複數、動詞變名詞、形容詞變名詞）；多選逐項回文核對；簡答抄片語要抄完整、拼對"
      ],
      mnemonic: "題目先看、關鍵字圈、回文找證據",
      trap: "選項把文中的字原封不動搬出來、意思卻改了——照抄字的選項不一定對，換句話說的才常是正解。",
      joke: "推論題的正解像媽媽的暗示：她沒說「去洗碗」，只說「水槽好滿喔」。你要推論出來，而且要快。"
    },
    {
      topic: "中譯英五步驟",
      hook: "中譯英不是逐字翻譯。逐字翻會讓「我很忙」變成 I very busy，閱卷老師也會很忙——忙著扣分。",
      fig: "<svg viewBox='0 0 340 170' width='340' role='img' aria-label='中譯英五步驟：主詞動詞、時態、標的字、句型、檢查'><line x1='30' y1='60' x2='310' y2='60' stroke='var(--line)' stroke-width='3'/><circle cx='34' cy='60' r='22' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='34' y='66' font-size='16' font-weight='700' text-anchor='middle' fill='var(--blue)'>1</text><text x='34' y='104' font-size='12' text-anchor='middle' fill='var(--ink)'>主詞</text><text x='34' y='120' font-size='12' text-anchor='middle' fill='var(--ink)'>動詞</text><circle cx='102' cy='60' r='22' fill='var(--purplesoft)' stroke='var(--purple)' stroke-width='1.5'/><text x='102' y='66' font-size='16' font-weight='700' text-anchor='middle' fill='var(--purple)'>2</text><text x='102' y='104' font-size='12' text-anchor='middle' fill='var(--ink)'>時態</text><circle cx='170' cy='60' r='22' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='170' y='66' font-size='16' font-weight='700' text-anchor='middle' fill='var(--red)'>3</text><text x='170' y='104' font-size='12' text-anchor='middle' fill='var(--ink)'>標的字</text><circle cx='238' cy='60' r='22' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='1.5'/><text x='238' y='66' font-size='16' font-weight='700' text-anchor='middle' fill='var(--ink)'>4</text><text x='238' y='104' font-size='12' text-anchor='middle' fill='var(--ink)'>句型</text><circle cx='306' cy='60' r='22' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='306' y='66' font-size='16' font-weight='700' text-anchor='middle' fill='var(--green)'>5</text><text x='306' y='104' font-size='12' text-anchor='middle' fill='var(--ink)'>檢查</text><text x='170' y='154' font-size='12' text-anchor='middle' fill='var(--mute)'>每個錯誤扣 0.5 分：s、the、大寫、句點都算</text></svg>",
      figcap: "主詞動詞 → 時態 → 標的字 → 句型 → 檢查，一步都不能跳。",
      points: [
        "① 找主詞與動詞：中文常省主詞（「下雨了」→ It is raining），英文不能省",
        "② 判斷時態：「近年來」「已經」「一直」多半用現在完成式；描述事實、習慣用現在式",
        "③ 先處理標的詞彙：題目明顯要考的字（volunteer、cherish、inspire）先寫出來；不會的換同義簡單字，不要留白",
        "④ 套句型：不僅⋯也⋯ = not only ... but also ...；越來越多 = more and more / an increasing number of；與⋯截然不同 = completely different from",
        "⑤ 檢查：單複數、冠詞、第三人稱 -s、拼字、句首大寫、句尾句點"
      ],
      mnemonic: "主、時、字、型、查",
      trap: "not only 放句首要倒裝：Not only <b>do these experiences</b> help them...。放句中則不用倒裝，別兩邊混用。",
      joke: "把「人山人海」翻成 people mountain people sea，老師不會扣你 0.5 分——他會把你的考卷拍照傳到教師群組。"
    },
    {
      topic: "英文作文兩段式架構",
      hook: "作文 20 分是全卷最大的一題，寫好它等於多答對 10 題閱讀測驗。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='兩段式作文：第一段回應題目，第二段個人經驗與觀點'><rect x='10' y='10' width='320' height='84' rx='8' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='22' y='32' font-size='13' font-weight='700' fill='var(--blue)'>第一段：回應題目</text><rect x='22' y='42' width='120' height='12' rx='3' fill='var(--blue)'/><text x='150' y='53' font-size='11' fill='var(--ink)'>主題句</text><rect x='22' y='62' width='240' height='8' rx='3' fill='var(--line)'/><rect x='22' y='76' width='200' height='8' rx='3' fill='var(--line)'/><text x='270' y='76' font-size='11' fill='var(--ink)'>描述＋原因</text><rect x='10' y='106' width='320' height='84' rx='8' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='22' y='128' font-size='13' font-weight='700' fill='var(--green)'>第二段：我的經驗與看法</text><rect x='22' y='138' width='120' height='12' rx='3' fill='var(--green)'/><text x='150' y='149' font-size='11' fill='var(--ink)'>主題句</text><rect x='22' y='158' width='240' height='8' rx='3' fill='var(--line)'/><rect x='22' y='172' width='150' height='8' rx='3' fill='var(--line)'/><text x='184' y='180' font-size='11' fill='var(--ink)'>具體例子＋結論句</text></svg>",
      figcap: "兩段都以主題句開頭；第二段一定要有具體例子，最後用一句結論收尾。",
      points: [
        "<b>第一段</b>：照題目要求回應（描述圖片、說明現象與原因），用主題句開頭，接 2–3 個支持句",
        "<b>第二段</b>：個人經驗或看法，要有具體例子（時間、地點、人物、感受），這是拉開分數的關鍵",
        "<b>字數</b>：至少 120 個單詞，實際寫 160–200 最穩；字數不足、未分段各扣總分 1 分",
        "<b>評分四項各 5 分</b>：內容、組織、文法句構、字彙拼字",
        "<b>加分句型</b>：not only ... but also ...、分詞構句、強調句 It is ... that ...；但正確永遠比華麗重要"
      ],
      mnemonic: "主題句、支持句、結論句；兩段各司其職",
      trap: "第二段只寫 I think it is good. 卻沒有任何例子，內容分很難超過 3 分。",
      joke: "作文用 In my opinion 開頭沒問題，寫到第五次就有問題了——閱卷老師的 opinion 會開始變得很差。"
    }
  ],

  passages: {
    c1: {
      title: "第 11 至 15 題為題組",
      html: "<p>For most of history, the umbrella was not designed to keep people dry. In ancient Egypt, China, and Persia, it served as a sunshade, and it was often <u>　11　</u> with status: in many places, only kings, nobles, and religious leaders were allowed to stand beneath one. When the umbrella reached Europe, it remained an expensive accessory carried mainly by wealthy women, and for a long time a man holding one in the rain was considered weak or overly fashionable.</p><p>This attitude began to change in the 1750s, <u>　12　</u> a British traveler named Jonas Hanway started carrying an umbrella through the streets of London. Legend has it that coach drivers, who earned money by taking people home on rainy days, <u>　13　</u> at him and even threw rubbish in his direction. Hanway, however, ignored them for some thirty years. By the time he died, umbrellas had become a common sight in London, and the drivers had lost much of their business. <u>　14　</u>, the umbrella went from a symbol of privilege to an everyday tool. Today, umbrellas are sold by the millions around the world every year, yet few people stop to think about the many changes this simple object has <u>　15　</u>.</p>"
    },
    c2: {
      title: "第 16 至 20 題為題組",
      html: "<p>Have you ever noticed that a song you heard only halfway keeps playing in your head? In the 1920s, a psychologist named Bluma Zeigarnik observed something similar in a Berlin restaurant. The waiters there could remember complicated orders perfectly—but only <u>　16　</u> the bill was paid. Once the customers had left, the details seemed to vanish from their minds.</p><p>Curious, Zeigarnik <u>　17　</u> an experiment in a laboratory. She gave people a series of simple tasks, such as solving puzzles and making clay figures, and interrupted them before they could finish some of the tasks. Later, the participants were asked what they remembered. Surprisingly, they recalled the unfinished tasks about twice as often as the completed ones. Zeigarnik concluded that an incomplete task creates a kind of mental <u>　18　</u> that keeps it active in our memory until it is done.</p><p>This finding, now known as the Zeigarnik effect, has practical <u>　19　</u> for students. If you find it hard to start studying, try working on a subject for just five minutes. Once you have begun, the unfinished task will <u>　20　</u> in your mind, making it easier to return to your desk later.</p>"
    },
    v1: {
      title: "第 21 至 30 題為題組",
      html: "<p>On a summer afternoon, the center of a large city can be several degrees hotter than the countryside around it. Scientists call this <u>　21　</u> the “urban heat island” effect. The cause is not <u>　22　</u>. Dark roofs, asphalt roads, and concrete walls absorb sunlight during the day and slowly <u>　23　</u> the heat at night, so the city never really cools down. Meanwhile, the lack of trees means there is little shade, and air conditioners pump even more hot air into the streets. The <u>　24　</u> for public health can be serious. Heat waves are especially dangerous for elderly people, and higher temperatures increase the demand for electricity, which in turn produces more greenhouse gases.</p><p>Fortunately, cities around the world are now <u>　25　</u> with creative solutions. One of the simplest is the “cool roof”—a roof painted white or covered with a special coating that <u>　26　</u> sunlight instead of absorbing it. Studies suggest that such roofs can lower the temperature of the rooms beneath them by several degrees, reducing the need for air conditioning. Other cities are planting trees along streets and turning empty rooftops into gardens. Plants not only provide shade but also give off water vapor through their leaves, a process that <u>　27　</u> the surrounding air, much as sweating cools the human body.</p><p>Of course, these changes require money, and some residents may be <u>　28　</u> to give up parking spaces for trees. However, experts argue that the long-term benefits far <u>　29　</u> the costs. As summers grow hotter, making our cities cooler may no longer be a choice but a <u>　30　</u>.</p>"
    },
    s1: {
      title: "第 31 至 34 題為題組",
      html: "<p>Octopuses are often described as the most intelligent invertebrates on Earth. <u>　31　</u> In laboratories, they have learned to unscrew the lids of jars to reach the food inside, and some have even escaped from their tanks at night, crawled across the floor, and slipped into neighboring tanks to eat the fish there.</p><p>What makes their intelligence so remarkable is how different it is from ours. An octopus has about 500 million neurons, roughly the same number as a dog. <u>　32　</u> Each arm can taste, touch, and even make simple decisions on its own. This means an arm can search a crack in a rock for food while the octopus's eyes keep watch for predators.</p><p>Their skin is equally impressive. <u>　33　</u> In less than a second, an octopus can turn from bright red to sandy brown, or produce patterns that make it almost invisible against a rocky background. Strangely, scientists believe that most octopuses are color-blind, which raises a question no one has fully answered: how do they match colors they cannot see?</p><p>Despite all these abilities, octopuses live surprisingly short lives. <u>　34　</u> Because they have no parents to learn from and little time to gain experience, almost everything they know must be figured out on their own. Perhaps this is the greatest mystery of all: a creature that never goes to school still manages to become one of the cleverest animals in the sea.</p>"
    },
    r1: {
      title: "第 35 至 37 題為題組",
      html: "<p>Concrete is the most widely used building material on the planet; among all substances, only water is consumed by humans in greater quantities. Yet concrete has a serious weakness: it cracks. Even tiny cracks allow water and air to seep in, and once they reach the steel bars inside, the steel begins to rust. Rusting steel expands, which widens the cracks further, and over time a bridge or tunnel can become unsafe. Repairing such damage is costly; in many countries, governments spend billions of dollars every year simply inspecting and patching aging structures.</p><p>Henk Jonkers, a microbiologist at Delft University of Technology in the Netherlands, wondered whether nature could offer a better solution. His idea was to mix bacteria into the concrete itself. The bacteria he chose belong to a group that can survive in extreme conditions for decades by forming spores—a kind of sleeping state. Together with the bacteria, he added calcium lactate, a substance that serves as their food.</p><p>As long as the concrete remains intact, the bacteria stay asleep. When a crack forms and water gets in, however, the spores “wake up” and begin to feed. As they do so, they produce limestone, which gradually fills the crack and seals it from the inside. In tests, cracks up to about 0.8 millimeters wide were completely closed within a few weeks.</p><p>The technology is not without problems. Self-healing concrete currently costs considerably more than ordinary concrete, and it cannot repair large cracks caused by earthquakes or heavy impacts. For now, it is mainly used in places where repairs are difficult, such as underground tunnels and water tanks. Still, supporters argue that the higher upfront price may pay for itself, since a structure that maintains itself needs far fewer expensive repairs over its lifetime.</p>"
    },
    r2: {
      title: "第 38 至 40 題為題組",
      html: "<p>For most people today, the two-day weekend seems as natural as sunrise. Yet for much of human history, it simply did not exist. Many ancient cultures set aside one day for rest or worship, but the idea of two days off in a row is surprisingly recent.</p><p>In 19th-century Britain, factory workers typically labored six days a week, often for twelve hours a day. Sunday was their only day off, and many of them spent it drinking heavily. As a result, they frequently failed to show up on Monday—a habit so common that it earned a nickname: “Saint Monday.” Factory owners, frustrated by empty workshops, eventually reached a compromise: workers would get Saturday afternoon off in exchange for a promise to arrive on time on Monday mornings. Saturday afternoons soon filled with new forms of entertainment, such as football matches and trips to the seaside, and a whole leisure industry began to grow around them.</p><p>The full two-day weekend arrived in the United States in the early 20th century. In 1908, a cotton mill in New England became one of the first to give workers the whole of Saturday off, allowing its Jewish employees to observe their Sabbath on Saturday while Christian workers rested on Sunday. Then, in 1926, carmaker Henry Ford adopted a five-day, forty-hour week in his factories. Ford was not simply being generous. He believed that workers with more free time would spend more money—on things such as cars.</p><p>Today, some companies are experimenting with a four-day week, claiming that well-rested employees are more productive. Whether this will become the new normal remains to be seen. But history shows that the shape of our week is not fixed by nature; it is a human invention, and like all inventions, it can be redesigned.</p>"
    },
    r3: {
      title: "第 41 至 43 題為題組",
      html: "<p>Imagine walking into a classroom wearing a T-shirt with a large, embarrassing picture on it. How many of your classmates do you think would notice? If you are like most people, your guess would be far too high.</p><p>In a well-known study conducted at Cornell University, psychologist Thomas Gilovich and his colleagues asked college students to put on a T-shirt featuring the face of a singer whom most students at the time considered uncool. Each student then entered a room where other participants were filling out questionnaires. After a brief moment, the student was led out and asked to estimate how many people in the room had noticed the shirt. On average, the wearers predicted that about half of the observers would remember it. In reality, fewer than a quarter did.</p><p>Gilovich called this tendency the “spotlight effect”: we tend to believe that others are paying much more attention to our appearance and behavior than they actually are. The reason, he explained, is that each of us is at the center of our own world. Because we are so aware of our own actions, we find it hard to step outside our perspective and realize that other people are equally busy thinking about themselves.</p><p>The spotlight effect applies to more than clothing. A student who stumbles over a word during a presentation may replay the moment for days, convinced that everyone noticed. Most listeners, however, will have forgotten it by lunchtime. Understanding this can be surprisingly freeing. If others are not watching as closely as we fear, we can afford to take more risks—asking a question in class, trying out for a team, or speaking a foreign language without worrying about every small mistake.</p>"
    },
    r4: {
      title: "第 44 至 46 題為題組",
      html: "<p>On summer evenings in the mountains of Taiwan, thousands of fireflies once turned dark forests into glittering seas of light. In recent years, however, many observers have noticed that the displays are becoming smaller. Habitat loss and pesticides are partly to blame, but scientists have identified another, less obvious threat: artificial light at night.</p><p>For fireflies, light is a language. Males flash in patterns specific to their species while flying, and females, usually waiting on the ground or in plants, respond with flashes of their own. This conversation allows them to find mates in the dark. When streetlights, billboards, or car headlights flood an area with brightness, the faint signals become hard to see—much like trying to hear a whisper at a rock concert. Some fireflies stop flashing altogether.</p><p>To measure the effect, a team of researchers chose four observation sites along a forest edge with different light levels and counted courtship flashes per minute over several nights. Their results are shown in the chart below.</p>" +
        "<svg viewBox='0 0 340 230' width='340' role='img' aria-label='四個觀測點每分鐘求偶閃光次數：A 點 0.1 勒克斯 24 次、B 點 1 勒克斯 15 次、C 點 5 勒克斯 6 次、D 點 20 勒克斯 1 次'><text x='170' y='14' font-size='12' font-weight='700' text-anchor='middle' fill='var(--ink)'>Courtship Flashes per Minute at Four Sites</text><line x1='50' y1='180' x2='330' y2='180' stroke='var(--ink)' stroke-width='1.5'/><line x1='50' y1='30' x2='50' y2='180' stroke='var(--ink)' stroke-width='1.5'/><g font-size='10' fill='var(--mute)' text-anchor='end'><text x='44' y='184'>0</text><text x='44' y='124'>10</text><text x='44' y='64'>20</text></g><line x1='50' y1='120' x2='330' y2='120' stroke='var(--line)' stroke-dasharray='3 3'/><line x1='50' y1='60' x2='330' y2='60' stroke='var(--line)' stroke-dasharray='3 3'/><rect x='70' y='36' width='44' height='144' fill='var(--green)'/><rect x='136' y='90' width='44' height='90' fill='var(--blue)'/><rect x='202' y='144' width='44' height='36' fill='var(--yellow)'/><rect x='268' y='174' width='44' height='6' fill='var(--red)'/><g font-size='12' font-weight='700' fill='var(--ink)' text-anchor='middle'><text x='92' y='31'>24</text><text x='158' y='85'>15</text><text x='224' y='139'>6</text><text x='290' y='169'>1</text></g><g font-size='11' fill='var(--ink)' text-anchor='middle'><text x='92' y='196'>Site A</text><text x='158' y='196'>Site B</text><text x='224' y='196'>Site C</text><text x='290' y='196'>Site D</text></g><g font-size='10' fill='var(--mute)' text-anchor='middle'><text x='92' y='210'>0.1 lux</text><text x='158' y='210'>1 lux</text><text x='224' y='210'>5 lux</text><text x='290' y='210'>20 lux</text></g><text x='190' y='226' font-size='10' text-anchor='middle' fill='var(--mute)'>Light level at night (lux)</text></svg>" +
        "<p>The findings suggest that even modest amounts of light can interfere with firefly communication. The good news is that light pollution, unlike many environmental problems, can be reduced almost immediately. Turning off unnecessary lights, using warmer-colored bulbs, and pointing lamps downward rather than into the sky can all help. Several firefly-watching areas in Taiwan have already begun asking visitors to switch off their flashlights or cover them with red film—a small step that allows these tiny lanterns of the forest to keep shining.</p>"
    },
    m1: {
      title: "第 47 至 50 題為題組",
      html: "<p>Why buy a drill that you will use for only thirteen minutes in its entire life? That question—based on a widely quoted estimate—inspired a group of neighbors in a British city to open what they call a “Library of Things.” Instead of books, its shelves hold items that people need occasionally but rarely use: tents, sewing machines, karaoke sets, pressure washers, and even a chocolate fountain. Members pay a small yearly fee and can borrow up to three items at a time for a week.</p><p>The idea has spread quickly. Supporters say these libraries save money, reduce waste, and free up storage space in small apartments. They also help neighbors feel more connected: most libraries depend on local residents who volunteer to check items in and out, repair broken equipment, and run workshops on skills such as basic bike maintenance.</p><p>Below are comments posted by three members on the library's website.</p><p><b>Megan:</b> I borrowed a carpet cleaner before moving out of my flat, and it saved me a fortune—the landlord gave me my full deposit back! The only downside is that popular items are often booked weeks in advance, so you have to plan ahead.</p><p><b>Raj:</b> As a student living in a tiny room, I have no space for a toolbox, let alone a ladder. Being able to borrow these things whenever I need them is a lifesaver. I've started helping out on Saturdays, fixing broken lamps and radios. It's a great way to put my engineering classes to use.</p><p><b>Hannah:</b> I joined mainly for environmental reasons. Our family used to buy things for a single event and then leave them in the garage to gather dust. Still, I was a bit disappointed last month when the camping stove I borrowed turned out to be missing a part. I reported it, and the staff sorted it out within a day.</p>"
    }
  },

  questions: [
    // ===== 一、詞彙題 =====
    {
      section: "第壹部分、選擇題（占 62 分）　一、詞彙題（占 10 分）",
      sectionNote: "說明：第 1 題至第 10 題，每題有 4 個選項，其中只有一個是正確或最適當的選項，請畫記在答題卷之「選擇題答案區」。各題答對者，得 1 分；答錯、未作答或畫記多於一個選項者，該題以零分計算。",
      points: 1, topic: "詞彙", level: "中",
      stem: "Because the instructions were written in such ______ language, half of the students misunderstood what the teacher wanted them to do.",
      options: ["fluent", "ambiguous", "vivid", "generous"],
      answer: 1,
      explain: "ambiguous（模稜兩可的）語言才會讓一半學生誤解。fluent 流利的、vivid 生動的、generous 慷慨的，都不會造成誤解。"
    },
    {
      points: 1, topic: "詞彙", level: "易",
      stem: "The new law aims to ______ plastic waste by charging customers for every shopping bag they use.",
      options: ["reduce", "expand", "obtain", "deliver"],
      answer: 0,
      explain: "向顧客收購物袋費是為了 reduce（減少）塑膠垃圾。expand 擴大、obtain 獲得、deliver 遞送，語意不合。"
    },
    {
      points: 1, topic: "詞彙", level: "中",
      stem: "Mr. Chen is so ______ that he double-checks every number in a report before handing it in.",
      options: ["arrogant", "flexible", "generous", "thorough"],
      answer: 3,
      explain: "每個數字都再檢查一次，表示他非常 thorough（周到、仔細的）。arrogant 傲慢的、flexible 有彈性的、generous 慷慨的，都和檢查數字無關。"
    },
    {
      points: 1, topic: "詞彙", level: "易",
      stem: "The volunteers worked through the night to ______ food and blankets to families whose homes had been destroyed by the earthquake.",
      options: ["dismiss", "distribute", "abandon", "inherit"],
      answer: 1,
      explain: "distribute A to B（把 A 分發給 B）。志工連夜把食物和毛毯分給受災家庭。dismiss 解散、abandon 拋棄、inherit 繼承。"
    },
    {
      points: 1, topic: "詞彙", level: "易",
      stem: "Lisa's ______ to detail made her the perfect person to proofread the school yearbook; she never missed a single typo.",
      options: ["attention", "reaction", "objection", "addition"],
      answer: 0,
      explain: "固定搭配 attention to detail（注重細節），所以適合校對、從不漏掉錯字。reaction to 對⋯的反應、objection to 反對、addition to 增添物，皆不合語意。"
    },
    {
      points: 1, topic: "詞彙", level: "中",
      stem: "Scientists remain ______ about the new drug; although early results look promising, more tests are needed before it can be approved.",
      options: ["furious", "ashamed", "cautious", "jealous"],
      answer: 2,
      explain: "雖然初步結果樂觀，但還需要更多測試，所以科學家保持 cautious（謹慎的）。furious 憤怒的、ashamed 羞愧的、jealous 嫉妒的，與上下文不符。"
    },
    {
      points: 1, topic: "詞彙", level: "易",
      stem: "The old stone bridge has become a ______ of the town, attracting thousands of tourists who come to take photos of it every year.",
      options: ["barrier", "landmark", "shortcut", "warehouse"],
      answer: 1,
      explain: "吸引大批遊客拍照的橋是城鎮的 landmark（地標）。barrier 障礙、shortcut 捷徑、warehouse 倉庫。"
    },
    {
      points: 1, topic: "詞彙", level: "中",
      stem: "To ______ the risk of food poisoning, raw meat should be stored separately from vegetables in the refrigerator.",
      options: ["elevate", "explore", "inspire", "minimize"],
      answer: 3,
      explain: "生肉和蔬菜分開放是為了 minimize（降到最低）食物中毒的風險。elevate 提高（意思相反）、explore 探索、inspire 激勵。"
    },
    {
      points: 1, topic: "詞彙", level: "中",
      stem: "The singer's sudden ______ from the concert disappointed thousands of fans who had waited months to see her perform.",
      options: ["invasion", "promotion", "withdrawal", "appearance"],
      answer: 2,
      explain: "withdrawal from（退出）：歌手突然退出演唱會，讓等了好幾個月的歌迷失望。invasion 入侵、promotion 升遷／促銷、appearance 出現（出現不會讓人失望）。"
    },
    {
      points: 1, topic: "詞彙", level: "難",
      stem: "Although the two paintings look almost identical, an expert can easily ______ the original from the copy by examining the brushstrokes.",
      options: ["distinguish", "translate", "compare", "prevent"],
      answer: 0,
      explain: "distinguish A from B（區分 A 與 B）：專家看筆觸就能分辨真跡和複製品。compare 要接 with / to；prevent A from 後面要接 V-ing；translate 翻譯，語意不合。"
    },

    // ===== 二、綜合測驗 =====
    {
      section: "二、綜合測驗（占 10 分）",
      sectionNote: "說明：第 11 題至第 20 題，每題一個空格，請依文意選出最適當的一個選項，請畫記在答題卷之「選擇題答案區」。各題答對者，得 1 分；答錯、未作答或畫記多於一個選項者，該題以零分計算。",
      passage: "c1", points: 1, topic: "綜合測驗", level: "中",
      stem: "第 11 格",
      options: ["concerned", "provided", "associated", "compared"],
      answer: 2,
      explain: "be associated with（與⋯有關聯）：傘常和身分地位連在一起，冒號後說明只有國王、貴族能站在傘下。be concerned with 是「關心、涉及」，provided with 是「被提供」，compared with 是「與⋯相比」，都不合。"
    },
    {
      passage: "c1", points: 1, topic: "綜合測驗", level: "易",
      stem: "第 12 格",
      options: ["unless", "whereas", "though", "when"],
      answer: 3,
      explain: "in the 1750s, when ...：關係副詞 when 補充說明 1750 年代發生的事（Hanway 開始撐傘）。unless 除非、whereas 然而、though 雖然，邏輯都不通。"
    },
    {
      passage: "c1", points: 1, topic: "綜合測驗", level: "易",
      stem: "第 13 格",
      options: ["shouted", "smiled", "nodded", "waved"],
      answer: 0,
      explain: "馬車夫靠下雨天載客賺錢，撐傘的人會搶走生意，所以對他 shouted（大吼），even（甚至）丟垃圾是更進一步的敵意。smiled、nodded、waved 都是友善動作，接不上 even threw rubbish。"
    },
    {
      passage: "c1", points: 1, topic: "綜合測驗", level: "中",
      stem: "第 14 格",
      options: ["In contrast", "For instance", "In this way", "On the other hand"],
      answer: 2,
      explain: "前文說 Hanway 堅持撐傘三十年、傘因此普及，後句總結「傘從特權象徵變成日常工具」，用 In this way（就這樣）承接結果。In contrast、On the other hand 表對比，For instance 表舉例，都不對。"
    },
    {
      passage: "c1", points: 1, topic: "綜合測驗", level: "難",
      stem: "第 15 格",
      options: ["prevented", "resisted", "ignored", "undergone"],
      answer: 3,
      explain: "undergo changes（經歷變化）：很少人想到這個簡單物品經歷過的種種變化，呼應全文從遮陽、身分象徵到日常用品的歷史。prevented、resisted、ignored changes 都和全文「傘一直在改變」的內容矛盾。"
    },
    {
      passage: "c2", points: 1, topic: "綜合測驗", level: "中",
      stem: "第 16 格",
      options: ["until", "after", "because", "whether"],
      answer: 0,
      explain: "服務生記得點單「直到」結帳為止，下一句說客人一離開細節就消失，所以用 until。after 會變成結帳後才記得，與下文矛盾。because、whether 語意不通。"
    },
    {
      passage: "c2", points: 1, topic: "綜合測驗", level: "易",
      stem: "第 17 格",
      options: ["recovered", "received", "refused", "designed"],
      answer: 3,
      explain: "感到好奇，所以在實驗室 designed（設計）一個實驗，下句描述實驗內容。received 收到、refused 拒絕、recovered 恢復，都不合。"
    },
    {
      passage: "c2", points: 1, topic: "綜合測驗", level: "中",
      stem: "第 18 格",
      options: ["shelter", "reward", "tension", "habit"],
      answer: 2,
      explain: "未完成的任務造成一種心理上的 tension（緊繃、張力），讓它一直留在記憶中直到完成。shelter 庇護所、reward 獎賞、habit 習慣，都無法解釋「完成前一直記得」。"
    },
    {
      passage: "c2", points: 1, topic: "綜合測驗", level: "中",
      stem: "第 19 格",
      options: ["disadvantages", "applications", "complaints", "memories"],
      answer: 1,
      explain: "下文提供學生讀書的實用建議（先讀五分鐘），所以是 practical applications（實際應用）。disadvantages 缺點與下文的正面建議矛盾；complaints、memories 語意不合。"
    },
    {
      passage: "c2", points: 1, topic: "綜合測驗", level: "中",
      stem: "第 20 格",
      options: ["disappear", "collapse", "shrink", "linger"],
      answer: 3,
      explain: "依蔡格尼克效應，未完成的任務會 linger（縈繞不去）在腦中，所以之後比較容易回到書桌前。disappear 消失、collapse 崩塌、shrink 縮小，都與效應相反或無關。"
    },
    // ===== 三、文意選填 =====
    {
      section: "三、文意選填（占 10 分）",
      sectionNote: "說明：第 21 題至第 30 題，每題一個空格，請依文意在文章後所提供的 (A) 到 (J) 選項中分別選出最適當者，並將其英文字母代號畫記在答題卷之「選擇題答案區」。各題答對者，得 1 分；答錯、未作答或畫記多於一個選項者，該題以零分計算。（每個選項只用一次）",
      passage: "v1", points: 1, topic: "文意選填", level: "中",
      stem: "第 21 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 4,
      explain: "空格前是 call this，後面接受詞補語 the urban heat island effect，需要單數名詞。phenomenon（現象）最合適。necessity、consequences 語意或單複數不合。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "中",
      stem: "第 22 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 8,
      explain: "be 動詞 is not 後接形容詞。下一句立刻具體說明原因（深色屋頂、柏油路⋯），表示原因「並不神秘」，選 mysterious。reluctant 要接人當主詞，不合；necessity 雖可接在 is not 後，但「原因不是必要」語意不通，且第 30 格需要它。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "易",
      stem: "第 23 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 6,
      explain: "absorb ... and slowly ___ the heat：與 absorb 對等，主詞是複數 roofs, roads, walls，需要原形動詞；白天吸熱、晚上釋放熱，選 release。outweigh 語意不合；reflects、cools 是單數形。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "中",
      stem: "第 24 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 7,
      explain: "The ___ for public health can be serious：主詞需名詞，後文列出熱浪危害長者、用電增加等多項後果，選 consequences（後果）。phenomenon 不能接 for public health，necessity 語意不合。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "中",
      stem: "第 25 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 2,
      explain: "are now ___ with creative solutions：現在進行式需 V-ing，experiment with（嘗試）創新方法，選 experimenting。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "易",
      stem: "第 26 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 0,
      explain: "a special coating that ___ sunlight instead of absorbing it：先行詞 coating 為單數，需要 -s 動詞；「反射而非吸收」陽光，選 reflects。cools sunlight 語意不通。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "中",
      stem: "第 27 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 9,
      explain: "a process that ___ the surrounding air：先行詞 process 為單數，需 -s 動詞；後面 much as sweating cools the human body 用同一個動詞類比，植物散發水氣讓周遭空氣變涼，選 cools。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "易",
      stem: "第 28 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 5,
      explain: "be reluctant to V（不情願做⋯）：有些居民可能不願意讓出停車位種樹，選 reluctant。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "中",
      stem: "第 29 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 3,
      explain: "the long-term benefits far ___ the costs：複數主詞需原形動詞，far outweigh（遠大於）成本，選 outweigh。"
    },
    {
      passage: "v1", points: 1, topic: "文意選填", level: "中",
      stem: "第 30 格",
      options: ["reflects","necessity","experimenting","outweigh","phenomenon","reluctant","release","consequences","mysterious","cools"],
      answer: 1,
      explain: "no longer a choice but a ___：與 choice 對比的單數名詞，「不再是選擇而是必要」，選 necessity。"
    },

    // ===== 四、篇章結構 =====
    {
      section: "四、篇章結構（占 8 分）",
      sectionNote: "說明：第 31 題至第 34 題，每題一個空格，請依文意在文章後所提供的 (A) 到 (E) 選項中分別選出最適當者，填入空格中，並將其英文字母代號畫記在答題卷之「選擇題答案區」。每個選項最多只能使用一次，其中有一個選項用不到。各題答對者，得 2 分；答錯、未作答或畫記多於一個選項者，該題以零分計算。",
      passage: "s1", points: 2, topic: "篇章結構", level: "易",
      stem: "第 31 格",
      options: [
        "Unlike a dog, however, an octopus keeps about two-thirds of these nerve cells in its eight arms rather than in its head.",
        "Most species live for only one or two years, and the females usually die soon after their eggs hatch.",
        "This reputation is well deserved, as their problem-solving skills have surprised scientists again and again.",
        "Like dogs, they rely mainly on their sense of smell to find food.",
        "It contains thousands of special cells that can change color almost instantly."
      ],
      answer: 2,
      explain: "前句說章魚常被形容為最聰明的無脊椎動物，(C) 的 This reputation 正好指「聰明的名聲」，problem-solving skills 再引出下一句實驗室裡轉開瓶蓋、逃出水族箱的例子。"
    },
    {
      passage: "s1", points: 2, topic: "篇章結構", level: "中",
      stem: "第 32 格",
      options: [
        "Unlike a dog, however, an octopus keeps about two-thirds of these nerve cells in its eight arms rather than in its head.",
        "Most species live for only one or two years, and the females usually die soon after their eggs hatch.",
        "This reputation is well deserved, as their problem-solving skills have surprised scientists again and again.",
        "Like dogs, they rely mainly on their sense of smell to find food.",
        "It contains thousands of special cells that can change color almost instantly."
      ],
      answer: 0,
      explain: "(A) 的 these nerve cells 接前句的 500 million neurons，Unlike a dog, however 呼應段首「和我們多麼不同」，in its eight arms 又引出下一句 Each arm can taste...。(D) 雖然也提到 dogs，但強調「和狗一樣」，與段落主旨「不同」矛盾，且主詞 they 與前句 An octopus 不一致，是多餘選項。"
    },
    {
      passage: "s1", points: 2, topic: "篇章結構", level: "易",
      stem: "第 33 格",
      options: [
        "Unlike a dog, however, an octopus keeps about two-thirds of these nerve cells in its eight arms rather than in its head.",
        "Most species live for only one or two years, and the females usually die soon after their eggs hatch.",
        "This reputation is well deserved, as their problem-solving skills have surprised scientists again and again.",
        "Like dogs, they rely mainly on their sense of smell to find food.",
        "It contains thousands of special cells that can change color almost instantly."
      ],
      answer: 4,
      explain: "前句 Their skin is equally impressive，(E) 的 It 指 skin，「能瞬間變色的細胞」接下一句「不到一秒從鮮紅變成沙褐色」。"
    },
    {
      passage: "s1", points: 2, topic: "篇章結構", level: "中",
      stem: "第 34 格",
      options: [
        "Unlike a dog, however, an octopus keeps about two-thirds of these nerve cells in its eight arms rather than in its head.",
        "Most species live for only one or two years, and the females usually die soon after their eggs hatch.",
        "This reputation is well deserved, as their problem-solving skills have surprised scientists again and again.",
        "Like dogs, they rely mainly on their sense of smell to find food.",
        "It contains thousands of special cells that can change color almost instantly."
      ],
      answer: 1,
      explain: "前句說章魚壽命短得驚人，(B) 具體說明只活一兩年、母章魚在卵孵化後不久死去；下一句 they have no parents to learn from（沒有父母可以學習）正是承接母親早逝。"
    },

    // ===== 五、閱讀測驗 =====
    {
      section: "五、閱讀測驗（占 24 分）",
      sectionNote: "說明：第 35 題至第 46 題，每題請分別根據各篇文章之文意選出最適當的一個選項，請畫記在答題卷之「選擇題答案區」。各題答對者，得 2 分；答錯、未作答或畫記多於一個選項者，該題以零分計算。",
      passage: "r1", points: 2, topic: "閱讀測驗", level: "易",
      stem: "What is the passage mainly about?",
      options: [
        "Why steel is no longer used in modern bridges.",
        "How governments decide which structures to repair.",
        "The dangers of using bacteria in construction.",
        "A building material that can repair its own damage."
      ],
      answer: 3,
      explain: "全文介紹 Jonkers 把細菌混入混凝土、讓裂縫自行修補的「自癒混凝土」。(A) 文中鋼筋仍在使用；(B) 只在首段提到修繕成本；(C) 文中沒有說細菌危險。"
    },
    {
      passage: "r1", points: 2, topic: "閱讀測驗", level: "中",
      stem: "According to the passage, what role does water play in the self-healing process?",
      options: [
        "It causes the sleeping bacteria to become active.",
        "It carries limestone from outside into the crack.",
        "It provides the food that the bacteria need.",
        "It stops the steel bars from rusting."
      ],
      answer: 0,
      explain: "第三段：When a crack forms and water gets in, however, the spores \"wake up\"——水讓休眠的細菌甦醒。(B) 石灰石是細菌在裂縫內產生的；(C) 食物是預先加入的 calcium lactate；(D) 首段說水會讓鋼筋生鏽，正好相反。"
    },
    {
      passage: "r1", points: 2, topic: "閱讀測驗", level: "中",
      stem: "Which of the following can be inferred about self-healing concrete?",
      options: [
        "It will soon replace ordinary concrete in most buildings.",
        "It may save money in the long run despite its higher price.",
        "It is especially useful in areas where earthquakes often occur.",
        "It can only be produced in the Netherlands."
      ],
      answer: 1,
      explain: "末段：the higher upfront price may pay for itself, since a structure that maintains itself needs far fewer expensive repairs——長期可能省錢。(A) 目前只用在難以維修處，無法推論將取代；(C) 文中說它無法修補地震造成的大裂縫；(D) 文中沒有這樣說。"
    },
    {
      passage: "r2", points: 2, topic: "閱讀測驗", level: "中",
      stem: "Why did factory owners in 19th-century Britain agree to give workers Saturday afternoon off?",
      options: [
        "To allow workers to attend religious services.",
        "To create a market for football matches.",
        "To reduce the number of workers absent on Mondays.",
        "To obey a new law passed by the government."
      ],
      answer: 2,
      explain: "第二段：工人常在週一缺勤（Saint Monday），老闆以週六下午放假換取工人週一準時上班。(B) 足球賽是放假後才興起的結果，不是目的；(A)(D) 文中未提。"
    },
    {
      passage: "r2", points: 2, topic: "閱讀測驗", level: "易",
      stem: "According to the passage, what was one reason Henry Ford introduced a five-day week?",
      options: [
        "He expected workers to buy more products with their extra free time.",
        "He wanted to respect the religious beliefs of his employees.",
        "He was required to follow the example of a cotton mill.",
        "He discovered that longer hours led to more accidents."
      ],
      answer: 0,
      explain: "第三段：He believed that workers with more free time would spend more money——on things such as cars。(B) 是 1908 年棉紡廠的理由；(C)(D) 文中未提。"
    },
    {
      passage: "r2", points: 2, topic: "閱讀測驗", level: "中",
      stem: "What is the author's main point in the last paragraph?",
      options: [
        "The four-day week has already proved to be a failure.",
        "Workers today are less productive than those in the past.",
        "The weekend should be returned to its original form.",
        "The structure of the week can change as society changes."
      ],
      answer: 3,
      explain: "末段：the shape of our week is not fixed by nature; it is a human invention ... it can be redesigned——一週的形式可以隨社會改變。(A) 文中說 remains to be seen（尚待觀察）；(B)(C) 文中未提。"
    },
    {
      passage: "r3", points: 2, topic: "閱讀測驗", level: "易",
      stem: "In the Cornell study, what were the T-shirt wearers asked to do after leaving the room?",
      options: [
        "Fill out a questionnaire about a famous singer.",
        "Estimate how many people had noticed their shirt.",
        "Describe what the other participants were wearing.",
        "Choose a T-shirt that they found embarrassing."
      ],
      answer: 1,
      explain: "第二段：the student was led out and asked to estimate how many people in the room had noticed the shirt。(A) 填問卷的是房間裡的其他受試者；(D) T 恤是研究者指定的，不是自己挑的；(C) 文中未提。"
    },
    {
      passage: "r3", points: 2, topic: "閱讀測驗", level: "中",
      stem: "According to the passage, why does the spotlight effect occur?",
      options: [
        "We are so focused on ourselves that we forget others are equally self-focused.",
        "Most people are poor at remembering other people's faces.",
        "People secretly enjoy being the center of attention.",
        "Other people actually judge us more harshly than we expect."
      ],
      answer: 0,
      explain: "第三段：Because we are so aware of our own actions, we find it hard to ... realize that other people are equally busy thinking about themselves。(C)(B) 文中未提；(D) 與研究結果相反，別人其實沒那麼注意我們。"
    },
    {
      passage: "r3", points: 2, topic: "閱讀測驗", level: "中",
      stem: "What advice would the author most likely give a student who is nervous about speaking English in class?",
      options: [
        "Wait until your grammar is perfect before you speak.",
        "Record yourself so that you can count your mistakes.",
        "Stay quiet so that no one has a chance to judge you.",
        "Go ahead and speak, since others are unlikely to dwell on your mistakes."
      ],
      answer: 3,
      explain: "末段：既然別人沒那麼注意我們，就可以多冒險，例如 speaking a foreign language without worrying about every small mistake。(A)(B)(C) 都和作者「放心去做」的建議相反。"
    },
    {
      passage: "r4", points: 2, topic: "閱讀測驗", level: "中",
      stem: "What is the main purpose of the second paragraph?",
      options: [
        "To describe how scientists count firefly flashes.",
        "To compare fireflies with other insects that produce light.",
        "To explain how fireflies communicate and why artificial light disrupts their communication.",
        "To argue that all streetlights near forests should be removed."
      ],
      answer: 2,
      explain: "第二段先說螢火蟲用閃光求偶（light is a language），再說人造光讓微弱訊號難以辨識，像在搖滾演唱會聽悄悄話。(B) 未比較其他昆蟲；(A) 是第三段；(D) 作者只建議減少、調整燈光，並未主張全部拆除。"
    },
    {
      passage: "r4", points: 2, topic: "閱讀測驗", level: "難",
      stem: "Which of the following statements is supported by the chart?",
      options: [
        "The number of flashes increased as the light level rose.",
        "Site B and Site C recorded about the same number of flashes.",
        "The number of flashes at Site D was less than one-twentieth of that at Site A.",
        "Fireflies at Site C flashed more often than those at Site B."
      ],
      answer: 2,
      explain: "A 點 24 次、D 點 1 次，1/24 小於 1/20，所以 (C) 正確。(A) 光愈強閃光愈少，方向相反；(B) B 點 15 次、C 點 6 次，相差一倍以上；(D) C 點 6 次少於 B 點 15 次。"
    },
    {
      passage: "r4", points: 2, topic: "閱讀測驗", level: "中",
      stem: "Why does the author mention “red film” in the last paragraph?",
      options: [
        "To show that fireflies are attracted to red light.",
        "To give an example of a simple measure that reduces the disturbance to fireflies.",
        "To suggest that visitors should no longer be allowed into the forest.",
        "To explain how the researchers marked their observation sites."
      ],
      answer: 1,
      explain: "末段說光害可以立刻改善，並以賞螢區請遊客關手電筒或包紅色玻璃紙為例，稱之為 a small step——簡單又有效的做法。(A) 文中沒說螢火蟲喜歡紅光；(C)(D) 文中未提。"
    },

    // ===== 第貳部分、混合題 =====
    {
      section: "第貳部分、混合題（占 10 分）",
      sectionNote: "說明：本部分共有 1 題組，選填、多選題每題畫記在答題卷之「選擇（填）題答案區」，非選擇題請在「答案卷」上作答。第 47、48 題請從文章中找出最適當的一個英文單詞填入空格，並視句型結構需要做適當的字形變化，每格限填一個單詞；第 49 題為多選題；第 50 題請依題意作答。各題配分標於題號後。",
      passage: "m1", type: "fill", points: 2, topic: "混合題", level: "中",
      stem: "下面是本文的摘要，請從文章中找出最適當的一個單詞（需視句意做字形變化），填入空格：<br><i>A Library of Things lends out items that people need only now and then. Many of these libraries depend on local residents ______ their time without pay to check items in and out, fix broken equipment, and teach practical skills.</i>",
      answer: ["volunteering|giving"],
      explain: "第二段：most libraries depend on local residents who <b>volunteer</b> to check items in and out, repair broken equipment, and run workshops。摘要空格前是名詞 residents、後面接受詞 their time，空格要用分詞片語修飾 residents（= residents who volunteer their time）；居民是主動付出時間，所以把 volunteer 改成現在分詞 volunteering。volunteer one's time（無償付出時間）是常見搭配。另：Megan 留言中有 gave，give one's time（付出時間）也是正確搭配，改成 giving 同樣給分；using（use 也出現在文中）與 without pay 搭配不自然，不給分。"
    },
    {
      passage: "m1", type: "fill", points: 2, topic: "混合題", level: "難",
      stem: "承上題摘要的下一句，請從文章中找出最適當的一個單詞（需視句意做字形變化），填入空格：<br><i>Besides saving money and reducing waste, these libraries create a stronger sense of ______ among neighbors.</i>",
      answer: ["connection|connectedness"],
      explain: "第二段：They also help neighbors feel more <b>connected</b>。空格在 a sense of 後面，需要名詞，所以把形容詞 connected 改成名詞 connection（connectedness 亦可）。"
    },
    {
      passage: "m1", type: "multi", points: 4, topic: "混合題", level: "中",
      stem: "根據三位會員的留言，下列敘述哪些正確？",
      options: [
        "Raj joined the library mainly to protect the environment.",
        "Megan advises users to reserve popular items early.",
        "Raj applies what he learns at school when he helps out at the library.",
        "Hannah's problem with the camping stove was never solved.",
        "Both Megan and Hannah mention a drawback of the library."
      ],
      answer: [1, 2, 4],
      explain: "(B) Megan：popular items are often booked weeks in advance, so you have to plan ahead，正確。(C) Raj 週六修檯燈和收音機，是 put my engineering classes to use，正確。(E) Megan 提到熱門物品難借，Hannah 提到借到的爐子少零件，兩人都提到缺點，正確。(A) 為了環保加入的是 Hannah，不是 Raj。(D) Hannah 說 the staff sorted it out within a day，問題一天內就解決了。"
    },
    {
      passage: "m1", type: "open", points: 2, step: 1, topic: "混合題", level: "中",
      stem: "Hannah 的留言中，哪一個片語（兩個單詞）表示「長期閒置、沒有被使用」？請寫出該片語。",
      rubric: [
        "2 分：完全正確寫出 gather dust。",
        "1 分：找對片語但有字形或拼字錯誤（例如 gathers dust、gather dusts、gether dust）。",
        "0 分：答案錯誤、多抄無關字詞改變意思（例如 leave them in the garage）、或空白。"
      ],
      sample: "gather dust",
      explain: "原句 leave them in the garage to gather dust：東西放在車庫「積灰塵」，引申為買來只用一次就閒置不用。"
    },

    // ===== 第參部分、非選擇題 =====
    {
      section: "第參部分、非選擇題（占 28 分）　一、中譯英（占 8 分）",
      sectionNote: "說明：1. 請將以下中文句子譯成正確、通順、達意的英文，並將答案寫在「答案卷」上。2. 請依序作答，並標明子題號（1、2）。每題 4 分，共 8 分。",
      type: "open", points: 4, step: 0.5, topic: "中譯英", level: "中",
      stem: "近年來，越來越多年輕人利用假期到鄉下當志工，體驗與城市截然不同的生活。",
      rubric: [
        "本題 4 分，分為兩部分：「近年來，越來越多年輕人利用假期到鄉下當志工」2 分；「體驗與城市截然不同的生活」2 分。",
        "每個錯誤扣 0.5 分，各部分獨立計算，扣完為止；相同的拼字或文法錯誤只扣一次。",
        "句首未大寫、句尾或句中標點不妥，扣 0.5 分，全題只扣一次。",
        "重點：近年來 → in recent years / recently，搭配現在完成式（have spent / have been using），用現在簡單式描述趨勢（young people volunteer ...）亦可；越來越多 → more and more / an increasing number of（後接複數名詞，動詞用複數）；當志工 → volunteer / work as volunteers；鄉下 → the countryside / rural areas；截然不同 → completely / totally different from；與城市的生活 → that in the city / city life。",
        "常見扣分：漏寫 the countryside 的 the、spend ... to V（應為 spend ... V-ing）、different with（應為 different from）、主動詞時態錯誤。"
      ],
      sample: "參考譯法一：In recent years, more and more young people have spent their vacations volunteering in the countryside, experiencing a life completely different from that in the city.<br>參考譯法二：Recently, an increasing number of young people have been using their holidays to work as volunteers in rural areas, where they experience a lifestyle totally different from city life."
    },
    {
      type: "open", points: 4, step: 0.5, topic: "中譯英", level: "中",
      stem: "這些經驗不僅讓他們更加珍惜食物，也啟發他們思考如何支持在地農業。",
      rubric: [
        "本題 4 分，分為兩部分：「這些經驗不僅讓他們更加珍惜食物」2 分；「也啟發他們思考如何支持在地農業」2 分。",
        "每個錯誤扣 0.5 分，各部分獨立計算，扣完為止；相同的拼字或文法錯誤只扣一次。",
        "句首未大寫、句尾或句中標點不妥，扣 0.5 分，全題只扣一次。",
        "重點：不僅⋯也⋯ → not only ... but also ...（放句首要倒裝：Not only do these experiences ...）；讓他們更珍惜 → make them value / cherish ... more（make + O + 原形動詞）；啟發 → inspire + O + to V；如何支持 → how to support / how they can support；在地農業 → local agriculture / local farming。",
        "常見扣分：make them to cherish（make 後不接 to）、Not only these experiences make...（句首未倒裝）、inspire them think（漏 to）、agriculture 拼錯。"
      ],
      sample: "參考譯法一：These experiences not only make them value food more but also inspire them to think about how to support local agriculture.<br>參考譯法二：Not only do these experiences help them cherish food more, but they also inspire them to consider ways to support local farming."
    },
    {
      section: "二、英文作文（占 20 分）",
      sectionNote: "說明：1. 依提示在「答案卷」上寫一篇英文作文。2. 文長至少 120 個單詞（words）。",
      type: "open", essay: true, points: 20, step: 1, topic: "英文作文", level: "難",
      stem: "提示：下圖是某高中 600 名學生「平日放學後時間分配」的問卷調查結果（平均每週時數）。請依據圖表寫一篇英文作文，文分兩段。第一段描述圖表呈現的現象，並說明可能的原因；第二段說明如果由你自己規劃，你理想中的放學後時間會如何安排，並說明理由。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='某高中 600 名學生平日放學後每週平均時數：手機與社群媒體 14 小時、補習與作業 12 小時、運動 3 小時、打工與家事 2 小時、課外閱讀 1 小時'><text x='170' y='16' font-size='12' font-weight='700' text-anchor='middle' fill='var(--ink)'>放學後時間分配（平均每週小時，N = 600）</text><line x1='110' y1='28' x2='110' y2='186' stroke='var(--ink)' stroke-width='1.5'/><g font-size='12' fill='var(--ink)' text-anchor='end'><text x='102' y='49'>手機與社群</text><text x='102' y='79'>補習與作業</text><text x='102' y='109'>運動</text><text x='102' y='139'>打工與家事</text><text x='102' y='169'>課外閱讀</text></g><rect x='110' y='34' width='196' height='22' fill='var(--red)'/><rect x='110' y='64' width='168' height='22' fill='var(--blue)'/><rect x='110' y='94' width='42' height='22' fill='var(--green)'/><rect x='110' y='124' width='28' height='22' fill='var(--yellow)'/><rect x='110' y='154' width='14' height='22' fill='var(--purple)'/><g font-size='12' font-weight='700' fill='var(--ink)'><text x='312' y='50'>14</text><text x='284' y='80'>12</text><text x='158' y='110'>3</text><text x='144' y='140'>2</text><text x='130' y='170'>1</text></g><text x='220' y='204' font-size='10' text-anchor='middle' fill='var(--mute)'>小時／週（虛構數據）</text></svg>",
      limit: "至少 120 個單詞，分兩段",
      tips: [
        "第一段先用一句主題句點出最明顯的現象（手機時間比讀書還多），再引用 1–2 個數字，最後給 2 個可能原因。",
        "描述圖表常用：The chart shows / reveals that ...；account for / take up（占）；in contrast；only ... hours a week。",
        "第二段要有具體安排：做什麼、什麼時候、多久，並說明「為什麼」，最後一句收結論。",
        "寫完檢查：有沒有分兩段、字數是否超過 120、時態是否一致（描述圖表用現在式，理想安排用 would）。"
      ],
      rubric: [
        "內容（5 分）：優 5–4 分：主題明確，第一段正確描述圖表並提出合理原因，第二段安排具體、理由充分；可 3 分：主題尚明確，但描述或理由不夠具體；差 2–1 分：內容與圖表關聯薄弱或過於空泛；劣 0 分：文不對題或只抄題目。",
        "組織（5 分）：優 5–4 分：兩段各有主題句、支持句與結論，轉折語使用恰當，前後連貫；可 3 分：結構尚可但銜接生硬；差 2–1 分：鬆散、跳躍；劣 0 分：毫無組織。",
        "文法句構（5 分）：優 5–4 分：幾乎沒有文法錯誤，句型有變化；可 3 分：有少數錯誤但不影響理解；差 2–1 分：錯誤多，影響理解；劣 0 分：全篇文法錯誤、難以理解。",
        "字彙拼字（5 分）：優 5–4 分：用字精確、多樣，幾乎沒有拼字錯誤；可 3 分：用字平淡或有少數拼字錯誤；差 2–1 分：用字不當、拼字錯誤多；劣 0 分：只寫出零星單字。",
        "四項合計 20 分，整體給分：特優 19–20、優 15–18、可 10–14、差 5–9、劣 0–4。",
        "扣分：字數明顯不足（少於 120 個單詞）扣總分 1 分；未分段扣總分 1 分。文不對題或沒寫者，各項皆以零分計。"
      ],
      sample: "<p><b>高分範文（約 200 個單詞）</b></p><p>The chart reveals how students at a high school spend their after-school hours each week. Surprisingly, smartphones and social media take up the largest share of their time, about 14 hours a week, even more than the 12 hours devoted to homework and cram school. In contrast, exercise, part-time jobs and housework, and reading for pleasure together account for only six hours. One possible reason is that phones offer instant entertainment after a long and tiring school day. Moreover, many teenagers feel pressure to stay connected with their friends online, fearing that they might miss out on something important.</p><p>If I could design my own after-school schedule, I would strike a better balance. First, I would limit my screen time to one hour a day by turning off notifications while I study. Second, I would go jogging along the riverside near my home at least three evenings a week, since exercise not only keeps me healthy but also clears my mind. Finally, I would set aside thirty minutes before bed to read novels, which would help me relax and broaden my horizons. Time, unlike money, can never be earned back, so I want to spend mine on things that truly help me grow.</p>",
      explain: "範文亮點：第一段用 Surprisingly、In contrast、Moreover 串起數據與原因，數字與圖表一致（14、12、3＋2＋1＝6）；第二段用 First / Second / Finally 列出具體安排，搭配 not only ... but also、非限定 which 子句，最後一句以「時間不像金錢可以賺回來」收束。"
    }
  ]
};
