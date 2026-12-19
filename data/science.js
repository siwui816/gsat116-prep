// 116 學測衝刺站：自然考科模擬卷。題目、情境、數據全部原創（數據為教學用虛構值）；題型、配分依 111–115 學年度大考中心試卷整理。
(window.SUBJECTS = window.SUBJECTS || {}).science = {
  id: "science",
  name: "自然",
  minutes: 110,
  format: "第壹部分單選＋多選 36 題（72 分）；第貳部分混合題 6 題組（56 分），滿分 128",
  scope: "108 課綱部定必修：物理、化學、生物、地球科學（含探究與實作），四科約各占四分之一",
  formatTable: "<table><thead><tr><th>學年度</th><th>第壹部分（單選＋多選，每題 2 分）</th><th>第貳部分混合題</th><th>混合題內選擇題</th><th>混合題內非選擇題</th><th>全卷題數</th></tr></thead><tbody><tr><td>111</td><td>36 題＝72 分</td><td>6 題組，第 37–60 題，56 分</td><td>16 題×2＝32 分</td><td>8 題（2 分×4、4 分×4）＝24 分</td><td>60</td></tr><tr><td>112</td><td>36 題＝72 分</td><td>6 題組，第 37–60 題，56 分</td><td>16 題×2＝32 分</td><td>8 題（2 分×4、4 分×4）＝24 分</td><td>60</td></tr><tr><td>113</td><td>36 題＝72 分</td><td>6 題組，第 37–56 題，56 分</td><td>12 題×2＝24 分</td><td>8 題×4 分＝32 分</td><td>56</td></tr><tr><td>114</td><td>36 題＝72 分</td><td>6 題組，第 37–57 題，56 分</td><td>12 題×2＝24 分</td><td>9 題（4 分×7、2 分×2）＝32 分</td><td>57</td></tr><tr><td>115</td><td>36 題＝72 分</td><td>6 題組，第 37–56 題，56 分</td><td>12 題×2＝24 分</td><td>8 題×4 分＝32 分</td><td>56</td></tr></tbody></table><p class='small mute'>滿分 128、作答 110 分鐘、選擇題皆 5 個選項。第壹部分單選與多選的題數官方未分列，依題幹推估每年約 12–18 題多選。非選擇題每年約物理、化學、生物、地科各 2 題。資料來源：大考中心 111–115 學年度自然試卷與非選擇題評分原則。本模擬卷照 115 年架構：第壹部分 22 單選＋14 多選；第貳部分 12 題選擇＋8 題非選擇（每題 4 分）。</p>",
  scoring: [
    "單選題：5 個選項只有一個正確，答對得 2 分；答錯、未作答或劃記多於一個選項，該題 0 分，不倒扣。",
    "多選題：5 個選項至少一個正確，各選項獨立判定。全對 2 分；錯 1 個選項得 (5−2)/5×2＝1.2 分；錯 2 個得 0.4 分；錯 3 個以上或全部未作答得 0 分。「該選沒選」和「不該選卻選了」都算錯一個。",
    "混合題中的選擇題計分方式同上（每題 2 分）。",
    "非選擇題（本卷每題 4 分）按小題、按要素給分：例如答案正確但沒寫過程或理由只給部分分數；理由不完整或夾帶錯誤概念會扣分。交卷後請對照評分原則自評。",
    "非選擇題要寫在答題卷指定作答區，作圖用 2B 鉛筆、文字由左而右橫式書寫；計算題要寫出算式與單位。"
  ],
  scale: [
    {g:15, min:110.67}, {g:14, min:102.77}, {g:13, min:94.86}, {g:12, min:86.96}, {g:11, min:79.05},
    {g:10, min:71.15}, {g:9, min:63.24}, {g:8, min:55.34}, {g:7, min:47.43}, {g:6, min:39.53},
    {g:5, min:31.62}, {g:4, min:23.72}, {g:3, min:15.81}, {g:2, min:7.91}, {g:1, min:0}
  ],
  scaleNote: "依 115 學年度大考中心自然考科原得總分與級分對照表（級距 7.90533，15 級分需高於 110.67 分）；表中數字為各級分的原始分數下限，每年都會變動，僅供參考",
  trends: [
    { title: "非選擇題變重：32 分、8 題", body: "混合題的非選擇題從 111、112 年的 24 分提高到 113 年起的 32 分，混合題中的選擇題則由 16 題減為 12 題。每科約 2 題非選，要會寫完整理由與計算過程（大考中心 111–115 年試卷與評分原則）。" },
    { title: "圖表題比例很高", body: "115 年化學超過一半題目與圖表有關，114 年補教老師也指出圖表題依舊很多。曲線斜率、表格趨勢、實驗裝置圖、天氣圖都要會讀（1111 人力銀行 115 學測自然分析；聯合報 114 學測報導）。" },
    { title: "探究與實作入題：實驗流程與變因", body: "混合題常以完整實驗為主軸，例如 115 年以溫度與巴西龜性別決定的實驗流程、植物蒸散數據命題。操縱變因、控制變因、對照組、數據是否支持結論是必考基本功（大考中心考試說明；1111 人力銀行報導）。" },
    { title: "跨科題組變多", body: "115 年有潮汐發電、量子點等物理化學跨科題組，生物題跨地科與化學也比往年多；114 年地科題目摻入聖嬰現象與海藻濃度。讀題時先辨認每一小題在考哪一科的哪個概念（1111 人力銀行、聯合報報導）。" },
    { title: "時事與科技情境", body: "114 年有比特幣、諾貝爾獎 RNA 研究、康芮颱風；115 年有諾貝爾物理獎、晶片先進製程、311 地震。題目用新聞包裝，但核心仍是必修觀念，不需要背新聞細節。" },
    { title: "閱讀量大，時間偏緊", body: "114 年考生反映題幹與文章篇幅大、作答時間偏緊。建議第壹部分控制在約 55 分鐘內，留 50 分鐘給混合題與非選擇題。" }
  ],
  blueprint: [
    { topic: "物理｜運動、力與能量", count: 4 },
    { topic: "物理｜電磁現象", count: 6 },
    { topic: "物理｜量子與基本交互作用", count: 3 },
    { topic: "化學｜原子結構與週期表", count: 2 },
    { topic: "化學｜化學計量與反應", count: 7 },
    { topic: "化學｜酸鹼與氧化還原", count: 2 },
    { topic: "化學｜分離技術與能源", count: 2 },
    { topic: "生物｜細胞與能量", count: 6 },
    { topic: "生物｜遺傳", count: 2 },
    { topic: "生物｜演化與生態", count: 5 },
    { topic: "地科｜固體地球", count: 6 },
    { topic: "地科｜大氣與海洋", count: 6 },
    { topic: "地科｜天文與宇宙", count: 2 },
    { topic: "跨科｜探究實作與氣候永續", count: 3 }
  ],
  sources: [
    { title: "大考中心 歷屆試題（115 學測社會／自然試題、答案、評分原則）", url: "https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634" },
    { title: "大考中心 115 學測自然試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054346117821958325/06-115%e5%ad%b8%e6%b8%ac%e8%87%aa%e7%84%b6%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心 115 學測自然選擇題答案", url: "https://www.ceec.edu.tw/files/file_pool/1/0q040579122726476606/06-115%e5%ad%b8%e6%b8%ac%e8%87%aa%e7%84%b6%e7%ad%94%e6%a1%88.pdf" },
    { title: "大考中心 115 學測自然非選擇題參考答案與評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054336274158996445/115%e5%ad%b8%e6%b8%ac%e8%87%aa%e7%84%b6%e8%80%83%e7%a7%91%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心 114 學測自然試題", url: "https://www.ceec.edu.tw/files/file_pool/1/0p080497875174268441/114%e5%ad%b8%e6%b8%ac%e8%87%aa%e7%84%b6%e8%a9%a6%e9%a1%8c%e5%ae%9a%e7%a8%bf.pdf" },
    { title: "大考中心 114 學測自然非選擇題評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0p055380385668390981/07-114%e5%ad%b8%e6%b8%ac%e8%87%aa%e7%84%b6%e8%80%83%e7%a7%91%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心 115 原得總分與級分對照表", url: "https://www.ceec.edu.tw/files/file_pool/1/0Q110276782066834903/21_%E5%8E%9F%E5%BE%97%E7%B8%BD%E5%88%86%E8%88%87%E7%B4%9A%E5%88%86%E5%B0%8D%E7%85%A7%E8%A1%A8115.xls" },
    { title: "大考中心 115 各科成績標準一覽表", url: "https://www.ceec.edu.tw/files/file_pool/1/0Q110276784323420902/26_%E5%90%84%E7%A7%91%E6%88%90%E7%B8%BE%E6%A8%99%E6%BA%96%E4%B8%80%E8%A6%BD%E8%A1%A8115.xls" },
    { title: "111 學年度起適用學測自然考科考試說明（摘要）", url: "https://www.unews.com.tw/News/Info/3816" },
    { title: "1111 人力銀行：115 學測自然試題分析", url: "https://www.1111.com.tw/news/jobns/164148" },
    { title: "聯合報：114 學測自然考後分析", url: "https://udn.com/news/story/124303/8499330" },
    { title: "國家教育研究院 十二年國教課綱 自然科學領域", url: "https://www.naer.edu.tw/upload/1/16/doc/820/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.odt" }
  ],
  notes: [
    {
      topic: "物理｜四種基本交互作用",
      hook: "宇宙只有四種「交友方式」：強力是黏到分不開的死黨，電磁力是天天見面的同學，弱力是偶爾換身分的轉學生，重力是誰都認識但最沒存在感的那位。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='四種基本交互作用強弱與作用範圍'><text x='170' y='18' font-size='13' text-anchor='middle' style='fill:var(--ink);font-weight:700'>強度排行（由強到弱）</text><rect x='20' y='32' width='300' height='30' rx='6' style='fill:var(--redsoft);stroke:var(--red)'/><text x='30' y='52' font-size='12' style='fill:var(--ink)'>強力：綁住質子與中子（原子核）　短程</text><rect x='20' y='70' width='230' height='30' rx='6' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='30' y='90' font-size='12' style='fill:var(--ink)'>電磁力：化學鍵、摩擦、接觸力　長程</text><rect x='20' y='108' width='160' height='30' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='30' y='128' font-size='12' style='fill:var(--ink)'>弱力：β 衰變　短程</text><rect x='20' y='146' width='60' height='30' rx='6' style='fill:var(--greensoft);stroke:var(--green)'/><text x='90' y='166' font-size='12' style='fill:var(--ink)'>重力：行星、潮汐、蘋果　長程，最弱</text><text x='170' y='194' font-size='11' text-anchor='middle' style='fill:var(--mute)'>長條長短只表示相對強弱的順序，非比例</text></svg>",
      figcap: "排行榜：強、電磁、弱、重力。最弱的重力反而管最大的東西，因為大物體通常電中性。",
      points: ["<b>強力</b>：讓原子核內質子和中子結合，克服質子間的電斥力；作用範圍約原子核大小", "<b>電磁力</b>：摩擦力、正向力、彈力、化學鍵，日常的「接觸力」本質都是電磁力", "<b>弱力</b>：與 β 衰變（中子變成質子並放出電子）有關", "<b>重力</b>：最弱但長程、只會吸引；天體運動由它主導"],
      mnemonic: "強電弱重，由強到弱；接觸力其實是電磁力",
      trap: "「手推桌子」「摩擦力」不是第五種力，都屬於電磁力；「原子核穩定」靠強力，不是重力。",
      joke: "你和床之間那股離不開的力量，物理上叫電磁力，心理上叫寒假。"
    },
    {
      topic: "物理｜牛頓定律與 v-t 圖",
      hook: "電梯是牛頓第二定律的免費體驗館：起動時你變重、煞車時你變輕，體重計比你的心情還誠實。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='電梯上升的速度時間圖與磅秤讀數'><line x1='40' y1='160' x2='320' y2='160' style='stroke:var(--ink);stroke-width:1.5'/><line x1='40' y1='160' x2='40' y2='30' style='stroke:var(--ink);stroke-width:1.5'/><text x='318' y='176' font-size='11' text-anchor='end' style='fill:var(--mute)'>時間</text><text x='46' y='36' font-size='11' style='fill:var(--mute)'>速度（向上為正）</text><polyline points='40,160 100,80 240,80 300,160' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:2'/><text x='70' y='190' font-size='11' text-anchor='middle' style='fill:var(--red)'>加速上升</text><text x='70' y='204' font-size='11' text-anchor='middle' style='fill:var(--ink)'>N＞mg</text><text x='170' y='190' font-size='11' text-anchor='middle' style='fill:var(--green)'>等速</text><text x='170' y='204' font-size='11' text-anchor='middle' style='fill:var(--ink)'>N＝mg</text><text x='270' y='190' font-size='11' text-anchor='middle' style='fill:var(--purple)'>減速上升</text><text x='270' y='204' font-size='11' text-anchor='middle' style='fill:var(--ink)'>N＜mg</text><text x='170' y='130' font-size='12' text-anchor='middle' style='fill:var(--ink)'>面積＝位移</text><text x='76' y='128' font-size='11' style='fill:var(--mute)'>斜率＝a</text></svg>",
      figcap: "v-t 圖三件事：斜率是加速度、面積是位移、看加速度方向決定你變重還變輕。",
      points: ["F<sub>合</sub>＝ma；合力方向＝<b>加速度</b>方向，不一定是運動方向", "v-t 圖：<b>斜率＝加速度</b>，<b>線下面積＝位移</b>", "磅秤讀數＝正向力 N：加速度向上 N＝m(g＋a)；向下 N＝m(g−a)", "作用力與反作用力：大小相等、方向相反、作用在<b>不同物體</b>上"],
      mnemonic: "斜率加速、面積位移；加速度朝上就變重",
      trap: "「減速上升」的加速度是向下的，所以讀數變小；別看到「上升」就以為變重。",
      joke: "想在體重計上少 5 公斤？請在電梯開始往下的那一秒量，但下一秒它會全部討回來。"
    },
    {
      topic: "物理｜電流磁效應與電磁感應",
      hook: "線圈是全宇宙最討厭改變的傢伙：磁場想變多，它就生電流跟你唱反調，這種固執叫冷次定律。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='磁鐵接近線圈產生感應電流示意圖'><rect x='150' y='20' width='40' height='70' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.5'/><text x='170' y='42' font-size='13' text-anchor='middle' style='fill:var(--ink)'>S</text><text x='170' y='82' font-size='13' text-anchor='middle' style='fill:var(--ink);font-weight:700'>N</text><line x1='215' y1='35' x2='215' y2='85' style='stroke:var(--ink);stroke-width:1.5'/><polygon points='209,78 221,78 215,90' style='fill:var(--ink)'/><text x='222' y='62' font-size='11' style='fill:var(--mute)'>接近</text><ellipse cx='170' cy='120' rx='60' ry='12' style='fill:none;stroke:var(--blue);stroke-width:2'/><ellipse cx='170' cy='132' rx='60' ry='12' style='fill:none;stroke:var(--blue);stroke-width:2'/><ellipse cx='170' cy='144' rx='60' ry='12' style='fill:none;stroke:var(--blue);stroke-width:2'/><text x='240' y='128' font-size='12' style='fill:var(--blue)'>線圈上端變 N</text><text x='240' y='144' font-size='12' style='fill:var(--blue)'>→ 排斥磁鐵</text><line x1='110' y1='144' x2='60' y2='185' style='stroke:var(--ink)'/><line x1='230' y1='144' x2='280' y2='185' style='stroke:var(--ink)'/><line x1='60' y1='185' x2='152' y2='185' style='stroke:var(--ink)'/><line x1='188' y1='185' x2='280' y2='185' style='stroke:var(--ink)'/><circle cx='170' cy='185' r='18' style='fill:var(--paper);stroke:var(--ink)'/><text x='170' y='190' font-size='13' text-anchor='middle' style='fill:var(--ink)'>G</text><text x='20' y='120' font-size='11' style='fill:var(--mute)'>來者拒</text><text x='20' y='136' font-size='11' style='fill:var(--mute)'>去者留</text></svg>",
      figcap: "N 極靠近，線圈上端也變 N 極把它推回去；N 極離開，線圈改成 S 極想把它拉住。",
      points: ["<b>電流磁效應</b>：電流周圍產生磁場（右手定則）", "<b>電磁感應</b>：通過線圈的磁通量<b>改變</b>才有感應電動勢；變化越快、匝數越多，電動勢越大", "<b>冷次定律</b>：感應電流的效果總是<b>阻礙</b>磁通量的變化 → 來者拒、去者留", "發電機：機械能 → 電能；有電流輸出時，轉動會變費力（能量守恆）", "斷路時有感應電動勢但<b>沒有電流</b>，也就沒有阻力"],
      mnemonic: "來者拒、去者留；變才有、不變沒有",
      trap: "磁鐵靜止放在線圈裡面，磁場再強也沒有感應電流；關鍵是「變化」。",
      joke: "冷次定律就是線圈版的「你越催我，我越不想動」。"
    },
    {
      topic: "物理｜光電效應與原子能階",
      hook: "光電效應像夜店門口的保全：只看你一個光子夠不夠「有能量」，不看你們來了多少人。紅光來一萬個也進不去。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='氫原子能階與躍遷示意'><text x='20' y='20' font-size='13' style='fill:var(--ink);font-weight:700'>能階（eV）；間距為示意，非比例</text><line x1='80' y1='40' x2='300' y2='40' style='stroke:var(--ink)'/><text x='74' y='44' font-size='11' text-anchor='end' style='fill:var(--ink)'>n＝4　−0.85</text><line x1='80' y1='60' x2='300' y2='60' style='stroke:var(--ink)'/><text x='74' y='64' font-size='11' text-anchor='end' style='fill:var(--ink)'>n＝3　−1.51</text><line x1='80' y1='100' x2='300' y2='100' style='stroke:var(--ink)'/><text x='74' y='104' font-size='11' text-anchor='end' style='fill:var(--ink)'>n＝2　−3.40</text><line x1='80' y1='190' x2='300' y2='190' style='stroke:var(--ink);stroke-width:2'/><text x='74' y='194' font-size='11' text-anchor='end' style='fill:var(--ink)'>n＝1　−13.6</text><line x1='120' y1='100' x2='120' y2='184' style='stroke:var(--purple);stroke-width:2'/><polygon points='115,180 125,180 120,190' style='fill:var(--purple)'/><text x='126' y='150' font-size='11' style='fill:var(--purple)'>能量大、波長短</text><line x1='240' y1='40' x2='240' y2='54' style='stroke:var(--red);stroke-width:2'/><polygon points='235,52 245,52 240,60' style='fill:var(--red)'/><text x='248' y='54' font-size='11' style='fill:var(--red)'>能量小、波長長</text></svg>",
      figcap: "能階間距越大，放出的光子能量越大、波長越短；越往上能階擠得越密。",
      points: ["光子能量 E＝hf＝hc/λ：<b>頻率高 → 能量大</b>", "光電效應：單一光子能量要 ≥ 金屬的功函數才打得出電子；<b>強度只影響電子數目</b>，不影響最大動能", "光電效應支持光的<b>粒子性</b>；干涉繞射支持<b>波動性</b>", "原子光譜是<b>不連續</b>的亮線：電子在能階間躍遷，放出光子能量＝兩能階差"],
      mnemonic: "頻率決定能不能，強度決定有多少",
      trap: "「把紅光調超亮就能打出電子」是經典錯誤；要換頻率更高的光。",
      joke: "光子很有原則，一次只付一個人的錢，不能大家湊錢一起進場。"
    },
    {
      topic: "化學｜原子結構與週期表",
      hook: "週期表是元素的教室座位表：同一直行是同一個社團（同族），性格相近；越往左下越「大隻」又越愛把電子送人。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='週期表趨勢示意'><g style='stroke:var(--line)'><rect x='30' y='30' width='36' height='30' style='fill:var(--redsoft)'/><rect x='30' y='60' width='36' height='30' style='fill:var(--redsoft)'/><rect x='30' y='90' width='36' height='30' style='fill:var(--redsoft)'/><rect x='66' y='60' width='36' height='30' style='fill:var(--yellowsoft)'/><rect x='66' y='90' width='36' height='30' style='fill:var(--yellowsoft)'/><rect x='210' y='60' width='36' height='30' style='fill:var(--greensoft)'/><rect x='210' y='90' width='36' height='30' style='fill:var(--greensoft)'/><rect x='246' y='30' width='36' height='30' style='fill:var(--bluesoft)'/><rect x='246' y='60' width='36' height='30' style='fill:var(--bluesoft)'/><rect x='246' y='90' width='36' height='30' style='fill:var(--bluesoft)'/></g><g font-size='11' text-anchor='middle' style='fill:var(--mute)'><text x='156' y='49'>第 1 週期</text><text x='156' y='79'>第 3 週期</text><text x='156' y='109'>第 4 週期</text></g><text x='48' y='50' font-size='12' text-anchor='middle' style='fill:var(--ink)'>H</text><text x='48' y='80' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Na</text><text x='48' y='110' font-size='12' text-anchor='middle' style='fill:var(--ink)'>K</text><text x='84' y='80' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Mg</text><text x='84' y='110' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Ca</text><text x='228' y='80' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Cl</text><text x='228' y='110' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Br</text><text x='264' y='50' font-size='12' text-anchor='middle' style='fill:var(--ink)'>He</text><text x='264' y='80' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Ar</text><text x='264' y='110' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Kr</text><line x1='200' y1='145' x2='60' y2='145' style='stroke:var(--red);stroke-width:2'/><polygon points='62,140 62,150 52,145' style='fill:var(--red)'/><text x='130' y='165' font-size='11' text-anchor='middle' style='fill:var(--red)'>往左：原子半徑變大、金屬性變強</text><line x1='300' y1='35' x2='300' y2='115' style='stroke:var(--blue);stroke-width:2'/><polygon points='295,113 305,113 300,123' style='fill:var(--blue)'/><text x='170' y='188' font-size='11' text-anchor='middle' style='fill:var(--blue)'>往下：電子層變多、半徑變大；鹼金屬越下面越活潑</text></svg>",
      figcap: "左下角是「大隻又大方」區：半徑大、容易失去電子；右上（不含惰性氣體）是「小隻又愛搶」區。",
      points: ["質子數＝原子序；質量數＝質子數＋中子數；離子只改變<b>電子數</b>", "同族元素價電子數相同 → 化學性質相似", "同週期由左到右：原子半徑<b>變小</b>；同族由上到下：半徑<b>變大</b>", "鹼金屬越往下與水反應越劇烈；惰性氣體最外層填滿，很穩定", "Na⁺、Mg²⁺、F⁻、O²⁻ 的電子排列都和 Ne 相同"],
      mnemonic: "左下大、右上小；同族同脾氣",
      trap: "陰離子的電子數＝質子數＋電荷數（Cl⁻ 是 18 個電子），別把中子數也一起改了。",
      joke: "惰性氣體不跟人反應不是高冷，是它的價電子已經全滿，真的不缺。"
    },
    {
      topic: "化學｜化學計量與限量試劑",
      hook: "做三明治要 2 片吐司配 1 片起司。家裡有 10 片吐司、3 片起司，最多做 3 個；起司就是「限量試劑」，吐司剩 4 片只能乾瞪眼。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='產物量隨反應物增加而先上升後持平'><line x1='50' y1='170' x2='320' y2='170' style='stroke:var(--ink);stroke-width:1.5'/><line x1='50' y1='170' x2='50' y2='25' style='stroke:var(--ink);stroke-width:1.5'/><text x='318' y='190' font-size='11' text-anchor='end' style='fill:var(--mute)'>加入的反應物甲</text><text x='56' y='32' font-size='11' style='fill:var(--mute)'>產物量</text><polyline points='50,170 170,70 310,70' style='fill:none;stroke:var(--blue);stroke-width:2.5'/><line x1='170' y1='70' x2='170' y2='170' style='stroke:var(--mute);stroke-dasharray:4 3'/><text x='170' y='184' font-size='11' text-anchor='middle' style='fill:var(--ink)'>恰好完全反應</text><text x='134' y='140' font-size='11' text-anchor='middle' style='fill:var(--red)'>甲不足</text><text x='134' y='155' font-size='11' text-anchor='middle' style='fill:var(--red)'>（甲是限量）</text><text x='230' y='60' font-size='11' style='fill:var(--green)'>甲過量，乙用完</text><text x='230' y='92' font-size='11' style='fill:var(--green)'>產物不再增加</text></svg>",
      figcap: "產物曲線的轉折點＝兩反應物恰好依係數比用完；轉折點之後再加甲，只是在囤貨。",
      points: ["莫耳數 n＝質量 ÷ 莫耳質量；體積莫耳濃度 C<sub>M</sub>＝溶質莫耳數 ÷ 溶液公升數", "<b>係數比＝莫耳數比</b>，不是質量比", "限量試劑：依係數比算出「誰先用完」，產物量由它決定", "重量百分率、ppm（百萬分之一）：1 ppm 約等於 1 mg/kg 或 1 mg/L（稀薄水溶液）", "熱化學方程式：ΔH＜0 放熱；放出的熱與反應的莫耳數成正比"],
      mnemonic: "先換莫耳、再看係數、最後換回質量",
      trap: "粉末狀反應物只會讓反應「變快」，不會讓產物「變多」；總量看限量試劑。",
      joke: "限量試劑就像團體報告裡最晚交的那個人，全組的進度都卡在他身上。"
    },
    {
      topic: "化學｜酸鹼與 pH",
      hook: "pH 是氫離子濃度的「減肥版寫法」：每小 1，酸度就胖 10 倍。pH 2 不是比 pH 4 酸 2 倍，是 100 倍。",
      fig: "<svg viewBox='0 0 340 170' width='340' role='img' aria-label='pH 尺度與常見物質'><rect x='20' y='60' width='100' height='30' style='fill:var(--redsoft);stroke:var(--red)'/><rect x='120' y='60' width='100' height='30' style='fill:var(--greensoft);stroke:var(--green)'/><rect x='220' y='60' width='100' height='30' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='70' y='80' font-size='12' text-anchor='middle' style='fill:var(--ink)'>明顯酸性</text><text x='170' y='80' font-size='12' text-anchor='middle' style='fill:var(--ink)'>接近中性</text><text x='270' y='80' font-size='12' text-anchor='middle' style='fill:var(--ink)'>明顯鹼性</text><text x='20' y='110' font-size='11' style='fill:var(--mute)'>0</text><text x='166' y='110' font-size='11' style='fill:var(--mute)'>7</text><text x='308' y='110' font-size='11' style='fill:var(--mute)'>14</text><text x='40' y='45' font-size='11' style='fill:var(--ink)'>胃酸 約 2</text><text x='140' y='45' font-size='11' text-anchor='middle' style='fill:var(--ink)'>雨水 約 5.6</text><text x='200' y='45' font-size='11' text-anchor='middle' style='fill:var(--ink)'>海水 約 8.1</text><g style='stroke:var(--ink)'><line x1='63' y1='50' x2='63' y2='60'/><line x1='140' y1='50' x2='140' y2='60'/><line x1='194' y1='50' x2='194' y2='60'/></g><text x='170' y='135' font-size='12' text-anchor='middle' style='fill:var(--ink)'>25 ℃：[H<tspan dy='-4' font-size='9'>+</tspan><tspan dy='4'>][OH</tspan><tspan dy='-4' font-size='9'>−</tspan><tspan dy='4'>]＝1.0×10</tspan><tspan dy='-4' font-size='9'>−14</tspan></text><text x='170' y='155' font-size='12' text-anchor='middle' style='fill:var(--red)'>pH 每差 1，[H<tspan dy='-4' font-size='9'>+</tspan><tspan dy='4'>] 差 10 倍</tspan></text></svg>",
      figcap: "pH 是對數尺度：從 2 到 3 是氫離子少了九成，不是少一點點。",
      points: ["pH＝−log[H⁺]；強酸 HCl 完全解離，0.010 M 的 pH＝2", "弱酸（醋酸）部分解離：同濃度時 pH 比強酸<b>大</b>", "稀釋 10 倍，強酸的 [H⁺] 變 1/10，pH 加 1（但再稀釋也不會超過 7）", "中和：H⁺ 與 OH⁻ 莫耳數相等；Ba(OH)₂ 一個分子給 <b>2 個</b> OH⁻", "CO₂ 溶於水形成碳酸 → 雨水、海水 pH 下降（海洋酸化）"],
      mnemonic: "pH 小一號，酸度大十倍",
      trap: "中和要比的是 H⁺ 與 OH⁻ 的莫耳數，不是酸和鹼的「分子數」；二元鹼要乘 2。",
      joke: "酸鹼中和就像吵架和好，各退一步，最後只剩一攤鹽水。"
    },
    {
      topic: "化學｜氧化還原",
      hook: "氧化還原是電子的轉帳：有人失去（氧化），就一定有人收到（還原），帳目永遠要平衡。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='鋅與銅離子的電子轉移'><circle cx='80' cy='80' r='34' style='fill:var(--yellowsoft);stroke:var(--yellow);stroke-width:1.5'/><text x='80' y='85' font-size='15' text-anchor='middle' style='fill:var(--ink)'>Zn</text><circle cx='260' cy='80' r='34' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.5'/><text x='260' y='85' font-size='15' text-anchor='middle' style='fill:var(--ink)'>Cu<tspan dy='-5' font-size='11'>2+</tspan></text><path d='M118 70 Q170 30 222 70' style='fill:none;stroke:var(--red);stroke-width:2'/><polygon points='216,62 226,72 214,74' style='fill:var(--red)'/><text x='170' y='38' font-size='13' text-anchor='middle' style='fill:var(--red)'>2 e<tspan dy='-4' font-size='11'>−</tspan></text><text x='80' y='138' font-size='12' text-anchor='middle' style='fill:var(--ink)'>失電子 → 被氧化</text><text x='80' y='156' font-size='12' text-anchor='middle' style='fill:var(--ink)'>（還原劑）</text><text x='260' y='138' font-size='12' text-anchor='middle' style='fill:var(--ink)'>得電子 → 被還原</text><text x='260' y='156' font-size='12' text-anchor='middle' style='fill:var(--ink)'>（氧化劑）</text><text x='170' y='182' font-size='11' text-anchor='middle' style='fill:var(--mute)'>藍色 Cu<tspan dy='-4' font-size='9'>2+</tspan><tspan dy='4'> 變少 → 溶液褪色，紅色銅析出</tspan></text></svg>",
      figcap: "鋅把電子轉給銅離子：鋅被氧化、銅離子被還原；硫酸根只是在旁邊看戲的觀眾離子。",
      points: ["氧化：<b>失電子</b>、氧化數升高；還原：<b>得電子</b>、氧化數降低", "被氧化的是<b>還原劑</b>；被還原的是<b>氧化劑</b>（名字跟遭遇相反）", "活性大的金屬可把活性小的金屬離子還原出來：Zn ＋ Cu²⁺ → Zn²⁺ ＋ Cu", "電池：負極（陽極）發生氧化，正極（陰極）發生還原；燃料電池把化學能直接轉為電能", "電解水：陰極產生 H₂，陽極產生 O₂，體積比 2：1"],
      mnemonic: "升失氧、降得還；氧化劑自己被還原",
      trap: "「鋅是氧化劑」是陷阱：鋅自己被氧化，所以它是還原劑。",
      joke: "還原劑就是那個一直把電子送人、自己被氧化的濫好人。"
    },
    {
      topic: "生物｜細胞的能量：光合作用、呼吸與酵素",
      hook: "葉綠體是太陽能板，粒線體是發電廠，ATP 是細胞通用的悠遊卡；酵素則是讓反應加速的店員，但怕熱，燙過就辭職。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='光合作用與細胞呼吸循環'><rect x='20' y='60' width='110' height='60' rx='10' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.5'/><text x='75' y='86' font-size='13' text-anchor='middle' style='fill:var(--ink)'>葉綠體</text><text x='75' y='104' font-size='11' text-anchor='middle' style='fill:var(--ink)'>光合作用</text><rect x='210' y='60' width='110' height='60' rx='10' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.5'/><text x='265' y='86' font-size='13' text-anchor='middle' style='fill:var(--ink)'>粒線體</text><text x='265' y='104' font-size='11' text-anchor='middle' style='fill:var(--ink)'>細胞呼吸</text><path d='M130 70 Q170 40 210 70' style='fill:none;stroke:var(--ink);stroke-width:1.5'/><polygon points='204,62 214,72 202,74' style='fill:var(--ink)'/><text x='170' y='42' font-size='11' text-anchor='middle' style='fill:var(--ink)'>葡萄糖＋O₂</text><path d='M210 110 Q170 140 130 110' style='fill:none;stroke:var(--ink);stroke-width:1.5'/><polygon points='136,118 126,108 138,106' style='fill:var(--ink)'/><text x='170' y='146' font-size='11' text-anchor='middle' style='fill:var(--ink)'>CO₂＋H₂O</text><text x='75' y='40' font-size='11' text-anchor='middle' style='fill:var(--ink)'>光能進來</text><text x='265' y='140' font-size='11' text-anchor='middle' style='fill:var(--red)'>產生 ATP</text><text x='170' y='185' font-size='11' text-anchor='middle' style='fill:var(--mute)'>植物細胞兩個都有，白天晚上都在呼吸</text></svg>",
      figcap: "光合作用把光能存進葡萄糖，細胞呼吸再把它換成 ATP；植物不是只在晚上呼吸。",
      points: ["光合作用：葉綠體，光能 → 化學能；細胞呼吸：主要在粒線體，產生 <b>ATP</b>", "缺氧時酵母菌進行<b>發酵</b>：葡萄糖 → 乙醇＋CO₂，產生的 ATP 比有氧呼吸<b>少很多</b>", "酵素是蛋白質：有<b>最適溫度、最適 pH</b>；高溫使其變性，降溫也救不回來", "低溫只讓酵素變慢，回溫可恢復活性", "CO₂ 使澄清石灰水混濁，可用來檢驗呼吸或發酵產生的氣體"],
      mnemonic: "葉綠存能、粒線放能；酵素怕燙不怕冰",
      trap: "實驗只每隔 10 ℃ 測一組，產氣最多在 35 ℃，最適溫度只能說「在 35 ℃ 附近（25～45 ℃ 之間）」，不能說「恰好是 35 ℃」。",
      joke: "酵母菌缺氧時改做發酵，效率很差卻做出麵包和酒，堪稱擺爛界的模範生。"
    },
    {
      topic: "生物｜遺傳與中心法則",
      hook: "DNA 是食譜總本，鎖在細胞核的保險箱裡；mRNA 是影印頁，拿到廚房（核糖體）照著做菜（蛋白質）。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='孟德爾棋盤方格與中心法則'><text x='90' y='20' font-size='12' text-anchor='middle' style='fill:var(--ink);font-weight:700'>Rr × Rr</text><g style='stroke:var(--ink)'><rect x='50' y='50' width='40' height='40' style='fill:var(--redsoft)'/><rect x='90' y='50' width='40' height='40' style='fill:var(--redsoft)'/><rect x='50' y='90' width='40' height='40' style='fill:var(--redsoft)'/><rect x='90' y='90' width='40' height='40' style='fill:var(--bg)'/></g><text x='70' y='44' font-size='12' text-anchor='middle' style='fill:var(--ink)'>R</text><text x='110' y='44' font-size='12' text-anchor='middle' style='fill:var(--ink)'>r</text><text x='40' y='74' font-size='12' text-anchor='middle' style='fill:var(--ink)'>R</text><text x='40' y='114' font-size='12' text-anchor='middle' style='fill:var(--ink)'>r</text><text x='70' y='75' font-size='12' text-anchor='middle' style='fill:var(--ink)'>RR</text><text x='110' y='75' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Rr</text><text x='70' y='115' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Rr</text><text x='110' y='115' font-size='12' text-anchor='middle' style='fill:var(--ink)'>rr</text><text x='90' y='152' font-size='11' text-anchor='middle' style='fill:var(--ink)'>紅：白＝3：1</text><text x='90' y='168' font-size='11' text-anchor='middle' style='fill:var(--red)'>紅花中純合 RR 占 1/3</text><rect x='200' y='40' width='110' height='30' rx='6' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='255' y='60' font-size='12' text-anchor='middle' style='fill:var(--ink)'>DNA</text><rect x='200' y='100' width='110' height='30' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='255' y='120' font-size='11' text-anchor='middle' style='fill:var(--ink)'>mRNA（U 取代 T）</text><rect x='200' y='160' width='110' height='30' rx='6' style='fill:var(--greensoft);stroke:var(--green)'/><text x='255' y='180' font-size='12' text-anchor='middle' style='fill:var(--ink)'>蛋白質</text><line x1='255' y1='70' x2='255' y2='96' style='stroke:var(--ink);stroke-width:1.5'/><polygon points='250,92 260,92 255,100' style='fill:var(--ink)'/><text x='262' y='88' font-size='11' style='fill:var(--mute)'>轉錄（細胞核）</text><line x1='255' y1='130' x2='255' y2='156' style='stroke:var(--ink);stroke-width:1.5'/><polygon points='250,152 260,152 255,160' style='fill:var(--ink)'/><text x='262' y='148' font-size='11' style='fill:var(--mute)'>轉譯（核糖體）</text></svg>",
      figcap: "左：雜合自交 3：1，但「紅花裡的純合」要在紅花 3 格中算，是 1/3。右：中心法則。",
      points: ["測交（與隱性純合交配）子代 1：1 → 親代為<b>雜合</b>", "雜合自交：表現型 3：1，基因型 1：2：1", "轉錄：DNA → mRNA（A 配 U）；轉譯：mRNA 上每 3 個鹼基（密碼子）對應一個胺基酸，由 tRNA 攜帶胺基酸", "一個鹼基被替換<b>不一定</b>改變胺基酸（多個密碼子可對應同一種胺基酸）"],
      mnemonic: "DNA 寫食譜、mRNA 影印、核糖體下廚、tRNA 送料",
      trap: "題目問「紅花子代中」的比例，分母是紅花，不是全部子代。",
      joke: "RNA 不用 T 用 U，就像影印店把「的」印成「ㄉ」，意思一樣、格式不同。"
    },
    {
      topic: "生物｜演化與生態",
      hook: "能量在食物鏈裡像傳話遊戲：每傳一層只剩約一成，傳到老鷹時，太陽說的話已經幾乎聽不見了。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='能量金字塔'><polygon points='70,180 270,180 245,140 95,140' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.5'/><polygon points='95,140 245,140 220,100 120,100' style='fill:var(--yellowsoft);stroke:var(--yellow);stroke-width:1.5'/><polygon points='120,100 220,100 195,60 145,60' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.5'/><polygon points='145,60 195,60 170,25' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.5'/><text x='170' y='165' font-size='12' text-anchor='middle' style='fill:var(--ink)'>生產者 10000</text><text x='170' y='125' font-size='12' text-anchor='middle' style='fill:var(--ink)'>初級消費者 1000</text><text x='170' y='85' font-size='12' text-anchor='middle' style='fill:var(--ink)'>次級 100</text><text x='170' y='52' font-size='11' text-anchor='middle' style='fill:var(--ink)'>10</text><text x='290' y='120' font-size='11' style='fill:var(--mute)'>每層</text><text x='290' y='136' font-size='11' style='fill:var(--mute)'>約 10%</text></svg>",
      figcap: "能量單向流動、逐層遞減；物質（碳、氮）則在生態系中循環。",
      points: ["能量流動<b>單向</b>、逐級遞減（常以約 10% 估算）；物質<b>循環</b>", "天擇：族群中<b>原本就有</b>變異 → 適應環境者存活、繁殖較多 → 有利基因頻率上升", "抗藥性不是藥物「誘發」出來的，而是藥物「篩選」出來的", "生物多樣性三層次：<b>遺傳、物種、生態系</b>", "棲地破碎化使族群變小、近親交配增加；生態廊道可連接棲地；外來種常排擠原生種"],
      mnemonic: "能量走單行道、物質坐旋轉木馬；天擇是篩子不是模具",
      trap: "「害蟲為了生存而產生抗藥性」帶有目的論，是錯的；變異先存在，環境只負責篩選。",
      joke: "殺蟲劑從來沒有教會蟲抗藥，它只是把不會的都淘汰了，跟期末考很像。"
    },
    {
      topic: "地科｜板塊與地震波",
      hook: "P 波是快遞機車，先到但只是叩門；S 波是搬家貨車，晚到但震得比較兇。兩者到達的時間差，就是你和震源的距離感。",
      fig: "<svg viewBox='0 0 340 228' width='340' role='img' aria-label='三個測站的距離圓交於震央'><circle cx='120' cy='95' r='67.3' style='fill:none;stroke:var(--blue);stroke-width:1.5'/><circle cx='230' cy='90' r='78.1' style='fill:none;stroke:var(--green);stroke-width:1.5'/><circle cx='170' cy='182' r='42' style='fill:none;stroke:var(--red);stroke-width:1.5'/><circle cx='120' cy='95' r='4' style='fill:var(--blue)'/><text x='126' y='93' font-size='12' style='fill:var(--blue)'>站1</text><circle cx='230' cy='90' r='4' style='fill:var(--green)'/><text x='236' y='88' font-size='12' style='fill:var(--green)'>站2</text><circle cx='170' cy='182' r='4' style='fill:var(--red)'/><text x='176' y='188' font-size='12' style='fill:var(--red)'>站3</text><circle cx='170' cy='140' r='6' style='fill:var(--yellow);stroke:var(--ink)'/><text x='186' y='134' font-size='12' style='fill:var(--ink);font-weight:700'>震央</text><text x='10' y='20' font-size='11' style='fill:var(--mute)'>距離 d＝Δt × v<tspan dy='3' font-size='9'>P</tspan><tspan dy='-3'>v</tspan><tspan dy='3' font-size='9'>S</tspan><tspan dy='-3'> ÷ (v</tspan><tspan dy='3' font-size='9'>P</tspan><tspan dy='-3'> − v</tspan><tspan dy='3' font-size='9'>S</tspan><tspan dy='-3'>)</tspan></text></svg>",
      figcap: "一個測站只知道「距離」，震央在一個圓上；三個圓的共同交點才是震央。（示意圖，非比例）",
      points: ["P 波（縱波）較快，可通過固體、液體、氣體；S 波（橫波）較慢，<b>不能通過液體</b>（如外核）", "S−P 到時差越大，距震源越遠", "<b>規模</b>代表釋放能量，一次地震只有一個；<b>震度</b>是各地搖晃程度，各地不同", "規模每增加 1，能量約增加 <b>32 倍</b>（增加 2 約 1000 倍）", "臺灣位於歐亞板塊與菲律賓海板塊的<b>聚合</b>邊界，地震多為淺源"],
      mnemonic: "P 快 S 慢，S 怕液體；規模只有一個，震度各自表述",
      trap: "新聞說「規模 6、臺北震度 3 級」：6 是能量，3 級是臺北的感受，兩者不能互換。",
      joke: "地震只有一個規模，但每個人的震度不同，就像同一份考卷，每個人的心理陰影面積不一樣。"
    },
    {
      topic: "地科｜大氣、颱風與鋒面",
      hook: "颱風是北半球的逆時針大陀螺，冷鋒是冷空氣扮演的推土機：一路把暖空氣往上鏟，鏟過的地方降溫、下雨、轉北風。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='北半球颱風逆時針旋轉與風向'><circle cx='170' cy='105' r='80' style='fill:var(--bluesoft);stroke:var(--blue);stroke-width:1.5'/><circle cx='170' cy='105' r='12' style='fill:var(--paper);stroke:var(--ink)'/><text x='170' y='109' font-size='10' text-anchor='middle' style='fill:var(--ink)'>眼</text><path d='M170 25 A80 80 0 0 0 90 105' style='fill:none;stroke:var(--red);stroke-width:2.5'/><polygon points='84,98 96,98 90,110' style='fill:var(--red)'/><path d='M90 105 A80 80 0 0 0 170 185' style='fill:none;stroke:var(--red);stroke-width:2.5'/><polygon points='164,179 164,191 176,185' style='fill:var(--red)'/><path d='M170 185 A80 80 0 0 0 250 105' style='fill:none;stroke:var(--red);stroke-width:2.5'/><polygon points='244,112 256,112 250,100' style='fill:var(--red)'/><path d='M250 105 A80 80 0 0 0 170 25' style='fill:none;stroke:var(--red);stroke-width:2.5'/><polygon points='176,19 176,31 164,25' style='fill:var(--red)'/><text x='4' y='40' font-size='11' style='fill:var(--ink)'>中心西北方：吹東北風</text><text x='225' y='196' font-size='11' style='fill:var(--ink)'>東南方：吹西南風</text><text x='240' y='40' font-size='11' style='fill:var(--ink)'>東北方：東南風</text><text x='10' y='196' font-size='11' style='fill:var(--ink)'>西南方：西北風</text></svg>",
      figcap: "站在颱風中心的哪一側，就吹哪個方向的風；另外還有向中心內流的分量，實際風向會略偏向中心。",
      points: ["北半球低氣壓（颱風）<b>逆時針</b>、向內旋入；高氣壓順時針、向外吹出", "颱風能量主要來自水氣凝結釋放的<b>潛熱</b>；登陸後失去水氣供應、受地形摩擦，強度通常減弱", "颱風眼內風小雨小；眼牆附近風雨最強；等壓線越密，風越大", "冷鋒通過：氣溫下降、氣壓上升、風向轉北、常伴隨短時強降雨", "平流層有臭氧層吸收紫外線，溫度隨高度<b>遞增</b>；對流層溫度隨高度遞減"],
      mnemonic: "北半球低壓逆時針；冷鋒過境：溫降、壓升、轉北風",
      trap: "判斷某地風向要先找「該地在颱風中心的哪個方位」，再套逆時針；迎風面雨量大。",
      joke: "颱風眼裡風平浪靜，不代表颱風走了，只代表你剛好在暴風的休息區。"
    },
    {
      topic: "地科｜月相、潮汐與宇宙膨脹",
      hook: "大潮是太陽和月亮難得站同一陣線一起拉海水；小潮是兩人鬧彆扭各拉各的。宇宙則是一顆發酵中的葡萄乾麵包，每顆葡萄乾都覺得別人在遠離自己。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='大潮與小潮時日地月相對位置'><text x='85' y='16' font-size='12' text-anchor='middle' style='fill:var(--ink);font-weight:700'>大潮（新月、滿月）</text><circle cx='20' cy='70' r='14' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='20' y='100' font-size='10' text-anchor='middle' style='fill:var(--ink)'>太陽</text><circle cx='100' cy='70' r='12' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='100' y='100' font-size='10' text-anchor='middle' style='fill:var(--ink)'>地球</text><circle cx='140' cy='70' r='6' style='fill:#fff;stroke:var(--ink)'/><text x='140' y='100' font-size='10' text-anchor='middle' style='fill:var(--ink)'>滿月</text><circle cx='70' cy='70' r='6' style='fill:var(--deepbg);stroke:var(--ink)'/><text x='66' y='56' font-size='10' text-anchor='middle' style='fill:var(--mute)'>新月</text><path d='M34 70H64M76 70H88M112 70H134' style='fill:none;stroke:var(--mute);stroke-dasharray:3 3'/><text x='255' y='16' font-size='12' text-anchor='middle' style='fill:var(--ink);font-weight:700'>小潮（上、下弦）</text><circle cx='200' cy='70' r='14' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><circle cx='270' cy='70' r='12' style='fill:var(--bluesoft);stroke:var(--blue)'/><circle cx='270' cy='34' r='6' style='fill:#fff;stroke:var(--ink)'/><path d='M270 28A6 6 0 0 1 270 40Z' style='fill:var(--deepbg)'/><line x1='214' y1='70' x2='258' y2='70' style='stroke:var(--mute);stroke-dasharray:3 3'/><line x1='270' y1='58' x2='270' y2='40' style='stroke:var(--mute);stroke-dasharray:3 3'/><text x='284' y='38' font-size='10' style='fill:var(--ink)'>弦月</text><path d='M36 112V186H306' style='fill:none;stroke:var(--ink)'/><line x1='36' y1='186' x2='300' y2='125' style='stroke:var(--purple);stroke-width:2'/><text x='32' y='120' font-size='10' text-anchor='end' style='fill:var(--mute)'>速度</text><text x='44' y='126' font-size='11' style='fill:var(--purple)'>哈伯定律：v＝H₀ × d</text><text x='44' y='143' font-size='11' style='fill:var(--mute)'>越遠的星系退行越快</text><text x='300' y='198' font-size='10' text-anchor='end' style='fill:var(--mute)'>距離</text></svg>",
      figcap: "日、地、月排成一直線時引潮力疊加成大潮；排成直角時互相抵消一部分成小潮。",
      points: ["潮汐主要由<b>月球（及太陽）的引潮力</b>造成；多數海岸一天約兩次滿潮、兩次乾潮", "新月、滿月前後為<b>大潮</b>；上弦、下弦前後為<b>小潮</b>", "滿月：月球在地球外側，與太陽在兩側；<b>月食只發生在滿月</b>、日食只發生在新月", "上弦月：中午東升、傍晚在南方天空、<b>午夜西落</b>", "哈伯定律 v＝H₀d：星系退行速度與距離成正比 → 宇宙在膨脹"],
      mnemonic: "新滿大潮、上下小潮；上弦上半夜、下弦下半夜",
      trap: "月食要地球擋住太陽光，所以月球一定在地球背對太陽那側＝滿月。",
      joke: "宇宙膨脹不是因為我們很討人厭，是每個星系看別人都在遠離自己，大家都一樣邊緣。"
    }
  ],
  passages: {
    p1: { title: "閱讀下文，回答第 37–40 題", html: "<p>小安做「自製手搖發電機」的探究實作：把線圈裝在可轉動的軸上，放在兩塊固定磁鐵之間，線圈兩端接到電壓計。他以節拍器控制手搖速度，在線圈兩端<b>不接燈泡（開路）</b>時，記錄不同轉速下電壓的最大值（峰值），結果如下表。</p><table><thead><tr><th>轉速（圈/秒）</th><th>1.0</th><th>2.0</th><th>3.0</th><th>4.0</th><th>5.0</th></tr></thead><tbody><tr><td>電壓峰值（V）</td><td>1.2</td><td>2.4</td><td>3.6</td><td>4.8</td><td>6.0</td></tr></tbody></table><p>之後他在線圈兩端接上小燈泡，發現燈泡會亮，但手搖起來明顯比開路時費力。</p>" },
    p2: { title: "閱讀下文，回答第 41–44 題", html: "<p>化學課以「大理石與鹽酸反應」探討限量試劑。取 5 個錐形瓶，各裝入 50.0 mL、1.0 M 的鹽酸，分別放在電子秤上，加入不同質量的碳酸鈣（CaCO<sub>3</sub>）粉末，待反應完全停止後，記錄系統減少的質量（視為逸出的 CO<sub>2</sub>，忽略水的蒸發與 CO<sub>2</sub> 的溶解）。</p><table><thead><tr><th>加入 CaCO<sub>3</sub>（g）</th><th>1.0</th><th>2.0</th><th>3.0</th><th>4.0</th><th>5.0</th></tr></thead><tbody><tr><td>減少質量（g）</td><td>0.44</td><td>0.88</td><td>1.10</td><td>1.10</td><td>1.10</td></tr></tbody></table><p class='small'>原子量：H＝1、C＝12、O＝16、Cl＝35.5、Ca＝40</p>" },
    p3: { title: "閱讀下文，回答第 45–47 題", html: "<p>為探討溫度對酵母菌發酵的影響，同學在 6 支相同試管中各加入 10 mL、5% 葡萄糖溶液及 1.0 g 乾酵母，管口接上注射筒以收集氣體。甲～戊管分別放在不同溫度的水浴中；己管所用的酵母先煮沸 10 分鐘再冷卻，放在 35 ℃ 水浴。20 分鐘後記錄收集到的氣體體積：</p><table><thead><tr><th>試管</th><th>甲</th><th>乙</th><th>丙</th><th>丁</th><th>戊</th><th>己<br>（煮沸<br>酵母）</th></tr></thead><tbody><tr><td>溫度（℃）</td><td>15</td><td>25</td><td>35</td><td>45</td><td>55</td><td>35</td></tr><tr><td>氣體體積（mL）</td><td>4</td><td>12</td><td>26</td><td>18</td><td>2</td><td>0</td></tr></tbody></table>" },
    p4: { title: "閱讀下文，回答第 48–50 題", html: "<p>造礁珊瑚的細胞內住著能行光合作用的共生藻（蟲黃藻）：共生藻提供珊瑚大部分的養分，珊瑚提供共生藻棲所與代謝產生的 CO<sub>2</sub>、含氮廢物。當海水溫度持續高於當地夏季平均最高溫約 1 ℃ 以上達數週，共生藻會離開或被排出，珊瑚失去顏色而「白化」，若持續太久便會死亡。</p><p>另一方面，大氣中的 CO<sub>2</sub> 有相當比例被海洋吸收。CO<sub>2</sub> 溶於海水會使海水酸化，使珊瑚以碳酸鈣（CaCO<sub>3</sub>）建造骨骼（鈣化作用）變得困難。研究人員把同種珊瑚分成四缸養殖 8 週，其他條件相同，測得鈣化速率（以第一缸為 100 的相對值）：</p><table><thead><tr><th>缸別</th><th>水溫（℃）</th><th>海水 pH</th><th>鈣化速率（相對值）</th></tr></thead><tbody><tr><td>一</td><td>27</td><td>8.1</td><td>100</td></tr><tr><td>二</td><td>27</td><td>7.8</td><td>80</td></tr><tr><td>三</td><td>31</td><td>8.1</td><td>70</td></tr><tr><td>四</td><td>31</td><td>7.8</td><td>35</td></tr></tbody></table>" },
    p5: { title: "閱讀下文，回答第 51–53 題", html: "<p>某年夏天一個颱風自臺灣東南方海面向北移動，下圖為簡化的颱風中心位置：時刻一位於 T1（約 22°N、123.5°E），一天後的時刻二位於 T2（約 26.5°N、123°E），虛線圓表示颱風環流範圍內的等壓線（中心附近較密）。圖中也標出臺北、臺中、花蓮的位置。</p><svg viewBox='0 0 270 300' width='300' role='img' aria-label='颱風兩個時刻的中心位置與臺灣（經緯度依實際比例）'><g style='stroke:var(--line)'><line x1='20' y1='20' x2='20' y2='281.6'/><line x1='80' y1='20' x2='80' y2='281.6'/><line x1='140' y1='20' x2='140' y2='281.6'/><line x1='200' y1='20' x2='200' y2='281.6'/><line x1='20' y1='36.4' x2='230' y2='36.4'/><line x1='20' y1='101.8' x2='230' y2='101.8'/><line x1='20' y1='167.2' x2='230' y2='167.2'/><line x1='20' y1='232.6' x2='230' y2='232.6'/><rect x='20' y='20' width='210' height='261.6' style='fill:none'/></g><text x='20' y='296' font-size='10' text-anchor='middle' style='fill:var(--mute)'>119°E</text><text x='80' y='296' font-size='10' text-anchor='middle' style='fill:var(--mute)'>121°E</text><text x='140' y='296' font-size='10' text-anchor='middle' style='fill:var(--mute)'>123°E</text><text x='200' y='296' font-size='10' text-anchor='middle' style='fill:var(--mute)'>125°E</text><text x='233' y='40.4' font-size='10' style='fill:var(--mute)'>28°N</text><text x='233' y='105.8' font-size='10' style='fill:var(--mute)'>26°N</text><text x='233' y='171.2' font-size='10' style='fill:var(--mute)'>24°N</text><text x='233' y='236.6' font-size='10' style='fill:var(--mute)'>22°N</text><polygon points='95.9,124.6 110.0,133.8 105.8,147.5 98.6,167.2 92.0,190.0 84.5,208.0 76.4,222.7 75.2,235.8 68.0,221.1 58.1,212.9 53.0,199.9 54.5,183.5 60.5,163.9 66.5,155.7 77.6,139.4 83.0,131.8 92.6,128.6' style='fill:var(--greensoft);stroke:var(--green);stroke-width:1.5'/><circle cx='95.6' cy='133.1' r='3' style='fill:var(--ink)'/><text x='90' y='122' font-size='10' text-anchor='end' style='fill:var(--ink)'>臺北</text><circle cx='70.4' cy='162.2' r='3' style='fill:var(--ink)'/><text x='52' y='165' font-size='10' text-anchor='end' style='fill:var(--ink)'>臺中</text><circle cx='96.5' cy='167.8' r='3' style='fill:var(--ink)'/><text x='103' y='171' font-size='10' style='fill:var(--ink)'>花蓮</text><g style='fill:none;stroke:var(--blue);stroke-dasharray:4 3'><circle cx='155' cy='232.6' r='14'/><circle cx='155' cy='232.6' r='30'/><circle cx='155' cy='232.6' r='52'/><circle cx='140' cy='85.4' r='14'/><circle cx='140' cy='85.4' r='30'/><circle cx='140' cy='85.4' r='52'/></g><text x='155' y='236.6' font-size='11' text-anchor='middle' style='fill:var(--red);font-weight:700'>T1</text><text x='140' y='89.4' font-size='11' text-anchor='middle' style='fill:var(--red);font-weight:700'>T2</text><line x1='153' y1='203' x2='142' y2='118' style='stroke:var(--red);stroke-width:1.5'/><polygon points='141,108 136.5,119 146.5,118' style='fill:var(--red)'/></svg>" },
    p6: { title: "閱讀下文，回答第 54–56 題", html: "<p>某次淺源地震發生後，A、B、C 三個地震站記錄到 P 波與 S 波的到達時間差（S−P 時差）。假設該區域 P 波速度為 6.0 km/s、S 波速度為 3.0 km/s，且震源深度很淺，可把震源到測站的距離視為震央到測站的距離。下表與下圖為各測站在平面座標（單位 km）上的位置，甲～戊為候選的震央位置。</p><table><thead><tr><th>位置</th><th>座標（km）</th><th>S−P 時差（s）</th></tr></thead><tbody><tr><td>A 站</td><td>(36, 48)</td><td>10</td></tr><tr><td>B 站</td><td>(−90, 0)</td><td>15</td></tr><tr><td>C 站</td><td>(72, −96)</td><td>20</td></tr><tr><td>甲</td><td>(40, 20)</td><td>—</td></tr><tr><td>乙</td><td>(−40, 40)</td><td>—</td></tr><tr><td>丙</td><td>(0, 0)</td><td>—</td></tr><tr><td>丁</td><td>(20, −40)</td><td>—</td></tr><tr><td>戊</td><td>(−20, −20)</td><td>—</td></tr></tbody></table><svg viewBox='0 0 340 260' width='340' role='img' aria-label='三個測站與五個候選震央位置圖，每格 20 公里'><g style='stroke:var(--line)'><line x1='70' y1='24' x2='70' y2='240'/><line x1='94' y1='24' x2='94' y2='240'/><line x1='118' y1='24' x2='118' y2='240'/><line x1='142' y1='24' x2='142' y2='240'/><line x1='166' y1='24' x2='166' y2='240'/><line x1='190' y1='24' x2='190' y2='240' style='stroke:var(--mute)'/><line x1='214' y1='24' x2='214' y2='240'/><line x1='238' y1='24' x2='238' y2='240'/><line x1='262' y1='24' x2='262' y2='240'/><line x1='286' y1='24' x2='286' y2='240'/><line x1='310' y1='24' x2='310' y2='240'/><line x1='70' y1='24' x2='310' y2='24'/><line x1='70' y1='48' x2='310' y2='48'/><line x1='70' y1='72' x2='310' y2='72'/><line x1='70' y1='96' x2='310' y2='96'/><line x1='70' y1='120' x2='310' y2='120' style='stroke:var(--mute)'/><line x1='70' y1='144' x2='310' y2='144'/><line x1='70' y1='168' x2='310' y2='168'/><line x1='70' y1='192' x2='310' y2='192'/><line x1='70' y1='216' x2='310' y2='216'/><line x1='70' y1='240' x2='310' y2='240'/></g><rect x='228' y='57' width='10' height='10' style='fill:var(--blue)'/><text x='242' y='58' font-size='11' style='fill:var(--blue)'>A</text><rect x='77' y='115' width='10' height='10' style='fill:var(--blue)'/><text x='76' y='110' font-size='11' style='fill:var(--blue)'>B</text><rect x='271' y='230' width='10' height='10' style='fill:var(--blue)'/><text x='285' y='236' font-size='11' style='fill:var(--blue)'>C</text><circle cx='238' cy='96' r='4' style='fill:var(--red)'/><text x='244' y='100' font-size='11' style='fill:var(--ink)'>甲</text><circle cx='142' cy='72' r='4' style='fill:var(--red)'/><text x='148' y='76' font-size='11' style='fill:var(--ink)'>乙</text><circle cx='190' cy='120' r='4' style='fill:var(--red)'/><text x='196' y='116' font-size='11' style='fill:var(--ink)'>丙</text><circle cx='214' cy='168' r='4' style='fill:var(--red)'/><text x='220' y='172' font-size='11' style='fill:var(--ink)'>丁</text><circle cx='166' cy='144' r='4' style='fill:var(--red)'/><text x='150' y='158' font-size='11' style='fill:var(--ink)'>戊</text><text x='14' y='252' font-size='10' style='fill:var(--mute)'>每格 20 km</text></svg>" }
  },
  questions: [
    {
      section: "第壹部分、選擇題（占 72 分）",
      sectionNote: "第 1 至 36 題，含單選題及多選題，每題 2 分。單選題：5 個選項只有一個正確，答錯不倒扣。多選題（標示「多選」）：5 個選項至少有一個正確，各選項獨立判定，全對得 2 分，答錯 k 個選項得 (5−2k)/5 的分數，得分低於零以零分計。",
      type: "single", points: 2, topic: "物理｜量子與基本交互作用", level: "易",
      stem: "自然界的四種基本交互作用為重力、電磁力、強力與弱力。下列哪一個現象<b>主要</b>是由強力（強交互作用）所維持？",
      options: ["月球繞地球公轉", "原子核內質子與中子緊密結合", "手推桌子時，手與桌面間的接觸力", "碳-14 進行 β 衰變放出電子", "磁鐵吸引迴紋針"],
      answer: 1,
      explain: "強力作用範圍約為原子核大小，能克服質子間的電斥力，把質子和中子綁在一起，選 (B)。(A) 重力；(C) 接觸力本質是原子間的電磁力；(D) β 衰變與弱力有關；(E) 磁力屬電磁力。"
    },
    {
      type: "single", points: 2, topic: "物理｜運動、力與能量", level: "易",
      stem: "天文學家發現一顆繞某恆星運行的行星，該恆星質量與太陽相同。若行星軌道可視為圓形，軌道半徑為地球公轉軌道半徑的 4 倍，依克卜勒行星第三定律，此行星公轉週期約為多少年？",
      options: ["2", "4", "8", "16", "64"],
      answer: 2,
      explain: "繞同質量的中心天體時，T<sup>2</sup> ∝ R<sup>3</sup>。T<sup>2</sup>＝4<sup>3</sup>＝64（以地球為 1 年），T＝8 年，選 (C)。(B) 誤以為 T ∝ R；(D) 誤用 T ∝ R<sup>2</sup>；(E) 忘記開根號。"
    },
    {
      type: "single", points: 2, topic: "物理｜運動、力與能量", level: "中",
      stem: "某水力發電廠每秒有 20 m<sup>3</sup> 的水從落差 50 m 的高處流下推動渦輪機。水的密度為 1.0×10<sup>3</sup> kg/m<sup>3</sup>，重力加速度 g＝10 m/s<sup>2</sup>。若水減少的重力位能有 80% 轉換為電能，則此發電廠的發電功率約為多少？（1 MW＝10<sup>6</sup> W）",
      options: ["0.8 MW", "1.0 MW", "6.4 MW", "8.0 MW", "10 MW"],
      answer: 3,
      explain: "每秒流下的水質量 m＝1.0×10<sup>3</sup>×20＝2.0×10<sup>4</sup> kg。每秒減少的位能＝mgh＝2.0×10<sup>4</sup>×10×50＝1.0×10<sup>7</sup> J，即 10 MW。乘以 80%：P＝8.0×10<sup>6</sup> W＝8.0 MW，選 (D)。(E) 忘了效率；(C) 把 80% 乘了兩次。"
    },
    {
      type: "multi", points: 2, topic: "物理｜電磁現象", level: "中",
      stem: "如圖，將條形磁鐵 N 極朝下，從水平放置的線圈正上方由靜止釋放，使其鉛直穿過線圈落下；線圈兩端接上檢流計 G 形成通路。忽略空氣阻力，下列敘述哪些正確？",
      fig: "<svg viewBox='0 0 300 200' width='300' role='img' aria-label='磁鐵N極朝下自線圈上方落下，線圈接檢流計'><rect x='130' y='10' width='40' height='64' style='fill:var(--redsoft);stroke:var(--red);stroke-width:1.5'/><text x='150' y='32' font-size='13' text-anchor='middle' style='fill:var(--ink)'>S</text><text x='150' y='68' font-size='13' text-anchor='middle' style='fill:var(--ink);font-weight:700'>N</text><line x1='190' y1='22' x2='190' y2='72' style='stroke:var(--ink);stroke-width:1.5'/><polygon points='184,66 196,66 190,78' style='fill:var(--ink)'/><text x='198' y='50' font-size='11' style='fill:var(--mute)'>落下</text><ellipse cx='150' cy='110' rx='55' ry='11' style='fill:none;stroke:var(--blue);stroke-width:2'/><ellipse cx='150' cy='121' rx='55' ry='11' style='fill:none;stroke:var(--blue);stroke-width:2'/><ellipse cx='150' cy='132' rx='55' ry='11' style='fill:none;stroke:var(--blue);stroke-width:2'/><line x1='95' y1='132' x2='60' y2='180' style='stroke:var(--ink)'/><line x1='205' y1='132' x2='240' y2='180' style='stroke:var(--ink)'/><line x1='60' y1='180' x2='132' y2='180' style='stroke:var(--ink)'/><line x1='168' y1='180' x2='240' y2='180' style='stroke:var(--ink)'/><circle cx='150' cy='180' r='18' style='fill:var(--paper);stroke:var(--ink)'/><text x='150' y='185' font-size='13' text-anchor='middle' style='fill:var(--ink)'>G</text></svg>",
      options: ["磁鐵接近線圈的過程中，線圈中有感應電流", "磁鐵進入線圈前與離開線圈後，檢流計指針偏轉方向相反", "若拆下檢流計使線圈兩端斷路，磁鐵下落時仍會受到線圈施加的阻力", "改用匝數較多的線圈，其他條件不變，磁鐵在同一位置以相同速度接近時，感應電動勢較大", "磁鐵穿越線圈的整個過程中，其加速度始終等於重力加速度 g"],
      answer: [0, 1, 3],
      explain: "(A) 對：通過線圈的磁通量增加，產生感應電流。(B) 對：接近時磁通量增加、離開時減少，依冷次定律電流方向相反。(C) 錯：斷路時雖有感應電動勢，但沒有電流，線圈不會對磁鐵施力。(D) 對：感應電動勢與匝數成正比。(E) 錯：通路中的感應電流會產生阻礙磁鐵相對運動的磁力，加速度小於 g（正好在線圈中央、磁通量變化為零的瞬間例外）。"
    },
    {
      type: "single", points: 2, topic: "物理｜電磁現象", level: "易",
      stem: "臺灣的 5G 行動通訊常用頻段之一約為 3.5 GHz（1 GHz＝10<sup>9</sup> Hz）。已知電磁波在空氣中的速率約為 3.0×10<sup>8</sup> m/s，此電磁波的波長約為多少？",
      options: ["0.86 mm", "8.6 mm", "8.6 cm", "86 cm", "8.6 m"],
      answer: 2,
      explain: "λ＝c/f＝3.0×10<sup>8</sup> ÷ 3.5×10<sup>9</sup> ≈ 0.086 m＝8.6 cm，選 (C)。"
    },
    {
      type: "multi", points: 2, topic: "物理｜量子與基本交互作用", level: "中",
      stem: "以三種單色光分別照射同一金屬板，金屬的功函數（使電子脫離金屬所需的最小能量）為 2.3 eV。三種光的光子能量如下表。下列敘述哪些正確？",
      fig: "<table><thead><tr><th>色光</th><th>紅光</th><th>綠光</th><th>紫光</th></tr></thead><tbody><tr><td>光子能量（eV）</td><td>1.9</td><td>2.4</td><td>3.1</td></tr></tbody></table>",
      options: ["只要把紅光的強度調得夠強，就能打出光電子", "以綠光照射，可以打出光電子", "以紫光照射時，光電子的最大動能比以綠光照射時大", "增加綠光的強度，光電子的最大動能隨之增加", "光電效應的實驗結果支持光具有粒子性"],
      answer: [1, 2, 4],
      explain: "單一光子能量需 ≥ 功函數才能打出電子。(A) 錯：紅光光子 1.9 eV＜2.3 eV，增強只是光子變多，仍打不出。(B) 對：2.4＞2.3。(C) 對：光子能量越大，扣掉功函數後剩下的動能越大。(D) 錯：強度只影響光電子數目。(E) 對：光以一份一份的光子與電子作用。"
    },
    {
      type: "single", points: 2, topic: "物理｜量子與基本交互作用", level: "中",
      stem: "下圖為氫原子的部分能階。電子由高能階躍遷到低能階時會放出光子。下列哪一種躍遷放出的光子<b>波長最長</b>？",
      fig: "<svg viewBox='0 0 280 170' width='280' role='img' aria-label='氫原子能階 n=1 到 4'><line x1='110' y1='20' x2='260' y2='20' style='stroke:var(--ink)'/><text x='100' y='24' font-size='12' text-anchor='end' style='fill:var(--ink)'>n＝4　−0.85 eV</text><line x1='110' y1='38' x2='260' y2='38' style='stroke:var(--ink)'/><text x='100' y='42' font-size='12' text-anchor='end' style='fill:var(--ink)'>n＝3　−1.51 eV</text><line x1='110' y1='75' x2='260' y2='75' style='stroke:var(--ink)'/><text x='100' y='79' font-size='12' text-anchor='end' style='fill:var(--ink)'>n＝2　−3.40 eV</text><line x1='110' y1='155' x2='260' y2='155' style='stroke:var(--ink);stroke-width:2'/><text x='100' y='159' font-size='12' text-anchor='end' style='fill:var(--ink)'>n＝1　−13.6 eV</text></svg>",
      options: ["n＝2 → n＝1", "n＝3 → n＝1", "n＝4 → n＝2", "n＝3 → n＝2", "n＝4 → n＝3"],
      answer: 4,
      explain: "光子能量＝兩能階差，波長與能量成反比（λ＝hc/E），能量最小者波長最長。各躍遷能量：(A) 10.2 eV、(B) 12.09 eV、(C) 2.55 eV、(D) 1.89 eV、(E) 0.66 eV。最小為 (E)。"
    },
    {
      type: "multi", points: 2, topic: "物理｜運動、力與能量", level: "難",
      stem: "質量 50 kg 的小明站在電梯內的磅秤上，電梯由靜止開始向上運動，其速度 v 與時間 t 的關係如圖（向上為正）。取 g＝10 m/s<sup>2</sup>，下列敘述哪些正確？",
      fig: "<svg viewBox='0 0 320 190' width='320' role='img' aria-label='電梯速度時間圖：0到2秒加速到2公尺每秒，2到8秒等速，8到10秒減速到0'><line x1='40' y1='150' x2='305' y2='150' style='stroke:var(--ink);stroke-width:1.5'/><line x1='40' y1='150' x2='40' y2='30' style='stroke:var(--ink);stroke-width:1.5'/><g style='stroke:var(--line);stroke-dasharray:3 3'><line x1='90' y1='50' x2='90' y2='150'/><line x1='240' y1='50' x2='240' y2='150'/><line x1='40' y1='50' x2='90' y2='50'/></g><polyline points='40,150 90,50 240,50 290,150' style='fill:none;stroke:var(--blue);stroke-width:2.5'/><text x='40' y='166' font-size='11' text-anchor='middle' style='fill:var(--ink)'>0</text><text x='90' y='166' font-size='11' text-anchor='middle' style='fill:var(--ink)'>2</text><text x='240' y='166' font-size='11' text-anchor='middle' style='fill:var(--ink)'>8</text><text x='290' y='166' font-size='11' text-anchor='middle' style='fill:var(--ink)'>10</text><text x='305' y='182' font-size='11' text-anchor='end' style='fill:var(--mute)'>t（s）</text><text x='32' y='54' font-size='11' text-anchor='end' style='fill:var(--ink)'>2</text><text x='32' y='154' font-size='11' text-anchor='end' style='fill:var(--ink)'>0</text><text x='46' y='30' font-size='11' style='fill:var(--mute)'>v（m/s）</text></svg>",
      options: ["0～2 s 期間，電梯的加速度量值為 2 m/s²", "2～8 s 期間，磅秤讀數為 500 N", "8～10 s 期間，磅秤讀數大於 500 N", "0～10 s 期間，電梯共上升 16 m", "第 9 秒時，電梯正在向下運動"],
      answer: [1, 3],
      explain: "(A) 錯：a＝Δv/Δt＝2/2＝1 m/s²。(B) 對：等速時 N＝mg＝500 N。(C) 錯：8～10 s 減速上升，加速度向下 1 m/s²，N＝m(g−a)＝50×9＝450 N＜500 N。(D) 對：面積＝½×2×2＋6×2＋½×2×2＝2＋12＋2＝16 m。(E) 錯：第 9 秒 v＝1 m/s＞0，仍向上運動，只是在減速。"
    },
    {
      type: "single", points: 2, topic: "物理｜運動、力與能量", level: "中",
      stem: "太陽每秒向外輻射的能量約為 3.8×10<sup>26</sup> J，這些能量來自核心的核融合反應，使太陽的質量逐漸減少。依質能互換關係 E＝mc<sup>2</sup>（c＝3.0×10<sup>8</sup> m/s），太陽每秒減少的質量約為多少？",
      options: ["4.2×10<sup>9</sup> kg", "1.3×10<sup>9</sup> kg", "1.3×10<sup>18</sup> kg", "4.2×10<sup>18</sup> kg", "1.1×10<sup>35</sup> kg"],
      answer: 0,
      explain: "Δm＝E/c²＝3.8×10<sup>26</sup> ÷ (9.0×10<sup>16</sup>) ≈ 4.2×10<sup>9</sup> kg，選 (A)。(C) 是只除以 c 一次的錯誤結果；(E) 是誤乘 c。"
    },
    {
      type: "single", points: 2, topic: "化學｜原子結構與週期表", level: "易",
      stem: "氯有兩種常見的同位素 <sup>35</sup>Cl 與 <sup>37</sup>Cl（氯的原子序為 17）。<sup>37</sup>Cl<sup>−</sup> 離子中的質子數、中子數、電子數依序為何？",
      options: ["17、20、18", "17、20、17", "17、37、18", "18、20、17", "20、17、18"],
      answer: 0,
      explain: "質子數＝原子序＝17；中子數＝質量數−質子數＝37−17＝20；帶一個負電荷表示多得 1 個電子，電子數＝18，選 (A)。"
    },
    {
      type: "multi", points: 2, topic: "化學｜原子結構與週期表", level: "中",
      stem: "關於鈉（Na，原子序 11）、鎂（Mg，12）、氯（Cl，17）、氬（Ar，18）、鉀（K，19）五種元素，下列敘述哪些正確？",
      options: ["Na 與 K 同屬第 1 族，化學性質相似", "Ar 的最外層電子數為 8，化學性質很穩定", "Mg 失去 2 個電子形成的離子，電子排列與氖（Ne）相同", "Cl 原子得到 1 個電子形成的離子，電子排列與氖（Ne）相同", "K 與水的反應比 Na 與水的反應劇烈"],
      answer: [0, 1, 2, 4],
      explain: "(A) 對：鹼金屬價電子數同為 1。(B) 對：惰性氣體最外層填滿。(C) 對：Mg²⁺ 有 10 個電子，排列 2、8，與 Ne 相同。(D) 錯：Cl 有 17 個電子（2、8、7），得到 1 個電子後成為 Cl⁻，有 18 個電子，排列為 2、8、8，與氬（Ar）相同，不是氖。(E) 對：鹼金屬越往下越容易失去電子，與水反應越劇烈。"
    },
    {
      type: "single", points: 2, topic: "化學｜化學計量與反應", level: "中",
      stem: "露營用的卡式爐燃料主成分之一為丙烷（C<sub>3</sub>H<sub>8</sub>），完全燃燒的反應式為：C<sub>3</sub>H<sub>8</sub> ＋ 5 O<sub>2</sub> → 3 CO<sub>2</sub> ＋ 4 H<sub>2</sub>O。若 22 g 丙烷完全燃燒，會產生多少克的 CO<sub>2</sub>？（原子量 H＝1、C＝12、O＝16）",
      options: ["22", "33", "44", "66", "132"],
      answer: 3,
      explain: "C₃H₈ 莫耳質量＝3×12＋8×1＝44 g/mol，22 g＝0.50 mol。依係數比 1：3，CO₂＝1.5 mol×44 g/mol＝66 g，選 (D)。(A) 誤把質量比當成 1：1；(E) 誤用 3 mol。"
    },
    {
      type: "single", points: 2, topic: "化學｜化學計量與反應", level: "易",
      stem: "實驗課要配製 250 mL、0.20 M 的氯化鈉水溶液，需要秤取氯化鈉約多少克？（NaCl 莫耳質量 58.5 g/mol）",
      options: ["1.2", "2.9", "5.9", "11.7", "14.6"],
      answer: 1,
      explain: "n＝C×V＝0.20 mol/L×0.250 L＝0.050 mol；質量＝0.050×58.5≈2.9 g，選 (B)。(D) 是誤用 1 L 計算的結果。"
    },
    {
      type: "multi", points: 2, topic: "化學｜酸鹼與氧化還原", level: "難",
      stem: "關於 25 ℃ 時的酸鹼溶液，下列敘述哪些正確？（醋酸 CH<sub>3</sub>COOH 為弱酸）",
      options: ["0.010 M 鹽酸的 pH 值為 2", "0.010 M 鹽酸與 0.010 M 醋酸溶液的 pH 值相同", "0.010 M 鹽酸加水稀釋為原體積的 10 倍後，[H⁺] 變為原來的 1/10", "pH＝2 的溶液中，[OH⁻]＝1.0×10⁻¹² M", "10 mL 的 0.010 M 鹽酸恰可中和 10 mL 的 0.010 M 氫氧化鋇 Ba(OH)₂ 溶液"],
      answer: [0, 2, 3],
      explain: "(A) 對：HCl 完全解離，[H⁺]＝10⁻² M。(B) 錯：醋酸只部分解離，[H⁺] 較小，pH 較大。(C) 對：強酸稀釋 10 倍，[H⁺] 變 1/10（此濃度下水的解離可忽略）。(D) 對：[OH⁻]＝10⁻¹⁴ ÷ 10⁻²＝10⁻¹² M。(E) 錯：Ba(OH)₂ 每單位提供 2 個 OH⁻，10 mL 中 OH⁻ 有 2.0×10⁻⁴ mol，需要 20 mL 鹽酸。"
    },
    {
      type: "single", points: 2, topic: "化學｜酸鹼與氧化還原", level: "易",
      stem: "將一片光亮的鋅片放入藍色的硫酸銅水溶液中，一段時間後鋅片表面出現紅色物質。有關此反應的敘述，下列何者正確？（原子量 Zn＝65.4、Cu＝63.5）",
      options: ["鋅在反應中是氧化劑", "銅離子在反應中被氧化", "硫酸根離子在反應中被還原", "反應後鋅片（含表面附著的銅）的質量增加", "溶液的藍色逐漸變淡"],
      answer: 4,
      explain: "反應為 Zn ＋ Cu²⁺ → Zn²⁺ ＋ Cu。(A) 錯：鋅失去電子被氧化，是還原劑。(B) 錯：Cu²⁺ 得電子被還原。(C) 錯：SO₄²⁻ 是旁觀離子，未參與反應。(D) 錯：每溶出 65.4 g 鋅只析出 63.5 g 銅，總質量減少。(E) 對：藍色的 Cu²⁺ 逐漸減少。"
    },
    {
      type: "multi", points: 2, topic: "化學｜化學計量與反應", level: "難",
      stem: "天然氣的主成分甲烷燃燒的熱化學方程式為：CH<sub>4</sub>(g) ＋ 2 O<sub>2</sub>(g) → CO<sub>2</sub>(g) ＋ 2 H<sub>2</sub>O(l)　ΔH＝−890 kJ。下列敘述哪些正確？（原子量 H＝1、C＝12）",
      options: ["此反應為放熱反應", "8.0 g 甲烷完全燃燒（產物同上式），放出 445 kJ 的熱", "產物的總焓（熱含量）高於反應物的總焓", "若產物中的水為氣態，則每莫耳甲烷燃燒放出的熱量大於 890 kJ", "依上式，每生成 1 mol CO₂ 放出 890 kJ 的熱"],
      answer: [0, 1, 4],
      explain: "(A) 對：ΔH＜0。(B) 對：8.0 g＝0.50 mol，放熱 0.50×890＝445 kJ。(C) 錯：放熱反應產物總焓較低。(D) 錯：液態水變成氣態水需吸熱，若產物為氣態水，放出的熱會小於 890 kJ。(E) 對：CH₄ 與 CO₂ 係數皆為 1。"
    },
    {
      type: "single", points: 2, topic: "化學｜分離技術與能源", level: "易",
      stem: "以濾紙色層分析檢驗某黑色墨水 X 的成分。將 X 與三種已知染料 P、Q、R 點在同一條起始線上，展開後結果如圖（溶劑前緣距起始線 10.0 cm）。依此結果，墨水 X 最可能含有哪些染料？",
      fig: "<svg viewBox='0 0 320 236' width='320' role='img' aria-label='色層分析結果：P 在 2.0 cm，Q 在 5.0 cm，R 在 8.0 cm，X 在 2.0 與 8.0 cm'><rect x='40' y='40' width='220' height='175' style='fill:var(--paper);stroke:var(--ink)'/><line x1='40' y1='200' x2='260' y2='200' style='stroke:var(--mute);stroke-dasharray:4 3'/><line x1='40' y1='60' x2='260' y2='60' style='stroke:var(--blue);stroke-dasharray:4 3'/><text x='264' y='64' font-size='10' style='fill:var(--blue)'>溶劑前緣</text><text x='264' y='204' font-size='10' style='fill:var(--mute)'>起始線</text><circle cx='80' cy='172' r='7' style='fill:var(--redsoft);stroke:var(--red)'/><circle cx='130' cy='130' r='7' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><circle cx='180' cy='88' r='7' style='fill:var(--bluesoft);stroke:var(--blue)'/><circle cx='230' cy='172' r='7' style='fill:var(--redsoft);stroke:var(--red)'/><circle cx='230' cy='88' r='7' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='80' y='230' font-size='12' text-anchor='middle' style='fill:var(--ink)'>P</text><text x='130' y='230' font-size='12' text-anchor='middle' style='fill:var(--ink)'>Q</text><text x='180' y='230' font-size='12' text-anchor='middle' style='fill:var(--ink)'>R</text><text x='230' y='230' font-size='12' text-anchor='middle' style='fill:var(--ink);font-weight:700'>X</text><g style='stroke:var(--mute)'><line x1='30' y1='200' x2='30' y2='60'/><line x1='26' y1='172' x2='34' y2='172'/><line x1='26' y1='130' x2='34' y2='130'/><line x1='26' y1='88' x2='34' y2='88'/></g><text x='24' y='176' font-size='10' text-anchor='end' style='fill:var(--ink)'>2.0</text><text x='24' y='134' font-size='10' text-anchor='end' style='fill:var(--ink)'>5.0</text><text x='24' y='92' font-size='10' text-anchor='end' style='fill:var(--ink)'>8.0</text><text x='2' y='30' font-size='10' style='fill:var(--mute)'>距起始線（cm）</text></svg>",
      options: ["只有 P", "P 和 Q", "P 和 R", "Q 和 R", "P、Q 和 R"],
      answer: 2,
      explain: "同一條件下，同一物質的移動距離（R<sub>f</sub> 值）相同。X 有兩個斑點，分別在 2.0 cm（R<sub>f</sub>＝0.20，與 P 相同）和 8.0 cm（R<sub>f</sub>＝0.80，與 R 相同），沒有 5.0 cm 的斑點，故含 P 和 R，選 (C)。"
    },
    {
      type: "multi", points: 2, topic: "化學｜分離技術與能源", level: "中",
      stem: "氫能被視為減碳的重要選項。關於氫氣的製造與氫燃料電池，下列敘述哪些正確？",
      options: ["以天然氣（甲烷）與水蒸氣反應製造的氫氣（俗稱灰氫），製程中不會產生 CO₂", "氫燃料電池的反應產物為 CO₂ 和水", "氫燃料電池中，H₂ 得到電子，發生還原反應", "燃料電池可將化學能直接轉換為電能", "電解水製造氫氣時，氫氣在與電源負極相連的電極（陰極）產生"],
      answer: [3, 4],
      explain: "(A) 錯：甲烷含碳，CH₄ 與水蒸氣反應生成 H₂ 的同時會產生 CO₂（依原子不滅即可判斷），所以才叫灰氫。(B) 錯：H₂ 與 O₂ 反應只生成水。(C) 錯：H₂ 失去電子被氧化（H₂ → 2H⁺ ＋ 2e⁻），O₂ 得到電子被還原。(D) 對。(E) 對：陰極發生還原，2H₂O ＋ 2e⁻ → H₂ ＋ 2OH⁻（或 2H⁺ ＋ 2e⁻ → H₂）。"
    },
    {
      type: "single", points: 2, topic: "生物｜細胞與能量", level: "易",
      stem: "胰臟細胞會分泌消化酶（蛋白質）到細胞外。研究者以含放射性標記的胺基酸培養胰臟細胞，追蹤放射性在細胞內出現的先後順序。下列哪一個順序最合理？",
      options: ["高基氏體 → 核糖體 → 內質網 → 細胞膜", "核糖體 → 高基氏體 → 內質網 → 細胞膜", "內質網 → 核糖體 → 高基氏體 → 細胞膜", "核糖體 → 內質網 → 高基氏體 → 細胞膜", "粒線體 → 核糖體 → 高基氏體 → 細胞膜"],
      answer: 3,
      explain: "胺基酸先在附著於內質網的核糖體上合成蛋白質，進入內質網加工運送，再到高基氏體修飾包裝，經囊泡與細胞膜融合分泌到細胞外，選 (D)。粒線體負責細胞呼吸，不是分泌路徑。"
    },
    {
      type: "multi", points: 2, topic: "生物｜細胞與能量", level: "易",
      stem: "關於細胞獲得與利用能量的方式，下列敘述哪些正確？",
      options: ["光合作用在葉綠體中進行，可將光能轉換為化學能", "植物只在夜間進行細胞呼吸", "細胞呼吸產生的 ATP 可提供細胞活動所需的能量", "植物的葉肉細胞同時具有葉綠體與粒線體", "酵母菌在缺氧環境下進行發酵作用，產生乙醇與 CO₂"],
      answer: [0, 2, 3, 4],
      explain: "(B) 錯：植物細胞日夜都進行細胞呼吸，只是白天光合作用較旺盛，看起來像只吸收 CO₂。其餘皆正確。"
    },
    {
      type: "single", points: 2, topic: "生物｜細胞與能量", level: "中",
      stem: "研究者分別從人體與某種細菌取得可分解澱粉的酵素 X 與 Y，在不同溫度下測定其相對活性，結果如圖。下列推論何者最合理？",
      fig: "<svg viewBox='0 0 330 200' width='330' role='img' aria-label='酵素X在37度活性最高，酵素Y在70度活性最高'><line x1='40' y1='160' x2='315' y2='160' style='stroke:var(--ink);stroke-width:1.5'/><line x1='40' y1='160' x2='40' y2='28' style='stroke:var(--ink);stroke-width:1.5'/><polyline points='70,136 100,106 130,64 151,40 175,76 205,142 220,160' style='fill:none;stroke:var(--blue);stroke-width:2.5'/><polyline points='130,154 160,136 190,106 220,64 250,40 274,88 295,148' style='fill:none;stroke:var(--red);stroke-width:2.5;stroke-dasharray:6 3'/><text x='140' y='34' font-size='12' style='fill:var(--blue)'>X</text><text x='256' y='36' font-size='12' style='fill:var(--red)'>Y</text><g style='fill:var(--ink)' font-size='10' text-anchor='middle'><text x='40' y='174'>0</text><text x='100' y='174'>20</text><text x='160' y='174'>40</text><text x='220' y='174'>60</text><text x='280' y='174'>80</text></g><text x='312' y='190' font-size='11' text-anchor='end' style='fill:var(--mute)'>溫度（℃）</text><text x='34' y='44' font-size='10' text-anchor='end' style='fill:var(--ink)'>1.0</text><text x='34' y='164' font-size='10' text-anchor='end' style='fill:var(--ink)'>0</text><text x='46' y='22' font-size='11' style='fill:var(--mute)'>相對活性</text></svg>",
      options: ["X 的最適溫度約為 70 ℃", "在 37 ℃ 時，Y 的活性高於 X", "Y 可能來自生活在溫泉中的細菌", "X 在 60 ℃ 處理後再降回 37 ℃，活性必能恢復到最高", "對任何酵素而言，溫度越高活性一定越高"],
      answer: 2,
      explain: "Y 的最適溫度約 70 ℃，在高溫下仍有活性，可能來自溫泉中的嗜熱細菌，選 (C)。(B) 錯：37 ℃ 時 X 約 1.0，Y 只約 0.15。(A) 錯：X 約 37 ℃。(D) 錯：X 在 60 ℃ 已失去活性，高溫造成變性通常無法恢復。(E) 錯：超過最適溫度後活性下降。"
    },
    {
      type: "single", points: 2, topic: "生物｜遺傳", level: "中",
      stem: "某植物的花色由一對等位基因控制，紅花（R）對白花（r）為完全顯性。將紅花植株甲與白花植株雜交，子代紅花與白花約為 1：1。若讓甲自花授粉，所得子代的<b>紅花植株中</b>，基因型為純合（RR）的比例約為多少？",
      options: ["1/4", "1/3", "1/2", "2/3", "3/4"],
      answer: 1,
      explain: "與白花（rr）雜交得 1：1，表示甲為 Rr。Rr 自交：RR：Rr：rr＝1：2：1，紅花占 3 份，其中 RR 占 1 份，比例 1/3，選 (B)。(A) 是 RR 占「全部子代」的比例。"
    },
    {
      type: "multi", points: 2, topic: "生物｜遺傳", level: "中",
      stem: "關於真核細胞的基因表現，下列敘述哪些正確？",
      options: ["mRNA 中含有胸腺嘧啶（T）", "真核細胞的轉錄主要在細胞核中進行", "若 DNA 模板股的序列為 TACGGACTT，則轉錄出的 mRNA 序列為 AUGCCUGAA", "轉譯時，由 tRNA 將胺基酸攜帶至核糖體", "DNA 只要有一個鹼基被替換，必定會改變蛋白質的胺基酸序列"],
      answer: [1, 2, 3],
      explain: "(A) 錯：RNA 以尿嘧啶（U）取代 T。(B) 對。(C) 對：依配對 T→A、A→U、C→G、G→C，TACGGACTT 轉錄為 AUGCCUGAA。(D) 對。(E) 錯：多種密碼子可對應同一胺基酸，替換後胺基酸可能不變。"
    },
    {
      type: "single", points: 2, topic: "生物｜演化與生態", level: "易",
      stem: "某農場連續多年使用同一種殺蟲劑，調查發現害蟲族群中具抗藥性個體的比例由第 1 年的 2%，上升到第 3 年的 15%、第 5 年的 60%。下列何者最符合天擇理論的解釋？",
      options: ["殺蟲劑使害蟲產生抗藥性突變", "害蟲為了生存而主動改變自身的基因", "害蟲個體在一生中逐漸適應殺蟲劑，並把這種能力傳給後代", "殺蟲劑使族群中所有害蟲同時產生相同的變異", "族群中原本就有少數帶抗藥基因的個體，較易存活並繁殖，使抗藥個體比例上升"],
      answer: 4,
      explain: "天擇的前提是族群中原本就存在可遺傳的變異，環境（殺蟲劑）篩選出較能存活繁殖的個體，使抗藥基因頻率逐代上升，選 (E)。(A)(D) 誤認為環境誘發變異；(B) 帶有目的論；(C) 是用進廢退、獲得性遺傳的觀點。"
    },
    {
      type: "single", points: 2, topic: "生物｜演化與生態", level: "易",
      stem: "某稻田生態系中有一條食物鏈：水稻 → 蝗蟲 → 青蛙 → 蛇。若水稻在一段時間內固定的能量為 5.0×10<sup>4</sup> kJ，且每一營養階層傳到下一階層的能量約為 10%，則蛇可獲得的能量約為多少 kJ？",
      options: ["0.5", "5", "50", "500", "5000"],
      answer: 2,
      explain: "蛇是三級消費者，能量傳遞 3 次：5.0×10⁴ × 0.1 × 0.1 × 0.1＝50 kJ，選 (C)。(E) 是蝗蟲、(D) 是青蛙獲得的能量。"
    },
    {
      type: "multi", points: 2, topic: "生物｜演化與生態", level: "易",
      stem: "臺灣的石虎因棲地被道路切割、開發而族群減少，路殺事件也時有所聞。關於生物多樣性與保育，下列敘述哪些正確？",
      options: ["生物多樣性包含遺傳多樣性、物種多樣性與生態系多樣性", "外來種入侵通常會提高當地原生物種的多樣性", "棲地破碎化可能使族群變小，遺傳多樣性降低", "同一物種的所有個體，基因組成完全相同", "設置生態廊道連接破碎化的棲地，有助於族群間的基因交流"],
      answer: [0, 2, 4],
      explain: "(B) 錯：外來種常與原生種競爭、捕食原生種，使原生物種減少。(D) 錯：同種個體間存在遺傳變異，這正是遺傳多樣性。(A)(C)(E) 正確。"
    },
    {
      type: "multi", points: 2, topic: "跨科｜探究實作與氣候永續", level: "中",
      stem: "小芸想知道「光照」是否影響某品種萵苣種子的發芽，設計了下表的實驗，每組種子都放在濕潤的濾紙上，7 天後記錄發芽率。根據此實驗，下列敘述哪些正確？",
      fig: "<table><thead><tr><th>組別</th><th>光照</th><th>溫度（℃）</th><th>水分</th><th>種子數</th><th>發芽率</th></tr></thead><tbody><tr><td>甲</td><td>有</td><td>25</td><td>充足</td><td>50</td><td>88%</td></tr><tr><td>乙</td><td>無</td><td>25</td><td>充足</td><td>50</td><td>12%</td></tr><tr><td>丙</td><td>有</td><td>15</td><td>充足</td><td>50</td><td>40%</td></tr><tr><td>丁</td><td>無</td><td>15</td><td>充足</td><td>50</td><td>6%</td></tr></tbody></table>",
      options: ["比較甲、乙兩組，操縱變因是光照", "比較乙、丙兩組，可以判斷光照對發芽率的影響", "由甲、丙兩組可知，在有光照時，25 ℃ 的發芽率比 15 ℃ 高", "各組種子數相同，種子數屬於應變變因", "由此實驗可推論所有植物的種子都需要光照才能發芽"],
      answer: [0, 2],
      explain: "(A) 對：甲、乙只有光照不同。(B) 錯：乙、丙的光照與溫度兩個變因都不同，無法單獨判斷光照的影響。(C) 對：甲、丙只有溫度不同，88%＞40%。(D) 錯：種子數是控制變因；應變變因是發芽率。(E) 錯：只測了一個萵苣品種，不能推廣到所有植物。"
    },
    {
      type: "single", points: 2, topic: "地科｜大氣與海洋", level: "易",
      stem: "地球大氣依溫度隨高度的變化分層。能吸收太陽紫外線的臭氧層主要位於哪一層？該層的溫度隨高度如何變化？",
      options: ["對流層；溫度隨高度遞增", "對流層；溫度隨高度遞減", "平流層；溫度隨高度遞減", "平流層；溫度隨高度遞增", "增溫層；溫度隨高度遞減"],
      answer: 3,
      explain: "臭氧層位於平流層，臭氧吸收紫外線使大氣增溫，因此平流層溫度隨高度遞增，選 (D)。對流層溫度隨高度遞減；增溫層溫度隨高度遞增。"
    },
    {
      type: "single", points: 2, topic: "地科｜固體地球", level: "易",
      stem: "臺灣地震頻繁、山脈高聳。關於臺灣的地體構造，下列敘述何者正確？",
      options: ["臺灣附近的地震大多是震源深度超過 300 km 的深源地震", "臺灣位於張裂型板塊邊界，岩漿持續湧出形成新地殼", "中央山脈主要由火山噴發的熔岩堆積而成", "菲律賓海板塊與歐亞板塊在臺灣附近聚合，造成造山運動", "高山上發現海洋生物化石，表示當地海平面曾比現在高出數千公尺"],
      answer: 3,
      explain: "臺灣位於菲律賓海板塊與歐亞板塊的聚合邊界，板塊擠壓造山，選 (D)。(B) 臺灣不是張裂邊界；(C) 中央山脈主要由沉積岩、變質岩受擠壓抬升形成；(A) 臺灣地震多為淺源；(E) 海洋化石出現在高山，是地殼被抬升的結果，不是海平面高出數千公尺。"
    },
    {
      type: "multi", points: 2, topic: "地科｜固體地球", level: "中",
      stem: "關於地震與地震波，下列敘述哪些正確？",
      options: ["S 波的傳播速度比 P 波快", "S 波無法通過地球液態的外核", "震度是用來表示地震所釋放能量大小的尺度", "同一次地震，在不同地點各有不同的規模", "測站測得的 S 波與 P 波到達時間差越大，通常距離震源越遠"],
      answer: [1, 4],
      explain: "(A) 錯：P 波較快，所以先到。(B) 對：S 波是橫波，不能在液體中傳播。(C) 錯：規模表示能量；震度表示各地搖晃程度。(D) 錯：一次地震只有一個規模（由各測站資料綜合推算），各地不同的是震度。(E) 對：兩波速度不同，走得越遠到達時間差越大。"
    },
    {
      type: "single", points: 2, topic: "地科｜固體地球", level: "難",
      stem: "下圖為某地的地質剖面示意圖：1、2、3 為沉積岩層，4 為礫岩層，F 為斷層，D 為岩脈（火成岩侵入體），4 與下方岩層之間為侵蝕面。依地層疊置與截切關係，這些地質事件發生的先後順序為何？（侵蝕事件不列入）",
      fig: "<svg viewBox='0 0 345 220' width='345' role='img' aria-label='地質剖面：岩層1到3被斷層F錯移，上覆侵蝕面與岩層4，岩脈D貫穿全部岩層'><polygon points='40,66 191.9,66 178.1,110 40,110' style='fill:var(--yellowsoft)'/><path d='M40 66 V110 H178.1' style='fill:none;stroke:var(--ink)'/><polygon points='40,110 178.1,110 165.6,150 40,150' style='fill:var(--bluesoft);stroke:var(--ink)'/><polygon points='40,150 165.6,150 150,200 40,200' style='fill:var(--greensoft);stroke:var(--ink)'/><polygon points='191.9,66 300,66 300,130 171.9,130' style='fill:var(--yellowsoft)'/><path d='M300 66 V130 H171.9' style='fill:none;stroke:var(--ink)'/><polygon points='171.9,130 300,130 300,170 159.4,170' style='fill:var(--bluesoft);stroke:var(--ink)'/><polygon points='159.4,170 300,170 300,200 150,200' style='fill:var(--greensoft);stroke:var(--ink)'/><path d='M40 72 Q60 64 80 72 T120 72 T160 72 T200 72 T240 72 T280 72 T300 72 V30 H40 Z' style='fill:var(--purplesoft);stroke:var(--ink)'/><path d='M40 72 Q60 64 80 72 T120 72 T160 72 T200 72 T240 72 T280 72 T300 72' style='fill:none;stroke:var(--ink);stroke-width:2'/><line x1='150' y1='200' x2='188.6' y2='76.5' style='stroke:var(--red);stroke-width:3'/><rect x='250' y='30' width='12' height='170' style='fill:var(--redsoft);stroke:var(--red)'/><text x='90' y='56' font-size='13' text-anchor='middle' style='fill:var(--ink)'>4</text><text x='90' y='96' font-size='13' text-anchor='middle' style='fill:var(--ink)'>3</text><text x='90' y='135' font-size='13' text-anchor='middle' style='fill:var(--ink)'>2</text><text x='90' y='180' font-size='13' text-anchor='middle' style='fill:var(--ink)'>1</text><text x='225' y='106' font-size='13' text-anchor='middle' style='fill:var(--ink)'>3</text><text x='225' y='155' font-size='13' text-anchor='middle' style='fill:var(--ink)'>2</text><text x='225' y='190' font-size='13' text-anchor='middle' style='fill:var(--ink)'>1</text><text x='176' y='166' font-size='13' style='fill:var(--red);font-weight:700'>F</text><text x='272' y='56' font-size='13' style='fill:var(--red);font-weight:700'>D</text><text x='305' y='76' font-size='10' style='fill:var(--mute)'>侵蝕面</text></svg>",
      options: ["1 → 2 → 3 → D → F → 4", "D → 1 → 2 → 3 → F → 4", "4 → 3 → 2 → 1 → F → D", "1 → 2 → 3 → 4 → F → D", "1 → 2 → 3 → F → 4 → D"],
      answer: 4,
      explain: "疊置原理：1、2、3 由下往上依序沉積。F 錯移了 1～3 但沒有錯移 4，所以 F 發生在 3 之後、4 之前（中間還有侵蝕）。D 貫穿 1～4，最晚發生。順序為 1→2→3→F→4→D，選 (E)。(D) 錯在斷層若發生在 4 之後，4 也會被錯移。"
    },
    {
      type: "single", points: 2, topic: "地科｜大氣與海洋", level: "中",
      stem: "冬季某日一道冷鋒通過臺灣北部某氣象站。下表為該站當天的觀測紀錄，冷鋒最可能在哪一段時間通過該站？",
      fig: "<table><thead><tr><th>時間</th><th>08 時</th><th>11 時</th><th>14 時</th><th>17 時</th><th>20 時</th></tr></thead><tbody><tr><td>氣溫（℃）</td><td>24</td><td>25</td><td>19</td><td>17</td><td>16</td></tr><tr><td>氣壓（hPa）</td><td>1008</td><td>1006</td><td>1009</td><td>1012</td><td>1014</td></tr><tr><td>風向</td><td>西南</td><td>西南</td><td>北</td><td>東北</td><td>東北</td></tr></tbody></table>",
      options: ["08～11 時", "11～14 時", "14～17 時", "17～20 時", "資料不足，無法判斷"],
      answer: 1,
      explain: "冷鋒通過時：氣溫明顯下降、氣壓由下降轉為上升、風向由偏南轉偏北。11 時氣壓最低（1006 hPa），到 14 時氣溫驟降 6 ℃、氣壓回升、風向由西南轉北，故冷鋒在 11～14 時通過，選 (B)。"
    },
    {
      type: "single", points: 2, topic: "地科｜大氣與海洋", level: "中",
      stem: "聖嬰現象發生時，赤道太平洋的海洋與大氣會出現異常。下列哪一項最可能在聖嬰年出現？",
      options: ["赤道太平洋的東風（信風）明顯增強", "祕魯外海湧升流增強，漁獲量大增", "赤道東太平洋海面水溫異常偏高", "印尼與澳洲北部降雨明顯增加", "西太平洋的暖水向西堆積得更多"],
      answer: 2,
      explain: "聖嬰年信風減弱，西太平洋暖水向東回流，使赤道東太平洋海溫異常偏高，選 (C)。此時祕魯外海湧升流減弱、營養鹽減少，漁獲量下降；印尼、澳洲北部降雨減少，容易乾旱。(A)(B)(D)(E) 較接近反聖嬰的情形。"
    },
    {
      type: "multi", points: 2, topic: "地科｜天文與宇宙", level: "中",
      stem: "住在海邊的阿嬤說：「初一、十五前後的潮水特別大。」關於月相、潮汐與食象，下列敘述哪些正確？",
      options: ["滿月時，月球與太陽分別位於地球的兩側", "大潮約發生在新月與滿月前後", "上弦月在午夜時位於正南方天空", "潮汐主要是由地球自轉造成的", "月食只會發生在新月的時候"],
      answer: [0, 1],
      explain: "(A) 對：滿月時月球在地球背對太陽的一側。(B) 對：日、地、月大致成一直線，引潮力疊加。(C) 錯：上弦月約中午東升、傍晚位於南方天空、午夜西落。(D) 錯：潮汐主要由月球與太陽的引潮力造成。(E) 錯：月食是地球影子遮住月球，只會發生在滿月。"
    },
    {
      type: "single", points: 2, topic: "地科｜天文與宇宙", level: "中",
      stem: "天文學家測量遙遠星系的距離與退行速度，得到下圖的關係（Mpc 為百萬秒差距，是距離單位）。若另一星系距離我們 300 Mpc，且符合圖中關係，其退行速度約為多少 km/s？",
      fig: "<svg viewBox='0 0 320 200' width='320' role='img' aria-label='星系距離與退行速度成正比，100 Mpc 對應 7000 km/s，200 Mpc 對應 14000 km/s'><line x1='60' y1='160' x2='300' y2='160' style='stroke:var(--ink);stroke-width:1.5'/><line x1='60' y1='160' x2='60' y2='20' style='stroke:var(--ink);stroke-width:1.5'/><g style='stroke:var(--line);stroke-dasharray:3 3'><line x1='140' y1='160' x2='140' y2='104'/><line x1='220' y1='160' x2='220' y2='48'/><line x1='60' y1='104' x2='140' y2='104'/><line x1='60' y1='48' x2='220' y2='48'/></g><line x1='60' y1='160' x2='260' y2='20' style='stroke:var(--blue);stroke-width:2'/><circle cx='140' cy='104' r='4' style='fill:var(--blue)'/><circle cx='220' cy='48' r='4' style='fill:var(--blue)'/><g font-size='10' text-anchor='middle' style='fill:var(--ink)'><text x='60' y='174'>0</text><text x='140' y='174'>100</text><text x='220' y='174'>200</text></g><text x='298' y='190' font-size='11' text-anchor='end' style='fill:var(--mute)'>距離（Mpc）</text><g font-size='10' text-anchor='end' style='fill:var(--ink)'><text x='54' y='108'>7000</text><text x='54' y='52'>14000</text></g><text x='66' y='18' font-size='11' style='fill:var(--mute)'>退行速度（km/s）</text></svg>",
      options: ["2100", "7000", "14000", "21000", "70000"],
      answer: 3,
      explain: "斜率（哈伯常數）H₀＝7000÷100＝70 km/s/Mpc。v＝H₀d＝70×300＝21000 km/s，選 (D)。速度與距離成正比，代表宇宙正在膨脹。"
    },
    {
      type: "multi", points: 2, topic: "跨科｜探究實作與氣候永續", level: "難",
      stem: "下圖為北半球某高山測站連續兩年每月平均的大氣 CO<sub>2</sub> 濃度（ppm；圖為依實測季節型態繪製的示意圖）。下列敘述哪些正確？",
      fig: "<svg viewBox='0 0 320 210' width='320' role='img' aria-label='兩年間大氣二氧化碳濃度鋸齒狀上升，每年5月最高、9月最低'><line x1='40' y1='175' x2='300' y2='175' style='stroke:var(--ink);stroke-width:1.5'/><line x1='40' y1='175' x2='40' y2='50' style='stroke:var(--ink);stroke-width:1.5'/><g style='stroke:var(--line);stroke-dasharray:3 3'><line x1='40' y1='170' x2='300' y2='170'/><line x1='40' y1='122' x2='300' y2='122'/><line x1='40' y1='74' x2='300' y2='74'/></g><polyline points='40,134 51,124.4 62,114.8 73,102.8 84,95.6 95,105.2 106,126.8 117,150.8 128,165.2 139,160.4 150,141.2 161,122 172,105.2 183,95.6 194,86 205,74 216,66.8 227,76.4 238,98 249,122 260,136.4 271,131.6 282,112.4 293,93.2' style='fill:none;stroke:var(--red);stroke-width:2'/><g font-size='10' text-anchor='end' style='fill:var(--ink)'><text x='34' y='174'>418</text><text x='34' y='126'>422</text><text x='34' y='78'>426</text></g><g font-size='10' text-anchor='middle' style='fill:var(--ink)'><text x='40' y='188'>1月</text><text x='84' y='188'>5月</text><text x='128' y='188'>9月</text><text x='172' y='188'>1月</text><text x='216' y='188'>5月</text><text x='260' y='188'>9月</text></g><text x='46' y='44' font-size='11' style='fill:var(--mute)'>CO₂（ppm）</text><text x='106' y='203' font-size='10' text-anchor='middle' style='fill:var(--mute)'>第一年</text><text x='238' y='203' font-size='10' text-anchor='middle' style='fill:var(--mute)'>第二年</text></svg>",
      options: ["每年 CO₂ 濃度的最高值大約出現在北半球的夏末秋初（8～9 月）", "大氣 CO₂ 濃度上升，會使海水的 pH 值上升", "CO₂ 濃度逐年上升，主要與人類燃燒化石燃料有關", "每年的起伏主要與北半球植物生長季的光合作用有季節變化有關", "CO₂ 是溫室氣體，能吸收地表放出的紅外線"],
      answer: [2, 3, 4],
      explain: "(A) 錯：圖中每年最高值在 5 月前後，9 月反而是最低值（北半球夏季植物大量行光合作用吸收 CO₂）。(B) 錯：CO₂ 溶於海水形成碳酸，使 pH 下降（海洋酸化）。(C) 對。(D) 對：北半球陸地面積大，春夏光合作用旺盛使濃度下降，秋冬回升。(E) 對。"
    },
    {
      section: "第貳部分、混合題（占 56 分）",
      sectionNote: "第 37 至 56 題，共 6 個題組。選擇題（單選、多選）每題 2 分，計分方式同第壹部分；非選擇題每題 4 分，須寫出理由或計算過程，交卷後依評分原則自評。",
      passage: "p1", type: "single", points: 2, topic: "物理｜電磁現象", level: "易",
      stem: "依據表中數據，在開路情況下，電壓峰值與轉速的關係最接近下列何者？",
      options: ["成正比", "成反比", "與轉速的平方成正比", "與轉速無關", "先增加後減少"],
      answer: 0,
      explain: "轉速加倍，電壓峰值也加倍（1.2、2.4、3.6…），V/f 固定為 1.2，成正比，選 (A)。轉速越快，磁通量變化越快，感應電動勢越大。"
    },
    {
      passage: "p1", type: "multi", points: 2, topic: "物理｜電磁現象", level: "中",
      stem: "在<b>相同轉速</b>下，下列哪些做法可使開路電壓峰值增大？",
      options: ["增加線圈的匝數", "把磁鐵換成形狀相同、但未磁化的鐵塊", "改變手搖方向，讓線圈反向轉動", "增大每一匝線圈所圍的面積", "換用磁性更強的磁鐵"],
      answer: [0, 3, 4],
      explain: "感應電動勢與匝數、磁場強度、線圈面積及轉動快慢有關。(A)(D)(E) 都會增大磁通量變化率或匝數。(B) 錯：未磁化鐵塊沒有磁場，幾乎無感應電動勢。(C) 錯：反轉只改變電流方向的先後，峰值不變。"
    },
    {
      passage: "p1", type: "open", points: 4, topic: "物理｜電磁現象", level: "中",
      stem: "小安接上燈泡後，發現手搖變得比開路時費力。請從<b>電磁感應（感應電流在磁場中受力）</b>與<b>能量守恆</b>兩個角度說明原因。",
      rubric: ["2 分：指出接上燈泡形成通路，線圈產生感應電流；感應電流在磁場中受力（或產生的磁場）會阻礙線圈轉動（冷次定律）。只寫「有阻力」而未說明與感應電流有關給 1 分。", "2 分：指出燈泡發光發熱消耗電能，此能量來自手對發電機所作的功（機械能轉換為電能），因此要多出力；開路時沒有電流、不輸出電能，只需克服摩擦。只寫「能量守恆」未說明轉換對象給 1 分。", "說成「開路時沒有感應電動勢」屬概念錯誤，該要素不給分。"],
      sample: "接上燈泡後形成通路，線圈轉動產生的感應電動勢會推動感應電流；依冷次定律，感應電流受磁力作用的方向會阻礙線圈的轉動，所以手要多出力。從能量看，燈泡持續發光發熱，消耗的電能必須由手作功的機械能轉換而來；開路時雖有感應電動勢，但沒有電流、不輸出能量，手只需克服摩擦，因此比較輕鬆。"
    },
    {
      passage: "p1", type: "open", points: 4, topic: "物理｜電磁現象", level: "中",
      stem: "(a) 寫出開路電壓峰值 V（單位 V）與轉速 f（單位 圈/秒）的關係式，並寫出比例常數（含單位）。(b) 小安想讓電壓峰值達到 9.0 V，依此關係他應以多快的轉速搖動？這個推論需要什麼前提？",
      rubric: ["(a) 2 分：V＝1.2 f，比例常數 1.2 V/(圈/秒)（或 1.2 V·s）。只寫出關係式未寫單位給 1 分。", "(b) 1 分：f＝9.0÷1.2＝7.5 圈/秒。", "(b) 1 分：指出前提為線性關係在 5.0 圈/秒以上仍成立（外插），且線圈、磁鐵等裝置不變。"],
      sample: "(a) 各組 V÷f 都等於 1.2，所以 V＝1.2 f，比例常數為 1.2 V/(圈/秒)。(b) f＝9.0÷1.2＝7.5 圈/秒。前提是：實驗只測到 5.0 圈/秒，要假設在更高轉速時仍維持相同的正比關係，且線圈匝數、面積和磁鐵都不變。"
    },
    {
      passage: "p2", type: "single", points: 2, topic: "化學｜化學計量與反應", level: "中",
      stem: "加入 4.0 g CaCO<sub>3</sub> 的那一瓶，反應停止後，瓶中剩下未反應的 CaCO<sub>3</sub> 約有多少克？",
      options: ["0.4", "0.9", "1.1", "1.5", "2.5"],
      answer: 3,
      explain: "CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂。HCl＝0.0500 L×1.0 M＝0.050 mol，最多反應 0.025 mol CaCO₃＝2.5 g，產生 CO₂ 0.025 mol＝1.10 g（與表中持平值相符）。剩下 4.0−2.5＝1.5 g，選 (D)。(E) 是參與反應的量。"
    },
    {
      passage: "p2", type: "multi", points: 2, topic: "化學｜化學計量與反應", level: "難",
      stem: "根據本實驗，下列敘述哪些正確？",
      options: ["加入 2.0 g CaCO₃ 時，鹽酸為限量試劑", "50.0 mL、1.0 M 鹽酸恰好完全反應，需要 CaCO₃ 2.5 g", "若改用 50.0 mL、2.0 M 鹽酸並加入 4.0 g CaCO₃，系統質量約減少 1.76 g", "若改用等質量的塊狀 CaCO₃ 代替粉末，最終產生的 CO₂ 總質量會較少", "加入 5.0 g CaCO₃ 的那一瓶，反應停止後溶液中仍有大量 H⁺，呈強酸性"],
      answer: [1, 2],
      explain: "(A) 錯：2.0 g＝0.020 mol CaCO₃ 只需 0.040 mol HCl，鹽酸過量，CaCO₃ 是限量試劑。(B) 對：0.050 mol HCl 需 0.025 mol＝2.5 g。(C) 對：HCl 0.10 mol 可反應 5.0 g，4.0 g（0.040 mol）全部反應，CO₂＝0.040×44＝1.76 g。(D) 錯：塊狀只影響反應速率，產物總量由限量試劑決定。(E) 錯：此瓶 CaCO₃ 過量，HCl 已幾乎耗盡，不會呈強酸性。"
    },
    {
      passage: "p2", type: "open", points: 4, topic: "化學｜化學計量與反應", level: "中",
      stem: "(a) 寫出碳酸鈣與鹽酸反應的平衡化學反應式。(b) 說明為何 CaCO<sub>3</sub> 由 3.0 g 增加到 5.0 g 時，減少的質量都停在 1.10 g。",
      rubric: ["(a) 2 分：CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂（物質正確但係數錯給 1 分；可寫離子式 CaCO₃ ＋ 2H⁺ → Ca²⁺ ＋ H₂O ＋ CO₂）。", "(b) 2 分：指出鹽酸（HCl 0.050 mol）已成為限量試劑並被耗盡，最多只能生成 0.025 mol CO₂＝1.10 g，多加的 CaCO₃ 無法再反應。只寫「鹽酸用完了」而未說明與產物量的關係給 1 分。"],
      sample: "(a) CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂。(b) 鹽酸只有 0.050 mol，最多與 0.025 mol（2.5 g）CaCO₃ 反應、生成 0.025 mol CO₂，即 1.10 g。加入量超過 2.5 g 後鹽酸已耗盡成為限量試劑，多出的 CaCO₃ 無法反應，所以逸出的 CO₂ 不再增加。"
    },
    {
      passage: "p2", type: "open", points: 4, topic: "化學｜化學計量與反應", level: "中",
      stem: "實驗室有 200 mL、0.50 M 的鹽酸廢液，老師打算用碳酸鈣中和後再處理。(a) 至少需要多少克 CaCO<sub>3</sub> 才能使廢液中的 HCl 完全反應？(b) 完全反應時會產生多少克 CO<sub>2</sub>？請寫出計算過程。",
      rubric: ["(a) 2 分：HCl＝0.200×0.50＝0.10 mol，CaCO₃＝0.050 mol×100 g/mol＝5.0 g。過程正確但計算錯給 1 分；只有答案沒有過程給 1 分。", "(b) 2 分：CO₂＝0.050 mol×44 g/mol＝2.2 g。過程正確但計算錯給 1 分；只有答案沒有過程給 1 分。"],
      sample: "(a) n(HCl)＝0.200 L×0.50 M＝0.10 mol；依 CaCO₃：HCl＝1：2，需 CaCO₃ 0.050 mol，質量＝0.050×100＝5.0 g。(b) CO₂ 與 CaCO₃ 莫耳數相同＝0.050 mol，質量＝0.050×44＝2.2 g。"
    },
    {
      passage: "p3", type: "single", points: 2, topic: "生物｜細胞與能量", level: "易",
      stem: "實驗中設置己管（使用煮沸過的酵母）的主要目的為何？",
      options: ["提供更多酵母菌，加快發酵速率", "證明溫度越高，產生的氣體越多", "讓煮沸過的酵母菌在 35 ℃ 下恢復活性", "測定葡萄糖溶液的濃度", "確認氣體是由活酵母菌的代謝作用產生，而非葡萄糖溶液本身或其他因素造成"],
      answer: 4,
      explain: "己管與丙管溫度相同，差別只在酵母是否存活；己管沒有產氣，可排除氣體來自溶液本身、溫度造成的氣體膨脹等因素，證明氣體由活酵母菌代謝產生，是對照組，選 (E)。"
    },
    {
      passage: "p3", type: "multi", points: 2, topic: "生物｜細胞與能量", level: "中",
      stem: "根據實驗結果，下列敘述哪些合理？",
      options: ["由數據可以確定此酵母菌發酵的最適溫度恰為 35 ℃", "在所測試的溫度中，35 ℃ 時 20 分鐘內的產氣量最多", "酵母菌發酵時，每分子葡萄糖產生的 ATP 比有氧呼吸多", "戊管（55 ℃）產氣量很少，可能是高溫使參與發酵的酵素變性", "將收集到的氣體通入澄清石灰水，石灰水會變混濁"],
      answer: [1, 3, 4],
      explain: "(A) 錯：只測了每隔 10 ℃ 的溫度，最適溫度落在 25～45 ℃ 之間的某處，不能確定恰為 35 ℃。(B) 對：26 mL 最多。(C) 錯：發酵產生的 ATP 遠少於有氧呼吸。(D) 對。(E) 對：發酵產生 CO₂。"
    },
    {
      passage: "p3", type: "open", points: 4, topic: "生物｜細胞與能量", level: "難",
      stem: "若要更精確地找出此酵母菌發酵的最適溫度，並讓結果更可信，你會如何修改這個實驗？請提出<b>溫度設計</b>的改法與<b>提高可信度</b>的做法，並列出兩個必須維持相同的控制變因。",
      rubric: ["2 分：溫度設計——在 25～45 ℃ 之間以較小間隔（例如每 2～5 ℃）增設組別。只寫「多設幾組溫度」而未指出範圍或間隔給 1 分。", "1 分：提高可信度——每組做多次重複試驗（或多支試管）取平均。", "1 分：正確列出兩個控制變因，例如葡萄糖溶液的濃度與體積、酵母量、反應時間、試管與注射筒規格、溶液 pH。只列一個或把溫度、氣體體積列為控制變因不給分。"],
      sample: "在 25～45 ℃ 之間每隔 2.5 ℃ 設一組（25、27.5、30…45 ℃），每個溫度做 3 支試管取平均值，並保留煮沸酵母的對照組。各組需維持相同的葡萄糖溶液濃度與體積（5%、10 mL）、乾酵母量（1.0 g）及反應時間（20 分鐘）。"
    },
    {
      passage: "p4", type: "single", points: 2, topic: "生物｜演化與生態", level: "易",
      stem: "依文中描述，造礁珊瑚與共生藻之間的關係屬於下列何者？",
      options: ["互利共生", "寄生", "競爭", "捕食", "片利共生"],
      answer: 0,
      explain: "共生藻提供養分給珊瑚，珊瑚提供棲所與 CO₂、含氮物質給共生藻，雙方都得利，屬互利共生，選 (A)。"
    },
    {
      passage: "p4", type: "multi", points: 2, topic: "跨科｜探究實作與氣候永續", level: "中",
      stem: "關於海洋暖化與海洋酸化，下列敘述哪些正確？",
      options: ["CO₂ 溶於海水形成碳酸，使海水的 pH 值上升", "珊瑚白化後，共生藻提供給珊瑚的養分會增加", "海水溫度越高，CO₂ 在海水中的溶解度越大", "大氣中 CO₂ 濃度上升，會使溶入海水中的 CO₂ 增加", "珊瑚骨骼的主要成分為二氧化矽"],
      answer: [3],
      explain: "(A) 錯：碳酸使 H⁺ 增加，pH 下降。(B) 錯：白化是共生藻離開，珊瑚得到的養分減少。(C) 錯：氣體在水中的溶解度通常隨溫度升高而降低。(D) 對：大氣 CO₂ 分壓升高，溶入海水的量增加。(E) 錯：文中指出為碳酸鈣。"
    },
    {
      passage: "p4", type: "open", points: 4, topic: "生物｜演化與生態", level: "難",
      stem: "根據文中四缸的實驗結果：(a) 若要探討「水溫」對鈣化速率的影響，應比較哪兩缸（寫出一組即可）？(b) 有人認為「暖化與酸化對珊瑚的影響只是各自效果的相加」。請以數據計算說明你是否同意。",
      rubric: ["(a) 2 分：一與三（或二與四）——兩缸只有水溫不同。寫出其他組合不給分。", "(b) 2 分：計算單獨升溫降低 30（一→三）、單獨酸化降低 20（一→二），相加為 50；兩者同時存在時降低 65（一→四），大於 50，故不同意，兩者有加乘（協同）作用。結論正確但沒有數據給 1 分；數據正確但結論錯誤不給分。"],
      sample: "(a) 比較第一缸與第三缸（pH 都是 8.1，只有水溫 27 ℃ 與 31 ℃ 不同）。(b) 不同意。單獨升溫使鈣化速率由 100 降為 70，下降 30；單獨酸化降為 80，下降 20；若只是相加應下降 50（剩 50）。但兩者同時存在時降為 35，下降 65，比相加更多，表示暖化與酸化同時發生時有加乘的負面影響。"
    },
    {
      passage: "p5", type: "single", points: 2, topic: "地科｜大氣與海洋", level: "難",
      stem: "颱風中心位於 T1 時，臺灣北部已受到颱風外圍環流影響。若不考慮地形的影響，臺北最可能吹什麼風向的風？（北半球颱風環流為逆時針旋轉並略向中心吹入）",
      options: ["東北風", "東南風", "西南風", "西北風", "南風"],
      answer: 0,
      explain: "臺北位於 T1 的西北方（偏北）。北半球颱風逆時針旋轉，在中心西北側的氣流由東北往西南方向吹，加上向中心內流的分量，臺北吹東北風（偏北風），選 (A)。"
    },
    {
      passage: "p5", type: "multi", points: 2, topic: "地科｜大氣與海洋", level: "中",
      stem: "關於颱風，下列敘述哪些正確？",
      options: ["颱風眼內通常是風雨最強的區域", "颱風登陸後，強度通常會增強", "颱風是一種熱帶性低氣壓，中心附近氣壓最低", "颱風的能量主要來自冷、暖空氣交會", "同一颱風中，等壓線越密集的地方，風速通常越大"],
      answer: [2, 4],
      explain: "(A) 錯：颱風眼內風小、天氣較好，風雨最強在眼牆附近。(B) 錯：登陸後水氣供應減少、地面摩擦大，強度通常減弱。(C) 對。(D) 錯：颱風能量主要來自暖海面水氣凝結釋放的潛熱；靠冷、暖空氣交會發展的是溫帶氣旋。(E) 對：氣壓梯度大，風速大。"
    },
    {
      passage: "p5", type: "open", points: 4, topic: "地科｜大氣與海洋", level: "難",
      stem: "一天後颱風中心移到 T2（臺灣東北方海面）。(a) 此時臺灣地區大致吹什麼風向的風？(b) 臺中與花蓮相比，哪一地的降雨可能較多？請說明理由。",
      rubric: ["(a) 2 分：西北風（或偏西風、西北西風）。寫「北風」給 1 分。", "(b) 2 分：臺中；理由要指出西北風把海上的水氣吹向臺灣西半部，臺中位於迎風面，氣流受中央山脈抬升冷卻凝結降雨；花蓮在背風面。只答臺中無理由給 0 分；理由只寫「迎風面」未說明風向與地形抬升給 1 分。"],
      sample: "(a) 臺灣位於 T2 的西南方，颱風逆時針旋轉，在中心西南側的氣流由西北吹向東南，所以臺灣吹西北風（偏西風）。(b) 臺中降雨較多。西北風從臺灣海峽帶來水氣，吹向臺灣西半部，臺中位於迎風面，空氣沿中央山脈西側被迫抬升、冷卻凝結成雲致雨；花蓮在山脈東側的背風面，空氣下沉，降雨較少。"
    },
    {
      passage: "p6", type: "single", points: 2, topic: "地科｜固體地球", level: "中",
      stem: "根據文中資料，A 站與震央的距離約為多少 km？",
      options: ["30", "60", "90", "120", "180"],
      answer: 1,
      explain: "設距離 d：d/3.0 − d/6.0＝10，d/6.0＝10，d＝60 km，選 (B)。（通式 d＝Δt×v<sub>P</sub>v<sub>S</sub>/(v<sub>P</sub>−v<sub>S</sub>)＝10×18/3＝60）"
    },
    {
      passage: "p6", type: "single", points: 2, topic: "地科｜固體地球", level: "難",
      stem: "甲～戊五個候選位置中，何者最可能是本次地震的震央？",
      options: ["甲", "乙", "丙", "丁", "戊"],
      answer: 2,
      explain: "由 d＝6.0×Δt：A、B、C 距震央分別為 60、90、120 km。丙 (0, 0) 到 A 的距離＝√(36²＋48²)＝60、到 B＝90、到 C＝√(72²＋96²)＝120，三者都符合，選 (C)。其他點如甲到 A＝√(4²＋28²)≈28 km，不符。"
    },
    {
      passage: "p6", type: "open", points: 4, topic: "地科｜固體地球", level: "中",
      stem: "(a) 為什麼至少需要三個測站的資料，才能在平面上定出唯一的震央？(b) 若這次地震的規模為 6.0，另一次地震規模為 7.0，後者釋放的能量約為前者的幾倍？",
      rubric: ["(a) 2 分：一個測站只能得到距離，震央可能在以測站為圓心、該距離為半徑的圓上任一點；兩個圓一般有兩個交點，需要第三個圓才能決定唯一交點。只寫「三圓交於一點」未說明一、兩個測站不足之處給 1 分。", "(b) 2 分：約 32 倍（10<sup>1.5</sup>＝√1000 ≈ 31.6，答 30～32 倍或 10<sup>1.5</sup> 倍皆可）。答 10 倍、1000 倍不給分。"],
      sample: "(a) 由 S−P 時差只能算出測站到震央的距離，不知道方向，所以震央在以測站為圓心的圓周上。兩個測站的圓通常交於兩點，無法判斷是哪一點；加入第三個測站的圓，三圓共同交於一點，才能定出唯一的震央。(b) 規模每增加 1，能量約增加 32 倍，所以規模 7.0 約為 6.0 的 32 倍。"
    }
  ]
};
