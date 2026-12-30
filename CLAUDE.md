# CLAUDE.md — 專案協作指南

給在此 repo 工作的 AI 協作者。這是一套 **Python Playwright 互動式網頁教學系統**。

## 專案定位

- **形式**：互動式教學「網站」（靜態檔案，無後端）。教的內容是 Python Playwright，但網站本身不需安裝 Playwright 即可瀏覽。
- **受眾**：會 Python、初學瀏覽器自動化。**介面與內容一律繁體中文（zh-TW）**。
- **硬性限制**：必須**完全離線 / 可在內網運行**——**禁止任何外部 CDN 或前端框架**。語法高亮是自製的（見 `highlighter.js`），不要引入 Prism / highlight.js / React 等。

## 架構（資料驅動）

| 檔案 | 職責 |
|------|------|
| `index.html` | 外殼：側欄 + 主內容容器；用 `?v=N` 載入各資產 |
| `content.js` | **所有教學內容**，集中在 `CHAPTERS` 陣列。新增章節＝往陣列加資料，**不改版面** |
| `app.js` | 渲染器與互動：路由、各區塊 renderer、測驗批改、進度、側欄目錄捲動高亮、首頁/總結頁、主題切換 |
| `highlighter.js` | 自製語法高亮，支援 `python` / `bash` / `yaml`（其他語言如 `text` 會原樣顯示） |
| `style.css` | 樣式，深/淺色主題用 `:root[data-theme]` 切換，含 RWD |
| `images/` | 教學圖片（本機檔案，供離線使用） |

## content.js 區塊型別（block model）

每章是 `{ id, number, title, summary, blocks: [...] }`。`blocks` 內每個物件用 `type` 區分：

- `lead` — 導言段落 `{text}`
- `heading` — 區段標題 `{text, anchor}`（會進側欄目錄）
- `paragraph` — 段落 `{html}`（可含 `<code>`、`<a>` 等）
- `concepts` — 概念卡片清單 `{items:[{term, html}]}`
- `callout` — 提示框 `{variant: tip|note|warning|tutor, title, html}`
- `code` — 程式碼 `{lang, filename, code}`
- `image` — 圖片 `{src, alt, caption?, width?, height?}`（檔案放 `images/`，`caption` 為 HTML）
- `compare` — 左右並排對照 `{intro?, left:{label,lang,code}, right:{...}}`
- `pitfalls` — 常見陷阱清單 `{items:[{title, html}]}`
- `assignment` — 作業 `{title, intro, tasks:[html...], hint}`
- `solution` — 可折疊解答 `{title, intro?, code:{...} 或 codes:[{...}], note?}`（`codes` 用於多檔解答，如 POM）
- `reference` — 速查表 `{collapsible?, summary?, intro?, groups:[{label, note?, items:[{name, desc, ex?}]}]}`
- `quiz` — 隨堂測驗 `{questions:[{q, options:[...], answer:<index>, explain}]}`

> 共通慣例：`html`/`desc` 欄位是 HTML 字串；程式碼字串用 JS 範本字面值（backtick）。**注意**：範本字面值中若出現 `${` 會被解讀為插值——Python f-string 的 `{var}`（無 `$`）是安全的；行接續的反斜線 `\` 需寫成 `\\`（或改用括號換行）。

## 特殊頁面（非章節）

`home` 與 `summary` 是兩個 pseudo-view，由 `app.js` 的 `renderHome()` / `renderSummary()` 渲染，**不在 `CHAPTERS` 裡**。側欄為 🏠首頁 → 各章 → 🎉課程總結；載入預設停在 `home`；第 1 章的「上一頁」接首頁、第 10 章的「下一頁」接總結頁。首頁統計（章數/測驗數/練習數）由內容即時計算。

## ⚠️ 快取陷阱（最常踩）

瀏覽器（尤其內網 / `python -m http.server`）會**強力快取 JS/CSS**。改完 `app.js` / `content.js` / `highlighter.js` / `style.css` 後，**務必把 `index.html` 裡對應的 `?v=N` 版本號 +1**，否則預覽會顯示舊版（會誤以為改動沒生效）。目前是 `?v=6`。

## 新增章節的標準流程

1. 使用者提供章節 PDF。**用 `pdfplumber` 抽文字**（`Read` 工具的 PDF 在某些機器缺 `pdftoppm` 會失敗）：
   ```bash
   python -c "import pdfplumber; ..."   # 把文字寫到 UTF-8 檔再讀
   ```
   注意 Windows stdout 是 cp950，直接 print 中文會炸 → 寫檔用 `encoding='utf-8'`。
2. 依 PDF 內容，用既有區塊型別在 `content.js` 的 `CHAPTERS` 末尾新增章節物件。盡量複用 `compare`（對照）與 `reference`（速查表）。
3. **若原稿缺作業解答，我們會自行補寫正確解答**；**若發現原稿程式碼有 bug（例如漏 import），修正並在頁面加註說明**。
4. 把 `?v=N` +1。
5. 用預覽驗證（見下），確認無 console error。

## 驗證方式

- 透過 `.claude/launch.json` 的 `tutorial` 設定起預覽伺服器（`python -m http.server 5500`）。
- 因截圖工具在此環境常 timeout，**主要用 `preview_eval` 做 DOM 檢查**（章數、區塊數、測驗、語法高亮 token、側欄等）＋ `preview_console_logs` 確認 0 error。記得每次驗證前 `?v=` 已更新或強制重載。

## 風格慣例

- 全程繁體中文、語氣親切（沿用講義「導師」口吻）。
- 程式碼忠於原稿，但可做合理清理（修正換行、補 import、用更穩定的定位）。
- 新功能優先用「現有區塊」拼，真的需要才新增 block type（新增時：在 `content.js` 開頭補說明、在 `app.js` 加 renderer、必要時加 CSS）。
