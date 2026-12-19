# ASA 101 帆船課程互動程式

依 ASA 101 課程逐字稿整理的互動學習站，支援手機觸控（點按、拖曳、滑桿皆可操作），內容隨課程持續新增。

線上位置：https://chihhsiangchien.github.io/asa-sailing/asa101/（課程入口 https://chihhsiangchien.github.io/asa-sailing/ ，含 ASA 103 預留與帆船模擬器）
首頁連結：asa-sailing 入口放在 chihhsiangchien 首頁「理化」區段，緊接在「3D 帆船航行與調帆模擬器」之後。

## 內容與互動

- 帆船部位圖：手繪 SVG，點按編號熱點或按鈕看部位中英文與說明（主帆、前帆、桅桿、橫桿、前支索、帆骨、Luff/Leech/Foot、Head/Tack/Clew）。
- 航向名稱與空氣動力效應：拖曳船或拉滑桿改變船頭相對真風角度，即時顯示禁航區（No-go zone，±45°）、Close Hauled／Close Reach／Beam Reach／Broad Reach／Running 中英名稱、浮升力／降落傘效應區、上風／下風舷與 Head up／Bear away 提示；正順風前帆張到另一邊成蝴蝶帆（wing-on-wing）。
- 真風與視風向量模擬：真風速／船速／航向真風角三滑桿，SVG 向量圖即時顯示真風角 TWA、視風角 AWA、視風速（視風＝真風與船速向量合成，船速 0 時視風＝真風）。
- 控帆索具模擬：Halyard／Outhaul／Cunningham／Boom vang／Mainsheet 五條滑桿，帆肚深度（Draft）與橫桿位置即時變化，附強風／弱風建議與傾斜（Heeling）風險。
- 氣流與浮升力：迎角滑桿控制帆剖面氣流動畫，顯示浮升力大小與氣流剝離（Separation）。原理以「背風面氣流加速、壓力低」的正確講法呈現。
- 換舷流程：Tacking／Jibing 逐步動畫（上一步／下一步／播放），俯視圖船頭／船尾過風眼，同步口令（Ready to tack／Lee-ho；Ready to jibe 先收索／Jibe-ho）與舵手、主帆手、前帆手動作。
- 繩結練習：單結、八字結、平結、雙套結、稱人結 SVG 分步驟圖解（含用途與常見錯誤），稱人結含八方向圖解。
- 專有名詞閃卡：術語表翻卡（85 個，含繩結分類），可依分類篩選、洗牌、切換中英方向。
- 小測驗：32 題選擇題即時回饋與解析，涵蓋上／下午課程段落。
- 課程筆記：逐字稿重點整理成可摺疊章節（上午八段＋下午五段：真風視風、航向效應、換舷、繩結、稱人結八方向）。

## 如何新增下一堂課（資料驅動）

所有內容都在 `index.html` 的 `<script>` 開頭「資料區」，改資料即可，畫面自動產生，不必改版面程式：

1. 新增筆記章節：在 `CHAPTERS` 陣列尾端加一個物件
   `{title:"標題", tags:["術語","Term"], points:["重點一","重點二"]}`。
2. 新增術語：在 `TERMS` 加 `{cat:"分類", zh:"中文", en:"English", note:"一句說明"}`。
   分類沿用既有五類（船體與尺寸／帆與帆具／索具與硬體／空氣動力與操船／繩結），新分類會自動出現在閃卡篩選按鈕。
   章節物件可加 `group:"下午"` 顯示分組標題（未加者歸「上午」）。
3. 新增題目：在 `QUESTIONS` 加 `{q:"題目", options:["A","B","C","D"], answer:0, why:"解析"}`（answer 是正解索引，從 0 起）。
4. 新增部位熱點：在 `PARTS` 加 `{id, zh, en, x, y, desc}`，x/y 是部位圖 SVG（viewBox 640×540）座標。
5. 圖片：一律用手繪 SVG，或授權乾淨的搜尋圖片（如 Pexels），壓縮到長邊約 1200px 放 `images/`，並在頁尾與本 README 標明來源與授權。課程照片不直接使用。
6. 改完本機開 `index.html` 檢查手機寬度（約 390px）不橫向捲動、按鈕可點，再 commit／push。

## 圖片來源與授權

- `images/hero-sailboats.jpg`：擷取自 Pexels 授權影片「Aerial view of sailboats on open sea」，作者 Julien Goettelmann，來源 https://www.pexels.com/video/aerial-view-of-sailboats-on-open-sea-28800830/ ，Pexels License 可免費使用，已縮放至長邊 1200px。
- 其餘圖示皆為手繪 SVG，無外部依賴，可離線開啟。
- Drive「ASA課程」課程照片未使用於本網站。

## 待確認

- 術語中文譯名以課堂講法為準；若教材 PDF 用字不同（例如橫桿／帆桁），再統一修訂。
- 禁航區以課堂講的真風角 ±45° 呈現；實際船隻角度依船型不同。
