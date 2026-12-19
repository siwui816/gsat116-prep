(window.SETS = window.SETS || []).push({
  subject: "mathb",
  key: "2",
  title: "第二回",
  scope: "與第一回相同",
  passages: {
    p1: {
      title: "閱讀下文，回答第 18–20 題",
      html: "<p>某水產養殖場以戶外水池培養餵食魚苗用的綠藻，整理出下列三份資料（皆為模擬資料）。</p><p><b>資料一</b>　水溫：從上午 9 時開始記錄，t 小時後的水溫為 T（°C）。水溫以 24 小時為週期規律變化，其圖形可視為正弦函數圖形（圖見第 18 題）。</p><p><b>資料二</b>　濃度：藻細胞的濃度<b>按比例成長</b>，也就是每經過 1 天，濃度都變為前一天同一時刻的固定倍數。實驗池的紀錄如下表。</p><table><thead><tr><th>時間</th><th>第 0 天</th><th>第 6 天</th></tr></thead><tbody><tr><td>濃度（萬個／毫升）</td><td>5</td><td>20</td></tr></tbody></table><p><b>資料三</b>　乾重：採收後把各池的綠藻烘乾秤重。甲區 5 池的乾重（公克）依序為 44、48、50、52、56；乙區也有 5 池，只留下統計結果：平均數 56 公克、標準差 4 公克。</p>"
    }
  },
  questions: [
    {
      section: "第壹部分、選擇（填）題（占 85 分）　一、單選題（占 35 分）",
      sectionNote: "第 1 題至第 7 題，每題 5 分。每題有 5 個選項，其中只有一個是正確或最適當的選項。各題答對者，得該題全部的分數；答錯、未作答或劃記多於一個選項者，該題以零分計算。",
      points: 5,
      topic: "數與式・指數對數",
      level: "易",
      stem: "某農會用自動分級機挑選芒果，只收<b>實際重量</b>在 126 公克以上、138 公克以下（含 126、138 公克）的小型芒果。工作人員發現機器的讀數固定比實際重量<b>多 3 公克</b>，一時無法校正，只好修改機器的篩選條件。設機器讀數為 y 公克，則篩選條件應設為下列哪一個？",
      options: [
        "|y − 129| ≤ 6",
        "|y − 132| ≤ 6",
        "|y − 135| ≤ 6",
        "|y − 132| ≤ 9",
        "|y − 135| ≤ 12"
      ],
      answer: 2,
      explain: "實際重量為 y − 3，所以 126 ≤ y − 3 ≤ 138，即 129 ≤ y ≤ 141。中點是 (129 + 141)/2 = 135，兩端到中點的距離是 6，條件為 <b>|y − 135| ≤ 6</b>。(A) 是把讀數當成比實際少 3 公克；(B) 是實際重量的條件，忘了讀數多 3 公克；(D) 的範圍是 123 到 141，會收進太輕的芒果；(E) 把全長 12 當成到中點的距離，範圍變成 123 到 147。"
    },
    {
      points: 5,
      topic: "數據分析",
      level: "易",
      stem: "某校公布全體高二學生三項體能測驗的統計結果，以及小嵐的成績如下表（模擬資料）。800 公尺跑走的秒數<b>越少</b>代表表現越好，另外兩項的數值越大代表表現越好。若以「成績比平均好幾個標準差」來比較，小嵐三項表現由最好到最差的順序為何？<table><thead><tr><th>項目</th><th>平均</th><th>標準差</th><th>小嵐</th></tr></thead><tbody><tr><td>立定跳遠（公分）</td><td>180</td><td>20</td><td>205</td></tr><tr><td>800 公尺跑走（秒）</td><td>240</td><td>20</td><td>210</td></tr><tr><td>坐姿體前彎（公分）</td><td>28</td><td>8</td><td>36</td></tr></tbody></table>",
      options: [
        "跑走、立定跳遠、坐姿體前彎",
        "跑走、坐姿體前彎、立定跳遠",
        "立定跳遠、跑走、坐姿體前彎",
        "立定跳遠、坐姿體前彎、跑走",
        "坐姿體前彎、立定跳遠、跑走"
      ],
      answer: 0,
      explain: "立定跳遠比平均好 (205 − 180)/20 = 1.25 個標準差；跑走秒數越少越好，比平均好 (240 − 210)/20 = 1.5 個標準差；坐姿體前彎比平均好 (36 − 28)/8 = 1 個標準差。順序是<b>跑走、立定跳遠、坐姿體前彎</b>。(B) 把立定跳遠和坐姿體前彎排反；(C) 把跑走和立定跳遠排反；(D) 是把跑走的標準化分數 −1.5 直接當成最差；(E) 是忘了跑走要看反方向，而且把 1 排在 1.25 前面。"
    },
    {
      points: 5,
      topic: "機率與列聯表",
      level: "易",
      stem: "某書店隨機調查 200 位顧客「是否為會員」與「是否購買文具」，結果如下表，其中兩格被咖啡漬蓋住。從這 200 人中隨機抽出 1 人，已知「抽到會員」與「抽到購買文具的人」這兩個事件<b>獨立</b>，則會員中購買文具的有多少人？<table><thead><tr><th></th><th>購買文具</th><th>未購買文具</th><th>合計</th></tr></thead><tbody><tr><td>會員</td><td>（污損）</td><td>（污損）</td><td>120</td></tr><tr><td>非會員</td><td>28</td><td>52</td><td>80</td></tr></tbody></table>",
      options: ["28 人", "42 人", "52 人", "60 人", "92 人"],
      answer: 1,
      explain: "兩事件獨立，表示會員與非會員購買文具的<b>比例相同</b>。非會員的比例是 28/80 = 0.35，所以會員中有 120 × 0.35 = <b>42</b> 人。驗算：P(會員) × P(買文具) = (120/200) × (70/200) = 0.21 = 42/200。(A) 誤以為獨立是「人數」相同；(C) 52 是非會員中未購買的人數；(D) 誤以為獨立就是各占一半；(E) 92 是 120 − 28，表示把 28 當成會員的格子去減。"
    },
    {
      points: 5,
      topic: "圓錐截痕・透視",
      level: "中",
      stem: "一個密閉的透明圓錐形容器，半頂角（母線與軸的夾角）為 25°，裡面裝了一些有顏色的水。將容器的頂點固定在桌面上，慢慢把它放倒，令軸與鉛直線的夾角為 θ（側視示意圖如下），水靜止時水面保持水平。當 θ 為下列哪一個角度時，水面與圓錐側面的交線為<b>拋物線</b>的一部分？",
      fig: "<svg viewBox='0 0 340 232' width='340' role='img' aria-label='密閉的圓錐形容器頂點朝下、傾斜放置的側視圖，標出軸與鉛直線的夾角 θ 和 25 度的半頂角'><polygon points='110,215 123.2,140 239.9,140' fill='var(--bluesoft)' stroke='none' stroke-width='1.5'/><line x1='123.2' y1='140' x2='239.9' y2='140' stroke='var(--blue)' stroke-width='2'/><line x1='110' y1='215' x2='110' y2='30' stroke='var(--mute)' stroke-width='1.3' stroke-dasharray='5 4'/><line x1='110' y1='215' x2='217.8' y2='61' stroke='var(--mute)' stroke-width='1.3' stroke-dasharray='5 4'/><polygon points='110,215 139.5,47.6 257.2,130' fill='none' stroke='var(--ink)' stroke-width='2'/><polyline points='110,179 111.4,179 112.7,179.1 114.1,179.2 115.5,179.4 116.8,179.7 118.2,179.9 119.5,180.3 120.8,180.7 122.1,181.1 123.4,181.6 124.7,182.1 125.9,182.7 127.1,183.3 128.3,184 129.5,184.7 130.6,185.5' fill='none' stroke='var(--red)' stroke-width='1.5'/><polyline points='137.5,175.7 138.6,176.4 139.6,177.2 140.7,178.1 141.6,178.9 142.6,179.8 143.6,180.7 144.5,181.6 145.4,182.6 146.3,183.5 147.1,184.5 147.9,185.6 148.7,186.6 149.5,187.7 150.2,188.8 150.9,189.9 151.6,191' fill='none' stroke='var(--green)' stroke-width='1.5'/><text x='129.1' y='172.8' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>θ</text><text x='160.7' y='175.4' font-size='13' fill='var(--green)' text-anchor='middle'>25°</text><text x='104' y='42' font-size='13' fill='var(--mute)' text-anchor='end'>鉛直線</text><text x='223.8' y='67' font-size='13' fill='var(--mute)' text-anchor='start'>軸</text><text x='247.9' y='154' font-size='13' fill='var(--blue)' text-anchor='start'>水面</text><text x='226.4' y='96.8' font-size='13' fill='var(--ink)' text-anchor='start'>上蓋</text></svg>",
      options: ["0°", "25°", "50°", "65°", "90°"],
      answer: 3,
      explain: "水面是水平的，所以軸與<b>水面</b>的夾角是 90° − θ。截面與軸的夾角等於半頂角 25° 時（水面平行某一條母線），交線才是拋物線：90° − θ = 25°，θ = <b>65°</b>。(A) 水面垂直軸，交線是圓；(B) 軸與水面夾 65°，大於 25°，是橢圓（或其一部分），這是把 θ 直接當成截面與軸的夾角；(C) 軸與水面夾 40°，大於 25°，是橢圓（或其一部分）；(E) 軸與水面平行，夾角 0° 小於 25°，是雙曲線一支的一部分（水面恰好通過軸時則為兩條直線），不會是拋物線。"
    },
    {
      points: 5,
      topic: "排列組合",
      level: "中",
      stem: "圖書館要安排 6 位志工在週一、週三、週五值班，每天 2 人，每人恰值班一天。其中小芸週一有事，不能排週一；小芸和小哲想認識新朋友，希望<b>不要</b>排在同一天。則共有幾種安排方法？",
      options: ["36", "48", "60", "72", "90"],
      answer: 1,
      explain: "先排小芸：週三或週五，2 種。再選和小芸同一天的夥伴：不能是小哲，從其他 4 人選 1 人，4 種。剩下 4 人分到另外兩天、每天 2 人：C(4,2) = 6 種。共 2 × 4 × 6 = <b>48</b> 種。(C) 60 只考慮小芸不排週一；(D) 72 只考慮兩人不同天；(E) 90 = C(6,2) × C(4,2) 是完全沒有限制的排法；(A) 36 是把可以選的夥伴誤算成 3 人。"
    },
    {
      points: 5,
      topic: "多項式",
      level: "中",
      stem: "某水上樂園設計一座滑水道，側面曲線如下圖的實線，可用<b>三次函數</b> y = f(x)（0 ≤ x ≤ 8，單位：公尺）表示，y 為離地高度。已知圖形的對稱中心為 M(4, 5)，在 M 附近圖形近似於直線 y = −(3/2)x + 11，且起點高度 f(0) = 9。則 f(x) 的 x<sup>3</sup> 項係數為何？",
      fig: "<svg viewBox='0 0 340 224' width='340' role='img' aria-label='滑水道側面曲線，起點在縱軸上高度 9 的點，對稱中心為點 M(4, 5)，虛線為 M 附近的近似直線'><line x1='40' y1='200' x2='300' y2='200' stroke='var(--ink)' stroke-width='1.5'/><line x1='60' y1='212' x2='60' y2='8' stroke='var(--ink)' stroke-width='1.5'/><text x='306' y='205' font-size='13' fill='var(--ink)' text-anchor='start'>x</text><text x='48' y='18' font-size='13' fill='var(--ink)' text-anchor='end'>y</text><text x='52' y='215' font-size='13' fill='var(--ink)' text-anchor='end'>O</text><line x1='82' y1='13' x2='198' y2='187' stroke='var(--mute)' stroke-width='1.5' stroke-dasharray='5 4'/><polyline points='60,20 64,20.3 68,21.2 72,22.6 76,24.5 80,26.9 84,29.7 88,33 92,36.6 96,40.7 100,45 104,49.6 108,54.6 112,59.7 116,65.1 120,70.6 124,76.3 128,82.1 132,88 136,94 140,100 144,106 148,112 152,117.9 156,123.7 160,129.4 164,134.9 168,140.3 172,145.4 176,150.4 180,155 184,159.3 188,163.4 192,167 196,170.3 200,173.1 204,175.5 208,177.4 212,178.8 216,179.7 220,180' fill='none' stroke='var(--blue)' stroke-width='2.5'/><circle cx='60' cy='20' r='4' fill='var(--red)'/><circle cx='140' cy='100' r='4' fill='var(--red)'/><text x='50' y='36' font-size='13' fill='var(--red)' text-anchor='end'>9</text><text x='150' y='98' font-size='13' fill='var(--red)' text-anchor='start'>M(4, 5)</text><text x='99' y='20' font-size='13' fill='var(--mute)' text-anchor='start'>y = −(3/2)x + 11</text></svg>",
      options: ["1/32", "1/16", "−1/32", "−1/16", "−5/32"],
      answer: 0,
      explain: "對稱中心為 (4, 5)，可設 f(x) = a(x − 4)<sup>3</sup> + p(x − 4) + 5。在中心附近 (x − 4)<sup>3</sup> 很小可忽略，圖形近似 y = p(x − 4) + 5，與 y = −(3/2)x + 11 = −(3/2)(x − 4) + 5 比較，得 p = −3/2。代入 f(0) = 9：−64a + 6 + 5 = 9，a = <b>1/32</b>。(B) 是漏掉一次項又弄錯正負號；(C) 是解 −64a = −2 時弄錯正負號；(D) 是漏掉一次項，只解 −64a + 5 = 9；(E) 是把 p 誤當成 +3/2。"
    },
    {
      points: 5,
      topic: "空間・經緯線・展開圖",
      level: "難",
      stem: "航海上的 1 海里，定義為沿著經線移動緯度 1 分的距離，所以沿經線移動緯度 1° 為 60 海里。將地球視為一個球，一艘研究船從南緯 50°、東經 170° 出發，先沿經線往<b>正南</b>航行 600 海里，再沿緯線往<b>正東</b>航行 600 海里。此時船的經度為何？",
      options: ["東經 160°", "東經 175°", "180°", "西經 175°", "西經 170°"],
      answer: 4,
      explain: "往南 600 海里是緯度 600 ÷ 60 = 10°，到達南緯 60°。南緯 60° 的緯線圈半徑是地球半徑的 cos60° = 1/2，所以在這條緯線上經度 1° 只有 60 × 1/2 = 30 海里，往東 600 海里是經度 20°。東經 170° 往東 10° 到 180°，再往東 10° 就是<b>西經 170°</b>。(A) 是往西走了 10°；(B) 把 10° 又乘以 1/2，方向弄反，緯線圈變小時同樣的距離會跨過<b>更多</b>經度；(C) 把緯線上的 1° 也當成 60 海里；(D) 的經度差只有 15°，換算成距離是 450 海里，不是 600 海里。"
    },
    {
      section: "二、多選題（占 25 分）",
      sectionNote: "第 8 題至第 12 題，每題 5 分。每題有 5 個選項，其中至少有一個是正確的選項。各題之選項獨立判定，所有選項均答對者，得 5 分；答錯 1 個選項者，得 3 分；答錯 2 個選項者，得 1 分；答錯多於 2 個選項或所有選項均未作答者，該題以零分計算。",
      type: "multi",
      points: 5,
      topic: "數據分析",
      level: "易",
      stem: "某外送平台上甲、乙、丙三家飲料店各有 20 位顧客給星等（1 至 5 星），人數分布如下圖（模擬資料）。下列哪些選項是正確的？",
      fig: "<svg viewBox='0 0 340 184' width='340' role='img' aria-label='甲、乙、丙三家飲料店的星等評分人數長條圖，1 到 5 星人數依序為甲 0、0、4、12、4，乙 4、0、0、4、12，丙 4、12、4、0、0'><line x1='8' y1='145' x2='108' y2='145' stroke='var(--ink)' stroke-width='1.5'/><text x='58' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>甲店</text><text x='18' y='141' font-size='12' fill='var(--ink)' text-anchor='middle'>0</text><text x='18' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>1</text><text x='38' y='141' font-size='12' fill='var(--ink)' text-anchor='middle'>0</text><text x='38' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>2</text><rect x='53' y='113' width='10' height='32' fill='var(--blue)'/><text x='58' y='109' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><text x='58' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>3</text><rect x='73' y='49' width='10' height='96' fill='var(--blue)'/><text x='78' y='45' font-size='12' fill='var(--ink)' text-anchor='middle'>12</text><text x='78' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>4</text><rect x='93' y='113' width='10' height='32' fill='var(--blue)'/><text x='98' y='109' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><text x='98' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>5</text><line x1='120' y1='145' x2='220' y2='145' stroke='var(--ink)' stroke-width='1.5'/><text x='170' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>乙店</text><rect x='125' y='113' width='10' height='32' fill='var(--blue)'/><text x='130' y='109' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><text x='130' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>1</text><text x='150' y='141' font-size='12' fill='var(--ink)' text-anchor='middle'>0</text><text x='150' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>2</text><text x='170' y='141' font-size='12' fill='var(--ink)' text-anchor='middle'>0</text><text x='170' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>3</text><rect x='185' y='113' width='10' height='32' fill='var(--blue)'/><text x='190' y='109' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><text x='190' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>4</text><rect x='205' y='49' width='10' height='96' fill='var(--blue)'/><text x='210' y='45' font-size='12' fill='var(--ink)' text-anchor='middle'>12</text><text x='210' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>5</text><line x1='232' y1='145' x2='332' y2='145' stroke='var(--ink)' stroke-width='1.5'/><text x='282' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>丙店</text><rect x='237' y='113' width='10' height='32' fill='var(--blue)'/><text x='242' y='109' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><text x='242' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>1</text><rect x='257' y='49' width='10' height='96' fill='var(--blue)'/><text x='262' y='45' font-size='12' fill='var(--ink)' text-anchor='middle'>12</text><text x='262' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>2</text><rect x='277' y='113' width='10' height='32' fill='var(--blue)'/><text x='282' y='109' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><text x='282' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>3</text><text x='302' y='141' font-size='12' fill='var(--ink)' text-anchor='middle'>0</text><text x='302' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>4</text><text x='322' y='141' font-size='12' fill='var(--ink)' text-anchor='middle'>0</text><text x='322' y='160' font-size='12' fill='var(--mute)' text-anchor='middle'>5</text><text x='170' y='179' font-size='12' fill='var(--mute)' text-anchor='middle'>橫軸：星等　　長條上方的數字：人數</text></svg>",
      options: [
        "乙店星等的中位數為 4 星",
        "甲店與乙店的平均星等相同",
        "三家店中，甲店星等的標準差最大",
        "甲店與丙店星等的標準差相同",
        "若乙店再增加 1 位給 4 星的顧客，則乙店星等的標準差會變大"
      ],
      answer: [1, 3],
      explain: "(A) 乙店由小到大排列，第 10、11 位都是 5 星（5 星有 12 人），中位數是 5 星，錯誤。(B) 甲店平均 (3×4 + 4×12 + 5×4)/20 = 80/20 = 4；乙店平均 (1×4 + 4×4 + 5×12)/20 = 80/20 = 4，相同，正確。(C) 甲店變異數 (4×1 + 12×0 + 4×1)/20 = 0.4；乙店變異數 (4×9 + 4×0 + 12×1)/20 = 2.4，乙店最大，錯誤。(D) 丙店的分布是把甲店整個往左移 2 星，散布程度不變，標準差同為 √0.4，正確。(E) 新增的 4 星剛好等於平均，平均不變、與平均差的平方和仍是 48，但人數由 20 變 21，變異數變小，標準差會<b>變小</b>，錯誤。"
    },
    {
      type: "multi",
      points: 5,
      topic: "空間・經緯線・展開圖",
      level: "中",
      stem: "某博物館的展示櫃是一個長方體 ABCD-EFGH，底面 ABCD 在下、頂面 EFGH 在上，E、F、G、H 分別在 A、B、C、D 的正上方。已知 AB = 4、BC = 3、AE = 12（單位：分公尺），如下圖。下列哪些選項是正確的？",
      fig: "<svg viewBox='0 0 340 236' width='340' role='img' aria-label='長方體展示櫃 ABCD-EFGH，底面 ABCD，AB 長 4、BC 長 3、AE 長 12'><line x1='120' y1='205' x2='146' y2='188' stroke='var(--mute)' stroke-width='1.3' stroke-dasharray='5 4'/><line x1='146' y1='188' x2='202' y2='188' stroke='var(--mute)' stroke-width='1.3' stroke-dasharray='5 4'/><line x1='146' y1='188' x2='146' y2='20' stroke='var(--mute)' stroke-width='1.3' stroke-dasharray='5 4'/><line x1='120' y1='205' x2='176' y2='205' stroke='var(--ink)' stroke-width='1.8'/><line x1='176' y1='205' x2='202' y2='188' stroke='var(--ink)' stroke-width='1.8'/><line x1='120' y1='205' x2='120' y2='37' stroke='var(--ink)' stroke-width='1.8'/><line x1='176' y1='205' x2='176' y2='37' stroke='var(--ink)' stroke-width='1.8'/><line x1='202' y1='188' x2='202' y2='20' stroke='var(--ink)' stroke-width='1.8'/><line x1='120' y1='37' x2='176' y2='37' stroke='var(--ink)' stroke-width='1.8'/><line x1='176' y1='37' x2='202' y2='20' stroke='var(--ink)' stroke-width='1.8'/><line x1='202' y1='20' x2='146' y2='20' stroke='var(--ink)' stroke-width='1.8'/><line x1='146' y1='20' x2='120' y2='37' stroke='var(--ink)' stroke-width='1.8'/><text x='112' y='209' font-size='14' fill='var(--blue)' text-anchor='end' font-weight='700'>A</text><text x='176' y='223' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='700'>B</text><text x='210' y='192' font-size='14' fill='var(--blue)' text-anchor='start' font-weight='700'>C</text><text x='141' y='182' font-size='14' fill='var(--blue)' text-anchor='end' font-weight='700'>D</text><text x='112' y='41' font-size='14' fill='var(--blue)' text-anchor='end' font-weight='700'>E</text><text x='182' y='51' font-size='14' fill='var(--blue)' text-anchor='start' font-weight='700'>F</text><text x='210' y='24' font-size='14' fill='var(--blue)' text-anchor='start' font-weight='700'>G</text><text x='142' y='15' font-size='14' fill='var(--blue)' text-anchor='end' font-weight='700'>H</text><text x='148' y='227' font-size='13' fill='var(--ink)' text-anchor='middle'>4</text><text x='195' y='211' font-size='13' fill='var(--ink)' text-anchor='start'>3</text><text x='112' y='121' font-size='13' fill='var(--ink)' text-anchor='end'>12</text><text x='220' y='125' font-size='13' fill='var(--mute)' text-anchor='start'>單位：分公尺</text></svg>",
      options: [
        "直線 AB 與直線 CG 為歪斜線",
        "直線 EG 與直線 BD 平行",
        "直線 AC 與直線 CG 垂直",
        "長度為 14 分公尺的筆直細桿（粗細不計）可以完整放進櫃內",
        "平面 ABGH 與平面 BCGF 垂直"
      ],
      answer: [0, 2, 4],
      explain: "(A) AB 在底面上，CG 只在 C 點碰到底面，而 C 不在直線 AB 上，所以兩線不相交；兩線方向也不平行，是歪斜線，正確。(B) EG 與底面的 AC 平行，而 AC 與 BD 相交，所以 EG 不平行 BD，錯誤。(C) CG 垂直底面，所以垂直底面上通過 C 的每一條直線，包含 AC，正確。(D) 櫃內最長的線段是對角線 AG = √(4² + 3² + 12²) = √169 = 13，小於 14，放不進去，錯誤。(E) 直線 AB 垂直平面 BCGF，而平面 ABGH 包含直線 AB，所以兩平面垂直，正確。"
    },
    {
      type: "multi",
      points: 5,
      topic: "機率與列聯表",
      level: "中",
      stem: "網球比賽中，發球者第一次發球沒進時，可以再發第二次。根據統計，選手小安第一次發球進的機率為 60%；第一次發球<b>進</b>時，她贏得該分的機率為 80%；第一次發球<b>沒進</b>時（改用第二次發球），她贏得該分的機率為 45%（已包含第二次發球也沒進而失分的情形）。考慮小安發球的某一分，下列哪些選項是正確的？",
      options: [
        "小安贏得該分的機率為 0.66",
        "「第一次發球進」與「贏得該分」這兩個事件獨立",
        "已知小安贏得該分，她第一次發球進的機率為 0.8",
        "「第一次發球進，但沒有贏得該分」的機率為 0.2",
        "已知小安沒有贏得該分，她第一次發球沒進的機率大於 1/2"
      ],
      answer: [0, 4],
      explain: "把四種情形的機率列出來：進且贏 0.6 × 0.8 = 0.48；進但輸 0.6 × 0.2 = 0.12；沒進但贏 0.4 × 0.45 = 0.18；沒進且輸 0.4 × 0.55 = 0.22。(A) 0.48 + 0.18 = 0.66，正確。(B) P(贏｜進) = 0.8，但 P(贏) = 0.66，兩者不同，不獨立，錯誤。(C) P(進｜贏) = 0.48/0.66 = 8/11 ≈ 0.73；0.8 是 P(贏｜進)，條件弄反了，錯誤。(D) 應為 0.12；0.2 是「已知進，輸掉該分」的條件機率，錯誤。(E) P(沒進｜輸) = 0.22/(0.12 + 0.22) = 11/17 ≈ 0.65 > 1/2，正確。"
    },
    {
      type: "multi",
      points: 5,
      topic: "數據分析",
      level: "中",
      stem: "小瑜調查某大學附近 20 間套房，記錄步行到捷運站的時間 x（分鐘）與月租 y（千元），得到 x 的平均為 10、標準差為 4，y 的平均為 12、標準差為 2.5，x 與 y 的相關係數為 −0.8（模擬資料）。下列哪些選項是正確的？（參考公式：y 對 x 的迴歸直線斜率為 r·σ<sub>y</sub>/σ<sub>x</sub>）",
      options: [
        "y 對 x 的迴歸直線斜率為 −0.5",
        "依 y 對 x 的迴歸直線預測，步行 6 分鐘的套房月租為 14 千元",
        "若將月租的單位改為「元」，則 y 對 x 的迴歸直線斜率仍為 −0.5",
        "若再加入一間步行 10 分鐘、月租 12 千元的套房，則 21 筆資料的 y 對 x 的迴歸直線與原來相同",
        "由相關係數為 −0.8 可以推得：恰有 80% 的資料點落在迴歸直線上"
      ],
      answer: [0, 1, 3],
      explain: "(A) 斜率 = −0.8 × 2.5/4 = −0.5，正確。(B) 迴歸直線通過 (10, 12)：y = 12 − 0.5(x − 10)，x = 6 時 y = 14，正確。(C) 月租的數值變成 1000 倍，σ<sub>y</sub> 也變成 1000 倍，而 r 不變，斜率變為 −500（步行每多 1 分鐘，預測月租少 500 元），錯誤。(D) 新資料恰為平均點，平均不變，x − x̄ 與 y − ȳ 都是 0，Σ(x − x̄)(y − ȳ) 與 Σ(x − x̄)² 都不變，迴歸直線相同，正確。(E) 相關係數描述點靠近直線的程度與方向，不是落在直線上的比例，錯誤。"
    },
    {
      type: "multi",
      points: 5,
      topic: "矩陣資料表",
      level: "難",
      stem: "甲、乙、丙三座離島之間每天的直達交通船班次如下表（模擬資料），由表中數字組成 3×3 矩陣 M，M 的第 i 列第 j 行表示由第 i 個港開往第 j 個港的每日直達班次（甲、乙、丙依序為第 1、2、3 個港）。計算搭法時只計班次的組合，不考慮時刻能否銜接。下列哪些選項是正確的？<table><thead><tr><th>出發＼抵達</th><th>甲港</th><th>乙港</th><th>丙港</th></tr></thead><tbody><tr><td>甲港</td><td>0</td><td>3</td><td>1</td></tr><tr><td>乙港</td><td>2</td><td>0</td><td>2</td></tr><tr><td>丙港</td><td>1</td><td>4</td><td>0</td></tr></tbody></table>",
      options: [
        "每天由丙港直達乙港的船有 2 班",
        "M<sup>2</sup> 的第 1 列第 3 行為 6，代表由甲港出發、恰換一次船到丙港的搭法有 6 種",
        "將 1×3 矩陣 [1 1 1] 乘在 M 的左邊，所得的三個數依序為每天抵達甲、乙、丙港的直達班次總數",
        "由丙港到甲港，直達或恰換一次船的搭法共有 9 種",
        "M<sup>2</sup> 的第 1 列第 1 行為 7，代表由甲港出發、恰換一次船後回到甲港的搭法有 7 種"
      ],
      answer: [1, 2, 3, 4],
      explain: "M<sup>2</sup> = [[7, 4, 6], [2, 14, 2], [8, 3, 9]]。M<sup>2</sup> 的第 i 列第 j 行是「先到某個中間港，再到第 j 港」的搭法總和。(A) 丙港出發看第 3 列、抵達乙港看第 2 行，是 4 班；2 是乙港開往丙港的班次，錯誤。(B) 0×1 + 3×2 + 1×0 = 6，就是甲→乙→丙的 3 × 2 種，正確。(C) [1 1 1]M 把每一行（抵達港）加起來，得 [3 7 3]，正確。(D) 直達 1 種；恰換一次船為 1×0 + 4×2 + 0×1 = 8 種；共 9 種，即 M + M<sup>2</sup> 的第 3 列第 1 行，正確。(E) 0×0 + 3×2 + 1×1 = 7：甲→乙→甲 6 種、甲→丙→甲 1 種，正確。"
    },
    {
      section: "三、選填題（占 25 分）",
      sectionNote: "第 13 題至第 17 題，每題 5 分。每題完全答對給 5 分，答錯不倒扣，未完全答對不給分。",
      type: "fill",
      points: 5,
      topic: "三角比",
      level: "易",
      stem: "賞鯨船在 A 處測得燈塔 P 在北偏東 60° 的方向。船往<b>正東</b>航行 12 海里到達 B 處，測得燈塔 P 在北偏東 30° 的方向。若船繼續往正東航行，則途中船與燈塔的最近距離為 k√3 海里，其中 k = ＿＿＿。（將海面視為平面，k 為整數）",
      blanks: ["k ="],
      answer: ["6"],
      explain: "航線為正東方向，所以 ∠PAB = 90° − 60° = 30°；在 B 處，PB 與正東方向的夾角為 90° − 30° = 60°，因此 ∠ABP = 120°、∠APB = 30°。△ABP 是等腰三角形，PB = AB = 12。P 到航線的距離 = 12 sin60° = <b>6√3</b> 海里，k = 6（船再往東 12 cos60° = 6 海里時最近，確實在航程前方）。"
    },
    {
      type: "fill",
      points: 5,
      topic: "圓錐截痕・透視",
      level: "中",
      stem: "小智在水平的操場上拍照，相機鏡頭離地 1.5 公尺，且鏡頭水平朝前。依單點透視法，操場上任何直立物體與鏡頭<b>同高</b>的位置，在照片中都恰好落在地平線上。照片中有一根直立的旗桿和一位站直的小朋友，各點到地平線的距離標示如下圖。則旗桿的實際高度為＿＿＿公尺，小朋友的實際身高為＿＿＿公尺。（以小數作答）",
      fig: "<svg viewBox='0 0 340 206' width='340' role='img' aria-label='照片示意圖：旗桿底端在地平線下方 2 公分、頂端在上方 8 公分；小朋友腳底在地平線下方 3 公分、頭頂在下方 0.6 公分'><rect x='10' y='6' width='320' height='194' fill='none' stroke='var(--line)' stroke-width='1.5'/><line x1='10' y1='140' x2='330' y2='140' stroke='var(--mute)' stroke-width='1.5' stroke-dasharray='6 4'/><text x='18' y='134' font-size='13' fill='var(--mute)' text-anchor='start'>地平線</text><line x1='110' y1='170' x2='110' y2='20' stroke='var(--green)' stroke-width='4'/><polygon points='108,20 108,40 80,30' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='100' y='186' font-size='13' fill='var(--green)' text-anchor='end'>旗桿</text><line x1='128' y1='20' x2='128' y2='170' stroke='var(--ink)' stroke-width='1.2'/><line x1='124' y1='20' x2='132' y2='20' stroke='var(--ink)' stroke-width='1.2'/><line x1='124' y1='140' x2='132' y2='140' stroke='var(--ink)' stroke-width='1.2'/><line x1='124' y1='170' x2='132' y2='170' stroke='var(--ink)' stroke-width='1.2'/><text x='136' y='84' font-size='13' fill='var(--ink)' text-anchor='start'>8 公分</text><text x='136' y='160' font-size='13' fill='var(--ink)' text-anchor='start'>2 公分</text><circle cx='236' cy='155' r='6' fill='var(--purple)'/><line x1='236' y1='161' x2='236' y2='173' stroke='var(--purple)' stroke-width='4'/><line x1='236' y1='173' x2='231' y2='185' stroke='var(--purple)' stroke-width='3'/><line x1='236' y1='173' x2='241' y2='185' stroke='var(--purple)' stroke-width='3'/><line x1='218' y1='140' x2='218' y2='185' stroke='var(--ink)' stroke-width='1.2'/><line x1='214' y1='140' x2='222' y2='140' stroke='var(--ink)' stroke-width='1.2'/><line x1='214' y1='185' x2='222' y2='185' stroke='var(--ink)' stroke-width='1.2'/><text x='212' y='180' font-size='13' fill='var(--ink)' text-anchor='end'>3 公分</text><line x1='256' y1='140' x2='256' y2='149' stroke='var(--ink)' stroke-width='1.2'/><line x1='252' y1='140' x2='260' y2='140' stroke='var(--ink)' stroke-width='1.2'/><line x1='252' y1='149' x2='260' y2='149' stroke='var(--ink)' stroke-width='1.2'/><text x='264' y='158' font-size='13' fill='var(--ink)' text-anchor='start'>0.6 公分</text><text x='246' y='188' font-size='13' fill='var(--purple)' text-anchor='start'>小朋友</text></svg>",
      blanks: ["旗桿（公尺）", "小朋友（公尺）"],
      answer: ["7.5|7.50|15/2", "1.2|1.20|6/5"],
      explain: "同一個直立物體上各段長度，在照片中以相同比例縮小。旗桿：底端到地平線的 2 公分代表實際 1.5 公尺，整根旗桿在照片中長 2 + 8 = 10 公分，實際高 1.5 × 10/2 = <b>7.5</b> 公尺。小朋友：腳底到地平線的 3 公分代表 1.5 公尺，身體在照片中長 3 − 0.6 = 2.4 公分，實際身高 1.5 × 2.4/3 = <b>1.2</b> 公尺。兩者離相機的遠近不同，縮小比例也不同，不能用旗桿的比例去算小朋友。"
    },
    {
      type: "fill",
      points: 5,
      topic: "直線與圓",
      level: "中",
      stem: "在一張以公里為單位的坐標地圖上，某煙火大會的施放點位於 (2, 1)，當晚的飛航管制區是以施放點為圓心、半徑 10 公里的圓形區域（含邊界）。一架救護直升機獲准沿直線 4x + 3y = 41 以時速 160 公里等速飛越管制區，則直升機在管制區內的時間共有＿＿＿分鐘。（不計高度，以地圖上的位置計算）",
      blanks: ["時間（分鐘）"],
      answer: ["6"],
      explain: "施放點到航線的距離 d = |4×2 + 3×1 − 41|/√(4² + 3²) = 30/5 = 6 公里，小於半徑 10。航線在圓內的弦長 = 2√(10² − 6²) = 2 × 8 = 16 公里。時間 = 16/160 小時 = 0.1 小時 = <b>6</b> 分鐘。"
    },
    {
      type: "fill",
      points: 5,
      topic: "平面向量",
      level: "中",
      stem: "自動化倉庫的地面有兩組軌道：一組與「橫軌」平行，一組與「斜軌」平行，兩個方向的夾角為 60°。設 a、b 分別為沿橫軌、斜軌方向且長度為 1 公尺的向量，如下圖。搬運車從 O 點出發，先沿 a 的方向前進 3 公尺，再沿 b 的方向前進 5 公尺到達 P 點，則 O、P 兩點的直線距離為＿＿＿公尺。接著搬運車從 P 點沿著與 a <b>相反</b>的方向行駛，當它行駛＿＿＿公尺時，與 O 點的距離最近。",
      fig: "<svg viewBox='0 0 340 178' width='340' role='img' aria-label='兩條夾 60 度的軌道交於 O，單位向量 a、b 分別沿兩條軌道'><line x1='70' y1='150' x2='290' y2='150' stroke='var(--mute)' stroke-width='1.3'/><line x1='88' y1='170.8' x2='175' y2='20.1' stroke='var(--mute)' stroke-width='1.3'/><line x1='100' y1='150' x2='136' y2='150' stroke='var(--blue)' stroke-width='3'/><polygon points='145,150 136,155 136,145' fill='var(--blue)' stroke='none' stroke-width='1.5'/><line x1='100' y1='150' x2='118' y2='118.8' stroke='var(--red)' stroke-width='3'/><polygon points='122.5,111 122.3,121.3 113.7,116.3' fill='var(--red)' stroke='none' stroke-width='1.5'/><polyline points='110,132.7 111.1,133.4 112.2,134.1 113.2,135 114.1,135.9 115,136.8 115.9,137.8 116.6,138.9 117.3,140 117.9,141.2 118.5,142.3 118.9,143.6 119.3,144.8 119.6,146.1 119.8,147.4 120,148.7 120,150' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='128' y='138' font-size='13' fill='var(--ink)' text-anchor='start'>60°</text><text x='86' y='144' font-size='14' fill='var(--ink)' text-anchor='end' font-weight='700'>O</text><text x='124' y='170' font-size='15' fill='var(--blue)' text-anchor='middle' font-weight='700'>a</text><text x='104' y='124' font-size='15' fill='var(--red)' text-anchor='end' font-weight='700'>b</text><text x='296' y='154' font-size='13' fill='var(--mute)' text-anchor='start'>橫軌</text><text x='182' y='30' font-size='13' fill='var(--mute)' text-anchor='start'>斜軌</text></svg>",
      blanks: ["OP（公尺）", "行駛距離（公尺）"],
      answer: ["7", "5.5|5.50|11/2"],
      explain: "向量 OP = 3a + 5b，其中 |a| = |b| = 1、a·b = cos60° = 1/2。|OP|² = 9|a|² + 30(a·b) + 25|b|² = 9 + 15 + 25 = 49，OP = <b>7</b> 公尺。從 P 往 −a 方向行駛 t 公尺到 Q，向量 OQ = (3 − t)a + 5b。Q 離 O 最近時，OQ 垂直於行駛方向：OQ·a = (3 − t) + 5 × 1/2 = 0，t = 11/2 = <b>5.5</b>。（另解：|OQ|² = (3 − t)² + 5(3 − t) + 25，是 3 − t 的二次函數，在 3 − t = −5/2 時最小。）"
    },
    {
      type: "fill",
      points: 5,
      topic: "數列級數",
      level: "難",
      stem: "設計師用花磚和素磚排出一系列正方形圖案：圖 n 的中間是每邊 n 塊的花磚，外圍圍上一圈素磚，圖 1 到圖 3 如下。倉庫有素磚 500 塊，花磚的數量足夠。若從圖 1 開始，依序把圖 1、圖 2、圖 3、……<b>各做一個</b>，則最多可以完整做到圖＿＿＿；做到這個圖為止，一共用了＿＿＿塊花磚。",
      fig: "<svg viewBox='0 0 340 136' width='340' role='img' aria-label='圖 1 到圖 3 的地磚圖案：中間為花磚排成的正方形，外圍一圈素磚'><rect x='30' y='46' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='43' y='46' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='56' y='46' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='30' y='59' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='43' y='59' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='56' y='59' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='30' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='43' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='56' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><text x='49.5' y='103' font-size='13' fill='var(--ink)' text-anchor='middle'>圖 1</text><rect x='125' y='33' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='138' y='33' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='151' y='33' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='164' y='33' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='125' y='46' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='138' y='46' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='151' y='46' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='164' y='46' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='125' y='59' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='138' y='59' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='151' y='59' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='164' y='59' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='125' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='138' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='151' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='164' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><text x='151' y='103' font-size='13' fill='var(--ink)' text-anchor='middle'>圖 2</text><rect x='235' y='20' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='248' y='20' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='261' y='20' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='274' y='20' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='287' y='20' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='235' y='33' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='248' y='33' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='261' y='33' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='274' y='33' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='287' y='33' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='235' y='46' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='248' y='46' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='261' y='46' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='274' y='46' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='287' y='46' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='235' y='59' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='248' y='59' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='261' y='59' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='274' y='59' width='13' height='13' fill='var(--blue)' stroke='var(--ink)' stroke-width='1'/><rect x='287' y='59' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='235' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='248' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='261' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='274' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><rect x='287' y='72' width='13' height='13' fill='var(--paper)' stroke='var(--ink)' stroke-width='1'/><text x='267.5' y='103' font-size='13' fill='var(--ink)' text-anchor='middle'>圖 3</text><rect x='92' y='116' width='12' height='12' fill='var(--blue)' stroke='var(--ink)'/><text x='110' y='127' font-size='13' fill='var(--ink)' text-anchor='start'>花磚</text><rect x='182' y='116' width='12' height='12' fill='var(--paper)' stroke='var(--ink)'/><text x='200' y='127' font-size='13' fill='var(--ink)' text-anchor='start'>素磚</text></svg>",
      blanks: ["圖", "花磚（塊）"],
      answer: ["14", "1015"],
      explain: "圖 n 全部有 (n + 2)² 塊，花磚 n² 塊，所以素磚有 (n + 2)² − n² = 4n + 4 塊。做完圖 1 到圖 n 共用素磚 Σ(4k + 4) = 4 × n(n + 1)/2 + 4n = 2n² + 6n 塊。2n² + 6n ≤ 500 即 n(n + 3) ≤ 250：14 × 17 = 238 可以，15 × 18 = 270 超過，所以最多做到圖 <b>14</b>（用掉素磚 476 塊，剩下的 24 塊不夠做需要 64 塊的圖 15）。花磚共 1² + 2² + … + 14² = 14 × 15 × 29/6 = <b>1015</b> 塊。"
    },
    {
      section: "第貳部分、混合題或非選擇題（占 15 分）",
      sectionNote: "第 18 題至第 20 題為題組。第 18 題為單選題 3 分；第 19、20 題為非選擇題，各 6 分，須寫出推理或計算過程，過程與答案都正確才給滿分。",
      passage: "p1",
      points: 3,
      topic: "正弦函數與週期",
      level: "易",
      stem: "根據資料一與下圖，下列哪一個函數最適合描述水溫 T 與時間 t 的關係？",
      fig: "<svg viewBox='0 0 340 228' width='340' role='img' aria-label='水溫對時間的圖形，橫軸為上午 9 時起經過的小時數 0 到 24，縱軸為水溫'><line x1='50' y1='180' x2='325' y2='180' stroke='var(--ink)' stroke-width='1.5'/><line x1='50' y1='180' x2='50' y2='30' stroke='var(--ink)' stroke-width='1.5'/><line x1='50' y1='148' x2='302' y2='148' stroke='var(--line)' stroke-width='1' stroke-dasharray='3 3'/><text x='44' y='152' font-size='13' fill='var(--mute)' text-anchor='end'>20</text><line x1='50' y1='100' x2='302' y2='100' stroke='var(--line)' stroke-width='1' stroke-dasharray='3 3'/><text x='44' y='104' font-size='13' fill='var(--mute)' text-anchor='end'>24</text><line x1='50' y1='52' x2='302' y2='52' stroke='var(--line)' stroke-width='1' stroke-dasharray='3 3'/><text x='44' y='56' font-size='13' fill='var(--mute)' text-anchor='end'>28</text><line x1='50' y1='176' x2='50' y2='184' stroke='var(--ink)' stroke-width='1.5'/><text x='50' y='198' font-size='13' fill='var(--mute)' text-anchor='middle'>0</text><line x1='113' y1='176' x2='113' y2='184' stroke='var(--ink)' stroke-width='1.5'/><line x1='113' y1='176' x2='113' y2='52' stroke='var(--line)' stroke-width='1' stroke-dasharray='3 3'/><text x='113' y='198' font-size='13' fill='var(--mute)' text-anchor='middle'>6</text><line x1='176' y1='176' x2='176' y2='184' stroke='var(--ink)' stroke-width='1.5'/><line x1='176' y1='176' x2='176' y2='52' stroke='var(--line)' stroke-width='1' stroke-dasharray='3 3'/><text x='176' y='198' font-size='13' fill='var(--mute)' text-anchor='middle'>12</text><line x1='239' y1='176' x2='239' y2='184' stroke='var(--ink)' stroke-width='1.5'/><line x1='239' y1='176' x2='239' y2='52' stroke='var(--line)' stroke-width='1' stroke-dasharray='3 3'/><text x='239' y='198' font-size='13' fill='var(--mute)' text-anchor='middle'>18</text><line x1='302' y1='176' x2='302' y2='184' stroke='var(--ink)' stroke-width='1.5'/><line x1='302' y1='176' x2='302' y2='52' stroke='var(--line)' stroke-width='1' stroke-dasharray='3 3'/><text x='302' y='198' font-size='13' fill='var(--mute)' text-anchor='middle'>24</text><path d='M44,168 L56,163 M44,174 L56,169' stroke='var(--ink)' stroke-width='1.3'/><polyline points='50,100 52.6,96.9 55.2,93.7 57.9,90.6 60.5,87.6 63.1,84.6 65.8,81.6 68.4,78.8 71,76 73.6,73.3 76.2,70.8 78.9,68.4 81.5,66.1 84.1,63.9 86.8,61.9 89.4,60.1 92,58.4 94.6,57 97.2,55.7 99.9,54.5 102.5,53.6 105.1,52.9 107.8,52.4 110.4,52.1 113,52 115.6,52.1 118.2,52.4 120.9,52.9 123.5,53.6 126.1,54.5 128.8,55.7 131.4,57 134,58.4 136.6,60.1 139.2,61.9 141.9,63.9 144.5,66.1 147.1,68.4 149.8,70.8 152.4,73.3 155,76 157.6,78.8 160.2,81.6 162.9,84.6 165.5,87.6 168.1,90.6 170.8,93.7 173.4,96.9 176,100 178.6,103.1 181.2,106.3 183.9,109.4 186.5,112.4 189.1,115.4 191.8,118.4 194.4,121.2 197,124 199.6,126.7 202.2,129.2 204.9,131.6 207.5,133.9 210.1,136.1 212.8,138.1 215.4,139.9 218,141.6 220.6,143 223.2,144.3 225.9,145.5 228.5,146.4 231.1,147.1 233.8,147.6 236.4,147.9 239,148 241.6,147.9 244.2,147.6 246.9,147.1 249.5,146.4 252.1,145.5 254.8,144.3 257.4,143 260,141.6 262.6,139.9 265.2,138.1 267.9,136.1 270.5,133.9 273.1,131.6 275.8,129.2 278.4,126.7 281,124 283.6,121.2 286.2,118.4 288.9,115.4 291.5,112.4 294.1,109.4 296.8,106.3 299.4,103.1 302,100' fill='none' stroke='var(--blue)' stroke-width='2.5'/><text x='10' y='20' font-size='13' fill='var(--ink)' text-anchor='start'>水溫 T（°C）</text><text x='334' y='220' font-size='13' fill='var(--ink)' text-anchor='end'>時間 t（小時）</text></svg>",
      options: [
        "T = 24 + 4 sin(πt/24)",
        "T = 24 + 8 sin(πt/12)",
        "T = 28 + 4 sin(πt/12)",
        "T = 24 + 4 sin(πt/12)",
        "T = 20 + 8 sin(πt/24)"
      ],
      answer: 3,
      explain: "由圖讀出最高 28、最低 20：中線為 (28 + 20)/2 = 24，振幅為 (28 − 20)/2 = 4；24 小時完成一次起伏，週期 24，所以 2π/b = 24，b = π/12。答案為 <b>T = 24 + 4 sin(πt/12)</b>。(A) 週期是 48 小時；(B) 把最高與最低的差 8 當成振幅；(C) 把最高溫當成中線；(E) 中線、振幅、週期都不對，t = 0 時水溫是 20，與圖不合。"
    },
    {
      passage: "p1",
      type: "open",
      points: 6,
      topic: "數與式・指數對數",
      level: "中",
      stem: "根據資料二，設第 t 天的藻細胞濃度為每毫升 C(t) = 5a<sup>t</sup> 萬個，其中 a > 0。(1) 求 a 的值（寫成 2 的次方），並求第 9 天的濃度。(2) 若濃度<b>超過</b>每毫升 100 萬個就可以採收，且每天只在固定時刻檢查一次（t 為正整數），則最早第幾天可以採收？（log2 ≈ 0.3010）（非選擇題，6 分）",
      tips: [
        "把表中第 6 天的資料代入 C(t)，可以得到什麼等式？",
        "未知數在指數的位置時，可以用什麼工具把它「拿下來」？也可以先估算哪幾天的濃度接近標準。",
        "算出的範圍不是整數時，想一想該取哪一個整數。"
      ],
      rubric: [
        "本題分兩部分累加計分，滿分 6 分：",
        "(1) 3 分：由 5a<sup>6</sup> = 20 求得 a = 2<sup>1/3</sup>（寫成 2 的立方根也可以），並求得第 9 天濃度為每毫升 40 萬個，過程完整。",
        "(1) 2 分：列式正確，但 a 與第 9 天濃度只有一個正確。",
        "(1) 1 分：只列出正確的等式（如 5a<sup>6</sup> = 20），a 與第 9 天濃度都沒有求出或都算錯。",
        "(1) 0 分：列式錯誤（例如當成每天增加固定數量）、只寫答案沒有過程，或空白。",
        "(2) 3 分：列出不等式並用對數正確求得最早第 13 天；或逐日比較：算出第 12 天 80 萬個還不到，說明第 13 天超過 100 萬個（例如 2<sup>1/3</sup> > 1.25），並指出濃度逐日增加，所以更早的日子都不到。兩種作法過程完整都給 3 分。",
        "(2) 2 分：不等式與解法正確，但計算有誤、最後的整數取錯，或因沿用 (1) 算錯的 a 而使答案錯誤；或逐日比較得到第 13 天，但沒有說明第 13 天為何超過，或沒有提到濃度逐日增加。",
        "(2) 1 分：只列出正確的不等式（如 5·2<sup>t/3</sup> > 100），沒有繼續正確求解；或只算出第 12 天為 80 萬個，沒有得到結論。",
        "(2) 0 分：列式錯誤、只寫答案沒有過程，或空白。"
      ],
      sample: "(1) 第 6 天濃度為 20，所以 5a<sup>6</sup> = 20，a<sup>6</sup> = 4 = 2<sup>2</sup>，又 a > 0，得 <b>a = 2<sup>1/3</sup></b>。<br>第 9 天：C(9) = 5 × (2<sup>1/3</sup>)<sup>9</sup> = 5 × 2<sup>3</sup> = <b>40</b>，即每毫升 40 萬個。<br>(2) 要 5 × 2<sup>t/3</sup> > 100，即 2<sup>t/3</sup> > 20。兩邊取常用對數：(t/3) × log2 > log20 = 1 + log2 ≈ 1.3010，t > 3 × 1.3010/0.3010 ≈ 12.97。<br>t 為正整數，所以最早<b>第 13 天</b>可以採收。<br>（另解：2<sup>1/3</sup> > 1，濃度逐日增加。C(12) = 5 × 2<sup>4</sup> = 80 < 100；C(13) = 80 × 2<sup>1/3</sup>，因為 1.25<sup>3</sup> = 1.953125 < 2，所以 2<sup>1/3</sup> > 1.25，C(13) > 100，最早是第 13 天。）",
      explain: "每隔固定時間乘上固定倍數，就是按比例成長：6 天變 4 倍，等於每 3 天變 2 倍，每天變 2<sup>1/3</sup> 倍。注意是「倍數」固定，不是「增加量」固定。"
    },
    {
      passage: "p1",
      type: "open",
      points: 6,
      topic: "數據分析",
      level: "難",
      stem: "根據資料三回答下列問題。(1) 求甲區 5 池乾重的平均數與標準差。(2) 將甲、乙兩區合併，求這 10 池乾重的平均數與標準差。(3) 事後發現乙區的磅秤有誤差，乙區<b>每一池</b>的實際乾重都比紀錄<b>少 6 公克</b>。更正後重新計算，這 10 池乾重的標準差是多少？請說明理由。（非選擇題，6 分）",
      tips: [
        "只知道平均數與標準差時，能不能反推出「平方和」？",
        "合併後的標準差要以合併後的平均數為準，想一想兩區的標準差能不能直接拿來平均。",
        "每一筆資料都減去同一個數時，平均數與標準差各會怎麼變？"
      ],
      rubric: [
        "本題分三部分累加計分，滿分 6 分：",
        "(1) 2 分：平均數 50 公克、標準差 4 公克都正確，並有計算過程。1 分：有過程，但只有其中一個正確。0 分：兩個都錯、只寫答案沒有過程，或空白。",
        "(2) 2 分：平均數 53 公克、標準差 5 公克都正確，並有計算過程。1 分：有過程，且只求對平均數 53；或方法正確但因計算錯誤（含沿用 (1) 的錯誤數值）而答案不對。0 分：方法錯誤且平均數也不對、只寫答案沒有過程，或空白。",
        "(3) 2 分：求得標準差 4 公克，並說明更正後兩區平均數相同、乙區標準差不變，或以完整計算代替說明。1 分：求得 4 公克，但只說明到其中一項，理由不完整（例如只說兩區標準差都是 4，沒提到兩區平均數變成相同）；或理由完整，但因沿用前面算錯的數值而答案不是 4 公克。0 分：答案與理由都不對、只寫答案沒有理由，或空白。"
      ],
      sample: "(1) 平均數 = (44 + 48 + 50 + 52 + 56)/5 = 250/5 = <b>50</b> 公克。各筆與平均的差為 −6, −2, 0, 2, 6，標準差 = √[(36 + 4 + 0 + 4 + 36)/5] = √16 = <b>4</b> 公克。<br>(2) 合併平均數 = (5 × 50 + 5 × 56)/10 = <b>53</b> 公克。<br>由 σ² = (Σx²)/n − x̄²，得甲區平方和 = 5 × (4² + 50²) = 12580，乙區平方和 = 5 × (4² + 56²) = 15760。<br>合併變異數 = (12580 + 15760)/10 − 53² = 2834 − 2809 = 25，標準差 = <b>5</b> 公克。<br>(3) 乙區每筆都減 6，平均數變為 56 − 6 = 50，標準差仍為 4。此時兩區的平均數都是 50，合併後平均數也是 50，每筆資料與平均的差就是它在原來那一區的差，所以合併變異數 = (5 × 4² + 5 × 4²)/10 = 16，標準差為 <b>4</b> 公克。",
      explain: "合併後的離散程度有兩個來源：各區自己的散布，以及兩區平均數的差距。兩區平均數都離合併平均數 3 公克，所以合併變異數 = 4² + 3² = 25；把差距消掉後，只剩各區自己的 4² = 16。"
    }
  ]
});
