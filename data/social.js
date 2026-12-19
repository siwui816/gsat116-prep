(window.SUBJECTS = window.SUBJECTS || {}).social = {
  id: "social",
  name: "社會",
  minutes: 110,
  format: "第壹部分單選 38 題（76 分）；第貳部分混合題 10 個題組（單選 16 題 32 分＋非選 11 題 36 分），滿分 144",
  scope: "108 課綱部定必修：歷史、地理、公民與社會（含跨科整合題）",

  formatTable: "<table><thead><tr><th>年度</th><th>第壹部分單選</th><th>第貳部分單選</th><th>第貳部分非選</th><th>全卷題數</th><th>總分</th></tr></thead><tbody><tr><td>111</td><td>46 題・92 分</td><td>11 題・22 分</td><td>10 題・30 分（每題 3 分）</td><td>67</td><td>144</td></tr><tr><td>112</td><td>45 題・90 分</td><td>11 題・22 分</td><td>10 題・32 分（4 分×2、3 分×8）</td><td>66</td><td>144</td></tr><tr><td>113</td><td>35 題・70 分</td><td>19 題・38 分</td><td>10 題・36 分（3 分×4、4 分×6）</td><td>64</td><td>144</td></tr><tr><td>114</td><td>42 題・84 分</td><td>12 題・24 分</td><td>10 題・36 分（3 分×5、4 分×4、5 分×1）</td><td>64</td><td>144</td></tr><tr><td>115</td><td>38 題・76 分</td><td>16 題・32 分</td><td>11 題・36 分（3 分×8、4 分×3）</td><td>65</td><td>144</td></tr></tbody></table>",

  scoring: [
    "全卷只有單選題，沒有多選題；每題 4 個選項，每題 2 分。答錯、未作答或劃記多於一個選項，該題 0 分，<b>不倒扣</b>。",
    "第貳部分是混合題：同一題組裡有單選題和非選擇題，非選擇題配分標在題末（本卷 3 分 8 題、4 分 3 題，共 36 分）。",
    "非選擇題依「等級」給分：寫出指定的要件、用詞精準、沒有錯誤訊息才拿滿分；只寫對一部分或夾帶錯誤給部分分數；都沒寫到 0 分。",
    "非選擇題常見形式：勾選一個選項並說明理由、填表、限字簡答（如 25 字內）、在圖上標示。超過字數或寫在作答區外可能不計分。",
    "本站非選擇題交卷後請對照評分原則自評，系統再換算級分。"
  ],

  scale: [
    {g:15, min:109.22}, {g:14, min:101.42}, {g:13, min:93.62}, {g:12, min:85.81}, {g:11, min:78.01},
    {g:10, min:70.21}, {g:9, min:62.41}, {g:8, min:54.61}, {g:7, min:46.81}, {g:6, min:39.01},
    {g:5, min:31.21}, {g:4, min:23.40}, {g:3, min:15.60}, {g:2, min:7.80}, {g:1, min:0}
  ],
  scaleNote: "依 115 學年度大考中心社會考科原得總分與級分對照表（級距 7.80133，原始分數要高於表列數字才到該級分）；每年依考生表現重算，僅供參考",

  trends: [
    { title: "非選擇題份量變重", body: "第壹部分單選從 111 年 46 題（92 分）降到 115 年 38 題（76 分）；非選總分從 30 分升到 36 分，115 年有 11 題非選。只會選、不會寫的同學，差距會被放大。" },
    { title: "跨科題組越來越多", body: "大考中心考試說明把「跨科整合」列入測驗目標；115 年教師統計歷史合科題組 8 題、地理合科 7 題，比 114 年多。常見組合是史料配地理環境、人口統計配公民政策。" },
    { title: "時事是外衣，課本概念是骨架", body: "115 年出現南亞堰塞湖、台積電熊本設廠、勞保基金；114 年有日美聯合軍演、敘利亞政府垮台。題目會先講新聞，最後問的仍是地形災害、產業區位、社會保險這些課本概念。" },
    { title: "圖表與長題幹是常態", body: "115 年地理有暈渲圖配等高線、四張圖疊圖分析；公民常用大篇幅題組鋪陳事件。110 分鐘要讀完 65 題，先看問句再回頭找資料，比從頭讀到尾省時間。" },
    { title: "非選看「要件」不看字數", body: "115 年評分原則以等級給分：精準寫出兩個要件且無錯誤才給滿分，寫一個或用詞不精準只拿部分分數。限字題（10 字、25 字內）越來越常見，練習用關鍵詞作答。" }
  ],

  blueprint: [
    { topic: "台灣史", count: 8 },
    { topic: "東亞史", count: 7 },
    { topic: "世界史", count: 6 },
    { topic: "地理技能與GIS", count: 6 },
    { topic: "自然地理", count: 7 },
    { topic: "人文地理", count: 5 },
    { topic: "區域地理", count: 3 },
    { topic: "政治", count: 6 },
    { topic: "法律", count: 7 },
    { topic: "經濟", count: 7 },
    { topic: "社會文化", count: 3 }
  ],

  sources: [
    { title: "大考中心 歷屆試題（115 學測社會試卷、答案、非選擇題評分原則）", url: "https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634" },
    { title: "大考中心 115 學測社會試卷", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054534130270752519/05-115%e5%ad%b8%e6%b8%ac%e7%a4%be%e6%9c%83%e8%a9%a6%e5%8d%b7.pdf" },
    { title: "大考中心 115 學測社會考科非選擇題參考答案與評分原則", url: "https://www.ceec.edu.tw/files/file_pool/1/0q054335965162309932/115%e5%ad%b8%e6%b8%ac%e7%a4%be%e6%9c%83%e8%80%83%e7%a7%91%e9%9d%9e%e9%81%b8%e6%93%87%e9%a1%8c%e5%8f%83%e8%80%83%e7%ad%94%e6%a1%88%e8%88%87%e8%a9%95%e5%88%86%e5%8e%9f%e5%89%87.pdf" },
    { title: "大考中心 115 原得總分與級分對照表", url: "https://www.ceec.edu.tw/files/file_pool/1/0Q110276782066834903/21_%E5%8E%9F%E5%BE%97%E7%B8%BD%E5%88%86%E8%88%87%E7%B4%9A%E5%88%86%E5%B0%8D%E7%85%A7%E8%A1%A8115.xls" },
    { title: "大考中心選才電子報：111 學年度起適用之考試說明－社會考科", url: "https://www.ceec.edu.tw/xcepaper/cont?xsmsid=0J066588036013658199&qperoid=0J253359386566821653&sid=0J280491027188571938" },
    { title: "大考中心 116 學年度考試簡章", url: "https://www.ceec.edu.tw/files/file_pool/1/0q215601929252011195/116%e5%ad%b8%e5%b9%b4%e5%ba%a6%e7%b0%a1%e7%ab%a0.pdf" },
    { title: "1111 人力銀行：115 學測社會科解析（合科題組、時事入題）", url: "https://www.1111.com.tw/news/jobns/164167" },
    { title: "1111 人力銀行：114 學測社會科解析", url: "https://www.1111.com.tw/news/jobns/159398" },
    { title: "中央社：111 學測社會合科題多", url: "https://www.cna.com.tw/news/ahel/202201230170.aspx" }
  ],

  notes: [
    {
      topic: "台灣史一：政權輪替與清領前後期",
      hook: "17 世紀的台灣像熱門店面，招牌換得比手搖飲菜單還快。",
      fig: "<svg viewBox='0 0 340 150' width='340' role='img' aria-label='台灣政權時間軸，色塊長度依年代比例'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>台灣政權時間軸（長度依年代比例）</text><rect x='39.5' y='44' width='12' height='16' style='fill:var(--bluesoft);stroke:var(--blue);stroke-dasharray:3 2'/><text x='56' y='56' font-size='11' style='fill:var(--blue)'>西班牙（北部 1626–1642）</text><rect x='38' y='68' width='28.5' height='24' style='fill:var(--bluesoft);stroke:var(--ink)'/><text x='52' y='84' font-size='11' text-anchor='middle' style='fill:var(--ink)'>荷</text><rect x='66.5' y='68' width='15.75' height='24' style='fill:var(--greensoft);stroke:var(--ink)'/><text x='74.4' y='84' font-size='11' text-anchor='middle' style='fill:var(--ink)'>鄭</text><rect x='82.25' y='68' width='159' height='24' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='162' y='84' font-size='12' text-anchor='middle' style='fill:var(--ink)'>清領 212 年</text><rect x='241.25' y='68' width='37.5' height='24' style='fill:var(--redsoft);stroke:var(--ink)'/><text x='260' y='84' font-size='11' text-anchor='middle' style='fill:var(--ink)'>日治</text><rect x='278.75' y='68' width='41.25' height='24' style='fill:var(--purplesoft);stroke:var(--ink)'/><text x='299' y='84' font-size='11' text-anchor='middle' style='fill:var(--ink)'>戰後</text><line x1='20' y1='100' x2='320' y2='100' style='stroke:var(--ink)'/><g font-size='10' text-anchor='middle' style='fill:var(--mute)'><text x='38' y='114'>1624</text><text x='66' y='128'>1662</text><text x='86' y='114'>1683</text><text x='241' y='114'>1895</text><text x='279' y='128'>1945</text></g><text x='10' y='146' font-size='11' style='fill:var(--mute)'>清領以 1874 牡丹社事件為界：前期消極、後期積極</text></svg>",
      figcap: "清朝簽了最長的租約，前面幾位房客都是短租。",
      points: [
        "<b>荷蘭（1624–1662）</b>：據大員，轉口貿易（鹿皮、砂糖、生絲）；傳教士以羅馬字拼寫西拉雅語，後來用於契約，稱<b>新港文書</b>。",
        "<b>西班牙（1626–1642）</b>：據雞籠、淡水，1642 被荷蘭逐出。",
        "<b>鄭氏（1662–1683）</b>：屯田、設學校與科舉，延續海上貿易。",
        "<b>清領前期</b>：防台為主，渡台限制、劃界封山；<b>牡丹社事件（1874）後</b>轉積極：開山撫番、1875 設臺北府、1885 建省。"
      ],
      mnemonic: "荷西搶港口，鄭氏忙屯田，清朝先防後建",
      trap: "新港文書是「羅馬字書寫原住民語」，不是漢字，也不是日治時期的產物。",
      joke: "清朝前期治台像你放寒假的作業簿，被日本敲門（牡丹社事件）才開始熬夜趕工。"
    },
    {
      topic: "台灣史二：開港通商與茶糖樟腦",
      hook: "1860 年後台灣接上世界市場，北部靠一杯茶翻身，南部繼續甜。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='開港後四個港口與主要出口品示意圖'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>開港四口與出口品（示意）</text><polygon points='200,26 216,34 222,62 220,110 206,160 190,190 178,176 165,132 160,92 170,52 185,30' style='fill:var(--greensoft);stroke:var(--ink)'/><g style='fill:var(--red)'><circle cx='214' cy='32' r='4'/><circle cx='183' cy='34' r='4'/><circle cx='166' cy='140' r='4'/><circle cx='172' cy='162' r='4'/></g><g font-size='11' style='fill:var(--ink)'><text x='222' y='30'>雞籠</text><text x='174' y='36' text-anchor='end'>淡水</text><text x='158' y='142' text-anchor='end'>安平</text><text x='164' y='166' text-anchor='end'>打狗</text></g><rect x='232' y='52' width='100' height='44' rx='6' style='fill:var(--bluesoft);stroke:var(--blue)'/><text x='282' y='70' font-size='12' text-anchor='middle' style='fill:var(--ink)'>北：茶、樟腦</text><text x='282' y='88' font-size='11' text-anchor='middle' style='fill:var(--ink)'>經濟重心北移</text><rect x='12' y='100' width='100' height='44' rx='6' style='fill:var(--yellowsoft);stroke:var(--yellow)'/><text x='62' y='118' font-size='12' text-anchor='middle' style='fill:var(--ink)'>南：糖</text><text x='62' y='136' font-size='11' text-anchor='middle' style='fill:var(--ink)'>銷華北、日本</text></svg>",
      figcap: "茶從淡水出海、糖從打狗出海；錢往北流，臺北也跟著升官。",
      points: [
        "天津條約、北京條約後，<b>淡水、雞籠、安平、打狗</b>陸續開港（1860 年代）。",
        "<b>茶</b>：北部丘陵種植，在大稻埕精製，經淡水出口，主銷美國。<b>樟腦</b>：19 世紀末西方賽璐珞、無煙火藥需求大增。<b>糖</b>：南部為主，銷華北、日本。",
        "影響：北部經濟崛起 → 政治重心北移（1875 設臺北府，建省後巡撫駐臺北）；洋行與買辦活躍；長老教會在南北傳教、辦學、行醫。"
      ],
      mnemonic: "北茶樟，南甜糖，錢北移，官跟上",
      trap: "問「開港後經濟重心」答北移；問「糖的主要出口港」答南部打狗、安平，不要被北移帶走。",
      joke: "一杯烏龍茶賣到紐約，臺北就升格成府城，這是史上最成功的團購。"
    },
    {
      topic: "台灣史三：日治三階段與戰後民主化",
      hook: "日治 50 年是三季影集，戰後民主化是四級階梯，順序錯一格就摔。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='日治三階段與戰後民主化階梯'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>日治三階段（長度依年代比例）</text><rect x='20' y='26' width='116' height='22' style='fill:var(--redsoft);stroke:var(--ink)'/><text x='78' y='41' font-size='11' text-anchor='middle' style='fill:var(--ink)'>前期 1895–1915</text><rect x='136' y='26' width='128' height='22' style='fill:var(--bluesoft);stroke:var(--ink)'/><text x='200' y='41' font-size='11' text-anchor='middle' style='fill:var(--ink)'>同化 1915–1937</text><rect x='264' y='26' width='46' height='22' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='287' y='41' font-size='10' text-anchor='middle' style='fill:var(--ink)'>皇民化</text><text x='10' y='78' font-size='13' font-weight='700' style='fill:var(--ink)'>戰後民主化四級階梯</text><rect x='20' y='168' width='72' height='22' style='fill:var(--greensoft);stroke:var(--ink)'/><rect x='96' y='146' width='72' height='44' style='fill:var(--greensoft);stroke:var(--ink)'/><rect x='172' y='124' width='72' height='66' style='fill:var(--greensoft);stroke:var(--ink)'/><rect x='248' y='102' width='72' height='88' style='fill:var(--greensoft);stroke:var(--ink)'/><g font-size='11' text-anchor='middle' style='fill:var(--ink)'><text x='56' y='162'>1987 解嚴</text><text x='132' y='140'>1991 終止</text><text x='132' y='184'>動員戡亂</text><text x='208' y='118'>1992 立委</text><text x='208' y='184'>全面改選</text><text x='284' y='96'>1996</text><text x='284' y='184'>總統直選</text></g></svg>",
      figcap: "國會先改選、總統後直選；爬樓梯不能跳著爬。",
      points: [
        "<b>前期（1895–1915）</b>：武力鎮壓；後藤新平推土地調查、戶口調查、專賣，目標<b>財政獨立</b>。",
        "<b>同化（1915–1937）</b>：內地延長主義；臺灣文化協會、臺灣議會設置請願運動；嘉南大圳（1930 完工）。",
        "<b>皇民化（1937–1945）</b>：國語家庭、改姓名、志願兵；工業轉向軍需。",
        "<b>戰後</b>：1949 戒嚴；土地改革（三七五減租→公地放領→1953 耕者有其田）；1966 高雄加工出口區；1987 解嚴→1991 終止動員戡亂→1992 立委全面改選→1996 總統直選。"
      ],
      mnemonic: "先打後調查，中期辦請願，戰時改姓名；解嚴、終戡、國會、總統",
      trap: "「改日式姓名、國語家庭」一定是 1937 年後；「請願、文化協會」是 1920 年代。",
      joke: "後藤新平像最嚴格的班長，先把座號、座位、零用錢全部登記，班費自然就收得到。"
    },
    {
      topic: "東亞史一：東亞文化圈、朝貢與海禁",
      hook: "古代東亞的國際關係像班級群組：群主是中國，大家輪流來打卡（朝貢）。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='東亞文化圈示意圖'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>東亞文化圈四要素（唐代成形）</text><circle cx='170' cy='105' r='50' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='170' y='98' font-size='13' font-weight='700' text-anchor='middle' style='fill:var(--ink)'>中國</text><text x='170' y='116' font-size='11' text-anchor='middle' style='fill:var(--ink)'>漢字・儒學</text><text x='170' y='131' font-size='11' text-anchor='middle' style='fill:var(--ink)'>律令・佛教</text><g style='fill:var(--bluesoft);stroke:var(--blue)'><rect x='240' y='40' width='80' height='30' rx='6'/><rect x='250' y='130' width='80' height='30' rx='6'/><rect x='20' y='140' width='80' height='30' rx='6'/></g><g font-size='12' text-anchor='middle' style='fill:var(--ink)'><text x='280' y='60'>朝鮮</text><text x='290' y='150'>日本</text><text x='60' y='160'>越南</text></g><g style='stroke:var(--mute);stroke-dasharray:4 3'><line x1='212' y1='80' x2='240' y2='60'/><line x1='218' y1='118' x2='250' y2='142'/><line x1='126' y1='128' x2='100' y2='150'/></g><text x='20' y='50' font-size='11' style='fill:var(--mute)'>例：日本大化革新、</text><text x='20' y='65' font-size='11' style='fill:var(--mute)'>遣唐使、平城京仿長安</text></svg>",
      figcap: "漢字、儒學、律令、佛教：四樣東西一起打包外送。",
      points: [
        "<b>唐代</b>：東亞文化圈成形；日本大化革新（645）仿唐制，遣唐使帶回典章制度。",
        "<b>宋元</b>：海外貿易興盛，廣州、泉州、明州設市舶司；帆船冬季乘東北季風南下、夏季乘西南季風北返。",
        "<b>明</b>：海禁＋朝貢貿易；隆慶年間開放漳州月港，准民間出海，但仍禁往日本。<b>清</b>：1757 起西洋商船限廣州一口通商。",
        "朝貢體系的本質：政治上承認中國皇帝地位，換取冊封與貿易機會。"
      ],
      mnemonic: "唐打包文化，宋元乘風賺，明先關後開，清只開廣州",
      trap: "隆慶開關是「有限度」開放：民間可出海，但日本仍是禁區，選項寫「完全廢除海禁」就錯。",
      joke: "季風就是古代的航班時刻表，錯過東北季風，只能在港口再等一年。"
    },
    {
      topic: "東亞史二：中國近代改革與明治維新",
      hook: "清末改革是一路升級裝備：先買武器，再改制度，最後連腦袋都要換。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='中國近代改革階梯與日本對照'><defs><marker id='sA' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0,0 L10,5 L0,10 z' style='fill:var(--ink)'/></marker></defs><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>中國近代改革：越改越深</text><rect x='10' y='140' width='76' height='44' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='48' y='158' font-size='11' text-anchor='middle' style='fill:var(--ink)'>自強運動</text><text x='48' y='175' font-size='11' text-anchor='middle' style='fill:var(--ink)'>器物</text><rect x='92' y='110' width='76' height='44' style='fill:var(--greensoft);stroke:var(--ink)'/><text x='130' y='128' font-size='11' text-anchor='middle' style='fill:var(--ink)'>戊戌・新政</text><text x='130' y='145' font-size='11' text-anchor='middle' style='fill:var(--ink)'>制度（立憲）</text><rect x='174' y='80' width='76' height='44' style='fill:var(--redsoft);stroke:var(--ink)'/><text x='212' y='98' font-size='11' text-anchor='middle' style='fill:var(--ink)'>辛亥革命</text><text x='212' y='115' font-size='11' text-anchor='middle' style='fill:var(--ink)'>推翻帝制</text><rect x='256' y='50' width='76' height='44' style='fill:var(--purplesoft);stroke:var(--ink)'/><text x='294' y='68' font-size='11' text-anchor='middle' style='fill:var(--ink)'>新文化・五四</text><text x='294' y='85' font-size='11' text-anchor='middle' style='fill:var(--ink)'>思想</text><text x='10' y='32' font-size='11' style='fill:var(--blue)'>日本明治維新（1868–）：器物、制度、教育同時改，</text><text x='10' y='46' font-size='11' style='fill:var(--blue)'>1889 頒布憲法，甲午（1894）、日俄（1904）連勝</text><g style='stroke:var(--ink)'><line x1='48' y1='140' x2='90' y2='126' marker-end='url(#sA)'/><line x1='130' y1='110' x2='172' y2='96' marker-end='url(#sA)'/><line x1='212' y1='80' x2='254' y2='66' marker-end='url(#sA)'/></g></svg>",
      figcap: "一階一階往上改；日本則是一次升級整套系統。",
      points: [
        "<b>自強運動（1860s–1894）</b>：「師夷長技」，設兵工廠、船政局、派留學生，不改政治制度；甲午戰敗宣告侷限。",
        "張之洞《勸學篇》（1898）主張「舊學為體，新學為用」，即一般所說的<b>中體西用</b>。",
        "<b>戊戌變法（1898）</b>百日而終；<b>清末新政</b>廢科舉（1905）、<b>預備立憲</b>（1908《欽定憲法大綱》仿明治憲法，保留君主大權）。",
        "<b>明治維新</b>：五條御誓文（1868）、廢藩置縣、徵兵、學制、1889《大日本帝國憲法》。"
      ],
      mnemonic: "器物 → 制度 → 革命 → 思想",
      trap: "有「憲法、廢藩置縣、徵兵」的是日本；只有「船堅砲利、兵工廠」沒有政治改革的是自強運動。",
      joke: "自強運動像只買電競鍵盤不練技術，明治維新是連作息都改，比賽結果大家都知道。"
    },
    {
      topic: "世界史一：革命時代與近代憲政",
      hook: "17–18 世紀的歐美在做同一件事：把國王從「老闆」改成「員工」。",
      fig: "<svg viewBox='0 0 340 204' width='340' role='img' aria-label='啟蒙思想與三場革命'><defs><marker id='sB' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0,0 L10,5 L0,10 z' style='fill:var(--ink)'/></marker></defs><rect x='70' y='10' width='200' height='40' rx='6' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='170' y='27' font-size='12' font-weight='700' text-anchor='middle' style='fill:var(--ink)'>啟蒙思想</text><text x='170' y='43' font-size='11' text-anchor='middle' style='fill:var(--ink)'>洛克・孟德斯鳩・盧梭</text><g style='stroke:var(--ink)'><line x1='60' y1='98' x2='128' y2='53' marker-end='url(#sB)'/><line x1='170' y1='50' x2='170' y2='96' marker-end='url(#sB)'/><line x1='210' y1='50' x2='280' y2='96' marker-end='url(#sB)'/></g><g style='stroke:var(--ink)'><rect x='10' y='100' width='100' height='80' rx='6' style='fill:var(--bluesoft)'/><rect x='120' y='100' width='100' height='80' rx='6' style='fill:var(--greensoft)'/><rect x='230' y='100' width='100' height='80' rx='6' style='fill:var(--redsoft)'/></g><g font-size='11' text-anchor='middle' style='fill:var(--ink)'><text x='60' y='120' font-weight='700'>英 1688</text><text x='60' y='138'>光榮革命</text><text x='60' y='156'>權利法案</text><text x='60' y='172'>君主立憲</text><text x='170' y='120' font-weight='700'>美 1776</text><text x='170' y='138'>獨立宣言</text><text x='170' y='156'>1787 憲法</text><text x='170' y='172'>三權分立</text><text x='280' y='120' font-weight='700'>法 1789</text><text x='280' y='138'>人權宣言</text><text x='280' y='156'>主權在民</text><text x='280' y='172'>天賦人權</text></g><text x='170' y='199' font-size='11' text-anchor='middle' style='fill:var(--mute)'>光榮革命在前，啟蒙思想再影響美、法</text></svg>",
      figcap: "箭頭是先後順序：英國革命在先，啟蒙思想接著影響美國和法國。",
      points: [
        "<b>英國</b>：1688 光榮革命、1689《權利法案》，國會權力高於國王，奠定君主立憲。",
        "<b>美國</b>：1776《獨立宣言》（天賦人權、人民有權推翻暴政）；1787 憲法採三權分立與聯邦制。",
        "<b>法國</b>：1789 三級會議中的第三等級另組國民議會，攻占巴士底獄，發表《人權宣言》：人生而自由、權利平等，主權在國民。",
        "思想對照：洛克（自然權利）、孟德斯鳩（三權分立）、盧梭（社會契約、主權在民）。"
      ],
      mnemonic: "英國管國王，美國拆三權，法國喊人權",
      trap: "「三權分立」最早寫進成文憲法的是美國 1787 憲法，不是英國（英國沒有成文憲法典）。",
      joke: "國王本來說「朕即國家」，三場革命後變成「朕是公務員」，還要打卡。"
    },
    {
      topic: "世界史二：工業革命、帝國主義到冷戰",
      hook: "蒸汽機一響，世界從「看天吃飯」變成「看時鐘上班」。",
      fig: "<svg viewBox='0 0 340 170' width='340' role='img' aria-label='1750 到 1991 年世界史時間軸'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>1750–1991（長度依年代比例）</text><line x1='20' y1='110' x2='320' y2='110' style='stroke:var(--ink)'/><rect x='32' y='70' width='132' height='22' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='98' y='85' font-size='11' text-anchor='middle' style='fill:var(--ink)'>工業革命（英國起）</text><rect x='164' y='70' width='53' height='22' style='fill:var(--purplesoft);stroke:var(--ink)'/><text x='190' y='85' font-size='10' text-anchor='middle' style='fill:var(--ink)'>帝國主義</text><rect x='217' y='44' width='5' height='22' style='fill:var(--red)'/><text x='214' y='40' font-size='10' text-anchor='end' style='fill:var(--red)'>一戰</text><rect x='247' y='44' width='7' height='22' style='fill:var(--red)'/><text x='250' y='40' font-size='10' text-anchor='middle' style='fill:var(--red)'>二戰</text><rect x='256' y='70' width='53' height='22' style='fill:var(--bluesoft);stroke:var(--ink)'/><text x='282' y='85' font-size='10' text-anchor='middle' style='fill:var(--ink)'>冷戰</text><g font-size='10' text-anchor='middle' style='fill:var(--mute)'><text x='32' y='126'>1760</text><text x='141' y='140'>1851</text><text x='164' y='126'>1870</text><text x='217' y='140'>1914</text><text x='256' y='126'>1947</text><text x='309' y='140'>1991</text></g><line x1='141' y1='110' x2='141' y2='130' style='stroke:var(--mute)'/><text x='10' y='162' font-size='11' style='fill:var(--mute)'>1851：英格蘭與威爾斯城鎮人口首度超過鄉村</text></svg>",
      figcap: "工業革命最長，兩次大戰是兩條細紅線，冷戰拖了四十多年。",
      points: [
        "<b>工業革命</b>：18 世紀後期英國紡織業先機械化，蒸汽機普及；工廠集中於煤田、港口，人口湧入城市，衍生童工、長工時、貧民窟。",
        "回應：工廠法限制童工工時、工會與勞工運動、社會主義思潮、選舉權逐步擴大。",
        "<b>帝國主義</b>（約 1870–1914）：為原料、市場、投資地搶殖民地；1884–85 柏林會議後瓜分非洲。",
        "<b>冷戰</b>：1947 杜魯門主義、1948 起馬歇爾計畫（復興西歐、圍堵共產）；北約 vs 華沙公約；1991 蘇聯解體。"
      ],
      mnemonic: "機器吸人口，工廠法救童工，列強搶地盤，美蘇比冷臉",
      trap: "馬歇爾計畫是「經濟援助」，杜魯門主義是對希臘、土耳其的「軍經援助宣示」，兩者都為圍堵，但性質不同。",
      joke: "冷戰就是兩位同學不打架，但各自拉小團體、比誰的科展大（太空競賽），比了四十年。"
    },
    {
      topic: "地理技能：等高線、比例尺與坡度",
      hook: "等高線越擠越陡，跟考前一週的行事曆一樣。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='等高線疏密與坡度計算'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>密陡疏緩・坡度＝高差÷水平距離</text><g style='fill:none;stroke:var(--green)'><ellipse cx='90' cy='105' rx='70' ry='60'/><ellipse cx='80' cy='105' rx='50' ry='44'/><ellipse cx='72' cy='105' rx='32' ry='30'/><ellipse cx='66' cy='105' rx='16' ry='16'/></g><text x='66' y='109' font-size='10' text-anchor='middle' style='fill:var(--ink)'>山頂</text><text x='20' y='182' font-size='11' style='fill:var(--mute)'>西側線密＝陡；東側線疏＝緩</text><polygon points='190,160 320,160 320,110' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='255' y='176' font-size='11' text-anchor='middle' style='fill:var(--ink)'>水平 1000 m（圖上 4 cm）</text><text x='315' y='152' font-size='11' text-anchor='end' style='fill:var(--ink)'>100 m</text><text x='200' y='100' font-size='12' style='fill:var(--red)'>坡度 100÷1000＝10%</text><text x='200' y='60' font-size='11' style='fill:var(--ink)'>1:25,000：1 cm＝250 m</text><text x='200' y='78' font-size='11' style='fill:var(--ink)'>首曲線間距 10 m</text></svg>",
      figcap: "先用比例尺把圖上距離換成真實距離，再用高差除以它，就是坡度。",
      points: [
        "比例尺 1:25,000 → 圖上 1 cm＝實際 250 m；分母越小，比例尺越大、內容越詳細。",
        "臺灣常用經建版地形圖 1:25,000 首曲線間距 10 m、計曲線 50 m。",
        "坡度（%）＝高差 ÷ 水平距離 × 100；坡度角用 tan 換算。",
        "V 字尖端指向高處＝河谷；指向低處＝山脊。"
      ],
      mnemonic: "密陡疏緩，V 尖朝上是河谷",
      trap: "單位要統一：圖上公分換成公尺再除；10% 坡度不是 10°。",
      joke: "比例尺分母很大的地圖叫小比例尺，這是地理老師最愛的文字遊戲，請原諒我們。"
    },
    {
      topic: "地理技能：GIS 三招（環域、疊圖、網格與向量）",
      hook: "GIS 就是把地圖做成千層蛋糕，一層一層切，想吃哪塊就篩哪塊。",
      fig: "<svg viewBox='0 0 340 180' width='340' role='img' aria-label='環域分析、疊圖分析、網格與向量資料示意'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>GIS 三招</text><circle cx='60' cy='90' r='40' style='fill:var(--bluesoft);stroke:var(--blue);stroke-dasharray:4 3'/><circle cx='60' cy='90' r='4' style='fill:var(--red)'/><text x='60' y='150' font-size='12' text-anchor='middle' style='fill:var(--ink)'>環域：畫距離圈</text><g style='stroke:var(--ink)'><polygon points='130,60 200,60 220,80 150,80' style='fill:var(--greensoft)'/><polygon points='130,90 200,90 220,110 150,110' style='fill:var(--yellowsoft)'/><polygon points='130,120 200,120 220,140 150,140' style='fill:var(--redsoft)'/></g><text x='175' y='162' font-size='12' text-anchor='middle' style='fill:var(--ink)'>疊圖：條件交集</text><g style='fill:var(--purplesoft);stroke:var(--ink)'><rect x='250' y='50' width='20' height='20'/><rect x='270' y='50' width='20' height='20'/><rect x='250' y='70' width='20' height='20'/><rect x='270' y='70' width='20' height='20' style='fill:var(--purple)'/></g><polyline points='250,130 270,110 300,124 325,100' style='fill:none;stroke:var(--blue);stroke-width:2'/><text x='296' y='74' font-size='11' style='fill:var(--ink)'>網格</text><text x='287' y='162' font-size='12' text-anchor='middle' style='fill:var(--ink)'>向量：點線面</text></svg>",
      figcap: "距離問題用環域，多條件篩選用疊圖，連續數值用網格。",
      points: [
        "<b>環域分析</b>：以點、線、面為中心畫出一定距離範圍，例如「距斷層 500 m 內」「捷運站 300 m 內」。",
        "<b>疊圖分析</b>：把多個主題圖層疊在一起，找出同時符合（或排除）各條件的區域，選址題最常用。",
        "<b>網格資料</b>：適合連續分布的數值，如高程（數值地形模型）、氣溫、降雨；<b>向量資料</b>：點（學校）、線（道路、河川）、面（行政區）。",
        "路網分析：沿道路找最短路徑或服務範圍；GPS 負責定位、遙測（RS）負責取得影像。"
      ],
      mnemonic: "距離畫圈、條件疊層、連續用格子",
      trap: "「距離某地多少公尺以內」不是疊圖而是環域；但「距離條件＋其他條件一起篩」就是先環域再疊圖。",
      joke: "選宿舍也能用 GIS：環域（離學校 500 m）疊圖（有冷氣）再疊（房租低）——結果通常是空集合。"
    },
    {
      topic: "自然地理：氣壓帶移動與氣候圖",
      hook: "氣壓帶會跟著太陽「搬家」，地中海型氣候就是夏天被高壓霸凌、冬天被西風澆水。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='北半球一月與七月氣壓帶位置示意'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>北半球氣壓帶季節移動（示意）</text><g font-size='10' text-anchor='end' style='fill:var(--mute)'><text x='38' y='184'>0°</text><text x='38' y='134'>20°</text><text x='38' y='109'>30°</text><text x='38' y='84'>40°</text><text x='38' y='34'>60°</text></g><rect x='60' y='30' width='100' height='70' style='fill:var(--bluesoft);stroke:var(--ink)'/><rect x='60' y='100' width='100' height='30' style='fill:var(--yellowsoft);stroke:var(--ink)'/><rect x='60' y='130' width='100' height='50' style='fill:var(--greensoft);stroke:var(--ink)'/><text x='110' y='68' font-size='11' text-anchor='middle' style='fill:var(--ink)'>西風帶</text><text x='110' y='119' font-size='11' text-anchor='middle' style='fill:var(--ink)'>副熱帶高壓</text><text x='110' y='159' font-size='11' text-anchor='middle' style='fill:var(--ink)'>信風帶等</text><rect x='190' y='30' width='100' height='45' style='fill:var(--bluesoft);stroke:var(--ink)'/><rect x='190' y='75' width='100' height='35' style='fill:var(--yellowsoft);stroke:var(--ink)'/><rect x='190' y='110' width='100' height='70' style='fill:var(--greensoft);stroke:var(--ink)'/><text x='240' y='56' font-size='11' text-anchor='middle' style='fill:var(--ink)'>西風帶</text><text x='240' y='102' font-size='11' text-anchor='middle' style='fill:var(--ink)'>副熱帶高壓</text><text x='240' y='149' font-size='11' text-anchor='middle' style='fill:var(--ink)'>信風帶等</text><line x1='50' y1='85' x2='300' y2='85' style='stroke:var(--red);stroke-dasharray:5 3'/><text x='302' y='82' font-size='10' style='fill:var(--red)'>38°N</text><text x='110' y='196' font-size='12' text-anchor='middle' style='fill:var(--ink)'>1 月</text><text x='240' y='196' font-size='12' text-anchor='middle' style='fill:var(--ink)'>7 月</text></svg>",
      figcap: "紅線約在 38°N：1 月落在西風帶（雨），7 月落在副熱帶高壓（乾）。",
      points: [
        "氣壓帶與風帶隨太陽直射點<b>夏季北移、冬季南移</b>（北半球）。",
        "<b>地中海型</b>（約南北緯 30°–40° 大陸西岸）：夏受副熱帶高壓籠罩，炎熱乾燥；冬受西風帶與鋒面氣旋影響，溫和多雨。",
        "<b>熱帶沙漠</b>：副熱帶高壓下沉氣流；大陸西岸再加<b>涼流</b>使下層冷卻、大氣穩定，如阿他加馬、那米比沙漠。",
        "氣候圖判讀順序：先看最冷月均溫判斷溫度帶，再看雨季在夏或冬，最後看年雨量。"
      ],
      mnemonic: "夏乾冬雨在西岸，三四十度地中海",
      trap: "南半球的地中海型氣候，雨季在 6–8 月（當地冬季），氣溫曲線呈 U 型，不要看到 7 月下雨就判成夏雨。",
      joke: "副熱帶高壓是地中海夏天的房客：又熱又乾，一來就賴著不走。"
    },
    {
      topic: "人文地理：人口轉型與高齡化",
      hook: "人口轉型就是出生率和死亡率的賽跑，死亡率先起跑，出生率很晚才追上。",
      fig: "<svg viewBox='0 0 340 190' width='340' role='img' aria-label='人口轉型模型示意圖'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>人口轉型模型（示意）</text><line x1='30' y1='160' x2='320' y2='160' style='stroke:var(--ink)'/><line x1='30' y1='30' x2='30' y2='160' style='stroke:var(--ink)'/><g style='stroke:var(--line);stroke-dasharray:3 3'><line x1='90' y1='30' x2='90' y2='160'/><line x1='170' y1='30' x2='170' y2='160'/><line x1='250' y1='30' x2='250' y2='160'/></g><polygon points='90,46 170,62 250,128 250,130 170,120 90,52' style='fill:var(--yellowsoft)'/><polyline points='30,44 90,46 170,62 250,128 320,138' style='fill:none;stroke:var(--red);stroke-width:2'/><polyline points='30,50 90,52 170,120 250,130 320,130' style='fill:none;stroke:var(--blue);stroke-width:2'/><text x='292' y='151' font-size='11' style='fill:var(--red)'>出生</text><text x='292' y='124' font-size='11' style='fill:var(--blue)'>死亡</text><g font-size='11' text-anchor='middle' style='fill:var(--ink)'><text x='60' y='176'>一 高高</text><text x='130' y='176'>二 死亡降</text><text x='210' y='176'>三 出生降</text><text x='285' y='176'>四 低低</text></g><text x='150' y='77' font-size='11' text-anchor='middle' style='fill:var(--ink)'>快速成長</text></svg>",
      figcap: "黃色區域＝出生率減死亡率，就是人口快速成長的時期。",
      points: [
        "<b>自然增加率</b>＝出生率－死亡率（‰）；35‰－8‰＝27‰＝2.7%。",
        "第二階段：死亡率先降（醫療、衛生），出生率仍高 → 人口爆炸；第四階段：低出生低死亡，可能出現人口負成長。",
        "高齡化指標：65 歲以上人口占 7% 高齡化社會、14% 高齡社會、20% 超高齡社會。臺灣 2018 年進入高齡社會、2025 年進入超高齡社會。",
        "<b>扶老比</b>＝65 歲以上 ÷ 15–64 歲 × 100；<b>扶幼比</b>＝0–14 歲 ÷ 15–64 歲 × 100；兩者相加為扶養比。"
      ],
      mnemonic: "七高、十四高、二十超",
      trap: "扶養比的分母是 15–64 歲人口，不是總人口。",
      joke: "人口金字塔從金字塔變成燈籠，再變成倒過來的花瓶，這是地理課最寫實的漫畫。"
    },
    {
      topic: "公民一：我國憲政體制與權力制衡",
      hook: "我國中央政府像一個五人小組，但總統、行政院、立法院三人最常吵架。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='總統、行政院、立法院制衡關係圖'><defs><marker id='sC' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0,0 L10,5 L0,10 z' style='fill:var(--ink)'/></marker></defs><rect x='120' y='10' width='100' height='34' rx='6' style='fill:var(--yellowsoft);stroke:var(--ink)'/><text x='170' y='32' font-size='13' font-weight='700' text-anchor='middle' style='fill:var(--ink)'>總統</text><rect x='20' y='140' width='100' height='34' rx='6' style='fill:var(--bluesoft);stroke:var(--ink)'/><text x='70' y='162' font-size='13' font-weight='700' text-anchor='middle' style='fill:var(--ink)'>行政院</text><rect x='220' y='140' width='100' height='34' rx='6' style='fill:var(--greensoft);stroke:var(--ink)'/><text x='270' y='162' font-size='13' font-weight='700' text-anchor='middle' style='fill:var(--ink)'>立法院</text><g style='stroke:var(--ink)'><line x1='140' y1='44' x2='80' y2='138' marker-end='url(#sC)'/><line x1='200' y1='44' x2='260' y2='138' marker-end='url(#sC)' style='stroke-dasharray:4 3'/><line x1='220' y1='150' x2='122' y2='150' marker-end='url(#sC)'/><line x1='120' y1='166' x2='218' y2='166' marker-end='url(#sC)'/></g><g font-size='10' style='fill:var(--ink)'><text x='8' y='78'>任命院長</text><text x='2' y='92'>（不須立院同意）</text><text x='238' y='74'>被動解散</text><text x='232' y='88'>（不信任案通過後）</text><text x='170' y='144' text-anchor='middle'>不信任案・質詢</text><text x='170' y='189' text-anchor='middle'>覆議（經總統核可）</text></g></svg>",
      figcap: "實線是平常會用的權力，虛線是「不信任案通過後」才會發動的被動解散。",
      points: [
        "1997 修憲後，<b>行政院院長由總統任命</b>，不須立法院同意。",
        "立法院可對行政院院長提出<b>不信任案</b>；通過後院長應辭職，並得呈請總統<b>解散立法院</b>（被動解散）。",
        "行政院對立法院議決的法律案、預算案、條約案認為窒礙難行，得經總統核可移請<b>覆議</b>；全體立法委員二分之一以上決議維持原案，行政院院長應即接受。",
        "總統、副總統的彈劾案由立法院提出，<b>憲法法庭</b>審理。"
      ],
      mnemonic: "總統任命不用問，立院倒閣換解散，行政覆議過半維持",
      trap: "覆議是「行政院」對立法院提出，不是立法院對行政院；總統不能主動解散立法院，只能在不信任案通過後被動解散。",
      joke: "不信任案像在群組發起「退群投票」，通過了院長要走，但群主（總統）也可能順手把群組解散重開。"
    },
    {
      topic: "公民二：比例原則與行政救濟",
      hook: "政府想管你可以，但要「有理由、有必要、不過頭」，不然就是拿大砲打蚊子。",
      fig: "<svg viewBox='0 0 340 200' width='340' role='img' aria-label='比例原則三子原則與行政救濟流程'><defs><marker id='sD' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0,0 L10,5 L0,10 z' style='fill:var(--ink)'/></marker></defs><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>比例原則三關</text><polygon points='10,28 330,28 300,58 40,58' style='fill:var(--bluesoft);stroke:var(--ink)'/><polygon points='40,62 300,62 270,92 70,92' style='fill:var(--greensoft);stroke:var(--ink)'/><polygon points='70,96 270,96 240,126 100,126' style='fill:var(--yellowsoft);stroke:var(--ink)'/><g font-size='11' text-anchor='middle' style='fill:var(--ink)'><text x='170' y='48'>適當性：手段有助於達成目的</text><text x='170' y='82'>必要性：選侵害最小的手段</text><text x='170' y='116'>衡平性：損害不大於利益</text></g><text x='10' y='150' font-size='13' font-weight='700' style='fill:var(--ink)'>行政救濟</text><g style='stroke:var(--ink)'><rect x='10' y='160' width='80' height='30' rx='6' style='fill:var(--paper)'/><rect x='130' y='160' width='80' height='30' rx='6' style='fill:var(--paper)'/><rect x='250' y='160' width='80' height='30' rx='6' style='fill:var(--paper)'/><line x1='90' y1='175' x2='128' y2='175' marker-end='url(#sD)'/><line x1='210' y1='175' x2='248' y2='175' marker-end='url(#sD)'/></g><g font-size='11' text-anchor='middle' style='fill:var(--ink)'><text x='50' y='179'>行政處分</text><text x='170' y='179'>訴願</text><text x='290' y='179'>行政訴訟</text></g></svg>",
      figcap: "三關全過才合憲；不服處分先訴願，再上行政法院。",
      points: [
        "<b>憲法第 23 條</b>：限制自由權利須<b>以法律為之</b>，且限於防止妨礙他人自由、避免緊急危難、維持社會秩序、增進公共利益所<b>必要</b>。",
        "比例原則三子原則：<b>適當性</b>、<b>必要性</b>（最小侵害）、<b>衡平性</b>（狹義比例）。",
        "不服行政處分：經原處分機關向<b>上級機關</b>提起<b>訴願</b>，不服訴願決定再提<b>行政訴訟</b>。",
        "<b>罪刑法定</b>：行為之處罰以行為時法律有明文規定者為限，不得溯及既往處罰。"
      ],
      mnemonic: "有用、最輕、划算",
      trap: "「目的正當」只是起點；題目常給你一個有用但不是最輕的手段，那是違反必要性，不是適當性。",
      joke: "為了不讓學生遲到就把校門焊死，有用（適當），但顯然不是最輕手段，必要性當場陣亡。"
    },
    {
      topic: "公民三：供需、外部性與比較利益",
      hook: "市場是很聰明的計算機，但它只算自己付的錢，不算別人吸的廢氣。",
      fig: "<svg viewBox='0 0 340 210' width='340' role='img' aria-label='外部成本供需圖'><text x='10' y='16' font-size='13' font-weight='700' style='fill:var(--ink)'>外部成本：市場生產太多</text><line x1='50' y1='190' x2='320' y2='190' style='stroke:var(--ink)'/><line x1='50' y1='25' x2='50' y2='190' style='stroke:var(--ink)'/><text x='316' y='205' font-size='11' style='fill:var(--ink)'>Q</text><text x='36' y='32' font-size='11' style='fill:var(--ink)'>P</text><line x1='60' y1='40' x2='300' y2='180' style='stroke:var(--ink);stroke-width:2'/><line x1='60' y1='170' x2='300' y2='60' style='stroke:var(--blue);stroke-width:2'/><line x1='60' y1='130' x2='270' y2='34' style='stroke:var(--red);stroke-width:2'/><text x='302' y='178' font-size='11' style='fill:var(--ink)'>D</text><text x='302' y='62' font-size='11' style='fill:var(--blue)'>S 私人</text><text x='256' y='30' font-size='11' style='fill:var(--red)'>S 社會</text><circle cx='185' cy='113' r='4' style='fill:var(--blue)'/><circle cx='147' cy='91' r='4' style='fill:var(--red)'/><line x1='185' y1='113' x2='185' y2='190' style='stroke:var(--blue);stroke-dasharray:3 3'/><line x1='147' y1='91' x2='147' y2='190' style='stroke:var(--red);stroke-dasharray:3 3'/><text x='190' y='204' font-size='10' text-anchor='middle' style='fill:var(--blue)'>市場量</text><text x='142' y='204' font-size='10' text-anchor='middle' style='fill:var(--red)'>最適量</text></svg>",
      figcap: "社會成本線在私人供給線上方，兩線的垂直距離就是每單位外部成本。",
      points: [
        "<b>需求增加</b>：需求線右移，價量齊揚；<b>供給減少</b>：供給線左移，價漲量減。兩線同時移動時，有一項方向會「無法確定」。",
        "<b>價格上限</b>低於均衡價 → 超額需求（短缺）、排隊、黑市；<b>價格下限</b>高於均衡價 → 超額供給。",
        "<b>外部成本</b>（污染）：市場量＞社會最適量；可課徵每單位等於外部成本的稅（皮古稅），或用<b>總量管制與排放權交易</b>。<b>外部效益</b>（養蜂、疫苗）：市場量不足，可補貼。",
        "<b>比較利益</b>看機會成本：誰放棄得少，誰就專業生產那項；即使一國兩項都有絕對利益，仍可互利貿易。"
      ],
      mnemonic: "成本外溢做太多，效益外溢做太少",
      trap: "比較利益比的是「機會成本」，不是誰產量大；絕對利益兩項全贏的國家，仍只在一項具比較利益。",
      joke: "外部成本就像室友半夜打電動，他爽到了，你的睡眠被免費徵收了。"
    }
  ],

  passages: {
    p1: {
      title: "閱讀下列資料，回答第 39–41 題",
      html: "<p>某班同學整理 19 世紀後期臺灣海關資料，製成下表。<b>表中百分比為教學用示意數值</b>，只呈現海關報告所見「北部比重逐漸上升、超越南部」的大致趨勢，不是實際統計數字。</p><table><thead><tr><th class='nw'>年份</th><th>北部（淡水、雞籠）出口值占全臺比例</th><th>南部（安平、打狗）出口值占全臺比例</th><th>北部主要出口品</th><th>南部主要出口品</th></tr></thead><tbody><tr><td class='nw'>1870</td><td>約 35%</td><td>約 65%</td><td>茶、樟腦、煤</td><td>糖</td></tr><tr><td>1880</td><td>約 55%</td><td>約 45%</td><td>茶、樟腦</td><td>糖</td></tr><tr><td>1890</td><td>約 70%</td><td>約 30%</td><td>茶、樟腦（樟腦出口量明顯增加）</td><td>糖</td></tr></tbody></table><p>同學另外查到：北部茶葉多在大稻埕精製後，由洋行經淡水運出，主要市場是美國。</p>"
    },
    p2: {
      title: "閱讀下列資料，回答第 42–44 題",
      html: "<p>某縣政府規劃大型地面型太陽光電場址，委託團隊以地理資訊系統（GIS）篩選候選地塊。篩選條件為：①坡度小於 15%；②距離活動斷層 500 公尺以上；③不位於淹水潛勢區；④不位於國家公園或保護區。六個候選地塊的資料如下：</p><table><thead><tr><th>地塊</th><th>平均坡度</th><th>距活動斷層</th><th>淹水潛勢區</th><th>土地現況</th></tr></thead><tbody><tr><td>甲</td><td>8%</td><td>300 m</td><td>否</td><td>農地</td></tr><tr><td>乙</td><td>22%</td><td>1,200 m</td><td>否</td><td>林地</td></tr><tr><td>丙</td><td>5%</td><td>900 m</td><td>否</td><td>閒置工業用地</td></tr><tr><td>丁</td><td>3%</td><td>1,500 m</td><td>是</td><td>農地</td></tr><tr><td>戊</td><td>12%</td><td>700 m</td><td>否</td><td>國家公園範圍內</td></tr><tr><td>己</td><td>10%</td><td>450 m</td><td>否</td><td>閒置地</td></tr></tbody></table>"
    },
    p3: {
      title: "閱讀下列資料，回答第 45–47 題",
      html: "<p>某產品市場為完全競爭市場。市場需求為 <span class='nw'>P＝100－Q</span>，廠商的私人邊際成本（市場供給）為 <span class='nw'>P＝20＋Q</span>（P：每單位價格，元；Q：數量，萬單位）。每生產 1 單位會排放污染，造成附近居民每單位 20 元的損失，但廠商不必負擔，因此社會邊際成本為 <span class='nw'>P＝40＋Q</span>。下圖為示意。</p><svg viewBox='0 0 320 240' width='320' role='img' aria-label='需求線、私人供給線與社會成本線'><line x1='50' y1='220' x2='300' y2='220' style='stroke:var(--ink)'/><line x1='50' y1='15' x2='50' y2='220' style='stroke:var(--ink)'/><g font-size='10' style='fill:var(--mute)' text-anchor='middle'><text x='130' y='234'>20</text><text x='210' y='234'>40</text><text x='290' y='234'>60</text><text x='305' y='224'>Q</text></g><g font-size='10' style='fill:var(--mute)' text-anchor='end'><text x='45' y='184'>20</text><text x='45' y='144'>40</text><text x='45' y='104'>60</text><text x='45' y='64'>80</text><text x='45' y='24'>100</text><text x='45' y='12'>P</text></g><line x1='50' y1='20' x2='290' y2='140' style='stroke:var(--ink);stroke-width:2'/><line x1='50' y1='180' x2='290' y2='60' style='stroke:var(--blue);stroke-width:2'/><line x1='50' y1='140' x2='290' y2='20' style='stroke:var(--red);stroke-width:2;stroke-dasharray:6 3'/><text x='290' y='157' text-anchor='end' font-size='11' style='fill:var(--ink)'>需求</text><text x='250' y='98' font-size='11' style='fill:var(--blue)'>私人成本</text><text x='225' y='36' text-anchor='end' font-size='11' style='fill:var(--red)'>社會成本</text></svg>"
    },
    p4: {
      title: "閱讀下列資料，回答第 48–49 題",
      html: "<p>資料一：1851 年英國人口普查顯示，英格蘭與威爾斯居住在城鎮的人口首次超過居住在鄉村的人口。曼徹斯特、伯明罕等城市在數十年間迅速擴張。</p><p>資料二：1830 年代初，英國國會調查紡織工廠的勞動情形，報告指出不少兒童在工廠工作，每日工時常在 12 小時以上，工作環境擁擠、通風不良。此後國會陸續通過法律，限制紡織工廠雇用兒童的年齡與工時。</p>"
    },
    p5: {
      title: "閱讀下列資料，回答第 50–52 題",
      html: "<p>下圖是某國 65 歲以上人口占總人口比例的變化，下表是該國 2025 年的年齡結構。依國際通用標準，65 歲以上人口比例達 7% 為高齡化社會、達 14% 為高齡社會、達 20% 為超高齡社會。</p><svg viewBox='0 44 320 122' width='320' role='img' aria-label='某國 65 歲以上人口比例長條圖'><line x1='40' y1='145' x2='300' y2='145' style='stroke:var(--ink)'/><g style='stroke:var(--mute);stroke-dasharray:4 3'><line x1='40' y1='117' x2='300' y2='117'/><line x1='40' y1='89' x2='300' y2='89'/><line x1='40' y1='65' x2='300' y2='65'/></g><g font-size='10' text-anchor='end' style='fill:var(--mute)'><text x='36' y='120'>7%</text><text x='36' y='92'>14%</text><text x='36' y='68'>20%</text></g><rect x='70' y='116.6' width='40' height='28.4' style='fill:var(--bluesoft);stroke:var(--blue)'/><rect x='140' y='88.6' width='40' height='56.4' style='fill:var(--bluesoft);stroke:var(--blue)'/><rect x='210' y='64.6' width='40' height='80.4' style='fill:var(--bluesoft);stroke:var(--blue)'/><g font-size='11' text-anchor='middle' style='fill:var(--ink)'><text x='90' y='110'>7.1%</text><text x='160' y='82'>14.1%</text><text x='230' y='58'>20.1%</text><text x='90' y='160'>1993</text><text x='160' y='160'>2018</text><text x='230' y='160'>2025</text></g></svg><table><thead><tr><th>年齡層（2025）</th><th>0–14 歲</th><th>15–64 歲</th><th>65 歲以上</th></tr></thead><tbody><tr><td>占總人口比例</td><td>11.5%</td><td>68.4%</td><td>20.1%</td></tr></tbody></table>"
    },
    p6: {
      title: "閱讀下列資料，回答第 53–54 題",
      html: "<p>甲國某市近年常有大型集會造成市中心交通壅塞。市議會因此通過規定：「本市市中心區所有道路，全年全天禁止舉行任何集會、遊行。」市府說明，此舉是為了維持交通順暢與市民通行安全。部分團體批評，這項規定使市民幾乎無法在市中心表達意見；也有人建議，可改為限定尖峰時段與特定幹道、要求事先申請並由警方規劃替代路線。</p>"
    },
    p7: {
      title: "閱讀下列資料，回答第 55–57 題",
      html: "<p>資料甲（1898 年，張之洞《勸學篇》）：「四書、五經、中國史事、政書、地圖為舊學；西政、西藝、西史為新學。舊學為體，新學為用，不使偏廢。」</p><p>資料乙（1889 年，某國憲法，譯文）：第 1 條「大日本帝國由萬世一系之天皇統治之。」第 3 條「天皇神聖不可侵犯。」</p><p>資料丙（1908 年，清廷頒布的文件）：「大清皇帝統治大清帝國，萬世一系，永永尊戴。」「君上神聖尊嚴，不可侵犯。」</p>"
    },
    p8: {
      title: "閱讀下列資料，回答第 58–59 題",
      html: "<p>下圖是北半球某城市的氣候圖（長條為月降水量，折線為月均溫），年降水量約 740 公釐。</p><svg viewBox='0 0 340 220' width='340' role='img' aria-label='某城市氣候圖'><line x1='46' y1='190' x2='316' y2='190' style='stroke:var(--ink)'/><line x1='46' y1='30' x2='46' y2='190' style='stroke:var(--ink)'/><line x1='316' y1='30' x2='316' y2='190' style='stroke:var(--ink)'/><g font-size='10' text-anchor='end' style='fill:var(--blue)'><text x='42' y='193'>0</text><text x='42' y='143'>50</text><text x='42' y='93'>100</text><text x='42' y='24'>mm</text></g><g font-size='10' style='fill:var(--red)'><text x='320' y='193'>0</text><text x='320' y='143'>10</text><text x='320' y='93'>20</text><text x='320' y='43'>30</text><text x='312' y='24'>°C</text></g><g style='fill:var(--bluesoft);stroke:var(--blue)'><rect x='50' y='120' width='16' height='70'/><rect x='72' y='120' width='16' height='70'/><rect x='94' y='130' width='16' height='60'/><rect x='116' y='125' width='16' height='65'/><rect x='138' y='145' width='16' height='45'/><rect x='160' y='170' width='16' height='20'/><rect x='182' y='175' width='16' height='15'/><rect x='204' y='160' width='16' height='30'/><rect x='226' y='120' width='16' height='70'/><rect x='248' y='80' width='16' height='110'/><rect x='270' y='85' width='16' height='105'/><rect x='292' y='110' width='16' height='80'/></g><polyline points='58,150 80,145 102,135 124,120 146,100 168,80 190,65 212,65 234,80 256,105 278,130 300,145' style='fill:none;stroke:var(--red);stroke-width:2'/><g font-size='10' text-anchor='middle' style='fill:var(--ink)'><text x='58' y='204'>1</text><text x='124' y='204'>4</text><text x='190' y='204'>7</text><text x='256' y='204'>10</text><text x='300' y='204'>12 月</text></g></svg>"
    },
    p9: {
      title: "閱讀下列資料，回答第 60–62 題",
      html: "<p>甲國國會共 100 席，全部依政黨得票率以比例代表制分配。規則如下：①得票率未達 5% 的政黨不分配席次；②以達門檻政黨的得票合計為分母，計算各黨應得席次，先分配整數部分；③剩餘席次依小數部分由大到小依序各分配 1 席（最大餘數法）。某次選舉結果如下表。</p><table><thead><tr><th>政黨</th><th>A 黨</th><th>B 黨</th><th>C 黨</th><th>D 黨</th><th>E 黨</th></tr></thead><tbody><tr><td>得票率</td><td>42%</td><td>33%</td><td>14%</td><td>7%</td><td>4%</td></tr></tbody></table><p>另外，我國憲法增修條文規定，立法委員全國不分區及僑居國外國民選舉，依政黨名單投票選出，「各政黨當選名單中，婦女不得低於二分之一」。</p>"
    },
    p10: {
      title: "閱讀下列資料，回答第 63–65 題",
      html: "<p>臺灣長期年平均降雨量約 2,500 公釐（依統計年代與測站不同，約 2,100–2,500 公釐），遠高於世界平均，但降雨大多集中在 5–10 月的梅雨與颱風季（豐水期）；南部冬半年（11 月至隔年 4 月）降雨更少。日治時期興建的嘉南大圳於 1930 年完工，以烏山頭水庫及濁水溪引水供應嘉南平原灌溉。由於水量仍不足以讓整個灌區每年都種水稻，當局把灌區劃成若干單位，每一單位再分成三區，實施「三年輪作」：每年一區種水稻、一區種甘蔗、一區種雜作，三年輪替一次。</p>"
    }
  },

  questions: [
    {
      section: "第壹部分、選擇題（占 76 分）",
      sectionNote: "說明：第 1 題至第 38 題皆為單選題，每題 2 分。每題有 4 個選項，其中只有一個是正確或最適當的選項。答錯、未作答或劃記多於一個選項者，該題以零分計算。",
      points: 2, topic: "台灣史", level: "易",
      stem: "臺南一帶留存一批 17–19 世紀的契約文書，有些以羅馬字母拼寫西拉雅語，有些是羅馬字與漢字對照，內容多為土地租賃、典賣。這種文字最初出現，最直接與下列何者有關？",
      options: ["清廷在番社設立社學，教導原住民讀書", "荷蘭東印度公司治臺時期，傳教士在西拉雅族社群傳教與辦學", "鄭氏政權設立學校，推行科舉教育", "日治初期總督府推行國語傳習所"],
      answer: 1,
      explain: "這批文書就是「新港文書」。荷治時期傳教士以羅馬字拼寫西拉雅語來傳教、教學，荷蘭人離開後，西拉雅人仍用這套文字和漢人訂契約。(A) 社學教的是漢字；(C) 鄭氏推的是儒學與漢文；(D) 國語傳習所教日語。"
    },
    {
      points: 2, topic: "地理技能與GIS", level: "中",
      stem: "小安在 1:25,000 地形圖上規劃登山路線。圖中 A 點位於 200 公尺等高線上，B 點位於 300 公尺等高線上，他量得兩點的圖上直線距離為 4 公分（如圖）。A、B 兩點間的平均坡度約為多少？",
      fig: "<svg viewBox='0 0 300 140' width='300' role='img' aria-label='A 點在 200 公尺等高線、B 點在 300 公尺等高線，圖上距離 4 公分'><g style='fill:none;stroke:var(--green)'><path d='M20,120 Q150,90 280,120'/><path d='M40,95 Q150,65 260,95'/><path d='M60,70 Q150,40 240,70'/></g><g font-size='11' style='fill:var(--green)'><text x='250' y='128'>200</text><text x='230' y='104'>250</text><text x='212' y='78'>300</text></g><circle cx='100' cy='109' r='4' style='fill:var(--red)'/><circle cx='150' cy='55' r='4' style='fill:var(--red)'/><text x='84' y='127' font-size='12' style='fill:var(--ink)'>A</text><text x='158' y='52' font-size='12' style='fill:var(--ink)'>B</text><line x1='100' y1='109' x2='150' y2='55' style='stroke:var(--ink);stroke-dasharray:4 3'/><text x='130' y='92' font-size='11' style='fill:var(--ink)'>4 cm</text><text x='10' y='16' font-size='11' style='fill:var(--mute)'>比例尺 1:25,000（示意，未依比例）</text></svg>",
      options: ["1%", "4%", "25%", "10%"],
      answer: 3,
      explain: "圖上 4 cm × 25,000＝100,000 cm＝1,000 m（水平距離）；高差 300－200＝100 m。坡度＝100 ÷ 1,000＝10%。(A) 是把水平距離多算了 10 倍；(B) 是直接拿圖上 4 公分當答案；(C) 是用 100 除以 4，忘了把圖上距離換算成實際距離。"
    },
    {
      points: 2, topic: "政治", level: "中",
      stem: "依我國現行憲法及增修條文，下列何者是立法院制衡行政院的方式？",
      options: ["立法院認為行政院的法律案窒礙難行時，移請行政院覆議", "行政院院長須經立法院同意才能由總統任命", "立法院對總統提出彈劾案，並由立法院自行審理", "對行政院院長提出不信任案"],
      answer: 3,
      explain: "增修條文第 3 條：立法院得經全體立委三分之一以上連署，對行政院院長提出不信任案。(B) 1997 年修憲後行政院院長由總統任命，不須立法院同意；(C) 彈劾案由立法院提出，由憲法法庭審理；(A) 覆議是行政院對立法院的決議提出，方向相反。"
    },
    {
      points: 2, topic: "經濟", level: "難",
      stem: "颱風來襲前，許多家庭搶購蔬菜囤貨；颱風過後，主要產區菜田大量受損。若只考慮這兩件事，颱風期間蔬菜市場的均衡價格與均衡交易量最可能如何變化？",
      options: ["價格變動方向無法確定，交易量增加", "價格下降，交易量增加", "價格上升，交易量變動方向無法確定", "價格上升，交易量一定減少"],
      answer: 2,
      explain: "搶購＝需求增加（需求線右移），會使價格上升、數量增加；產區受損＝供給減少（供給線左移），會使價格上升、數量減少。兩者都推高價格，所以價格一定上升；數量一增一減，要看移動幅度，無法確定。"
    },
    {
      points: 2, topic: "東亞史", level: "中",
      stem: "明朝長期實施海禁。隆慶年間（1567 年起），朝廷開放福建漳州月港，准許民間商船申請出海貿易，但仍禁止前往日本。這項政策最適合如何解讀？",
      options: ["明朝有限度放寬海禁，開放部分民間海外貿易", "朝貢貿易從此成為海外貿易唯一合法的管道", "明朝自此完全廢除海禁，民間可自由前往各國", "明朝與日本恢復官方勘合貿易，兩國往來更密切"],
      answer: 0,
      explain: "「開放月港、准民間出海」是放寬，「仍禁往日本」是有限度，所以是有條件的開放。(C) 沒有完全廢除；(B) 正好相反，民間貿易取得合法管道；(D) 題目寫明仍禁止前往日本。"
    },
    {
      points: 2, topic: "自然地理", level: "易",
      stem: "下表是臺灣兩個城市的 1 月與 7 月平均降水量（依中央氣象署 1991–2020 年月平均值，取整到 10 mm）。甲、乙兩市最可能分別是：",
      fig: "<table><thead><tr><th>城市</th><th>1 月降水量</th><th>7 月降水量</th></tr></thead><tbody><tr><td>甲</td><td>約 330 mm</td><td>約 120 mm</td></tr><tr><td>乙</td><td>約 20 mm</td><td>約 370 mm</td></tr></tbody></table>",
      options: ["甲：基隆；乙：臺南", "甲：臺南；乙：基隆", "甲：臺中；乙：花蓮", "甲：高雄；乙：宜蘭"],
      answer: 0,
      explain: "甲市冬季降水比夏季多，是東北季風迎風面的北部，基隆最典型；乙市冬乾夏雨，是位於背風面的西南部，臺南符合。(C) 臺中冬季也乾；(D) 高雄冬季乾、宜蘭冬季多雨，與表中相反。"
    },
    {
      points: 2, topic: "世界史", level: "易",
      stem: "某份歷史文件寫道：人生而自由，在權利上一律平等；整個主權的本原寄託於國民。這份文件最可能在下列哪一種背景下發表？",
      options: ["英國光榮革命後，國會通過法案限制王權", "美國制憲會議通過聯邦憲法", "拿破崙稱帝後頒布民法典", "法國三級會議中的第三等級另組國民議會之後"],
      answer: 3,
      explain: "這是 1789 年法國《人權和公民權宣言》的內容（第 1 條、第 3 條）。當年三級會議召開後，第三等級另組國民議會，巴士底獄被攻占，議會隨後通過人權宣言。(A) 是 1689 年《權利法案》；(B) 1787 年美國憲法；(C) 1804 年拿破崙法典。"
    },
    {
      points: 2, topic: "法律", level: "中",
      stem: "17 歲的小凱沒有告訴父母，就在手機行簽約以 24 期分期付款購買一支 3 萬元的手機。依我國民法，這份買賣契約的效力為何？",
      options: ["無效，因為未成年人不得訂立任何契約", "效力未定，須經法定代理人承認才生效", "有效，因為已滿 16 歲即有完全行為能力", "有效，但小凱事後可以任意撤銷"],
      answer: 1,
      explain: "民法自 2023 年起 18 歲成年；7 歲以上未滿 18 歲為限制行為能力人。限制行為能力人未得法定代理人允許所訂的契約，須經承認始生效力（效力未定）；純獲法律上利益或日常生活所必需者除外，分期買 3 萬元手機不屬之。"
    },
    {
      points: 2, topic: "人文地理", level: "中",
      stem: "某產業的原料採收後容易變質，而且製成品的重量遠小於原料重量。從工業區位的角度，這類工廠最傾向設在原料產地附近。下列哪一種產業最符合這個描述？",
      options: ["甘蔗製糖業", "啤酒裝瓶業", "麵包烘焙業", "晶圓代工業"],
      answer: 0,
      explain: "甘蔗採收後糖分會快速流失，且製成的糖重量只占甘蔗一小部分，屬原料導向，糖廠多設在蔗田附近。(B)(C) 成品重或易壞，屬市場導向；(D) 依賴技術人力與資本，屬技術（知識）導向。"
    },
    {
      points: 2, topic: "社會文化", level: "易",
      stem: "新住民阿梅在家用越南語和孩子聊天，鄰居看到後說：「在臺灣就應該只講國語，講越南語孩子會學不好，也比較沒水準。」鄰居的說法最能反映下列哪一種觀念？",
      options: ["文化相對主義", "多元文化主義", "文化涵化", "我族中心主義"],
      answer: 3,
      explain: "以自己群體的文化為標準去評價、貶抑其他文化，就是我族中心主義。(A)(B) 都主張尊重差異，與鄰居說法相反；(C) 涵化是不同文化長期接觸後彼此改變的過程，不是一種評價態度。"
    },
    {
      points: 2, topic: "台灣史", level: "中",
      stem: "19 世紀後期，臺灣北部丘陵大量種植某種作物，經大稻埕加工後由淡水出口，主要銷往美國。這項產業的興盛，對臺灣最可能造成下列哪一項影響？",
      options: ["臺灣停止對中國大陸的貿易，出口全部轉向美國", "漢人進一步往淺山丘陵開墾，與原住民族的衝突增加", "清廷因此頒布限制人民渡臺的禁令", "臺灣糖業的主要產區由南部移往北部"],
      answer: 1,
      explain: "這項作物是茶。茶樹多種在丘陵坡地，茶園擴張使漢人進一步往淺山開墾，加上樟腦也在山區採製，與原住民族的衝突隨之增加。(A) 對中國大陸的貿易並未停止；(C) 渡臺限制是清領初期的政策，且已於 1875 年廢除；(D) 糖業仍以南部為主。"
    },
    {
      points: 2, topic: "經濟", level: "難",
      stem: "甲、乙兩國都只生產布與酒，每單位勞動的產量如下表。若兩國依比較利益進行分工與貿易，下列敘述何者正確？",
      fig: "<table><thead><tr><th></th><th>布（匹）</th><th>酒（桶）</th></tr></thead><tbody><tr><td>甲國</td><td>6</td><td>3</td></tr><tr><td>乙國</td><td>2</td><td>2</td></tr></tbody></table>",
      options: ["甲國兩種產品都具有比較利益，不必和乙國貿易", "乙國應專業生產布", "乙國在兩種產品都具有絕對利益", "甲國應專業生產布，乙國應專業生產酒"],
      answer: 3,
      explain: "機會成本：甲國生產 1 匹布要放棄 0.5 桶酒，乙國要放棄 1 桶酒，所以甲國生產布的機會成本較低；乙國生產 1 桶酒放棄 1 匹布，甲國要放棄 2 匹布，所以乙國生產酒的機會成本較低。甲國兩項都有絕對利益，但比較利益只在布。"
    },
    {
      points: 2, topic: "地理技能與GIS", level: "易",
      stem: "某次強烈颱風過後，山區道路中斷，人員無法進入。研究團隊想盡快掌握大範圍內新增崩塌地的分布與面積，下列哪一種方法最適合？",
      options: ["依颱風前的地形圖判讀等高線疏密", "以衛星定位接收器到現場逐點定位", "以路網分析找出最短的救援路線", "比對颱風前後兩期的衛星影像"],
      answer: 3,
      explain: "衛星影像屬於遙測，不必到現場就能取得大範圍的地表資訊；比對颱風前後兩期影像，就能找出新增的崩塌地並估算面積。(A) 颱風前的地形圖無法呈現颱風後的變化；(B) 人員無法進入，且逐點定位難以涵蓋大範圍；(C) 處理的是道路通行問題，不能找出崩塌地。"
    },
    {
      points: 2, topic: "東亞史", level: "易",
      stem: "某國在 1868 年發布宣言：「廣興會議，萬機決於公論。」「破舊來之陋習，基於天地之公道。」「求知識於世界，大振皇基。」發布這份宣言的是：",
      options: ["清朝光緒皇帝推動戊戌變法時", "日本明治天皇即位之初", "朝鮮高宗推動甲午更張時", "德川幕府將政權奉還天皇時"],
      answer: 1,
      explain: "這是 1868 年明治天皇發布的《五條御誓文》，揭示明治維新的方向。(A) 戊戌變法在 1898 年；(C) 甲午更張在 1894 年；(D) 大政奉還（1867）是幕府將軍的行動，不是這份誓文。"
    },
    {
      points: 2, topic: "政治", level: "中",
      stem: "政治學者觀察：在每個選區只選出一人、由得票最多者當選的選舉制度下，小黨常因為很難在選區中拿到最高票而長期處於劣勢。依此推論，下列敘述何者最合理？",
      options: ["單一選區相對多數決，容易形成兩大黨競爭的格局", "比例代表制會使小黨幾乎拿不到席次", "單一選區制下，各黨得票率與席次率最接近", "複數選區制最有利於兩大黨壟斷國會"],
      answer: 0,
      explain: "單一選區只有第一名當選，選民為避免浪費選票會集中投給有希望的兩大黨，傾向兩黨制（杜瓦傑法則）。(B) 比例代表制對小黨較有利；(C) 得票率與席次率最接近的是比例代表制；(D) 複數選區讓小黨有機會在選區拿到第二、三名當選。"
    },
    {
      points: 2, topic: "世界史", level: "中",
      stem: "1948–1952 年間，美國提供西歐國家大量經濟援助，協助重建交通、工業與農業。美國推動這項計畫的主要目的是：",
      options: ["協助亞洲與非洲殖民地爭取獨立", "成立華沙公約組織，加強軍事合作", "復興西歐經濟，防止共產主義勢力擴張", "向德國索取第二次世界大戰的賠償"],
      answer: 2,
      explain: "這是馬歇爾計畫，屬冷戰初期的圍堵政策：讓西歐經濟穩定，降低共產黨奪權的機會。(B) 華沙公約是蘇聯陣營於 1955 年成立；(A)(D) 都不是計畫目的，西德也是受援國之一。"
    },
    {
      points: 2, topic: "自然地理", level: "易",
      stem: "某海岸地區在冰期時被冰河侵蝕成又深又陡的 U 型谷，冰期結束後海平面上升，海水灌入谷地，形成狹長而曲折、水深很深的海灣。下列哪一國的海岸最以這種地形聞名？",
      options: ["荷蘭", "孟加拉", "挪威", "澳洲東岸"],
      answer: 2,
      explain: "冰蝕 U 型谷沉水形成峽灣，挪威西海岸是代表。(A) 荷蘭是低平的海埔新生地與河口；(B) 孟加拉是恆河三角洲；(D) 澳洲東岸以沙岸與大堡礁著名。"
    },
    {
      points: 2, topic: "法律", level: "易",
      stem: "某國在 2024 年時，對某種行為沒有任何處罰規定；2026 年修法開始處以刑罰。若檢察官依新法起訴某人 2024 年的同一行為，最可能違反下列哪一項原則？",
      options: ["罪刑法定主義", "一事不再理原則", "無罪推定原則", "不告不理原則"],
      answer: 0,
      explain: "我國刑法第 1 條：「行為之處罰，以行為時之法律有明文規定者為限。」行為時法律沒規定處罰，就不能用之後的新法處罰，這是罪刑法定主義（含不溯及既往）。(B) 指同一案件不得重複審判；(C) 指判決確定前推定無罪；(D) 指法院只審理被起訴的範圍。"
    },
    {
      points: 2, topic: "人文地理", level: "中",
      stem: "某國某年的粗出生率為 35‰、粗死亡率為 8‰。下列關於該國人口的敘述，何者最適當？",
      options: ["自然增加率約 0.27%，人口幾乎停滯", "自然增加率約 4.3%，處於高出生高死亡的第一階段", "自然增加率為負值，人口開始減少", "自然增加率約 2.7%，處於人口轉型中死亡率已下降、出生率仍高的階段"],
      answer: 3,
      explain: "自然增加率＝35‰－8‰＝27‰＝2.7%。死亡率已降到低水準、出生率仍高，是人口轉型第二階段（快速成長期）。(A) 小數點錯位；(B) 4.3% 是把兩者相加；(C) 出生率大於死亡率，不會負成長。"
    },
    {
      points: 2, topic: "台灣史", level: "中",
      stem: "臺灣總督府在 1898 年起陸續推動某項大規模調查，並在 1904 年以公債補償的方式消滅大租權，確定小租戶為土地業主。這一系列措施最主要的目的是：",
      options: ["推行皇民化運動，要求臺人改用日式姓名", "鼓勵日本農民大量移民臺灣東部開墾", "確立土地產權、增加地租收入，以達成財政獨立", "實施三七五減租，減輕佃農負擔"],
      answer: 2,
      explain: "這是後藤新平主導的土地調查與大租權整理。釐清地權、確定納稅人後，總督府地租收入大增，配合專賣制度，使臺灣財政逐步不必依賴日本中央補助。(A) 是 1937 年後；(B) 不是調查的主要目的；(D) 是戰後國民政府的土地改革。"
    },
    {
      points: 2, topic: "社會文化", level: "易",
      stem: "下列哪一項制度屬於「社會保險」，也就是由被保險人、雇主、政府共同分擔保費，發生特定事故時由保險給付？",
      options: ["全民健康保險", "中低收入戶生活扶助", "老年農民福利津貼", "育兒津貼"],
      answer: 0,
      explain: "全民健保要繳保費，屬社會保險。(B) 是依資產調查發給的社會救助；(C)(D) 是政府以稅收發放的津貼，不需事先繳保費。"
    },
    {
      points: 2, topic: "區域地理", level: "易",
      stem: "某國國土南北狹長，北部有紅河三角洲、南部有湄公河三角洲，兩地都是重要的稻米產區；近年許多電子組裝與成衣工廠從中國移入，使該國成為重要的製造業基地。這個國家是：",
      options: ["泰國", "越南", "緬甸", "馬來西亞"],
      answer: 1,
      explain: "紅河三角洲（河內一帶）與湄公河三角洲（胡志明市一帶）分處南北，是越南的兩大核心區。泰國核心是湄南河平原；緬甸是伊洛瓦底江；馬來西亞位於馬來半島與婆羅洲北部。"
    },
    {
      points: 2, topic: "經濟", level: "中",
      stem: "果農阿土的鄰居養蜂，蜜蜂飛到阿土的果園採蜜時，順便幫果樹授粉，使阿土的水果產量增加，但阿土沒有付給養蜂人任何費用。從經濟學角度看，養蜂業的情形最適合下列哪一種描述？",
      options: ["產生外部成本，市場上的蜂蜜產量會多於社會最適量", "蜂蜜是公共財，人人都可以免費取用", "養蜂人具有獨占力量，可以任意抬高蜂蜜價格", "產生外部效益，市場上的養蜂規模會少於社會最適量"],
      answer: 3,
      explain: "養蜂人帶給果農好處卻沒收到報酬，是外部效益。養蜂人只依自己的收益決定規模，沒算到幫果農授粉的效益，所以市場規模少於社會最適量。(A) 方向相反；(B) 蜂蜜具排他性與敵對性，不是公共財；(C) 養蜂市場沒有獨占的跡象，與題意無關。"
    },
    {
      points: 2, topic: "世界史", level: "易",
      stem: "1517 年，德意志一位神學教授公開質疑教會販售贖罪券，主張人能否得救取決於信仰，而不是向教會購買赦免，並主張信徒可以直接閱讀《聖經》。這件事引發了下列哪一個歷史發展？",
      options: ["文藝復興", "啟蒙運動", "十字軍東征", "宗教改革"],
      answer: 3,
      explain: "這是馬丁路德提出《九十五條論綱》，揭開宗教改革序幕。(A) 文藝復興約從 14 世紀義大利開始；(B) 啟蒙運動在 17–18 世紀；(C) 十字軍東征在 11–13 世紀。"
    },
    {
      points: 2, topic: "地理技能與GIS", level: "難",
      stem: "116 學年度學測社會考科在臺灣時間（UTC+8）1 月 24 日 12:50 開始。此時美國紐約（UTC−5，1 月不實施夏令時間）的當地時間是：",
      options: ["1 月 23 日 23:50", "1 月 24 日 01:50", "1 月 24 日 17:50", "1 月 23 日 11:50"],
      answer: 0,
      explain: "兩地時差 8－(－5)＝13 小時，紐約比臺灣慢 13 小時。12:50－13 小時＝前一天 23:50，所以是 1 月 23 日 23:50。(C) 是誤用加法；(B)(D) 時差算錯。"
    },
    {
      points: 2, topic: "政治", level: "中",
      stem: "某次全國性公民投票，投票權人總數為 2,000 萬人，有效同意票 600 萬票、有效不同意票 400 萬票。依我國現行《公民投票法》，這個公投案的結果為何？",
      options: ["通過，因為同意票多於不同意票，且達投票權人總額四分之一以上", "不通過，因為投票率未達五成", "不通過，因為同意票未達投票權人總額的二分之一", "通過，但仍須經立法院同意才發生效力"],
      answer: 0,
      explain: "公投法規定：有效同意票多於不同意票，且有效同意票達投票權人總額四分之一以上，即為通過。600 萬＞400 萬，且 600 萬 ≥ 2,000 萬 × 1/4＝500 萬，所以通過。(B) 投票率過半是 2017 年修法前的舊門檻；(D) 法律沒有這項要求。"
    },
    {
      points: 2, topic: "東亞史", level: "易",
      stem: "8 世紀初，日本仿照某朝代的都城營建平城京，街道呈棋盤式；朝廷又多次派遣使節、留學生與學問僧到該朝，學習律令制度、儒學與佛教。這個朝代是：",
      options: ["秦", "漢", "唐", "明"],
      answer: 2,
      explain: "遣唐使、平城京仿長安，是唐代東亞文化圈成形的代表。日本 645 年大化革新後積極引進唐朝律令。秦、漢時日本尚未大規模引進中國制度；明代日本已是武士政權時代。"
    },
    {
      points: 2, topic: "法律", level: "中",
      stem: "某縣環境保護局認為阿明經營的工廠夜間噪音超過管制標準，對他開出罰鍰處分。阿明認為測量方式有誤，想透過法律途徑救濟。依我國法律，他最適當的第一步是：",
      options: ["直接向地方法院民事庭起訴請求撤銷罰鍰", "向監察院提起訴願", "向立法院陳情，請立法委員撤銷處分", "繕具訴願書，經由環保局向縣政府提起訴願"],
      answer: 3,
      explain: "罰鍰是行政處分。依訴願法，不服處分應經原處分機關（環保局）向其上級機關（縣政府）提起訴願；不服訴願決定，再向行政法院提起行政訴訟。(A) 民事庭不處理行政處分；(B) 監察院不受理訴願；(C) 立法院不能撤銷行政處分。"
    },
    {
      points: 2, topic: "自然地理", level: "中",
      stem: "南美洲西岸的阿他加馬沙漠緊鄰太平洋，卻是世界上最乾燥的地區之一。下列何者是它形成的重要原因？",
      options: ["沿岸有涼流經過，使下層空氣冷卻、大氣穩定，加上副熱帶高壓籠罩，不易成雲致雨", "位於赤道低壓帶，盛行上升氣流", "位於西風帶的迎風坡，水氣被山脈阻擋", "冬季受強烈大陸冷高壓影響，盛行乾冷季風"],
      answer: 0,
      explain: "秘魯涼流使近地面空氣冷卻、上暖下冷，大氣穩定；該地又在副熱帶高壓下沉氣流影響範圍，因此極乾燥。(B) 赤道低壓帶多雨；(C) 迎風坡會多雨，而且該地是西風帶以北的低緯度；(D) 是東亞季風區的特徵。"
    },
    {
      points: 2, topic: "台灣史", level: "易",
      stem: "下列是戰後臺灣民主化過程的四件事：甲、立法委員全面改選；乙、解除戒嚴；丙、首次總統直接民選；丁、終止動員戡亂時期。依發生先後排列，正確的是：",
      options: ["乙甲丁丙", "乙丁甲丙", "丁乙甲丙", "乙丁丙甲"],
      answer: 1,
      explain: "乙 1987 年解嚴 → 丁 1991 年終止動員戡亂時期 → 甲 1992 年立委全面改選 → 丙 1996 年首次總統直選。"
    },
    {
      points: 2, topic: "經濟", level: "難",
      stem: "某城市套房租屋市場的供需如圖，均衡月租為 15,000 元、均衡數量 650 間。若市政府規定月租不得超過 12,000 元，下列敘述何者最適當？",
      fig: "<svg viewBox='0 0 320 220' width='320' role='img' aria-label='租屋市場供需圖，價格上限 12000 元'><line x1='50' y1='190' x2='310' y2='190' style='stroke:var(--ink)'/><line x1='50' y1='20' x2='50' y2='190' style='stroke:var(--ink)'/><text x='296' y='206' font-size='10' style='fill:var(--ink)'>間數</text><text x='8' y='24' font-size='10' style='fill:var(--ink)'>月租</text><line x1='150' y1='30' x2='300' y2='126' style='stroke:var(--ink);stroke-width:2'/><line x1='150' y1='110' x2='275' y2='30' style='stroke:var(--blue);stroke-width:2'/><text x='304' y='143' text-anchor='end' font-size='11' style='fill:var(--ink)'>需求</text><text x='278' y='32' font-size='11' style='fill:var(--blue)'>供給</text><line x1='50' y1='94' x2='300' y2='94' style='stroke:var(--red);stroke-dasharray:6 3'/><text x='52' y='88' font-size='10' style='fill:var(--red)'>上限 12,000</text><line x1='50' y1='70' x2='212.5' y2='70' style='stroke:var(--mute);stroke-dasharray:2 3'/><text x='46' y='74' font-size='10' text-anchor='end' style='fill:var(--mute)'>15,000</text><g style='stroke:var(--mute);stroke-dasharray:2 3'><line x1='175' y1='94' x2='175' y2='190'/><line x1='212.5' y1='70' x2='212.5' y2='190'/><line x1='250' y1='94' x2='250' y2='190'/></g><g font-size='10' text-anchor='middle' style='fill:var(--mute)'><text x='175' y='204'>500</text><text x='212' y='204'>650</text><text x='250' y='204'>800</text></g></svg>",
      options: ["會出現 300 間的超額供給，空屋變多", "均衡交易量會增加到 800 間", "房東願意出租的套房會增加到 800 間", "會出現 300 間的超額需求，可能產生排隊或私下加價"],
      answer: 3,
      explain: "價格上限 12,000 元低於均衡價格，有效。在 12,000 元時需求量 800 間、供給量 500 間，超額需求（短缺）300 間，實際成交只有 500 間，容易出現排隊、私下收取額外費用等現象。"
    },
    {
      points: 2, topic: "人文地理", level: "中",
      stem: "某鄉鎮有 25 家便利商店，但只有 1 家百貨公司；居民買日用品走路幾分鐘就到，買名牌服飾則要開車到鎮中心。依中地理論，下列解釋何者最適當？",
      options: ["便利商店的門檻人口比百貨公司大", "百貨公司數量少，是因為它的商品服務範圍比便利商店小", "百貨公司屬於較高級的中地，門檻人口大、商品服務範圍廣，因此數量少、間距大", "兩者的商品服務範圍相同，差別只在店面大小"],
      answer: 2,
      explain: "高級中地提供較不常購買、價格較高的商品，需要較多人口才能維持（門檻人口大），消費者也願意走較遠（服務範圍廣），所以數量少、彼此距離遠；便利商店是低級中地，數量多、分布密。"
    },
    {
      points: 2, topic: "世界史", level: "中",
      stem: "15 世紀末以後，跨越大西洋的人員與物種交流改變了世界。下列有關這段交流的敘述，何者正確？",
      options: ["美洲的玉米、馬鈴薯傳入歐亞，成為重要糧食，有助人口成長", "美洲的小麥與馬匹傳入歐洲，改變歐洲的農業與交通", "歐洲人帶來的天花，對歐洲人自己的影響遠大於美洲原住民", "甘蔗原產於美洲，後來被引入亞洲大量種植"],
      answer: 0,
      explain: "這就是「哥倫布大交換」。玉米、馬鈴薯、番薯原產美洲，傳入後成為歐亞重要糧食。(B) 方向相反，小麥、馬是由歐洲傳入美洲；(C) 天花使缺乏免疫力的美洲原住民大量死亡；(D) 甘蔗原產於亞洲熱帶地區，是歐洲人帶到美洲種植。"
    },
    {
      points: 2, topic: "法律", level: "易",
      stem: "人權可分為自由權、參政權、社會權等類型。下列哪一項權利最具有「人民可以積極要求國家提供給付或服務」的社會權性質？",
      options: ["言論自由", "受國民教育的權利", "人身自由", "宗教信仰自由"],
      answer: 1,
      explain: "社會權要求國家積極作為，例如提供國民教育、社會保險、工作保障。(A)(C)(D) 是自由權，重點在要求國家不要干預。"
    },
    {
      points: 2, topic: "區域地理", level: "難",
      stem: "歐盟成員中使用歐元的國家，不但彼此之間取消關稅、對外採取共同關稅，商品、服務、資本、人員可自由流通，還使用共同貨幣、由共同的中央銀行制定貨幣政策。就區域經濟整合的階段而言，下列選項中，歐元區最適合歸入哪一個階段？",
      options: ["自由貿易區", "關稅同盟", "經濟同盟", "優惠性貿易協定"],
      answer: 2,
      explain: "區域經濟整合由淺到深：自由貿易區（區內免關稅）→ 關稅同盟（加上對外共同關稅）→ 共同市場（加上生產要素自由流通）→ 經濟同盟（再協調經濟政策、使用共同貨幣）。歐元區已到經濟同盟階段。部分版本另列「貨幣同盟」或「完全經濟整合」，但都不在選項中；(A)(B) 只是較淺的階段，(D) 只是部分降低關稅，所以選經濟同盟。"
    },
    {
      points: 2, topic: "東亞史", level: "中",
      stem: "某條約中有一款寫道：「日本臣民得在中國通商口岸城邑任便從事各項工藝製造，又得將各項機器任便裝運進口。」這項規定出自哪一個條約？",
      options: ["南京條約", "天津條約", "馬關條約", "辛丑和約"],
      answer: 2,
      explain: "1895 年甲午戰後的馬關條約，除割讓臺灣、澎湖並賠款外，也允許日本在通商口岸設廠製造，其他列強依最惠國待遇跟進，外資工廠大量進入中國。(A)(B) 南京、天津條約是英法等國與清廷所簽，重點在開港、領事裁判權等；(D) 辛丑和約（1901）是八國聯軍後所簽，重點在鉅額賠款與使館區駐兵。"
    },
    {
      points: 2, topic: "自然地理", level: "中",
      stem: "宋元時期，泉州商人駕駛帆船前往東南亞貿易，通常會選在特定季節出發、另一季節返航。依東亞的季風特性，他們最可能如何安排？",
      options: ["夏季乘西南季風南下，冬季乘東北季風返航", "冬季乘東北季風南下，夏季乘西南季風返航", "春季乘西風帶的西風南下，秋季乘信風返航", "全年風向穩定，任何季節出發都可以"],
      answer: 1,
      explain: "東亞冬季吹東北季風，有利從泉州往西南方的東南亞航行；夏季吹西南季風，有利北返。(A) 方向相反；(C) 西風帶在中緯度、風向為西風，不是南北往返的動力；(D) 季風區風向隨季節轉換。"
    },
    {
      points: 2, topic: "法律", level: "中",
      stem: "阿華因案被判刑確定。他認為判決所適用的某項法律條文侵害他受憲法保障的權利。依我國現行制度，他在用盡審級救濟後可以採取的途徑是：",
      options: ["聲請憲法法庭就該法規範及確定終局裁判作成違憲判決", "請立法院院會表決宣告該法律違憲並立即失效", "向監察院請求審查該法律是否違憲", "向最高行政法院聲請宣告該法律違憲"],
      answer: 0,
      explain: "依憲法訴訟法，人民就用盡審級救濟的案件，認為確定終局裁判或其所適用的法規範牴觸憲法，可聲請憲法法庭判決。(B) 立法院可以修法、廢止法律，但不負責違憲審查；(C) 監察院沒有違憲審查權；(D) 法律違憲審查由司法院大法官組成的憲法法庭專屬負責。"
    },
    {
      section: "第貳部分、混合題或非選擇題（占 68 分）",
      sectionNote: "說明：本部分共有 10 題組，選擇題每題 2 分，非選擇題配分標於題末。選擇題為單選題，每題 4 個選項；非選擇題請在作答區作答，答案須包含題目要求的要件，限字題超過字數可能不予計分。",
      passage: "p1", points: 2, topic: "台灣史", level: "易",
      stem: "依據表中 1870–1890 年的變化，下列解釋何者最合理？",
      options: ["北部茶與樟腦出口大幅成長，北部占全臺出口的比重隨之提高", "清廷下令關閉安平、打狗兩港，禁止對外貿易", "南部蔗園因連年颱風全面廢耕，糖不再出口", "日本在北部興建縱貫鐵路，使北部貨物運輸成本大降"],
      answer: 0,
      explain: "表中南部各年仍持續出口糖，只是比重下降；北部的茶、樟腦成長更快，使北部比重（表中示意數值）從約 35% 升到約 70%。(B)(C) 與表中南部仍出口糖不符；(D) 縱貫鐵路由日本總督府在 1908 年完成，不在 1870–1890 年間。"
    },
    {
      passage: "p1", points: 2, topic: "台灣史", level: "中",
      stem: "表中 1890 年前後臺灣樟腦出口量明顯增加，最主要的國際背景是：",
      options: ["英國工業革命開始，需要樟腦作為蒸汽機燃料", "美國南北戰爭爆發，樟腦被用來代替棉花", "日本明治政府全面禁止國內樟腦生產", "西方化學工業發展，製造賽璐珞與無煙火藥需要大量樟腦"],
      answer: 3,
      explain: "19 世紀後期賽璐珞（早期塑膠，用於底片、梳子、撞球等）與無煙火藥都以樟腦為原料，國際需求大增，臺灣是主要產地之一。(A) 工業革命始於 18 世紀後期，燃料是煤；(B)(C) 與史實不符。"
    },
    {
      type: "open", passage: "p1", points: 3, topic: "台灣史", level: "中",
      stem: "根據表中北部、南部出口比重的變化，說明這種經濟變化對清廷治理臺灣的「政治重心」產生什麼影響，並舉出一項清廷在 1875–1895 年間的具體措施作為證據。（作答限 60 字內）",
      limit: "60 字內",
      rubric: [
        "3 分：同時寫出兩個要件，且無錯誤訊息：①政治（行政）重心由南部（臺南）北移；②舉出正確措施，如 1875 年設臺北府、建省後巡撫駐臺北、省會移至臺北等。",
        "1–2 分：只寫對一個要件；或措施年代、名稱不精確（如只寫「臺北變重要」）；或夾帶錯誤訊息（如「日本設臺北州」）。",
        "0 分：兩個要件皆錯或空白。"
      ],
      sample: "北部經濟地位提升，使政治重心由臺南北移；例如 1875 年清廷設立臺北府，建省後巡撫駐在臺北。",
      explain: "臺灣政治中心自荷治、鄭氏到清代前期都在臺南。開港後北部茶、樟腦興起，加上牡丹社事件後清廷積極治台，1875 年沈葆楨奏設臺北府；1885 年建省，劉銘傳駐臺北，1894 年省會正式定於臺北。"
    },
    {
      passage: "p2", points: 2, topic: "地理技能與GIS", level: "中",
      stem: "依據四項篩選條件，六個候選地塊中，哪一個是唯一完全符合條件的地塊？",
      options: ["甲", "丙", "戊", "己"],
      answer: 1,
      explain: "甲距斷層 300 m、己距斷層 450 m，未達 500 m；乙坡度 22% 超過 15%；丁位於淹水潛勢區；戊在國家公園內。只有丙（坡度 5%、距斷層 900 m、非淹水潛勢區、閒置工業用地）四項都符合。"
    },
    {
      type: "open", passage: "p2", points: 4, topic: "地理技能與GIS", level: "難",
      stem: "團隊在 GIS 中處理「距離活動斷層 500 公尺以上」這個條件，以及「把四個條件合併篩選」這個步驟時，分別使用了哪一種空間分析方法？並說明後者如何得出最後的候選地塊。",
      rubric: [
        "4 分：寫出①處理斷層距離用「環域分析」（以斷層線為中心畫出 500 m 範圍並排除）；②合併篩選用「疊圖分析」；③正確說明疊圖原理：把坡度、斷層環域、淹水潛勢、保護區等圖層疊合，取同時符合（或排除不符合）的交集區域。",
        "3 分：①②皆正確，但③說明不完整（如只寫「把圖疊起來」，沒提到取交集或排除）。",
        "1–2 分：只寫對①或②其中之一；或方法名稱錯誤但說明方向正確。",
        "0 分：方法名稱與說明皆錯或空白。"
      ],
      sample: "斷層距離用環域分析，以活動斷層為中心畫出 500 公尺範圍並排除；合併篩選用疊圖分析，把坡度、斷層環域、淹水潛勢、保護區四個圖層疊合，只保留四項條件都符合的交集區域，得到候選地塊。",
      explain: "環域處理「距離」問題，疊圖處理「多條件同時成立」問題。選址題常常先環域、再疊圖。"
    },
    {
      passage: "p2", points: 2, topic: "地理技能與GIS", level: "中",
      stem: "團隊使用的各種資料中，下列哪一種最適合以「網格（raster）資料」的形式儲存與分析？",
      options: ["數值地形模型（各位置的高程）", "活動斷層的分布線", "鄉鎮行政界線", "各國民小學的位置"],
      answer: 0,
      explain: "高程是連續分布在每一個位置上的數值，適合切成格子、每格記一個值，坡度也是由它計算。(B) 線、(C) 面、(D) 點，都適合用向量資料表示。"
    },
    {
      passage: "p3", points: 2, topic: "經濟", level: "中",
      stem: "若政府不介入，下列關於市場均衡量與社會最適產量的敘述，何者正確？",
      options: ["市場均衡量 30 萬單位，社會最適量 40 萬單位，市場生產太少", "市場均衡量與社會最適量都是 40 萬單位", "市場均衡量 40 萬單位，社會最適量 30 萬單位，市場生產過多", "市場均衡量 40 萬單位，社會最適量 20 萬單位"],
      answer: 2,
      explain: "市場均衡：100－Q＝20＋Q，Q＝40、P＝60。社會最適：100－Q＝40＋Q，Q＝30、P＝70。廠商沒負擔污染成本，所以市場產量（40）多於社會最適量（30）。"
    },
    {
      type: "open", passage: "p3", points: 3, topic: "經濟", level: "難",
      stem: "政府打算對廠商每生產 1 單位課徵固定金額的稅，讓市場自己達到社會最適產量。每單位應課多少元？課稅後市場的均衡數量與價格各為多少？請寫出理由。",
      rubric: [
        "3 分：①每單位課 20 元，理由為稅額等於每單位外部成本，使廠商的私人成本等於社會成本；②課稅後均衡數量 30 萬單位、價格 70 元。兩要件皆正確。",
        "1–2 分：只答對一個要件；或稅額正確但理由錯誤、缺漏；或數量、價格只對一項。",
        "0 分：皆錯或空白。"
      ],
      sample: "每單位課 20 元，因為稅額等於每單位污染造成的外部成本，課稅後廠商成本變成 P＝40＋Q，與社會成本相同。新均衡 100－Q＝40＋Q，數量 30 萬單位、價格 70 元。",
      explain: "這種讓外部成本「內部化」的稅稱為皮古稅。課稅後供給線上移 20 元，與社會成本線重合。"
    },
    {
      passage: "p3", points: 2, topic: "經濟", level: "易",
      stem: "除了課稅，下列哪一種處理污染的方式，最屬於「運用市場機制」讓污染減少？",
      options: ["立法全面禁止這項產品的生產", "規定每家工廠都必須裝設同一款污染防治設備", "訂定排放總量，發放可買賣的排放額度，讓廠商自行交易", "舉辦宣導活動，呼籲廠商發揮企業社會責任"],
      answer: 2,
      explain: "總量管制與排放權交易：政府只訂總量，減污成本低的廠商多減、把剩下的額度賣給減污成本高的廠商，透過價格機制以較低成本達成減量。(A)(B) 是直接管制；(D) 是道德勸說，沒有運用價格誘因。"
    },
    {
      passage: "p4", points: 2, topic: "世界史", level: "易",
      stem: "資料一中，英格蘭與威爾斯的城鎮人口在 1851 年超過鄉村人口，最主要的原因是：",
      options: ["黑死病在鄉村大流行，鄉村人口大量死亡", "工廠集中在煤田、港口附近的城鎮，吸引大批農村人口移入", "美洲殖民地獨立後，大批移民返回英國城市", "英國政府立法禁止農民在鄉村居住"],
      answer: 1,
      explain: "工業革命後，工廠需要煤、交通與大量勞工，集中在曼徹斯特、伯明罕等城鎮；農業生產方式改變後，鄉村剩餘人口湧入城市工作，城市迅速擴張。(A) 黑死病在 14 世紀；(C)(D) 都不是主因。"
    },
    {
      type: "open", passage: "p4", points: 3, topic: "世界史", level: "中",
      stem: "資料二呈現工業化帶來的勞動問題。請舉出 19 世紀英國社會回應這類問題的兩種不同方式，並各用一句話說明。",
      rubric: [
        "3 分：寫出兩種正確且不同的方式並說明，例如：①國家立法介入，如工廠法限制童工年齡與工時；②勞工組織工會、爭取權益；③社會主義等思潮批判資本主義；④爭取選舉權擴大（如憲章運動）、讓勞工參政；⑤慈善團體或社會改革者推動救濟與教育。",
        "1–2 分：只寫出一種；或兩種都對但說明含糊；或其中一項錯誤（如「實施全民健保」等時代錯誤）。",
        "0 分：皆錯或空白。"
      ],
      sample: "一、國會通過工廠法，限制童工的年齡與工作時數，由國家介入保護勞工。二、勞工組成工會，以集體力量向雇主爭取較高工資與較短工時。",
      explain: "1833 年工廠法禁止紡織廠雇用 9 歲以下兒童，並限制兒童工時，且設置工廠檢查員；1830–40 年代的憲章運動要求成年男子普選權；工會在 1871 年取得合法地位。"
    },
    {
      passage: "p5", points: 2, topic: "人文地理", level: "易",
      stem: "依據圖中資料，該國從「高齡社會」進入「超高齡社會」大約歷時幾年？",
      options: ["25 年", "7 年", "32 年", "14 年"],
      answer: 1,
      explain: "65 歲以上占 14%（高齡社會）是 2018 年，占 20%（超高齡社會）是 2025 年，相隔約 7 年。(A) 是高齡化社會到高齡社會（1993→2018）；(C) 是 1993→2025。"
    },
    {
      type: "open", passage: "p5", points: 3, topic: "人文地理", level: "中",
      stem: "依據表中 2025 年的年齡結構，計算該國的「扶老比」（取到小數第一位），並說明這種人口結構對地方政府的公共服務需求可能產生的一項影響。",
      rubric: [
        "3 分：①扶老比＝20.1 ÷ 68.4 × 100 ≈ 29.4（寫 29.4 或約 29 皆可）；②合理說明一項影響，如長期照顧、醫療、無障礙設施、送餐與社區照顧據點需求增加，或學校、托育需求相對減少而需轉型。兩要件皆正確。",
        "1–2 分：只答對一個要件；或計算方法正確但數值錯誤；或影響說明過於籠統（如「政府壓力變大」）。",
        "0 分：皆錯或空白。"
      ],
      sample: "扶老比＝20.1÷68.4×100≈29.4，約每 100 位工作年齡人口要扶養 29 位老人。地方政府需要增設長照服務與社區照顧據點，並改善無障礙交通設施。",
      explain: "扶老比的分母是 15–64 歲人口，不是總人口；如果算成 20.1（直接用比例）就錯了。"
    },
    {
      passage: "p5", points: 2, topic: "社會文化", level: "中",
      stem: "面對資料中的人口變化，下列哪一項措施最直接屬於「調整社會保險制度，以減輕年金財務壓力」？",
      options: ["增設公共托嬰中心，提高家長生育意願", "放寬外籍移工的引進名額", "逐步提高勞工保險老年年金的請領年齡", "發放新生兒生育津貼"],
      answer: 2,
      explain: "勞保老年年金屬社會保險給付，延後請領年齡可減少給付年數，減輕財務壓力（我國勞保條例規定請領年齡由 60 歲逐步提高到 65 歲）。(A)(D) 是鼓勵生育的福利政策；(B) 是勞動力政策，都不是調整社會保險本身。"
    },
    {
      passage: "p6", points: 2, topic: "法律", level: "中",
      stem: "若以我國憲法第 23 條的精神檢視這項規定，政府限制人民集會自由時，必須符合下列哪一項要求？",
      options: ["只要由行政機關發布命令，就可以自行決定限制範圍", "只要市議會多數議員同意，任何限制都合憲", "須以法律或有法律明確授權的規範為之，並為防止妨礙他人自由、維持社會秩序等目的所必要", "只要目的正當，不必考慮手段對人民權利的影響"],
      answer: 2,
      explain: "憲法第 23 條：所列自由權利，除為防止妨礙他人自由、避免緊急危難、維持社會秩序或增進公共利益所必要者外，不得以法律限制之。這包含法律保留（須以法律或授權規範）與比例原則（必要）。(A) 違反法律保留；(B) 多數決也不能任意侵害基本權；(D) 忽略比例原則。"
    },
    {
      type: "open", passage: "p6", points: 4, topic: "法律", level: "難",
      stem: "請以比例原則中的「適當性」與「必要性」兩項子原則，分別檢驗這項「全年全天禁止集會遊行」的規定，並說明是否符合。",
      rubric: [
        "4 分：①適當性：禁止集會確實有助於減少壅塞、維持交通，符合適當性；②必要性：存在侵害較小、同樣能維持交通的手段（如限定尖峰時段、特定幹道、事先申請與規劃替代路線），全面禁止不是最小侵害，不符合必要性。兩項判斷與理由皆正確。",
        "3 分：兩項判斷正確，但其中一項理由不完整（如必要性沒有指出替代手段）。",
        "1–2 分：只正確檢驗一項；或混淆兩項子原則（如用「侵害太大」說明適當性）。",
        "0 分：皆錯或空白。"
      ],
      sample: "適當性：禁止集會可以減少道路壅塞，手段有助於達成維持交通的目的，符合。必要性：改為只限尖峰時段與特定幹道、要求事先申請並規劃替代路線，同樣能維持交通且對集會自由侵害較小，全面全天禁止不是最小侵害手段，不符合必要性。",
      explain: "比例原則三關：適當性（手段有助於目的）、必要性（同樣有效手段中選侵害最小者）、衡平性（損害不得顯失均衡於利益）。本題資料已提示替代手段，是必要性的關鍵。"
    },
    {
      passage: "p7", points: 2, topic: "東亞史", level: "難",
      stem: "比較資料乙與資料丙，下列敘述何者最適當？",
      options: ["資料丙確立國會至上，皇帝只是虛位象徵", "資料丙仿效資料乙，強調君主地位神聖並由君主統治國家", "資料乙是該國在第二次世界大戰戰敗後，由盟軍主導制定", "資料丙頒布後，清廷隨即召開國會、實施責任內閣制"],
      answer: 1,
      explain: "資料乙是 1889 年《大日本帝國憲法》，資料丙是 1908 年清廷《欽定憲法大綱》，兩者用語幾乎一致（萬世一系、神聖不可侵犯），可見清末預備立憲以明治憲法為藍本，保留君主大權。(A) 與內容相反；(C) 戰後由盟軍主導的是 1946 年日本國憲法；(D) 清廷定九年預備期，1911 年成立的是「皇族內閣」，不久清朝即滅亡。"
    },
    {
      passage: "p7", points: 2, topic: "東亞史", level: "中",
      stem: "資料甲作者對於學習西方的主張，最接近下列何者？",
      options: ["以傳統經史義理為根本，同時吸收西方的政治、技藝與歷史知識", "全面揚棄傳統學問，改以西方學術為一切標準", "西學有害人心，應全面禁止士人學習", "應推翻帝制、建立共和政體，才能真正學習西方"],
      answer: 0,
      explain: "「舊學為體，新學為用，不使偏廢」：以四書五經等舊學為根本，西政、西藝、西史等新學為應用，即中體西用。(B)(C) 都違反「不使偏廢」；(D) 是革命派主張，張之洞屬朝廷重臣。"
    },
    {
      type: "open", passage: "p7", points: 4, topic: "東亞史", level: "難",
      stem: "（1）從資料甲到資料丙，清末改革的重點從哪一個層面擴展到哪一個層面？（2）1905 年前後，清廷內外要求立憲的聲音大增，請舉出一項當時的國際事件，並說明它為何讓許多人認為應該立憲。",
      rubric: [
        "4 分：（1）指出從器物、技術、學術的學習（以傳統為體）擴展到政治制度（憲政、君主立憲）的改革，2 分；（2）舉出日俄戰爭（1904–1905）日本戰勝俄國，並說明時人認為這是「立憲國戰勝專制國」，2 分。",
        "3 分：（1）（2）皆答對方向，但其中一項說明不完整。",
        "1–2 分：只答對一小題；或（2）事件正確但未說明與立憲的關聯；或事件錯誤（如寫「甲午戰爭」但說明合理者給 1 分）。",
        "0 分：皆錯或空白。"
      ],
      sample: "（1）從以傳統為本、學習西方技藝與學術，擴展到仿效日本的政治制度改革，也就是君主立憲。（2）日俄戰爭中日本擊敗俄國，許多人認為這是立憲的日本戰勝專制的俄國，因此主張中國也應立憲才能富強。",
      explain: "1905 年日俄戰爭結束，清廷派五大臣出洋考察憲政，1906 年宣布預備仿行立憲，1908 年頒布《欽定憲法大綱》。"
    },
    {
      passage: "p8", points: 2, topic: "自然地理", level: "中",
      stem: "依據氣候圖，這個城市最可能是下列哪一個？",
      options: ["新加坡", "印度孟買", "義大利羅馬", "俄羅斯莫斯科"],
      answer: 2,
      explain: "最冷月約 8°C、最熱月約 25°C，夏季（6–8 月）降水最少、秋冬多雨，是夏乾冬雨的地中海型氣候，羅馬符合。(A) 新加坡終年高溫多雨；(B) 孟買夏季季風帶來豪雨，冬乾；(D) 莫斯科冬季均溫在 0°C 以下。"
    },
    {
      type: "open", passage: "p8", points: 3, topic: "自然地理", level: "中",
      stem: "請先依據氣候圖，指出這個城市降水的季節分配特徵，再從「氣壓帶與風帶的季節移動」說明形成原因。（作答限 50 字內）",
      limit: "50 字內",
      rubric: ["3 分：三個要件皆正確：①依圖指出降水特徵為夏季乾燥、冬季（或秋冬）多雨；②夏季副熱帶高壓北移籠罩，盛行下沉氣流，乾燥少雨；③冬季氣壓帶南移，受西風帶（與鋒面、溫帶氣旋）影響而降雨。", "1–2 分：每答對一個要件得 1 分；方向寫反（如「冬季副熱帶高壓北移」）的要件不給分；只寫「夏天熱所以乾」等未提氣壓帶、風帶者，原因部分不給分。", "0 分：皆錯或空白。"],
      sample: "夏乾冬雨。夏季副熱帶高壓北移籠罩，氣流下沉而乾燥；冬季氣壓帶南移，受西風帶影響而多雨。",
      explain: "地中海型氣候分布在約南北緯 30°–40° 的大陸西岸，正好位在副熱帶高壓與西風帶季節交替的地帶。"
    },
    {
      passage: "p9", points: 2, topic: "政治", level: "難",
      stem: "依據甲國的分配規則，C 黨最後可以獲得幾席？",
      options: ["14 席", "13 席", "16 席", "15 席"],
      answer: 3,
      explain: "E 黨 4% 未達門檻。達門檻政黨得票合計 96%。A：42/96×100＝43.75；B：34.375；C：14.583；D：7.292。整數部分 43＋34＋14＋7＝98 席，剩 2 席依小數大小給 A（0.75）與 C（0.583）。C 黨共 15 席（A 44、B 34、D 7）。"
    },
    {
      type: "open", passage: "p9", points: 3, topic: "政治", level: "難",
      stem: "甲國設定 5% 政黨門檻，請說明設置門檻的一項主要目的，以及這項規定對投票給 E 黨的選民造成什麼影響。",
      rubric: [
        "3 分：①目的：避免國會小黨林立、過度分散，有利於形成穩定多數、提高議事與組閣效率；②影響：E 黨的 4% 選票無法轉換成席次，這些選民的偏好在國會中沒有代表（選票被浪費），得票率與席次率的比例性下降。兩要件皆正確。",
        "1–2 分：只答對一個要件；或說明不精確（如只寫「對小黨不公平」而未說明原因）。",
        "0 分：皆錯或空白。"
      ],
      sample: "門檻的目的在避免小黨林立、國會過度分散，讓多數較容易形成，政局較穩定。但 E 黨得到的 4% 選票分不到任何席次，這些選民的意見在國會中沒有代表。",
      explain: "比例代表制的優點是比例性高，但門檻會犧牲部分比例性以換取政治穩定。我國立委不分區選舉也設有 5% 門檻。"
    },
    {
      type: "open", passage: "p9", points: 3, topic: "政治", level: "中",
      stem: "資料中我國憲法增修條文對不分區立委婦女名額的規定，體現的是「形式平等」還是「實質平等」？請寫出其一並說明理由。（作答限 40 字內）",
      limit: "40 字內",
      rubric: [
        "3 分：①寫出實質平等；②理由：考量女性長期在政治參與上處於弱勢，以保障名額（優惠性差別待遇、積極平權措施）給予合理差別待遇，以達到結果上的平等。兩要件皆正確。",
        "1–2 分：判斷正確但理由不完整（如只寫「保護女性」）；或理由正確但用詞不精準。",
        "0 分：寫形式平等，或空白。"
      ],
      sample: "實質平等。因女性長期在政治參與居弱勢，以保障名額給予合理差別待遇，促進結果平等。",
      explain: "形式平等是「相同對待」；實質平等是考量處境差異，「等者等之、不等者不等之」，對弱勢者採取積極措施。"
    },
    {
      passage: "p10", points: 2, topic: "台灣史", level: "中",
      stem: "嘉南大圳完工後，嘉南平原最可能出現下列哪一項變化？",
      options: ["成為臺灣最主要的茶葉產區", "政府在當地設立臺灣第一個加工出口區", "因水源充足，整個灌區每年都改種水稻，不再需要輪作", "灌溉面積大幅擴大，許多原本只能看天耕作的土地可以輪流種植水稻與甘蔗"],
      answer: 3,
      explain: "嘉南大圳使原本依賴雨水的「看天田」得到灌溉，稻作與甘蔗產量提升，嘉南平原成為重要穀倉。(A) 茶以北部丘陵為主；(B) 第一個加工出口區是 1966 年的高雄加工出口區；(C) 與資料中「水量不足、實施三年輪作」矛盾。"
    },
    {
      type: "open", passage: "p10", points: 3, topic: "區域地理", level: "難",
      stem: "結合資料中的氣候與水資源條件，說明嘉南大圳為什麼要實施「三年輪作」，以及這個制度如何解決問題。",
      rubric: [
        "3 分：①原因：嘉南平原降雨集中於夏半年、冬半年乾旱，可用水量不足以讓整個灌區同時種植需水量大的水稻；②做法：把灌區分成三區，每年只有一區種水稻（需大量灌溉），其他區種需水較少的甘蔗與雜作，輪流供水，使有限水量分配給更大的面積、每塊地輪流受益。兩要件皆正確。",
        "1–2 分：只答對一個要件；或只寫「水不夠所以輪流」，未說明作物需水差異或分區輪替。",
        "0 分：皆錯或空白。"
      ],
      sample: "嘉南平原降雨集中在夏季、冬半年乾旱，水量不夠整區同時種水稻。因此分成三區，每年一區種需水多的水稻，另兩區種需水較少的甘蔗和雜作，輪流供水，讓有限的水灌溉更大面積。",
      explain: "三年輪作的關鍵是「不同作物需水量不同」與「分區輪流給水」，體現自然環境限制下的人地互動。"
    },
    {
      passage: "p10", points: 2, topic: "自然地理", level: "易",
      stem: "臺灣年雨量遠高於世界平均，卻仍常在枯水期面臨缺水。下列何者是最主要的自然原因？",
      options: ["降雨季節分布不均，加上河川短促、坡陡流急，雨水很快流入海中，豐水期與枯水期流量差異大", "河川多流經沙漠地區，河水大量蒸發", "主要水源依賴高山冰雪融水，冬季融水量少", "石灰岩地形廣布，地表水多滲入地下河流失"],
      answer: 0,
      explain: "臺灣地形陡峭、河川短，降雨又集中在夏半年，大量雨水在短時間內流入海洋，河川流量季節變化大（河況係數大），因此需要水庫與埤圳蓄水調節。(B)(C)(D) 都不符臺灣的自然環境。"
    }
  ]
};
