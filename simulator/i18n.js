// Language purity: each mode shows one language only. Dynamic rigging,
// warnings and advice render in the selected language in app.js; static
// chrome is translated here. The academy drawer swaps to an English
// summary in English mode instead of leaving Chinese paragraphs.
(function () {
  const DICT = [
    // Rigging console (bilingual labels collapse to English)
    ['Rigging Console · 索具操控台', 'Rigging Console'],
    ['索具操控台 · Pull / Ease', 'Rigging Console · Pull / Ease'],
    ['Main 主帆', 'Main'], ['Jib 前帆', 'Jib'], ['Shape 帆形', 'Shape'], ['Reef 縮帆', 'Reef'],
    ['Pull down ↓ 拉緊 · Ease up ↑ 放鬆 — 按住繩索往下拉，一手一手累積；放開即固定（cleat）。',
     'Pull down ↓ to tension · Ease up ↑ to release — hand over hand; it stays cleated where you let go.'],
    ['Load = relative teaching index 負荷為教學相對值 · 位置：桅桿/橫桿/駕駛艙 · 垂直拉索 vertical-pull v2',
     'Load = relative teaching index · Lines at mast / boom / cockpit · vertical-pull v2'],
    ['主帆升帆索', ''], ['主帆繚繩', ''], ['斜拉器', ''], ['帆桁吊索', ''],
    ['前帆升帆索／捲帆', ''], ['左舷前帆繚繩', ''], ['右舷前帆繚繩', ''],
    ['帆底拉索', ''], ['前緣下拉索', ''], ['主帆滑軌', ''],
    ['第一段縮帆後角索', ''], ['第二段縮帆後角索', ''],
    ['Sail height 主帆高度', 'Sail height'], ['Boom angle 帆桁角', 'Boom angle'],
    ['Leech / twist 後緣・扭轉', 'Leech tension / twist'], ['Boom support 支撐橫桿', 'Boom support'],
    ['Pull down to furl 往下捲收 · Jib area 前帆面積', 'Pull down to furl · jib area'],
    ['Port sheet 左舷繚繩', 'Port sheet'], ['Starboard sheet 右舷繚繩', 'Starboard sheet'],
    ['Lower draft 下部帆腹', 'Lower draft'], ['Draft forward 帆腹前移', 'Draft forward'],
    ['Boom position 橫桿位置', 'Boom position'],
    ['Reef 1 clew 一段後角', 'Reef 1 clew'], ['Reef 2 clew 二段後角', 'Reef 2 clew'],
    ['WORKING sheet 受力側 · 控制前帆角', 'WORKING sheet · trims the jib'],
    ['LAZY sheet 閒置側 · 應放鬆', 'LAZY sheet · keep it eased'],
    ['Ease · 降', 'Ease · Lower'], ['Pull · 升', 'Pull · Hoist'],
    ['Ease · 放', 'Ease'], ['Pull · 收', 'Pull'], ['Pull · 拉', 'Pull'],
    ['Pull · 吊', 'Pull · Lift'], ['Unfurl · 展開', 'Unfurl'], ['Furl · 捲收', 'Furl'],
    ['Pull · 拉平', 'Pull · Flatten'], ['Ease · 放深', 'Ease · Deepen'],
    ['Windward · 迎風', 'Windward'], ['Leeward · 背風', 'Leeward'],
    ['Pull · 拉緊', 'Pull'], ['Ease · 放鬆', 'Ease'],
    ['Secure Reef Tack 固定前角', 'Secure Reef Tack'],
    ['Release Reef Tack 解開前角', 'Release Reef Tack'],
    ['Full 全帆', 'Full'], ['縮帆目標', 'Reef target'],
    ['前帆面積', 'Jib area'], ['主帆面積', 'Main area'], ['捲收前帆使帆力中心後移', 'furling moves effort aft'],
    ['% 高', '% hoist'], ['% 展開', '% unfurled'],
    // Top bar / views / layers
    ['光華號 — KHJH · 3D 航海儀表台', 'Guanghua — KHJH · 3D Sailing Simulator'],
    ['光華號', 'Guanghua'], ['展開頂欄 ▼', 'Show bar ▼'], ['收合頂欄 ▲', 'Hide bar ▲'],
    ['立體視角', 'Orbit view'], ['俯視角度', 'Top view'], ['水下龍骨視角', 'Keel view'],
    ['駕駛艙第一人稱', 'Cockpit view'], ['立體', 'Orbit'], ['俯視', 'Top'], ['龍骨', 'Keel'],
    ['駕駛艙', 'Cockpit'], ['構造標籤', 'Labels'], ['構造', 'Labels'], ['浮標', 'Marks'],
    ['真風', 'True wind'], ['視風', 'Apparent'], ['帆力', 'Sail force'], ['氣流壓差', 'Airflow'],
    ['ASA 入口', 'ASA Home'], ['實驗室', 'Lab'], ['遠航挑戰', 'Voyage'], ['6 航線', '6 routes'],
    ['航海課程', 'Academy'], ['認證測驗', 'Cert. quiz'], ['音效', 'Sound'], ['環境音', 'Ambient'],
    ['模型說明', 'About'], ['回 ASA 帆船課程入口', 'Back to ASA course home'],
    ['ASA 101 課程互動程式', 'ASA 101 interactive course'],
    // Points of sail / metrics
    ['航海禁區', 'No-go zone'], ['迎風航行', 'Close hauled'], ['近迎風', 'Close reach'],
    ['橫風航行', 'Beam reach'], ['側風航行', 'Beam reach'], ['側順風', 'Broad reach'],
    ['正順風', 'Running'], ['正頂風', 'Head to wind'], ['右舷受風', 'Starboard tack'],
    ['左舷受風', 'Port tack'], ['由右舷吹來', 'from starboard'], ['由左舷吹來', 'from port'],
    ['正對船首', 'dead ahead'], ['雷達 ▾', 'Radar ▾'], ['− 收合', '− Hide'], ['▴ 展開', '▴ Show'],
    ['船首固定', 'Boat-up'], ['風向固定', 'Wind-up'], ['船首 0°', 'Bow 0°'],
    ['船速 SOG', 'SOG'], ['船前進有多快（節）', 'Boat speed (knots)'],
    ['側傾 HEEL', 'HEEL'], ['平穩直立', 'Upright'], ['船身被風吹斜的角度', 'Heel angle'],
    ['視風角 AWA', 'AWA'], ['船上感覺到的風向角度', 'Apparent wind angle'],
    ['視風速 AWS', 'AWS'], ['合成風向量', 'Vector sum'], ['船上感覺到的風有多強', 'Apparent wind speed'],
    ['調帆重點', 'Trim focus'], ['側傾過大·建議縮帆', 'Excess heel — reef'],
    ['微傾高效', 'Efficient heel'], ['舒適平衡', 'Comfortable'], ['可依風向線微調', 'Fine-tune by telltales'],
    ['氣流穩定', 'Attached flow'], ['失去帆力', 'No drive'], ['放帆過多', 'Over-eased'],
    ['收帆過緊', 'Over-sheeted'], ['順風受力', 'Downwind drive'], ['雙索互拉', 'Both sheets on'],
    ['逐步放帆，讓氣流順著帆面通過。', 'Ease gradually; keep flow attached.'],
    // Helm / deck controls
    ['↶ 左舵', '↶ Port'], ['右舵 ↷', 'Starboard ↷'], ['左舵', 'Port helm'], ['右舵', 'Stbd helm'],
    ['45° 迎風', '45° Close'], ['65° 近迎風', '65° Reach'], ['90° 側風', '90° Beam'],
    ['135° 側順風', '135° Broad'], ['180° 正順風', '180° Run'],
    ['迎風換舷', 'Tack'], ['順風換舷', 'Jibe'], ['迎風折帆', 'bow through wind'],
    ['↺ 重設', '↺ Reset'], ['重設', 'Reset'], ['↑ 搶風 46°', '↑ Head up 46°'],
    ['實戰 Tack', 'Live Tack'], ['實戰 Jibe', 'Live Jibe'], ['速度', 'Speed'], ['雙搖桿', 'Dual stick'],
    ['◂ 展開控制', '◂ Controls'], ['自動調帆', 'Auto trim'], ['自動調帆中', 'Auto-trimming'],
    ['手動調帆', 'Manual trim'], ['風速', 'Wind'], ['主帆', 'Main'], ['前帆', 'Jib'],
    ['全帆', 'Full sail'], ['1段縮帆', 'Reef 1'], ['2段縮帆', 'Reef 2'],
    ['一段縮帆', 'Reef 1'], ['二段縮帆', 'Reef 2'], ['初心者模式', 'Beginner mode'], ['初心者', 'Beginner'],
    ['− 收', '− In'], ['放 +', 'Out +'], ['索具', 'Rigging'], ['更多', 'More'], ['選單', 'Menu'],
    ['更多控制', 'More controls'], ['× 關閉', '× Close'], ['關閉', 'Close'],
    ['完整控制艙', 'Full console'], ['風向雷達', 'Wind radar'], ['航行速度', 'Time warp'],
    ['1× 正常', '1× Normal'], ['2× 加速', '2× Fast'], ['4× 快速', '4× Faster'],
    ['航向情境', 'Point of sail'], ['課程與挑戰', 'Courses & challenges'], ['視圖與圖層', 'Views & layers'],
    ['收緊主帆', 'Sheet main in'], ['放出主帆', 'Ease main out'],
    ['收緊前帆', 'Sheet jib in'], ['放出前帆', 'Ease jib out'],
    ['降低風速', 'Less wind'], ['提高風速', 'More wind'],
    ['◄ 收緊', '◄ Sheet in'], ['放出 ►', 'Ease ►'], ['◄ 左舵', '◄ Port'], ['右舵 ►', 'Stbd ►'],
    ['SAIL · 調帆', 'SAIL'], ['RUDDER · 方向舵', 'RUDDER'],
    // Console tabs & panels
    ['01 風況', '01 Wind'], ['02 調帆', '02 Trim'], ['03 球帆', '03 Kite'],
    ['04 進階', '04 Shape'], ['05 索具', '05 Rigging'],
    ['環境風場與船首航向', 'Wind & heading'], ['真風來向', 'True wind from'],
    ['北 0°', 'N 0°'], ['南 180°', 'S 180°'], ['北 360°', 'N 360°'],
    ['船首航向', 'Heading'], ['真風風速', 'True wind speed'],
    ['0 kn 無風', '0 kn calm'], ['15 kn 和風', '15 kn breeze'], ['30 kn 強風', '30 kn strong'],
    ['操作提示', 'Tips'],
    ['可直接在左側雷達盤拖曳風向箭頭，或在 3D 海面拖曳旋轉視角、滾輪縮放。',
     'Drag the wind arrow on the radar, or drag the 3D view to orbit; scroll to zoom.'],
    ['主帆／前帆開角與氣流', 'Sail angles & airflow'], ['調帆模式', 'Trim mode'],
    ['示範自動', 'Auto demo'], ['手動控制', 'Manual'], ['建議帆角', 'Recommended trim'],
    ['依即時視風', 'from apparent wind'], ['一鍵對準 ↗', 'Match ↗'], ['自動對準中', 'Matching…'],
    ['已對準建議角', 'On recommended trim'], ['主帆帆桁角', 'Mainsail boom angle'],
    ['收帆 · 中心線', 'In · centreline'], ['放帆 · 舷外', 'Out · rail'],
    ['前帆開角', 'Jib angle'], ['以小幅度調帆，觀察前緣風向線變化。', 'Trim in small steps; watch the luff telltales.'],
    ['不對稱球帆與內外繞', 'Asymmetric spinnaker'], ['未升球帆', 'Kite stowed'],
    ['出帆位置：中艙艙口', 'Launch: companionway hatch'], ['升起球帆', 'Hoist kite'],
    ['收回球帆', 'Douse kite'], ['升帆中…', 'Hoisting…'], ['收帆中…', 'Dousing…'],
    ['先拉出', '1 Tack out'], ['再升起', '2 Hoist'], ['最後放出', '3 Sheet out'],
    ['切到側順風，觀察是否適合升球帆。', 'Bear away to a broad reach to hoist the kite.'],
    ['升起球帆時會收起前帆，避免互相遮風。', 'The jib is furled while the kite flies.'],
    ['球帆繚繩', 'Kite sheet'], ['收緊', 'In'], ['放出', 'Out'], ['換舷路徑', 'Gybe route'],
    ['內繞', 'Inside'], ['外繞', 'Outside'],
    ['後下角從前支索與球帆前緣之間通過。', 'Clew passes between forestay and kite luff.'],
    ['先放長舊繚繩，讓後下角繞過球帆前緣前方，再收新繚繩。', 'Ease the old sheet so the clew floats ahead of the luff, then take the new sheet.'],
    ['船首前方', 'Bow'], ['前支索', 'Forestay'], ['球帆前緣', 'Kite luff'],
    ['舊舷', 'Old side'], ['新舷', 'New side'], ['俯視路徑', 'Top view'], ['升帆並示範 Jibe', 'Hoist + gybe demo'],
    ['扭轉・帆腹・滑軌・縮帆', 'Twist · draft · traveller · reef'],
    ['帆頂扭轉', 'Leech twist'], ['增加扭轉讓帆頂更開，可釋放陣風負載、減少側傾。', 'More twist opens the head, spills gusts, reduces heel.'],
    ['帆腹深度', 'Draft depth'], ['加深帆腹適合輕風提高推力；強風時拉平帆面減少阻力。', 'Deeper draft for light air; flatten in strong wind.'],
    ['主帆滑軌偏移', 'Traveller'], ['迎風側', 'Windward'], ['背風側', 'Leeward'],
    ['縮主帆面積', 'Reef the main'], ['光華號模型就緒', 'Model ready'],
    ['拖曳旋轉 · 滾輪縮放', 'Drag to orbit · scroll to zoom'],
    ['已開啟初心者模式', 'Beginner mode on'],
    ['：自動調帆中、已隱藏進階與球帆分頁，並開啟 3D 構造標籤與帆力向量。先用下方舵輪左右轉向，或點左側「新手必看：第 1 課」。',
     ': auto-trim on, advanced/kite tabs hidden, labels and force vectors shown. Steer with the helm below.'],
    // Tour
    ['新手導覽 · ', 'Tour · '], ['歡迎登上光華號！', 'Welcome aboard!'],
    ['先看風向雷達（手機點上方「雷達」）：藍色箭頭是風吹來的方向，10 點到 2 點鐘方向的紅色扇形「航海禁區」不能正對航行，否則帆會失速。',
     'Check the wind radar: the blue arrow is where the wind comes from. The red no-go zone (10 to 2 o\u2019clock) will stall the sails.'],
    ['先看左側風向雷達：藍色箭頭是風吹來的方向，紅色扇形「航海禁區」不能正對航行，否則帆會失去動力。',
     'Check the wind radar: blue arrow = wind source. The red no-go zone stalls the sails.'],
    ['開始航行（略過導覽）', 'Start sailing (skip tour)'], ['上一步', 'Back'], ['下一步 →', 'Next →'],
    ['關閉導覽', 'Close tour'],
    ['前帆上的紅綠小布條就是風的眼睛！手機用畫面下方「主帆／前帆」收放按鈕調帆（長按連續），或在「更多」開啟自動調帆讓系統幫你對準風向。',
     'The red/green telltales are your wind eyes. Trim with the Main/Jib buttons below (press and hold), or turn on Auto trim in More.'],
    ['用畫面下方「左舵 / 右舵」或鍵盤 ← / → 轉向。如果不小心頂風失速，畫面會跳出「落風脫困 46°」按鈕一鍵救回！',
     'Steer with Port/Stbd helm or ← / → keys. If you stall head-to-wind, tap the Bear-away 46° rescue.'],
    ['想直接體驗航行可點「更多 → 遠航挑戰 → ROUTE 00 新手試航」，或進「航海課程」邊看 3D 邊闖關。',
     'Try More → Voyage → ROUTE 00, or open the Academy to learn in 3D.'],
    ['看懂風向線（Telltales）', 'Reading telltales'], ['舵柄轉向與落風脫困', 'Steering & stall recovery'],
    ['新手試航與第 1 課', 'First sail & Lesson 1'],
    // Maneuvers / alerts / misc dynamic
    ['TACK · 迎風換舷', 'TACK'], ['JIBE · 順風換舷', 'JIBE'], ['準備換舷', 'Ready about'],
    ['船首正對來風會失速（進入航海禁區）', 'Head to wind: you will stall (in irons)'],
    ['落風脫困 46°', 'Bear away 46°'], ['正在初始化航海儀表與 3D 船體', 'Loading instruments and 3D hull…'],
    ['先增加風速（至少 3 kn），建立船速後再練習換舷。', 'Add wind (at least 3 kn) and build boat speed first.'],
    ['先收球帆、恢復前帆，再開始迎風換舷。', 'Douse the kite and restore the jib before tacking.'],
    ['先選擇迎風或側順風航向，再練習相應的換舷。', 'Choose a close-hauled or broad-reach course first.'],
    ['實戰 Tack：平滑轉過正頂風…（按 ← / → 左右鍵或左右舵可隨時接管）', 'Live tack: turning through the wind… (← / → to take over)'],
    ['實戰 Jibe：先收近主帆再轉過正順風…（按 ← / → 左右鍵可隨時接管）', 'Live gybe: sheet in, stern through the wind… (← / → to take over)'],
    ['實戰換舷完成！可按 ← / → 左右鍵微調對準下一座浮標。', 'Maneuver complete. Fine-tune with ← / →.'],
    ['換舷示範完成！現在可切換手動或觀察新舷受風狀態。', 'Demo complete. Try manual trim on the new tack.'],
    ['已中止換舷示範，回到自由操控。', 'Demo stopped; free control restored.'],
    ['搶風轉向：平滑靠攏 46° 最佳迎風角…', 'Heading up to 46°…'],
    ['目前為實驗 B（定角 45° 控舵），帆角已鎖定！', 'Lab B: sail angle locked at 45°.'],
    ['目前為實驗 B（定角 45° 控舵），帆角已鎖定，請專心練習轉舵！', 'Lab B: sails locked; focus on steering.'],
    ['自由航跡圖 · CHARTPLOTTER', 'Free-sail chart · CHARTPLOTTER'], ['清除航跡', 'Clear track'],
    ['即時顯示自由探索航跡與練習浮標；使用 ← / → 左右鍵轉舵或拖曳雷達調整來風。',
     'Live track and practice marks. Steer with ← / → or drag the radar.'],
    ['← / → 左右鍵可連續轉舵；Tack 讓船首過風，Jibe 先收主帆再過風。',
     'Hold ← / → to steer. Tack: bow through wind. Gybe: sheet in first.'],
    ['新手必看：第 1 課 ↗', 'Start: Lesson 1 ↗'], ['認識船體、左右舷與受風側', 'Hull, port/starboard, windward side'],
    ['✓ 標記學會', '✓ Mark learned'], ['✓ 已學會', '✓ Learned'], ['下一單元 →', 'Next unit →'],
    // Voyage / lab / academy titles (content stays Chinese, labelled)
    ['遠航挑戰 · 長距離沿海航線', 'Voyage Challenge · Coastal passages'],
    ['PASSAGE COMPLETE · 航程總結', 'PASSAGE COMPLETE'], ['抵達終點港', 'Destination reached'],
    ['距離', 'Dist'], ['方位', 'Brg'], ['用時', 'Time'], ['觸礁', 'Groundings'], ['結束', 'Exit'],
    ["CAPTAIN'S LAB · 船長實驗室 A–E", "CAPTAIN'S LAB A–E"],
    ['船長實驗室 · 操控與繞標探究', "Captain's Lab · handling & mark rounding"],
    ['船長實驗室', "Captain's Lab"], ['說明', 'About'],
    ['SAILING ACADEMY · 航海互動學院', 'SAILING ACADEMY'],
    ['航海課程與認證測驗', 'Sailing courses & certification quizzes'],
    ['基礎龍骨帆船', 'Keelboat Sailing 1 (ASA 101)'], ['基礎沿岸巡航', 'Coastal Cruising (ASA 103)'],
    ['把帆、風與船體穩性看清楚。', 'See sails, wind and stability clearly.'],
    ['術語說明', 'Glossary'], ['關閉說明', 'Close'],
    ['A 起跑位', 'A Start position'], ['B 定角控舵', 'B Fixed-angle helm'],
    ['C 舵的煞車', 'C Rudder brake'], ['D 直角 vs 圓弧', 'D Square vs arc'],
    ['E 貼邊 vs 助跑', 'E Edge vs run-up'], ['5圈計時賽', '5-lap time trial'],
    // Attributes / aria
    ['3D 帆船場景，拖曳旋轉視角，滾輪縮放', '3D sailing scene; drag to orbit, scroll to zoom'],
    ['遠航挑戰導航條', 'Voyage navigation bar'], ['航行時間倍率', 'Time warp'],
    ['重新航行本路線', 'Restart route'], ['船長實驗室快速切換', "Captain's Lab quick switch"],
    ['雙搖桿觸控控制器', 'Dual-stick touch controller'],
    ['左搖桿：控制收帆與放帆', 'Left stick: sheet in/out'], ['右搖桿：控制左舵與右舵', 'Right stick: helm'],
    ['精簡頂欄', 'Compact top bar'], ['光華號 重新整理', 'Guanghua — reload'],
    ['3D 視圖選項', '3D views'], ['顯示／隱藏一般模式海面參照浮標', 'Toggle practice marks'],
    ['3D 向量圖層', 'Vector layers'], ['顯示／隱藏帆面氣流壓差與機翼升力', 'Toggle airflow / lift'],
    ['開啟船長實驗室 A–E 與水池 5 圈繞標計時賽', "Open Captain's Lab A–E and 5-lap trial"],
    ['開啟／靜音互動音效', 'Toggle sound'], ['切換風聲／水聲／拍帆動態環境音', 'Toggle ambient audio'],
    ['模型說明與教學依據', 'About this model'], ['收合頂部工具列', 'Collapse top bar'],
    ['戰術風向雷達與航行儀表', 'Wind radar and instruments'],
    ['展開風向雷達與儀表', 'Expand radar'], ['收合左側面板', 'Collapse left panel'],
    ['風向圖參考模式', 'Radar reference'], ['相對真風角，可拖曳或以方向鍵調整', 'Relative true wind angle; drag or arrow keys'],
    ['什麼是船速 SOG？', 'What is SOG?'], ['什麼是側傾 HEEL？', 'What is heel?'],
    ['什麼是視風角 AWA？', 'What is AWA?'], ['什麼是視風速 AWS？', 'What is AWS?'],
    ['目前跟練任務小抄', 'Current drill card'], ['關閉任務小抄', 'Close drill card'],
    ['清除自由探索航跡', 'Clear track'], ['即時海圖航跡與浮標', 'Live chart track and marks'],
    ['快速航向與換舷控制', 'Course and maneuver controls'], ['連續轉舵', 'Continuous steering'],
    ['長按左轉舵 (鍵盤 ←)', 'Hold to turn to port (←)'], ['長按右轉舵 (鍵盤 →)', 'Hold to turn to starboard (→)'],
    ['重設所有參數', 'Reset all'], ['收合／展開底部舵機列', 'Collapse helm row'],
    ['遠航連續轉舵', 'Voyage steering'], ['平順轉至最佳迎風角 46°', 'Head up to 46°'],
    ['實戰連續換舷', 'Live maneuvers'], ['開啟／關閉雙搖桿觸控介面（適合平板與遙控繞標）', 'Toggle dual sticks'],
    ['帆具與環境控制艙', 'Sail and environment console'], ['展開完整控制面板', 'Expand console'],
    ['切換初心者引導模式', 'Toggle beginner mode'], ['收合右側面板', 'Collapse right panel'],
    ['控制分頁', 'Console tabs'], ['什麼是主帆帆桁角？', 'What is boom angle?'],
    ['什麼是前帆開角？', 'What is jib angle?'], ['升球帆順序', 'Hoist sequence'],
    ['球帆換舷路徑', 'Kite gybe route'], ['球帆內繞與外繞俯視概念圖', 'Inside/outside gybe diagram'],
    ['手機航行控制', 'Mobile sailing controls'], ['主帆收放', 'Mainsheet'], ['前帆收放', 'Jib sheet'],
    ['收緊主帆（長按連續）', 'Sheet main in (hold)'], ['放出主帆（長按連續）', 'Ease main (hold)'],
    ['收緊前帆（長按連續）', 'Sheet jib in (hold)'], ['放出前帆（長按連續）', 'Ease jib (hold)'],
    ['左舵（長按連續轉舵）', 'Port helm (hold)'], ['右舵（長按連續轉舵）', 'Starboard helm (hold)'],
    ['更多控制與選單', 'More controls and menu'], ['關閉選單', 'Close menu'],
    ['Rigging Console 索具操控台', 'Rigging Console'], ['關閉索具操控台', 'Close rigging console'],
    ['航海互動課程與認證測驗', 'Sailing academy and quizzes'], ['關閉航行學院', 'Close academy'],
    ['學院分頁', 'Academy tabs'], ['拖曳雷達圓盤調整相對來風', 'Drag radar to set wind'],
    ['拖曳船首方向觀察受風面切換', 'Drag heading to see tack change'],
    ['比較不同起跑位置對搶風與繞標的影響', 'Compare start positions'],
    ['固定帆角 45°，專心練習舵向控制', 'Sails fixed at 45°; steering only'],
    ['觀察大幅轉舵造成的減速與煞車效應', 'Rudder drag braking effect'],
    ['對比急轉直角與圓弧繞標的船速維持', 'Square vs arc mark rounding'],
    ['比較貼邊立即復活與退後助跑的出彎效率', 'Edge restart vs run-up'],
    ['綜合運用實驗 A–E，挑戰水池逆時針 5 圈繞標計時賽', 'Labs A–E combined: 5-lap trial'],
    ['查看實驗室說明', 'Lab notes'],
    ['目前第', 'currently Reef '], ['段。選', '. Choose'], ['繼續縮帆，或', 'to reef further, or'], ['解開。', 'to shake out.'],
    ['中艙艙口 · 出帆／收帆', 'Companionway hatch · launch/douse'],
    ['01 Tack · 前下角', '01 Tack'], ['02 Head · 帆頭', '02 Head'], ['03 Clew · 後下角', '03 Clew'],
    ['逐步放出主帆與前帆，讓氣流順著帆面通過。側傾過大時先放帆或縮帆減力。', 'Ease main and jib gradually; keep flow attached. Reef if heel is excessive.'],
    ['收帆至接近中心線，留意前帆迎風側風向線，避免為了指向更高而失速。', 'Sheet in near centreline; watch windward telltales, do not pinch.'],
    ['略為放帆。固定航向時，放到前緣剛要輕微抖動，再微收回至氣流穩定。', 'Ease a little until the luff just flutters, then trim back in.'],
    ['繼續放帆並控制帆頂扭轉；此航向適合練習升起不對稱球帆。', 'Keep easing, control twist; good angle for the kite.'],
    ['帆桁接近舷外，前帆容易被主帆遮風；留意意外順風換舷，必要時改走側順風。', 'Boom near the rail; jib blanketed. Watch for accidental gybe.'],
    ['船首太接近來風。先落風離開航海禁區，再逐漸收帆建立船速。', 'Too close to the wind. Bear away out of the no-go zone, then sheet in.'],
    ['先落風離開航海禁區，單靠收帆無法向正上風前進。', 'Bear away first; sheeting in cannot sail dead upwind.'],
    ['正順風主要由風推動帆面；前緣風向線不適合沿用迎風判讀。', 'Downwind is drag-driven; telltales read differently.'],
    ['迎風側風向線先抬起、前緣可能抖動。固定航向時稍收帆，或略為落風。', 'Windward telltale lifting: sheet in a touch or bear away.'],
    ['背風側風向線失去穩定氣流。固定航向時稍放帆，觀察氣流重新貼附。', 'Leeward telltale stalled: ease until flow reattaches.'],
    ['兩側風向線大致平順向後延伸。以小幅度調整持續觀察即可。', 'Both telltales streaming aft. Small adjustments only.'],
    ['閒置側前帆繚繩也拉緊，前帆被扭曲。放鬆 lazy sheet，只用受力側調帆。', 'Lazy sheet is on: ease it, trim with the working sheet only.'],
    ['01 風況', '01 Wind'], ['02 調帆', '02 Trim'], ['03 索具', '03 Rigging'], ['04 球帆', '04 Spinnaker'], ['控制分頁', 'Console tabs'],
    ['索具操控台', 'Rigging Console'], ['基礎龍骨帆船', 'Keelboat Basics'], ['基礎沿岸巡航', 'Coastal Cruising'],
    ['航海課程與認證測驗', 'Sailing Courses and Certification Quiz'], ['航海互動學院', 'Sailing Academy'],
    ['真風來向', 'True wind from'], ['船首航向', 'Heading'], ['真風風速', 'True wind speed'],
    ['主帆帆桁角', 'Main boom angle'], ['前帆開角', 'Jib angle'], ['球帆繚繩', 'Kite sheet'],
    ['帆頂扭轉', 'Twist'], ['帆腹深度', 'Camber'], ['主帆滑軌偏移', 'Traveler offset'],
    ['建議帆角', 'Suggested trim'], ['依即時視風', 'by apparent wind'],
    ['收帆 · 中心線', 'In · centreline'], ['放帆 · 舷外', 'Out · rail'],
    ['迎風側', 'Windward'], ['背風側', 'Leeward'], ['收緊', 'In'], ['放出', 'Out'],
    ['無風', 'calm'], ['和風', 'breeze'], ['強風', 'strong'], ['北', 'N'], ['南', 'S'],
    ['升帆並示範 Jibe', 'Hoist and demo gybe'], ['先拉出', 'tack out'], ['再升起', 'head up'], ['最後放出', 'clew out'],
    ['可直接在左側雷達盤拖曳風向箭頭，或在 3D 海面拖曳旋轉視角、滾輪縮放。', 'Drag the wind arrow on the radar, or drag the 3D sea to orbit and scroll to zoom.'],
    ['正在初始化航海儀表與 3D 船體', 'Loading instruments and the 3D boat'],
    ['光華號模型就緒', 'Boat model ready'], ['拖曳旋轉 · 滾輪縮放', 'Drag to orbit · scroll to zoom'],
    ['視風角', 'AWA'], ['視風速', 'AWS'], ['自由航跡圖', 'Track chart'], ['任務 01', 'NOTE 01'],
    ['認證練習', 'Certification practice'], ['評量結果', 'Assessment result'], ['推力', 'Thrust'],
    ['橫向力', 'Side force'], ['合力', 'Total force'],
    ['第一段縮帆', 'Reef 1'], ['第二段縮帆', 'Reef 2'], ['受力側', 'Working'], ['閒置側', 'Lazy'],
    ['放鬆 ↑', 'Ease ↑'], ['拉緊 ↓', 'Pull ↓'], ['主帆面積', 'Main area'], ['側傾', 'Heel'], ['船速', 'Boat speed'],
    ['全帆', 'Full sail'], ['第一段', 'Reef 1'], ['第二段', 'Reef 2'],
    ['固定縮帆前角', 'Secure reef tack'], ['解開縮帆前角', 'Release reef tack'],
    ['按住握把往下拉緊、往上放鬆；握把停在目前張力位置。', 'Drag a handle down to pull and up to ease. The handle stays at the current tension.'],
    ['負荷為教學相對值；索具位置依實船配置。', 'Load is a relative teaching index. Lines are shown at their real positions on the boat.'],
    // Generic fallbacks (short, applied last)
    ['換舷', 'Maneuver'], ['繚繩', 'sheet'], ['索具', 'Rigging'], ['課程', 'Course'],
  ].sort((a, b) => b[0].length - a[0].length);

  const ZH_DICT = [
    ['CONTROL CONSOLE', '控制艙'], ['WIND & COURSE', '風向與航向'], ['SAIL TRIM & FLOW', '調帆與氣流'],
    ['ASYMMETRIC SPINNAKER', '不對稱球帆'], ['INSIDE / OUTSIDE JIBE', '內繞與外繞換舷'],
    ['SAIL SHAPE & REEF', '帆形與縮帆'], ['RIGGING CONSOLE', '索具操控台'],
    ['WIND RADAR', '風向雷達'], ['CHARTPLOTTER', '海圖儀'], ['ABOUT THIS SIMULATOR', '關於本模擬器'],
    ['COASTAL PASSAGE CHALLENGE', '沿岸遠航挑戰'], ["CAPTAIN'S LAB · 船長實驗室 A–E", '船長實驗室'],
    ['FINAL CHALLENGE · 綜合實戰', '綜合實戰'], ['PASSAGE COMPLETE · 航程總結', '航程總結'],
    ['KHJH · Hsinchu', '光華國中 · 新竹'], ['ROUTE 01', '航線 01'],
    ['Tack', '迎風換舷'], ['Jibe', '順風換舷'], ['Gybe', '順風換舷'],
    ['LEVEL 01 INTERACTIVE COURSE', '第一級互動課程'],
    ['Basic Keelboat Sailing', '基礎龍骨帆船'], ['Hull, Rigging & Sail Anatomy', '船體、索具與帆面構造'],
    ['LEVEL 02 INTERACTIVE COURSE', '第二級互動課程'], ['Coastal Cruising', '沿岸巡航'],
    ['LAB A', '實驗甲'], ['LAB B', '實驗乙'], ['LAB C', '實驗丙'], ['LAB D', '實驗丁'], ['LAB E', '實驗戊'],
  ].sort((a, b) => b[0].length - a[0].length);
  function translateZh(s) {
    if (!s) return s;
    let out = s;
    for (const [en, zh] of ZH_DICT) {
      if (out.includes(en)) out = out.split(en).join(zh);
    }
    return out;
  }

  let lang = 'zh';
  const originals = new Map();       // text node -> original Chinese
  const attrOriginals = new Map();   // element -> {attr: original}
  let applying = false;
  const expected = new WeakMap(); // text node -> value we wrote

  function translate(s) {
    if (!s || !/[\u4e00-\u9fff]/.test(s)) return s;
    let out = s;
    for (const [zh, en] of DICT) {
      if (out.includes(zh)) out = out.split(zh).join(en);
    }
    return out.replace(/\s{2,}/g, ' ').replace(/ · $/, '').trim() === '' ? out : out;
  }
  function excluded(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    return !el || el.closest('script, style, [data-no-i18n]');
  }
  function applyText(node) {
    if (excluded(node)) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const zh = originals.get(node);
    const next = lang === 'en' ? translate(zh) : translateZh(zh);
    expected.set(node, next);
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  function applyAttrs(el) {
    if (excluded(el)) return;
    for (const attr of ['title', 'aria-label', 'placeholder', 'alt']) {
      const val = el.getAttribute && el.getAttribute(attr);
      if (!val || !/[\u4e00-\u9fff]/.test(val) && !(attrOriginals.get(el) || {})[attr]) continue;
      let rec = attrOriginals.get(el);
      if (!rec) { rec = {}; attrOriginals.set(el, rec); }
      if (!(attr in rec)) rec[attr] = val;
      const next = lang === 'en' ? translate(rec[attr]) : translateZh(rec[attr]);
      if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
    }
  }
  function applyAll(root) {
    applying = true;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(applyText);
    if (root.nodeType === 1) { applyAttrs(root); root.querySelectorAll('*').forEach(applyAttrs); }
    applying = false;
  }

  const observer = new MutationObserver((mutations) => {
    if (applying) return;
    applying = true;
    for (const m of mutations) {
      if (m.type === 'characterData') {
        if (excluded(m.target)) continue;
        if (expected.get(m.target) === m.target.nodeValue) continue; // our own write
        // App wrote a fresh string in the active language: record + apply.
        originals.set(m.target, m.target.nodeValue);
        applyText(m.target);
      } else if (m.type === 'childList') {
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 3) applyText(n);
          else if (n.nodeType === 1) {
            const walker = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
            const nodes = [];
            while (walker.nextNode()) nodes.push(walker.currentNode);
            nodes.forEach(applyText);
            applyAttrs(n); n.querySelectorAll('*').forEach(applyAttrs);
          }
        });
      }
    }
    applying = false;
  });


  const ACADEMY_EN = `
    <h3>ASA 101 · Keelboat Sailing 1</h3>
    <p><strong>Boat parts and safety.</strong> Bow, stern, port, starboard, mast, boom, keel and rudder; life jackets, man-overboard basics and danger areas around the boom.</p>
    <p><strong>Points of sail.</strong> No-go zone, close hauled, close reach, beam reach, broad reach and running; true wind versus apparent wind.</p>
    <p><strong>Sail trim.</strong> Sheets, halyards, vang, outhaul, cunningham and traveler; telltales show attached flow, luffing and stall.</p>
    <p><strong>Maneuvers.</strong> Tacking turns the bow through the wind; gybing turns the stern through the wind with the mainsheet controlled first.</p>
    <p><strong>Reefing.</strong> Head up, ease the sheet and vang, lower the halyard to the reef point, secure the tack, tension the clew line, then re-trim.</p>
    <p><strong>Knots.</strong> Figure-eight stopper, bowline, cleat hitch and round turn with two half hitches.</p>
    <h3>ASA 103 · Coastal Cruising</h3>
    <p><strong>Seamanship.</strong> Weather checks, float plans, anchoring, docking under power, navigation rules and lights.</p>
    <p><strong>Systems.</strong> Engine checks, batteries, bilge, through-hulls, sails and rigging inspection before departure.</p>
    <p><strong>Emergencies.</strong> Man overboard recovery, grounding, rig failure and calling for assistance.</p>
    <h3>Practice in the simulator</h3>
    <ul>
      <li>Hoist the main only head-to-wind with the sheet and vang eased.</li>
      <li>Trim until both jib telltales stream aft together.</li>
      <li>Reef before heel becomes excessive, then check speed and balance.</li>
      <li>Keep the lazy jib sheet eased so the two sheets never fight.</li>
    </ul>
    <p>Use the rigging console tab to practise every line, then the voyage routes to apply the skills.</p>`;


  const DIALOG_EN = {
    aboutDialog: `<span class="block-label">ABOUT THIS SIMULATOR</span>
      <h2>See the sails, wind and stability clearly.</h2>
      <p>A full-screen sailing instrument deck with a procedural 3D keelboat: fin keel, ballast bulb, rudder, carbon mast and boom, and deforming mainsail, jib and asymmetric kite.</p>
      <p>True and apparent wind use vector maths with no current. Boat speed, heel, force vectors and telltales are teaching approximations, not a polar diagram or a safety assessment.</p>
      <p>Tacking turns the bow through the wind. Gybing centres the main first, turns the stern through the wind, then eases under control. The kite can gybe inside or outside the forestay.</p>
      <h3>References</h3>
      <ul>
        <li><a href="https://www.rya.org.uk/training/do-you-know-your-points-of-sail/" target="_blank" rel="noopener">RYA points of sail</a></li>
        <li><a href="https://americansailing.com/articles/danger-areas-on-a-boat/" target="_blank" rel="noopener">American Sailing danger areas</a></li>
      </ul>`,
    captainLabModal: `<span class="block-label">CAPTAIN'S LAB</span>
      <h2>Helm and mark-rounding experiments</h2>
      <p>Pick an experiment. The wind, boat position and sails are set up for you.</p>
      <div class="captain-lab-list">
        <div class="captain-lab-card featured"><div><h3>Five-lap mark race</h3><p>Combine every experiment in a timed anticlockwise course.</p></div><button class="captain-lab-launch" type="button" data-en-relay>Start race</button></div>
        <div class="captain-lab-card"><div><h3>A · Start position</h3><p>Compare start positions and first headings.</p></div><button class="captain-lab-launch" type="button" data-en-lab="A">Start A</button></div>
        <div class="captain-lab-card"><div><h3>B · Fixed sail angle</h3><p>Sails locked at 45 degrees; steer only.</p></div><button class="captain-lab-launch" type="button" data-en-lab="B">Start B</button></div>
        <div class="captain-lab-card"><div><h3>C · Rudder brake</h3><p>Feel how big rudder angles slow the boat.</p></div><button class="captain-lab-launch" type="button" data-en-lab="C">Start C</button></div>
        <div class="captain-lab-card"><div><h3>D · Square versus arc</h3><p>Compare a sharp turn with a smooth rounding.</p></div><button class="captain-lab-launch" type="button" data-en-lab="D">Start D</button></div>
        <div class="captain-lab-card"><div><h3>E · Wall recovery</h3><p>Restart at the wall or back off for a run-up.</p></div><button class="captain-lab-launch" type="button" data-en-lab="E">Start E</button></div>
      </div>`,
    voyageDialog: `<span class="block-label">COASTAL PASSAGE CHALLENGE</span>
      <h2>Coastal passage routes</h2>
      <p>Sail the 3D marks, reefs and squalls with the chartplotter, helm buttons and time warp.</p>
      <div class="captain-lab-list">
        ${['Beginner practice', 'Upwind beat', 'Island slalom', 'Squall and wind shift', 'Coastal cruise', 'Heavy weather', 'Master passage'].map((name, i) =>
          `<div class="captain-lab-card"><div><h3>Route ${i} · ${name}</h3></div><button class="captain-lab-launch" type="button" data-en-route="${i}">Set sail</button></div>`).join('')}
      </div>`,
  };
  function swapDialogs() {
    for (const [id, html] of Object.entries(DIALOG_EN)) {
      const dlg = document.getElementById(id);
      if (!dlg) continue;
      let summary = dlg.querySelector(':scope > .dialog-en-summary');
      if (lang === 'en') {
        if (!summary) {
          summary = document.createElement('div');
          summary.className = 'dialog-en-summary';
          summary.innerHTML = html;
          dlg.appendChild(summary);
          summary.querySelectorAll('[data-en-lab]').forEach((btn) => btn.addEventListener('click', () => {
            dlg.querySelector(`.captain-lab-launch[data-lab="${btn.dataset.enLab}"]`)?.click();
          }));
          summary.querySelector('[data-en-relay]')?.addEventListener('click', () => {
            dlg.querySelector('.rc-relay-launch')?.click();
          });
          summary.querySelectorAll('[data-en-route]').forEach((btn) => btn.addEventListener('click', () => {
            document.querySelectorAll('#voyageRouteList .voyage-go-btn')[Number(btn.dataset.enRoute)]?.click();
          }));
        }
        summary.hidden = false;
        [...dlg.children].forEach((child) => {
          if (child !== summary && !child.classList.contains('dialog-close')) child.hidden = true;
        });
      } else if (summary) {
        summary.hidden = true;
        [...dlg.children].forEach((child) => { if (child !== summary) child.hidden = false; });
        const debrief = document.getElementById('voyageDebriefView');
        if (debrief && id === 'voyageDialog') debrief.hidden = true;
      }
    }
  }

  function setLang(next, { save = true } = {}) {
    lang = next === 'en' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    document.body.classList.toggle('lang-en', lang === 'en');
    document.body.dataset.lang = lang;
    window.__simLang = lang;
    document.title = lang === 'en'
      ? 'Guanghua — KHJH · 3D Sailing Simulator'
      : '光華號 — KHJH · 3D 航海儀表台';
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.textContent = lang === 'en' ? 'ZH' : 'EN';
      btn.setAttribute('aria-label', lang === 'en' ? 'Switch to Chinese' : '切換英文');
    });
    if (save) {
      try { localStorage.setItem('asa-sim-lang', lang); } catch (e) { /* private mode */ }
      const url = new URL(location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    const summary = document.getElementById('academyEnSummary');
    const academyBody = document.getElementById('academyBody');
    if (summary && academyBody) {
      if (lang === 'en' && !summary.innerHTML) summary.innerHTML = ACADEMY_EN;
      summary.hidden = lang !== 'en';
      academyBody.hidden = lang === 'en';
    }
    swapDialogs();
    applyAll(document.body);
    window.dispatchEvent(new CustomEvent('sim-lang', { detail: lang }));
  }

  function init() {
    const param = new URLSearchParams(location.search).get('lang');
    let saved = null;
    try { saved = localStorage.getItem('asa-sim-lang'); } catch (e) { /* ignore */ }
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(lang === 'en' ? 'zh' : 'en'));
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    setLang(param === 'en' || param === 'zh' ? param : (saved || 'zh'), { save: false });
  }
  window.__simLang = lang;
  window.__setSimLang = setLang;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
