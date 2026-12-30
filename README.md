# Python Playwright 互動教學系統

一套**完全離線、零相依**的互動式網頁教學，帶你從第一支 `Hello World` 腳本，一路學到 Page Object Model 架構、網路攔截與雲端 CI/CD。專為「**會 Python、想學瀏覽器自動化**」的學習者打造，介面與內容皆為繁體中文。

> 10 章課程 · 50 道隨堂測驗 · 9 個實作練習（皆附參考解答）

## ✨ 特色

- **完全離線**：純 HTML/CSS/JS，無任何外部 CDN 或框架，整包丟到內網就能跑。
- **自製語法高亮**：支援 Python / Bash / YAML，無需 Prism、highlight.js。
- **互動元件**：程式碼一鍵複製、隨堂測驗即時批改、可折疊參考解答與速查表。
- **學習體驗**：首頁課程地圖、側欄目錄 + 捲動高亮、學習進度記憶（localStorage）、深/淺色主題、課程總結頁與完成度圓環。
- **資料驅動**：所有教學內容集中在 `content.js`，新增章節只要往陣列加資料，不必改版面。

## 📚 課程地圖

| # | 章節 | 主題 |
|---|------|------|
| 1 | 環境建置與 Hello World | 安裝、Sync API、無頭模式 |
| 2 | 精準定位與基本操作 | User-facing Locators（含速查表）|
| 3 | 深入異步編程與瀏覽器上下文 | Async API、Context 隔離 |
| 4 | 智慧等待與斷言 | `expect` 自動重試（含斷言速查表）|
| 5 | 處理複雜網頁元素 | Dialog / Tab / iframe |
| 6 | 規模化設計模式 (POM) | Page Object Model 多檔架構 |
| 7 | 進階互動 | 上傳/下載、拖曳、模擬手機 |
| 8 | 網路層級控制 | 攔截 / Mock / API 測試 |
| 9 | 測試框架整合 | pytest、資料驅動測試、報表 |
| 10 | CI/CD 持續整合 | GitHub Actions 雲端自動化 |

## 🚀 如何執行

因為使用 `fetch`-free 的純靜態檔案，**直接用瀏覽器打開 `index.html` 即可**。若要用本機伺服器（建議，避免某些瀏覽器對 `file://` 的限制）：

```bash
# Python 內建伺服器
python -m http.server 5500
# 然後開啟 http://localhost:5500
```

> 教學「內容」本身教的是 Python Playwright；本網站不需要安裝 Playwright 也能瀏覽。

## 🗂️ 專案結構

```
.
├── index.html        # 外殼：側欄 + 主內容
├── content.js        # 所有教學內容（資料驅動，新增章節改這裡）
├── app.js            # 渲染與互動邏輯（路由、測驗、進度、捲動高亮…）
├── highlighter.js    # 自製 Python / Bash / YAML 語法高亮
├── style.css         # 樣式（深/淺色主題、RWD）
├── images/           # 教學圖片（離線使用）
├── CLAUDE.md         # 給 AI 協作者的專案說明與慣例
└── .claude/launch.json  # 本機預覽伺服器設定
```

## ➕ 新增 / 修改章節

打開 [`content.js`](content.js)，往 `CHAPTERS` 陣列加一個章節物件即可。檔案開頭有完整的「區塊型別」說明，支援：`lead`、`heading`、`paragraph`、`concepts`、`callout`、`code`、`image`、`compare`、`pitfalls`、`assignment`、`solution`、`reference`、`quiz`。首頁統計與側欄目錄會自動更新。

> ⚠️ **快取注意**：修改 `*.js` / `*.css` 後，請把 `index.html` 裡資產連結的 `?v=N` 版本號 +1，否則瀏覽器可能載入舊版。詳見 [CLAUDE.md](CLAUDE.md)。

## 📦 部署到內網

整個資料夾複製過去、用任意靜態伺服器（或直接開檔）即可，無需網路連線。

## 授權

教學內容版權屬原作者；此互動網站為學習用途。
