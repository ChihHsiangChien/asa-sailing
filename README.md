# ASA 帆船課程互動程式（asa-sailing）

ASA 101／103 帆船課程的互動學習站，支援手機觸控，內容依課堂逐字稿整理、隨課程持續新增。

線上位置：https://chihhsiangchien.github.io/asa-sailing/
首頁連結：放在 chihhsiangchien 首頁「理化」區段，緊接在「3D 帆船航行與調帆模擬器」之後。

## 結構

- `index.html`：課程入口（101／103／模擬器）。
- `asa101/`：ASA 101 互動網站（部位圖、航向與效應、真風與視風、控帆索具、氣流浮升力、換舷流程、繩結練習、術語閃卡、小測驗、課程筆記；上午八段＋下午五段）。新增內容的方法見 `asa101/README.md`。
- `asa103/`：ASA 103 預留頁，課程進行後比照 101 架構新增。
- `simulator/`：3D 帆船航行與調帆模擬器，整合自首頁 repo 的 `sailing-model/`（程式檔全搬入，Three.js 函式庫放在 `simulator/lib/`）。原站 https://chihhsiangchien.github.io/sailing-model/ 已改為轉址到本 repo 的 `simulator/`，舊連結不會壞；兩份課程 PDF（光華i航海教師指導手冊、風之使者）體積大不複製，仍在原站 `sailing-model/doc/` 下。

## 如何新增課程內容

1. ASA 101 後續（下一堂）：依 `asa101/README.md` 的資料驅動方法，在 `asa101/index.html` 資料區的 `CHAPTERS`／`TERMS`／`QUESTIONS` 陣列尾端加物件即可。
2. ASA 103 開課後：把 `asa103/index.html` 換成比照 101 的互動頁（可複製 `asa101/index.html` 改資料區），入口頁把 103 的「預留」標籤改成已上課。
3. 圖片：一律手繪 SVG，或授權乾淨的搜尋圖片（如 Pexels），壓縮到長邊約 1200px 並標明來源與授權。課程照片不直接使用。
4. 每次新增課程，同步更新入口頁 `index.html`：「最新新增」區塊的標題與直達錨點連結、標題下與頁尾的「最後更新」日期，讓入口頁一眼看得出新增了什麼。
5. 改完本機檢查手機寬度（約 390px）不橫向捲動、連結可點，再 commit／push；GitHub Pages 會自動更新。

## 圖片來源與授權

- `asa101/images/hero-sailboats.jpg`：擷取自 Pexels 授權影片「Aerial view of sailboats on open sea」，作者 Julien Goettelmann，來源 https://www.pexels.com/video/aerial-view-of-sailboats-on-open-sea-28800830/ ，Pexels License 可免費使用，已縮放至長邊 1200px。
- 入口與預留頁圖示皆為手繪 SVG。
- Drive「ASA課程」課程照片未使用於本網站。
- `simulator/lib/` 為 Three.js（MIT License，Copyright 2010-2023 Three.js Authors）與其 OrbitControls。
