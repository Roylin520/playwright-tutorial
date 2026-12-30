/* =====================================================================
 * content.js — 教學內容資料檔
 * ---------------------------------------------------------------------
 * 整個教學系統的內容都集中在這裡，採「資料驅動」設計。
 * 要新增章節，只要往 CHAPTERS 陣列裡再 push 一個章節物件即可，
 * 不需要改動任何版面 (app.js) 或樣式 (style.css)。
 *
 * 一個章節 = { id, number, title, summary, blocks: [...] }
 * blocks 是內容區塊的陣列，每個區塊用 type 區分，支援的型別有：
 *
 *   { type:'lead',    text }                         導言段落
 *   { type:'heading', text, anchor }                 區段標題（會進側欄目錄）
 *   { type:'paragraph', html }                       一般段落（可含 <code> 等）
 *   { type:'concepts', items:[{term, html}] }        概念卡片清單
 *   { type:'callout', variant, title, html }         提示框 tip|note|warning|tutor
 *   { type:'code', lang, filename, code }            程式碼區塊（可複製）
 *   { type:'image', src, alt, caption?, width?, height? }  圖片（檔案放 images/，caption 為 HTML）
 *   { type:'pitfalls', items:[{title, html}] }       常見陷阱清單
 *   { type:'quiz', questions:[{q, options, answer, explain}] }  隨堂測驗
 * ===================================================================== */

const CHAPTERS = [
  {
    id: "ch01",
    number: 1,
    title: "環境建置與 Hello World",
    summary: "認識 Playwright 的運作架構，安裝環境，並寫出你的第一支自動化腳本。",
    blocks: [
      {
        type: "lead",
        text: "在開始寫程式之前，你需要先理解 Playwright 的運作架構，它與傳統工具（例如 Selenium）不太一樣。理解這三個核心觀念後，後面的程式碼就會非常直覺。"
      },

      { type: "heading", text: "概念解析", anchor: "concepts" },
      {
        type: "concepts",
        items: [
          {
            term: "自帶瀏覽器 (Bundled Browsers)",
            html: "Playwright <strong>不使用</strong>你電腦裡原本安裝的 Chrome 或 Safari。它會下載自己專用的「純淨版」瀏覽器二進位檔（Chromium、Firefox、WebKit）。這樣可以保證你的腳本在任何電腦上跑，結果都一致，<strong>不會</strong>因為你的 Chrome 升級而導致程式壞掉。"
          },
          {
            term: "同步 (Sync) vs 異步 (Async)",
            html: "Playwright 提供兩套 API：<ul><li><strong>Sync API</strong>：程式碼一行一行執行，邏輯直觀，適合小型腳本或剛轉行的初學者（寫法類似 Selenium）。</li><li><strong>Async API</strong>：使用 Python 的 <code>async</code>/<code>await</code>，效能更好、是非阻塞的，適合大量併發或整合到現代 Web 框架（如 FastAPI）。</li></ul>"
          },
          {
            term: "無頭模式 (Headless Mode)",
            html: "預設情況下，Playwright 是「無頭」執行的，也就是你<strong>看不到</strong>瀏覽器視窗彈出來，它在背景默默工作。為了讓你有「實感」，我們會在程式碼中把它關掉（<code>headless=False</code>），讓你親眼看到瀏覽器跳出來。"
          }
        ]
      },
      {
        type: "callout",
        variant: "tutor",
        title: "導師建議",
        html: "為了讓你快速上手並理解邏輯，本章我們先使用 <strong>Sync API</strong>。等到第三章，我們再升級到 Async。"
      },

      { type: "heading", text: "步驟 A：安裝環境", anchor: "install" },
      {
        type: "paragraph",
        html: "打開你的 Terminal（終端機）或 Command Prompt，執行以下兩個指令。第一個指令安裝 Python 套件，第二個指令下載三大瀏覽器核心。"
      },
      {
        type: "code",
        lang: "bash",
        filename: "終端機",
        code:
`# 1. 安裝 Python 套件
pip install playwright

# 2. 安裝瀏覽器二進位檔（預設安裝三大瀏覽器核心）
playwright install`
      },
      {
        type: "concepts",
        items: [
          { term: "Chromium", html: "Google Chrome 和 Microsoft Edge 的開源基礎版本。" },
          { term: "Firefox", html: "修改過的 Firefox 版本，專門優化以支援 Playwright 的自動化功能。" },
          { term: "WebKit", html: "Apple Safari 瀏覽器所使用的引擎（Safari 本身只能在 macOS 上運行）。" }
        ]
      },
      {
        type: "paragraph",
        html: "如果你只想安裝特定瀏覽器，也可以個別指定："
      },
      {
        type: "code",
        lang: "bash",
        filename: "終端機",
        code:
`# 安裝 Chromium 瀏覽器
playwright install chromium

# 安裝 Firefox 和 WebKit
playwright install firefox webkit`
      },
      {
        type: "callout",
        variant: "note",
        title: "內網 / RPA 部署小技巧",
        html: "Chromium 安裝成功後預設位於 <code>C:\\Users\\使用者\\AppData\\Local\\ms-playwright\\chromium-1187</code>（<code>chromium-1187</code> 為版本號）。<br>如要移到<strong>內網</strong>使用，請整包複製 <code>ms-playwright</code> 目錄（含 <code>chromium-1187</code>）到內網，並在 RPA 腳本第一行指定瀏覽器路徑："
      },
      {
        type: "code",
        lang: "python",
        filename: "內網腳本開頭",
        code:
`import os

# 指定自家的瀏覽器二進位檔路徑
os.environ["PLAYWRIGHT_BROWSERS_PATH"] = r"D:\\RPA\\ms-playwright"`
      },

      { type: "heading", text: "步驟 B：撰寫第一支程式 (Hello World)", anchor: "hello-world" },
      {
        type: "paragraph",
        html: "建立一個新檔案，命名為 <code>lesson1.py</code>，貼上以下程式碼。每一行的註解都說明了它在做什麼——這支程式會打開瀏覽器、前往 Google、印出標題、截圖，最後關閉。"
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson1.py",
        code:
`from playwright.sync_api import sync_playwright

def run():
    # 使用 with 語法可確保執行完後自動關閉資源，這是 Best Practice
    with sync_playwright() as p:
        # 1. 啟動瀏覽器
        #    headless=False 代表我們要「看到」瀏覽器視窗（預設 True 為背景執行）
        #    slow_mo=1000 代表每個操作間隔 1 秒，方便你看清楚發生什麼事
        browser = p.chromium.launch(headless=False, slow_mo=1000)

        # 2. 建立一個新的瀏覽器頁面 (Tab)
        page = browser.new_page()

        # 3. 前往目標網頁
        print("正在前往 Google...")
        page.goto("https://www.google.com")

        # 4. 取得並印出網頁標題
        title = page.title()
        print(f"網頁標題是: {title}")

        # 5. 截圖留念
        page.screenshot(path="google_evidence.png")
        print("已截圖儲存為 google_evidence.png")

        # 6. 關閉瀏覽器
        browser.close()

if __name__ == "__main__":
    run()`
      },
      {
        type: "callout",
        variant: "tip",
        title: "執行方式",
        html: "在 <code>lesson1.py</code> 所在的資料夾打開終端機，執行 <code>python lesson1.py</code>。你應該會看到一個 Chromium 視窗緩緩打開、前往 Google，終端機印出標題，並在資料夾產生 <code>google_evidence.png</code> 截圖。"
      },

      { type: "heading", text: "常見陷阱 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "檔案命名錯誤",
            html: "<strong>絕對不要</strong>把練習檔案命名為 <code>playwright.py</code>！這會讓 Python 搞混，以為你在 import 自己，產生 <code>ImportError</code>。請使用 <code>lesson1.py</code> 或 <code>my_script.py</code>。"
          },
          {
            title: "忘記執行 playwright install",
            html: "如果你看到錯誤訊息 <code>Executable doesn't exist at ...</code>，通常就是忘了執行安裝瀏覽器的指令 <code>playwright install</code>。"
          },
          {
            title: "瀏覽器一閃即逝",
            html: "若不加 <code>slow_mo</code>，也不加 <code>input(\"Press Enter to exit\")</code> 之類的暫停，Playwright 執行速度極快，跑完就直接 <code>browser.close()</code>，你會以為它沒啟動。初學階段建議加上 <code>slow_mo</code>。"
          }
        ]
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "Playwright 在自動化時會使用哪個瀏覽器？",
            options: [
              "你電腦裡原本安裝的 Chrome",
              "它自己下載的「純淨版」瀏覽器二進位檔",
              "一定要用 Internet Explorer",
              "只能用系統預設瀏覽器"
            ],
            answer: 1,
            explain: "Playwright 自帶純淨版瀏覽器（Chromium / Firefox / WebKit），不依賴你本機安裝的瀏覽器，以確保跨機器結果一致。"
          },
          {
            q: "程式碼中 headless=False 的作用是什麼？",
            options: [
              "讓程式跑得更快",
              "在背景靜默執行，不顯示視窗",
              "顯示出瀏覽器視窗，讓你親眼看到操作過程",
              "停用 JavaScript"
            ],
            answer: 2,
            explain: "預設 headless=True 是背景執行（看不到視窗）。設成 False 就會把瀏覽器視窗顯示出來，方便初學者觀察。"
          },
          {
            q: "為什麼不能把練習檔命名為 playwright.py？",
            options: [
              "檔名太長",
              "Python 會誤以為你 import 自己，造成 ImportError",
              "Windows 不允許這個檔名",
              "playwright 是保留關鍵字"
            ],
            answer: 1,
            explain: "當你 import playwright 時，Python 可能會抓到你自己的 playwright.py，導致循環匯入錯誤。改用 lesson1.py 等名稱即可。"
          },
          {
            q: "本章建議初學者先使用哪一套 API？",
            options: [
              "Async API，因為效能比較好",
              "Sync API，因為邏輯直觀、一行一行執行",
              "兩套都要同時用",
              "都不用，直接寫 Selenium"
            ],
            answer: 1,
            explain: "Sync API 一行一行執行、邏輯直觀，最適合快速上手。等第三章再升級到 Async API。"
          },
          {
            q: "slow_mo=1000 代表什麼意思？",
            options: [
              "瀏覽器最多開 1000 個分頁",
              "每個操作之間間隔 1 秒（1000 毫秒），方便觀察",
              "等待網頁載入 1000 秒",
              "把網速限制在 1000 Kbps"
            ],
            answer: 1,
            explain: "slow_mo 的單位是毫秒，1000 即每個動作之間慢 1 秒，讓你看清楚每一步發生了什麼。"
          }
        ]
      }
    ]
  },

  {
    id: "ch02",
    number: 2,
    title: "精準定位與基本操作 (Locators & Actions)",
    summary: "學會用「使用者視角」定位元素，告別改版就壞掉的脆弱腳本，並完成一個登入購物流程。",
    blocks: [
      {
        type: "lead",
        text: "在自動化測試中，最常遇到的問題是：「網頁改版了，程式就壞了」。Playwright 為了解決這個問題，提倡使用「使用者視角定位 (User-Facing Locators)」——用使用者看得到的東西來找元素。"
      },

      { type: "heading", text: "概念解析：兩種定位思維", anchor: "concepts" },
      {
        type: "concepts",
        items: [
          {
            term: "舊思維 (Selenium / BeautifulSoup)",
            html: "使用 <strong>CSS Selector</strong> 或 <strong>XPath</strong>，例如 <code>find_element_by_xpath(\"//div[2]/input\")</code>。<br><strong>缺點</strong>：只要工程師改了 <code>div</code> 層級或 <code>class</code> 名稱，你的腳本就會報錯。"
          },
          {
            term: "新思維 (Playwright)",
            html: "使用「<strong>使用者看到的東西</strong>」來定位，例如 <code>get_by_role(\"button\", name=\"登入\")</code>。<br><strong>優點</strong>：使用者不管 HTML 結構怎麼變，只要按鈕上還寫著「登入」，腳本就能運作。這是 Playwright 最強大的 Best Practice。"
          }
        ]
      },
      {
        type: "callout",
        variant: "tip",
        title: "常用定位器優先級（由高到低）",
        html: "<ol style='margin:6px 0 0;padding-left:20px'>" +
          "<li><code>page.get_by_role()</code>　最強大，對應按鈕、連結、輸入框等</li>" +
          "<li><code>page.get_by_label()</code>　對應表單標籤</li>" +
          "<li><code>page.get_by_placeholder()</code>　對應輸入框的提示字</li>" +
          "<li><code>page.get_by_text()</code>　直接找文字</li>" +
          "<li><code>page.locator()</code>　最後手段，才使用 CSS 或 XPath</li>" +
          "</ol>"
      },

      { type: "heading", text: "核心程式碼：登入網站並購物", anchor: "code" },
      {
        type: "paragraph",
        html: "這一次我們要實作一個「登入網站並購物」的流程。我們使用標準的測試網站 <a href=\"https://www.saucedemo.com/\" target=\"_blank\" rel=\"noopener\">Sauce Demo</a>，這樣不會有地區語言差異的問題。新建一個檔案 <code>lesson2_login.py</code>："
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson2_login.py",
        code:
`from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        # 為了看清楚操作，我們這次把 slow_mo 設長一點：2 秒
        browser = p.chromium.launch(headless=False, slow_mo=2000)
        page = browser.new_page()

        print("1. 前往測試網站...")
        page.goto("https://www.saucedemo.com/")

        # --- 核心教學：使用 User-Facing Locators ---
        # 2. 輸入使用者名稱
        #    這裡我們使用 Placeholder (輸入框裡的提示字) 來定位
        print("2. 輸入帳號")
        page.get_by_placeholder("Username").fill("standard_user")

        # 3. 輸入密碼
        print("3. 輸入密碼")
        page.get_by_placeholder("Password").fill("secret_sauce")

        # 4. 點擊登入按鈕
        #    get_by_role 是最推薦的方法。
        #    role="button" 代表它是按鈕，name="Login" 代表按鈕上的字是 Login
        print("4. 點擊登入")
        page.get_by_role("button", name="Login").click()

        # 5. 驗證是否登入成功
        #    我們檢查頁面上是否有 "Products" 這個標題
        #    is_visible() 會回傳 True 或 False
        is_login_success = page.get_by_text("Products").is_visible()

        if is_login_success:
            print("登入成功！看到了商品列表。")
            # 6. 嘗試將第一個商品加入購物車
            #    陷阱：頁面上有很多 "Add to cart"，不指定就會報錯！
            #    我們先示範點擊「第一個」找到的按鈕
            page.get_by_role("button", name="Add to cart").first.click()
            print("已將第一個商品加入購物車")
        else:
            print("登入失敗")

        # 暫停一下讓你看看結果
        time.sleep(3)
        browser.close()

if __name__ == "__main__":
    run()`
      },
      {
        type: "callout",
        variant: "note",
        title: "惰性執行 (Lazy Execution)",
        html: "<code>page.get_by_...</code> 其實<strong>還沒</strong>真正去抓網頁元素，它只是定義了「我要找什麼」。直到你呼叫 <code>.click()</code> 或 <code>.fill()</code> 的那一刻，它才真正去網頁上找。這是為了確保穩定性。"
      },

      { type: "heading", text: "常見陷阱 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "嚴格模式錯誤 (Strict Mode Violation)",
            html: "這是新手最常撞牆的地方。Playwright 預設是「嚴格」的。如果你寫 <code>get_by_role(\"button\", name=\"Add to cart\").click()</code>，但頁面上有 6 個商品都有這個按鈕，Playwright 會直接報錯：「我找到了多個元素，不知道你要點哪一個！」<br><strong>解法</strong>：使用 <code>.first</code>（第一個）、<code>.last</code>（最後一個）或 <code>.nth(index)</code> 來指定。"
          },
          {
            title: "以為文字定位是「精確匹配」",
            html: "<code>get_by_text(\"Login\")</code> 預設<strong>不分大小寫、子字串比對</strong>，所以 <code>\"login\"</code>、<code>\"Login failed\"</code> 也會被找到，容易一次抓到多個元素而觸發嚴格模式錯誤。<br><strong>解法</strong>：需要完全相符且區分大小寫時，加上 <code>exact=True</code>，例如 <code>get_by_text(\"Login\", exact=True)</code>。<br><em>（原講義寫「預設區分大小寫且須精確匹配」，此處已更正。）</em>"
          },
          {
            title: "搞混 Locator 與 ElementHandle",
            html: "在 Playwright 中，<code>page.get_by_...</code> 回傳的是 <strong>Locator</strong>（找東西的描述），不是真正的元素。直到呼叫動作（<code>.click()</code> / <code>.fill()</code>）才會真正去抓。理解這點能避免很多誤會。"
          }
        ]
      },

      { type: "heading", text: "小作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "挑戰：購買指定商品",
        intro: "請修改 <code>lesson2_login.py</code>，完成以下操作：",
        tasks: [
          "登入後，<strong>不要</strong>點擊第一個商品的 <code>Add to cart</code>。",
          "找出商品名稱為 <code>Sauce Labs Bike Light</code> 的那個商品，並點擊它的 <code>Add to cart</code> 按鈕。",
          "點擊右上角的<strong>購物車圖示</strong>。",
          "最後截圖 <code>cart_page.png</code>，證明你有進入購物車頁面。"
        ],
        hint: "這題比較難。建議先用 <code>data-test</code> 屬性（在瀏覽器按 <code>F12</code> 檢查元素可以看到），例如 <code>page.locator('[data-test=\"add-to-cart-sauce-labs-bike-light\"]')</code>。進階可挑戰「鏈式定位 (Chaining Locators)」：先 <code>get_by_text(\"Sauce Labs Bike Light\")</code> 再往上找父層卡片。"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "以下示範用 <code>data-test</code> 屬性完成作業——這在業界其實是<strong>最高級別</strong>的 Best Practice：比起用 class（改 CSS 樣式就會變）或 text（翻譯就會變），專門給測試用的 <code>data-test</code> ID 最穩定。",
        code: {
          lang: "python",
          filename: "lesson2_solution.py",
          code:
`from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False, slow_mo=1000)
        page = browser.new_page()

        print("1. 前往測試網站...")
        page.goto("https://www.saucedemo.com/")

        # 登入
        page.get_by_placeholder("Username").fill("standard_user")
        page.get_by_placeholder("Password").fill("secret_sauce")
        page.get_by_role("button", name="Login").click()

        # 驗證登入
        if page.get_by_text("Products").is_visible():
            print("登入成功！")
        else:
            print("登入失敗")

        # 判斷是否看到指定商品
        if page.get_by_text("Sauce Labs Bike Light").is_visible():
            # 用 data-test 屬性精準點擊指定商品的加入購物車按鈕
            page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
            print("已將 Sauce Labs Bike Light 加入購物車")

            # 進入購物車頁面
            page.locator('[data-test="shopping-cart-link"]').click()
            print("已進入購物車頁面")

            # 截圖留念
            page.screenshot(path="cart_page.png")
            print("已截圖儲存為 cart_page.png")
            time.sleep(1)
        else:
            print("未看到指定商品")

        time.sleep(3)
        browser.close()

if __name__ == "__main__":
    run()`
        },
        note: "若遇到<strong>沒有 data-test</strong> 的舊網站，可用「組合技」鏈式定位：<br><code>page.locator(\".inventory_item\").filter(has_text=\"Sauce Labs Bike Light\").get_by_role(\"button\", name=\"Add to cart\").click()</code><br>先找到所有商品卡片 → 用 <code>filter</code> 篩出含特定文字的那張 → 在那張卡片裡找按鈕。"
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "Playwright 推薦的「使用者視角定位」中，優先級最高的是哪一個？",
            options: [
              "page.locator() 搭配 XPath",
              "page.get_by_role()",
              "page.get_by_text()",
              "find_element_by_xpath()"
            ],
            answer: 1,
            explain: "優先級由高到低：get_by_role → get_by_label → get_by_placeholder → get_by_text → locator(CSS/XPath)。get_by_role 最強大也最穩定。"
          },
          {
            q: "為什麼用 XPath / CSS Selector 定位容易「改版就壞」？",
            options: [
              "因為它們執行速度太慢",
              "因為只要工程師改了 div 層級或 class 名稱，腳本就會找不到元素",
              "因為瀏覽器不支援",
              "因為它們需要付費授權"
            ],
            answer: 1,
            explain: "XPath/CSS 綁的是 HTML 結構與樣式名稱，這些常因改版而變動；用「使用者看到的文字/角色」定位則穩定得多。"
          },
          {
            q: "頁面上有 6 個 \"Add to cart\" 按鈕，直接 .click() 會發生什麼事？",
            options: [
              "隨機點一個",
              "全部都點",
              "觸發 Strict Mode Violation 報錯，要用 .first / .nth() 指定",
              "點最後一個"
            ],
            answer: 2,
            explain: "Playwright 預設嚴格模式：找到多個元素卻沒指定時會直接報錯，避免你點錯。用 .first、.last 或 .nth(index) 指定即可。"
          },
          {
            q: "page.get_by_role(...) 在你呼叫 .click() 之前，做了什麼？",
            options: [
              "立刻去網頁抓到該元素並存起來",
              "還沒真正抓元素，只是定義「要找什麼」（惰性執行）",
              "先截圖整個頁面",
              "送出網路請求重新整理頁面"
            ],
            answer: 1,
            explain: "這叫 Lazy Execution（惰性執行）。Locator 只是描述，直到動作（click/fill）發生時才真正去頁面尋找，藉此提升穩定性。"
          },
          {
            q: "業界公認最穩定、最適合自動化測試的定位依據是？",
            options: [
              "元素的 class 名稱",
              "元素顯示的翻譯文字",
              "專門給測試用的 data-test 屬性",
              "元素在頁面上的座標位置"
            ],
            answer: 2,
            explain: "class 會因改樣式而變、文字會因翻譯而變；data-test 是專門為測試保留的屬性，最不容易因改版而變動。"
          }
        ]
      },

      { type: "heading", text: "🖼️ 定位器圖解教學", anchor: "illustrated" },
      {
        type: "image",
        src: "images/ch02-get-by-role.jpg",
        width: 1024,
        height: 559,
        alt: "get_by_role 以角色 button 與名稱「送出」對應到畫面上的送出按鈕",
        caption: "<strong>① 核心定位器 <code>get_by_role()</code></strong>：用「角色 + 名稱」對應畫面上的按鈕。周圍是其他常用角色；A11Y 代表無障礙 (Accessibility)，角色定位正是建立在無障礙語義上。"
      },
      {
        type: "image",
        src: "images/ch02-other-locators.jpg",
        width: 1024,
        height: 559,
        alt: "五種輔助定位器：label、placeholder、text、test id、locator 各自對應的畫面元素",
        caption: "<strong>② 其他輔助定位器</strong>：依畫面上看得到的線索（標籤、提示字、文字）或測試專用屬性選擇，CSS 選擇器留到最後。"
      },
      {
        type: "image",
        src: "images/ch02-narrowing.jpg",
        width: 1024,
        height: 559,
        alt: "在一疊卡片中用 first、nth(2)、last 與 filter 挑出特定卡片",
        caption: "<strong>③ 縮小範圍</strong>：找到多個元素時，用 <code>.first</code>、<code>.last</code>、<code>.nth(2)</code>（從 0 數，所以是第三個）或 <code>.filter()</code> 精準挑選。"
      },
      {
        type: "image",
        src: "images/ch02-actions.jpg",
        width: 1024,
        height: 559,
        alt: "四類互動操作：滑鼠、鍵盤與輸入、表單控制、狀態檢查",
        caption: "<strong>④ 常見互動操作</strong>：滑鼠、鍵盤、表單與狀態檢查。圖中的 rightclick 是指按右鍵，實際寫法是 <code>.click(button=\"right\")</code>。"
      },

      { type: "heading", text: "🔍 get_by_role() 定位器速查表", anchor: "cheatsheet" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開完整速查表（8 大類、49 條）",
        intro: "一張表搞懂 <code>get_by_role()</code>：括號裡放什麼參數、後面能接什麼動作。寫法是 <code>page.get_by_role(角色, 選項...).動作()</code>。",
        groups: [
          {
            label: "① 第一個參數：role 角色",
            note: "決定你要找「哪一種」元素",
            items: [
              { name: '"button"', desc: "按鈕 <code>&lt;button&gt;</code>、送出鈕 <code>&lt;input type=\"submit\"&gt;</code>" },
              { name: '"link"', desc: "超連結 <code>&lt;a href&gt;</code>" },
              { name: '"textbox"', desc: "文字輸入框 <code>&lt;input&gt;</code>、<code>&lt;textarea&gt;</code>" },
              { name: '"checkbox"', desc: "核取方塊（可勾選）" },
              { name: '"radio"', desc: "單選圓鈕" },
              { name: '"heading"', desc: "標題 <code>&lt;h1&gt;</code>～<code>&lt;h6&gt;</code>，常搭配 <code>level=</code>" },
              { name: '"combobox"', desc: "下拉選單 <code>&lt;select&gt;</code>" },
              { name: '"img"', desc: "圖片 <code>&lt;img&gt;</code>" },
              { name: '"dialog"', desc: "彈出視窗 / 對話框" },
              { name: '"listitem"', desc: "清單項目 <code>&lt;li&gt;</code>" }
            ]
          },
          {
            label: "② 篩選選項（具名參數）",
            note: "找到角色後，再進一步縮小是「哪一個」",
            items: [
              { name: 'name=', desc: "用顯示文字 / 無障礙名稱再篩。<strong>預設不分大小寫、子字串比對</strong>", ex: 'page.get_by_role("button", name="登入")' },
              { name: 'exact=', desc: "設為 <code>True</code> 時，<code>name</code> 改成<strong>完全相符且分大小寫</strong>", ex: 'get_by_role("button", name="Login", exact=True)' },
              { name: 'level=', desc: "限定標題層級（heading 專用），<code>level=2</code> 對應 <code>&lt;h2&gt;</code>", ex: 'get_by_role("heading", level=2)' },
              { name: 'checked=', desc: "依勾選狀態篩（checkbox / radio），<code>True</code> 或 <code>False</code>" },
              { name: 'disabled=', desc: "依是否被停用來篩" },
              { name: 'pressed=', desc: "切換型按鈕是否處於「被按下」狀態" },
              { name: 'selected=', desc: "是否被選取（tab / option）" }
            ]
          },
          {
            label: "③ 滑鼠動作",
            note: "呼叫的這一刻才真正去頁面操作（惰性執行）",
            items: [
              { name: '.click()', desc: "<strong>點擊</strong>元素（滑鼠左鍵單擊），最常用" },
              { name: '.dblclick()', desc: "<strong>雙擊</strong>（連點兩下）" },
              { name: '.hover()', desc: "把滑鼠<strong>移到元素上方</strong>，觸發 hover 效果（例如展開下拉選單）" },
              { name: '.click(button="right")', desc: "按<strong>滑鼠右鍵</strong>（叫出右鍵選單）" },
              { name: '.tap()', desc: "模擬<strong>手機觸控點擊</strong>（需開啟觸控模式）" }
            ]
          },
          {
            label: "④ 輸入與鍵盤動作",
            items: [
              { name: '.fill("文字")', desc: "<strong>清空後一次填入</strong>文字，輸入最快、最常用" },
              { name: '.clear()', desc: "<strong>清空</strong>輸入框內容" },
              { name: '.press("Enter")', desc: "按下<strong>單一按鍵</strong>，如 <code>Enter</code>、<code>Tab</code>、<code>ArrowDown</code>、<code>Control+A</code>" },
              { name: '.press_sequentially("文字")', desc: "<strong>一個字一個字慢慢打</strong>，模擬真人打字、會觸發每個鍵的事件" }
            ]
          },
          {
            label: "⑤ 表單動作",
            items: [
              { name: '.check()', desc: "<strong>勾選</strong> checkbox / radio（已勾選則不動作）" },
              { name: '.uncheck()', desc: "<strong>取消勾選</strong> checkbox" },
              { name: '.set_checked(True)', desc: "直接<strong>指定</strong>勾或不勾" },
              { name: '.select_option("值")', desc: "在 <code>&lt;select&gt;</code> 下拉選單<strong>選一個選項</strong>（可用 value / label / index）" },
              { name: '.set_input_files("路徑")', desc: "<strong>上傳檔案</strong>到 <code>&lt;input type=\"file\"&gt;</code>" }
            ]
          },
          {
            label: "⑥ 其他動作",
            items: [
              { name: '.focus()', desc: "讓元素<strong>取得焦點</strong>（游標移進去）" },
              { name: '.blur()', desc: "讓元素<strong>失去焦點</strong>" },
              { name: '.scroll_into_view_if_needed()', desc: "把元素<strong>捲動到可視範圍</strong>（已可見則不動作）" },
              { name: '.drag_to(目標)', desc: "把元素<strong>拖曳</strong>到另一個元素上" }
            ]
          },
          {
            label: "⑦ 讀取狀態（回傳值，不操作頁面）",
            items: [
              { name: '.text_content()', desc: "取得元素的<strong>純文字內容</strong>" },
              { name: '.inner_text()', desc: "取得<strong>使用者看得到</strong>的文字（會考慮 CSS 顯示）" },
              { name: '.input_value()', desc: "取得輸入框<strong>目前的值</strong>" },
              { name: '.get_attribute("href")', desc: "取得指定的 <strong>HTML 屬性值</strong>" },
              { name: '.is_visible()', desc: "元素<strong>是否可見</strong>（回傳 <code>True</code> / <code>False</code>）" },
              { name: '.is_enabled()', desc: "元素<strong>是否可用</strong>（沒被 disabled）" },
              { name: '.is_checked()', desc: "checkbox / radio <strong>是否被勾選</strong>" },
              { name: '.count()', desc: "符合條件的元素<strong>共有幾個</strong>" }
            ]
          },
          {
            label: "⑧ 縮小範圍 / 篩選（回傳的還是 Locator，可繼續接）",
            note: "解決「找到多個」的 Strict Mode 報錯",
            items: [
              { name: '.first', desc: "取<strong>第一個</strong>符合的元素", ex: 'get_by_role("button", name="Add to cart").first' },
              { name: '.last', desc: "取<strong>最後一個</strong>符合的元素" },
              { name: '.nth(i)', desc: "取<strong>第 i 個</strong>（從 <code>0</code> 開始數）", ex: '.nth(2)  # 第三個' },
              { name: '.filter(has_text="...")', desc: "篩出<strong>包含特定文字</strong>的元素", ex: '.filter(has_text="Bike Light")' },
              { name: '.filter(has=...)', desc: "篩出<strong>內部含有某個子元素</strong>的元素" },
              { name: '.get_by_role(...)', desc: "在已定位的範圍<strong>裡面再往下找</strong>（鏈式定位）", ex: 'card.get_by_role("button", name="Add to cart").click()' }
            ]
          }
        ]
      },

      { type: "heading", text: "🧭 其他定位器速查表", anchor: "more-locators" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開其他定位器速查表（label / placeholder / text / locator / test_id）",
        intro: "這幾個定位器找到元素後，<strong>能接的動作（點擊、輸入、讀取、篩選…）與 <code>get_by_role()</code> 完全相同</strong>（見上一張表）。所以這裡只列各自<strong>括號內的參數</strong>與使用時機。",
        groups: [
          {
            label: "① page.get_by_label()",
            note: "用 <label> 標籤文字定位表單欄位",
            items: [
              { name: 'page.get_by_label("密碼")', desc: "用欄位的 <strong>&lt;label&gt; 標籤文字</strong>（或 <code>aria-label</code>）來定位表單元素。最適合<strong>有標籤的</strong>輸入框、勾選框。", ex: 'page.get_by_label("密碼").fill("secret_sauce")' },
              { name: 'text', desc: "要比對的標籤文字，可傳字串或正則。<strong>預設不分大小寫、子字串比對</strong>" },
              { name: 'exact=', desc: "設 <code>True</code> 時改為<strong>完全相符且分大小寫</strong>" }
            ]
          },
          {
            label: "② page.get_by_placeholder()",
            note: "用輸入框的 placeholder 提示字定位",
            items: [
              { name: 'page.get_by_placeholder("Username")', desc: "用輸入框的 <strong>placeholder 提示字</strong>定位（第二章登入就是用這個）。適合<strong>沒有可見 label</strong>、但有提示字的輸入框。", ex: 'page.get_by_placeholder("Username").fill("standard_user")' },
              { name: 'text', desc: "提示字內容，可傳字串或正則。預設不分大小寫、子字串比對" },
              { name: 'exact=', desc: "設 <code>True</code> 時改為完全相符且分大小寫" }
            ]
          },
          {
            label: "③ page.get_by_text()",
            note: "用元素顯示的文字定位",
            items: [
              { name: 'page.get_by_text("Products")', desc: "用元素<strong>顯示的文字</strong>定位。常用來找段落、標題，或<strong>驗證頁面是否出現某段文字</strong>。<br>注意：<strong>互動元素</strong>（按鈕/連結/輸入框）請優先用 <code>get_by_role()</code>，<code>get_by_text()</code> 多用於非互動元素或驗證。", ex: 'page.get_by_text("Products").is_visible()' },
              { name: 'text', desc: "要找的文字，可傳字串或正則。預設不分大小寫、<strong>會正規化多餘空白</strong>、子字串比對" },
              { name: 'exact=', desc: "設 <code>True</code> 時改為完全相符且分大小寫（連空白也要一致）" }
            ]
          },
          {
            label: "④ page.locator()",
            note: "最後手段：CSS / XPath 選擇器",
            items: [
              { name: "page.locator('[data-test=\"...\"]')", desc: "<strong>最後手段</strong>：直接用 CSS 或 XPath 選擇器。當前面的 user-facing 定位器都不適用時才用（第二章用 <code>data-test</code> 屬性就是走這個）。", ex: "page.locator('[data-test=\"add-to-cart-sauce-labs-bike-light\"]').click()" },
              { name: 'selector', desc: "CSS 選擇器（如 <code>.class</code>、<code>#id</code>、<code>[data-test=\"x\"]</code>）或 XPath（前面加 <code>xpath=</code>，如 <code>xpath=//div[2]/input</code>）" },
              { name: 'has_text=', desc: "只保留<strong>內含特定文字</strong>的元素", ex: 'page.locator(".inventory_item").filter(has_text="Bike Light")' },
              { name: 'has=', desc: "只保留<strong>內部包含某個子 Locator</strong> 的元素" },
              { name: 'has_not_text=', desc: "<strong>排除</strong>內含特定文字的元素" },
              { name: 'has_not=', desc: "<strong>排除</strong>內部含某個子 Locator 的元素" }
            ]
          },
          {
            label: "⑤ page.get_by_test_id()（加分）",
            note: "用測試專用屬性定位，最穩定",
            items: [
              { name: 'page.get_by_test_id("add-to-cart")', desc: "用<strong>測試專用屬性</strong>定位，<strong>預設對應 <code>data-testid</code></strong>。這是業界最穩定的做法，比寫整串 CSS 選擇器更乾淨。", ex: 'page.get_by_test_id("add-to-cart").click()' },
              { name: 'test_id', desc: "屬性的值，可傳字串或正則" },
              { name: '(進階設定)', desc: "第二章的 Sauce Demo 用的是 <code>data-test</code>（不是 <code>data-testid</code>）。可在啟動時改對應的屬性名稱：<code>playwright.selectors.set_test_id_attribute(\"data-test\")</code>，之後就能用 <code>get_by_test_id()</code> 取代那串 <code>locator('[data-test=...]')</code>。", lang: "python" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "ch03",
    number: 3,
    title: "深入異步編程與瀏覽器上下文 (Async & Context)",
    summary: "升級到 Async API 大幅提升效能，並用 Context 同時模擬多個互不干擾的使用者。",
    blocks: [
      {
        type: "lead",
        text: "這一章我們要升級你的武器庫：從一行一行執行的 Sync，進化到非阻塞、可同時處理多任務的 Async；同時認識 Playwright 最迷人的設計——用 Context 在同一個瀏覽器裡開出多個互相隔離的「無痕視窗」。"
      },

      { type: "heading", text: "概念 A：同步 (Sync) vs 異步 (Async)", anchor: "concepts" },
      {
        type: "concepts",
        items: [
          {
            term: "Sync 同步（你目前用的）",
            html: "像是<strong>排隊買咖啡</strong>：點完餐 → 等咖啡做好 → 拿走，下一個人才能點餐。程式碼會<strong>卡住 (Block)</strong>，直到網頁跑完才繼續下一行。"
          },
          {
            term: "Async 異步（這章要學的）",
            html: "像是<strong>拿號碼牌</strong>：點完餐 → 拿號碼牌 → 你可以在旁邊滑手機（處理其他任務）→ 咖啡好了再回來處理。程式不會空等，<strong>非阻塞</strong>。"
          }
        ]
      },
      {
        type: "callout",
        variant: "note",
        title: "為什麼要學 Async？",
        html: "當你需要<strong>同時開 10 個瀏覽器視窗</strong>爬蟲，或要把自動化<strong>整合到網頁伺服器 (Web Server)</strong> 時，Async 的速度快非常多。"
      },

      { type: "heading", text: "Sync vs Async 程式碼對照", anchor: "compare" },
      {
        type: "compare",
        intro: "同一段邏輯，左邊是你熟悉的 Sync 寫法，右邊是 Async 寫法。注意紅圈三要素：<code>import asyncio</code> + <code>async def</code> / <code>async with</code>、<strong>每個瀏覽器操作前都要 <code>await</code></strong>、結尾用 <code>asyncio.run()</code>。",
        left: {
          label: "🐢 Sync 寫法（第一、二章）",
          lang: "python",
          code:
`from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()
        page.goto("https://www.saucedemo.com/")
        page.get_by_placeholder("Username").fill("standard_user")
        title = page.title()
        print(title)
        browser.close()

run()`
        },
        right: {
          label: "⚡ Async 寫法（本章）",
          lang: "python",
          code:
`import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()
        await page.goto("https://www.saucedemo.com/")
        await page.get_by_placeholder("Username").fill("standard_user")
        title = await page.title()
        print(title)
        await browser.close()

asyncio.run(run())`
        }
      },

      { type: "heading", text: "概念 B：Browser vs Context vs Page", anchor: "layers" },
      {
        type: "paragraph",
        html: "這是 Playwright 最迷人的設計——把瀏覽器分成三個層級："
      },
      {
        type: "concepts",
        items: [
          {
            term: "Browser（瀏覽器實體）",
            html: "像是一個<strong>剛安裝好的 Chrome 應用程式</strong>。啟動它很花時間（約幾百毫秒），所以通常<strong>只啟動一次</strong>。"
          },
          {
            term: "Context（瀏覽器上下文）★ 重點",
            html: "像是 Chrome 的「<strong>無痕視窗 (Incognito)</strong>」。你可以<strong>瞬間建立 100 個</strong> Context，而且 Context A 的登入狀態與 Cookie 和 Context B <strong>完全隔離</strong>。"
          },
          {
            term: "Page（頁面）",
            html: "就是某個 Context 視窗裡的<strong>單一分頁 (Tab)</strong>。"
          }
        ]
      },
      {
        type: "callout",
        variant: "tip",
        title: "Context 隔離性的威力",
        html: "因為 Context 之間完全隔離，你可以寫<strong>一支程式</strong>，同時模擬「管理者」和「普通會員」兩個角色登入，<strong>互不干擾</strong>——這正是下面範例與作業要做的事。"
      },

      { type: "heading", text: "核心程式碼：兩個使用者同時上線", anchor: "code" },
      {
        type: "paragraph",
        html: "這支程式示範 Async 語法，並展示 Context 的隔離性：我們模擬「兩個完全不同的使用者」（Alice 用亮色模式、Bob 用深色模式）同時訪問網頁。建立檔案 <code>lesson3_async.py</code>："
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson3_async.py",
        code:
`import asyncio  # 必須引入 Python 的標準異步庫
from playwright.async_api import async_playwright  # 注意：這次是 async_playwright

# 所有的異步函式定義都要加 'async'
async def run():
    async with async_playwright() as p:
        # 1. 啟動瀏覽器（只需啟動一次）
        browser = await p.chromium.launch(headless=False, slow_mo=1000)

        # 2. 創造兩個完全隔離的 Context（想像成兩個無痕視窗）
        # Context 1：模擬使用者 Alice
        context_alice = await browser.new_context(color_scheme="light")  # 亮色模式
        # Context 2：模擬使用者 Bob
        context_bob = await browser.new_context(color_scheme="dark")     # 深色模式

        # 3. 在各自的 Context 中開分頁
        page_alice = await context_alice.new_page()
        page_bob = await context_bob.new_page()

        print("開始異步執行任務...")

        # 4. 讓 Alice 去 Google、Bob 去 Bing
        #    注意：所有會花時間的網路操作前都要加 'await'
        task1 = page_alice.goto("https://www.google.com")
        task2 = page_bob.goto("https://www.bing.com")

        # 等待兩者都完成（真實情境常用 asyncio.gather 同時跑，這裡先簡單寫）
        await task1
        await task2
        print("兩位使用者都已到達首頁")

        # 5. 驗證隔離性：各自輸入不同搜尋字
        await page_alice.get_by_role("combobox", name="搜尋").fill("Playwright Python")
        # Bing 首頁常變，這裡示範用 generic locator 比較保險
        await page_bob.locator("#sb_form_q").fill("Asyncio Tutorial")

        print("替 Alice 和 Bob 分別截圖...")
        await page_alice.screenshot(path="alice_view.png")
        await page_bob.screenshot(path="bob_view.png")

        # 6. 關閉資源
        await context_alice.close()
        await context_bob.close()
        await browser.close()

if __name__ == "__main__":
    # 執行異步函式的標準寫法
    asyncio.run(run())`
      },
      {
        type: "callout",
        variant: "tip",
        title: "想真正「同時」跑？用 asyncio.gather",
        html: "範例為了好懂，用 <code>await task1</code> 再 <code>await task2</code>（其實是依序等）。要讓兩個任務<strong>真正並行</strong>，可寫 <code>await asyncio.gather(task1, task2)</code>，兩個網頁會同時載入。"
      },

      { type: "heading", text: "常見陷阱 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "忘記寫 await",
            html: "如果你寫 <code>page.goto(\"...\")</code> 前面<strong>沒加 <code>await</code></strong>，Python 會直接跳過這一行繼續往下跑，導致網頁還沒載入你就想按按鈕，程式報錯 <code>AttributeError</code> 或沒反應。<br><strong>口訣：只要是「跟瀏覽器互動」的指令（<code>click</code>、<code>fill</code>、<code>goto</code>、<code>screenshot</code>…），前面通通要加 <code>await</code>。</strong>"
          },
          {
            title: "Locator 不需要 await",
            html: "<code>page.get_by_role(...)</code> <strong>不需要</strong> <code>await</code>，因為它只是「定義」要找什麼（還記得第二章的惰性執行嗎）。但是 <code>await page.get_by_role(...).click()</code> 的 <code>.click()</code> <strong>需要</strong> <code>await</code>。"
          },
          {
            title: "混用 Sync 和 Async 的 sleep",
            html: "不要在 <code>async def</code> 裡使用 <code>time.sleep(5)</code>，這會<strong>卡死整個程式</strong>。請改用 <code>await asyncio.sleep(5)</code>——它是「禮貌」的等待，會讓出控制權給其他任務。（不過 Playwright 內建等待機制，通常不太需要 sleep。）"
          }
        ]
      },

      { type: "heading", text: "小作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "把第二章購物車腳本改成 Async 版",
        intro: "現在請你練習，把上一章的購物車腳本 <code>lesson2_login.py</code> 改寫成 Async 版本。",
        tasks: [
          "將 <code>lesson2_login.py</code> 的邏輯搬到新檔案 <code>lesson3_homework.py</code>。",
          "把 <code>sync_playwright</code> 改成 <code>async_playwright</code>。",
          "把函式改成 <code>async def run():</code>，並用 <code>async with</code>。",
          "在所有必要的指令前加上 <code>await</code>（包含 <code>goto</code>、<code>fill</code>、<code>click</code>、<code>is_visible</code>、<code>screenshot</code>、<code>close</code>）。"
        ],
        hint: "加分題：利用 <code>browser.new_context(record_video_dir=\"videos/\")</code>，這會自動幫你的測試過程<strong>錄影</strong>。試著開兩個 Context，一個用 <code>standard_user</code>、一個用 <code>problem_user</code>，各自加入不同商品。"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "下面用兩個隔離的 Context 同時跑 <code>standard_user</code> 與 <code>problem_user</code>，並開啟錄影。注意：暫停一律用 <code>await asyncio.sleep()</code>，不要用 <code>time.sleep()</code>。",
        code: {
          lang: "python",
          filename: "lesson3_homework.py",
          code:
`import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=1000)

        # 加分題：record_video_dir 會自動錄影
        context_standard = await browser.new_context(record_video_dir="videos/")
        context_problem = await browser.new_context(record_video_dir="videos/")

        page_standard = await context_standard.new_page()
        page_problem = await context_problem.new_page()

        # 兩位使用者同時前往網站
        task1 = page_standard.goto("https://www.saucedemo.com/")
        task2 = page_problem.goto("https://www.saucedemo.com/")
        await task1
        await task2
        print("1. 兩位使用者都已到 saucedemo 首頁")

        # --- standard_user：把 "Sauce Labs Bike Light" 加入購物車 ---
        await page_standard.get_by_placeholder("Username").fill("standard_user")
        await page_standard.get_by_placeholder("Password").fill("secret_sauce")
        await page_standard.get_by_role("button", name="Login").click()

        if await page_standard.get_by_text("Products").is_visible():
            print("standard_user 登入成功")
            if await page_standard.get_by_text("Sauce Labs Bike Light").is_visible():
                await page_standard.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
                await page_standard.locator('[data-test="shopping-cart-link"]').click()
                await page_standard.screenshot(path="shopping_standard_user.png")
                print("standard_user 已加入購物車並截圖")
                # 用 await asyncio.sleep 取代 time.sleep（會讓出控制權）
                await asyncio.sleep(1)

        # --- problem_user：把 "Sauce Labs Onesie" 加入購物車 ---
        await page_problem.get_by_placeholder("Username").fill("problem_user")
        await page_problem.get_by_placeholder("Password").fill("secret_sauce")
        await page_problem.get_by_role("button", name="Login").click()

        if await page_problem.get_by_text("Products").is_visible():
            print("problem_user 登入成功")
            if await page_problem.get_by_text("Sauce Labs Onesie").is_visible():
                await page_problem.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click()
                await page_problem.locator('[data-test="shopping-cart-link"]').click()
                await page_problem.screenshot(path="shopping_problem_user.png")
                print("problem_user 已加入購物車並截圖")
                await asyncio.sleep(1)

        await asyncio.sleep(3)  # 暫停一下看結果
        await context_standard.close()
        await context_problem.close()
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
        },
        note: "影片會輸出到 <code>videos/</code> 資料夾，但<strong>要等 Context 關閉後</strong>（<code>await context.close()</code>）影片檔才會完整寫入。"
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "Async（異步）比較像下列哪個比喻？",
            options: [
              "排隊買咖啡，前一個人沒好不能點",
              "拿號碼牌，可以先去做別的事，好了再回來",
              "一次只能做一件事且必須等它完成",
              "把網路斷線再重連"
            ],
            answer: 1,
            explain: "Async 是非阻塞的，像拿號碼牌——發出請求後不空等，可同時處理其他任務，完成了再回來處理。"
          },
          {
            q: "Playwright 的 Context 最貼切的比喻是？",
            options: [
              "一個剛安裝好的瀏覽器應用程式",
              "瀏覽器裡的一個分頁 (Tab)",
              "Chrome 的「無痕視窗」，彼此 Cookie / 登入狀態完全隔離",
              "一個 Python 函式"
            ],
            answer: 2,
            explain: "Context 就像無痕視窗，可瞬間開很多個且互相隔離，因此能同時模擬不同使用者角色互不干擾。"
          },
          {
            q: "下列哪一個「不需要」加 await？",
            options: [
              "page.goto(...)",
              "page.get_by_role(...)（只是定義要找什麼）",
              "locator.click()",
              "page.screenshot(...)"
            ],
            answer: 1,
            explain: "get_by_role(...) 只是建立 Locator（定義要找什麼），是惰性的、不需 await；真正去操作的 .click()、.goto()、.screenshot() 等才要 await。"
          },
          {
            q: "在 async def 裡想暫停 1 秒，正確寫法是？",
            options: [
              "time.sleep(1)",
              "await asyncio.sleep(1)",
              "wait(1)",
              "sleep(1)"
            ],
            answer: 1,
            explain: "在異步程式裡用 time.sleep 會卡死整個事件迴圈；要用 await asyncio.sleep(1)，它會把控制權讓給其他任務。"
          },
          {
            q: "啟動整個異步程式的標準寫法是？",
            options: [
              "run()",
              "await run()",
              "asyncio.run(run())",
              "async run()"
            ],
            answer: 2,
            explain: "最外層用 asyncio.run(run()) 來啟動事件迴圈並執行 async 函式；await 只能用在 async 函式『內部』。"
          }
        ]
      }
    ]
  },

  {
    id: "ch04",
    number: 4,
    title: "智慧等待與斷言 (Auto-waiting & Assertions)",
    summary: "用 expect 取代脆弱的手動檢查，讓 Playwright 自動重試等待，寫出乾淨又穩定、不再 Flaky 的測試。",
    blocks: [
      {
        type: "lead",
        text: "你目前的程式碼充滿了「手動檢查」：先用 is_visible() 判斷元素在不在，再用 if/else 印出成功或失敗。這一章我們要用 Playwright 的 expect 斷言，把這些又長又脆弱的檢查，換成簡潔又會「自動等待」的寫法。"
      },

      { type: "heading", text: "概念解析：為什麼手動檢查會壞？", anchor: "concepts" },
      {
        type: "concepts",
        items: [
          {
            term: "缺點一：程式碼冗長",
            html: "光是寫一個檢查，就要 <code>is_visible()</code> + <code>if</code> + <code>else</code> + <code>print</code> 五六行。"
          },
          {
            term: "缺點二：缺乏重試機制 (No Retry-Ability)",
            html: "<code>is_visible()</code> 是「一翻兩瞪眼」——<strong>當下</strong>沒看到就回傳 <code>False</code>。但現代網頁的按鈕有時會晚個 0.5 秒才出現，這時你的腳本就會<strong>誤判失敗</strong>，這就是所謂的不穩定測試（<strong>Flaky Test</strong>）。"
          }
        ]
      },
      {
        type: "callout",
        variant: "tip",
        title: "解決方案：Web-First Assertions（expect）",
        html: "當你寫 <code>expect(locator).to_be_visible()</code> 時，Playwright 會：①檢查元素是否可見 → ②不可見也<strong>不會馬上報錯</strong>，而是<strong>自動重試 (Auto-retry)</strong> → ③在預設 5 秒內不斷重試，直到元素出現或超時。<br>這就是 Playwright 比 Selenium 穩定的核心原因：<strong>它懂得「等待」</strong>。"
      },
      {
        type: "compare",
        intro: "同樣是「點 Start 後等 5 秒才出現的文字」，看兩種寫法的差別：",
        left: {
          label: "❌ 脆弱：手動 is_visible",
          lang: "python",
          code:
`await page.get_by_role("button", name="Start").click()

# 此刻網頁還在轉圈圈，is_visible 瞬間回傳 False
if await page.get_by_text("Hello World!").is_visible():
    print("成功")
else:
    print("失敗")   # ← 大多數時候會跑到這裡（誤判）`
        },
        right: {
          label: "✅ 穩健：expect 自動重試",
          lang: "python",
          code:
`await page.get_by_role("button", name="Start").click()

# expect 會自動重試，等文字真的出現
# 文字約 5 秒才出現，剛好卡在預設上限，所以放寬到 10 秒
await expect(page.get_by_text("Hello World!")).to_be_visible(timeout=10000)
print("成功")`
        }
      },

      { type: "heading", text: "Python assert vs Playwright expect", anchor: "assert-vs-expect" },
      {
        type: "concepts",
        items: [
          {
            term: "重試機制",
            html: "<strong>assert</strong>：無，只檢查當下那一次。<br><strong>expect</strong>：有，會在時限內自動重試。"
          },
          {
            term: "失敗反應",
            html: "<strong>assert</strong>：條件不符就立即報錯。<br><strong>expect</strong>：先持續重試，超時仍不符合才報錯。"
          },
          {
            term: "適用場景",
            html: "<strong>assert</strong>：簡單數據比對，例如 API 狀態碼、計算結果。<br><strong>expect</strong>：網頁元素狀態驗證，例如是否可見、文字內容、網址。"
          }
        ]
      },

      { type: "heading", text: "核心程式碼：等待動態載入的內容", anchor: "code" },
      {
        type: "paragraph",
        html: "我們用一個專門練習「等待」的測試網站 <a href=\"https://the-internet.herokuapp.com/dynamic_loading/1\" target=\"_blank\" rel=\"noopener\">The Internet (Dynamic Loading)</a>：點擊 Start 後會轉圈圈 5 秒，才出現 \"Hello World!\"。建立 <code>lesson4_assertions.py</code>："
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson4_assertions.py",
        code:
`import asyncio
from playwright.async_api import async_playwright, expect  # 1. 引入 expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()

        # 前往一個會「延遲載入」的測試網頁：
        # 點擊 Start 後，會轉圈圈 5 秒，然後才出現 "Hello World!"
        await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1")

        # 點擊 Start 按鈕
        await page.get_by_role("button", name="Start").click()

        # --- 正確示範：使用 Assertions ---
        finish_text = page.get_by_text("Hello World!")

        print("等待文字出現中...（Playwright 正在自動重試）")
        # 重點一：expect 會智慧等待，直到條件滿足（這裡自訂超時 10 秒）
        # 注意：expect 本身不需要 await，但 to_be_visible() 需要 await（async 模式下）
        await expect(finish_text).to_be_visible(timeout=10000)
        print("斷言通過！文字已正確顯示。")

        # 重點二：進階斷言——但要先搞懂 HTML 結構！
        # get_by_text("Hello World!") 抓到的是 <h4> 標籤，它本身沒有 id；
        # id="finish" 其實是在它外層的 <div> 身上。
        # 所以「驗證 id」不能直接對 <h4> 用 to_have_id，要改成：
        # 抓 id="finish" 的元素，再驗證它「包含」該文字。
        # await expect(finish_text).to_have_id("finish")   # ← 會失敗：h4 沒有 id
        finish_div = page.locator("#finish")
        await expect(finish_div).to_contain_text("Hello World!")

        # 重點三：驗證 Start 按鈕點完後應該消失
        await expect(page.get_by_role("button", name="Start")).not_to_be_visible()

        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
      },
      {
        type: "callout",
        variant: "note",
        title: "重點修正：to_have_id 為什麼會失敗？",
        html: "這是個很好的 HTML 結構教訓。該頁面的結構是 <code>&lt;div id=\"finish\"&gt;&lt;h4&gt;Hello World!&lt;/h4&gt;&lt;/div&gt;</code>——文字在 <code>&lt;h4&gt;</code>、但 <code>id=\"finish\"</code> 在外層 <code>&lt;div&gt;</code>。所以 <code>get_by_text(...).to_have_id(\"finish\")</code> 會失敗。正確做法是<strong>分開定位</strong>：用 <code>page.locator(\"#finish\")</code> 抓那個 div，再用 <code>to_contain_text</code> 驗證它包含文字。<strong>下斷言前，先用 F12 看清楚元素的真實結構。</strong>"
      },
      {
        type: "callout",
        variant: "tip",
        title: "除錯神器：await page.pause()",
        html: "想一步步觀察腳本？在任一行插入 <code>await page.pause()</code>，執行時會打開 <strong>Playwright Inspector</strong>，讓你手動單步執行、即時試定位器。除錯完記得移除——它會讓腳本停在那裡等你。"
      },

      { type: "heading", text: "常見陷阱 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "混淆 Python 的 assert 與 Playwright 的 expect",
            html: "<code>assert \"Hello\" in title</code>（Python 內建）：<strong>沒有重試機制</strong>，條件不符馬上 Crash。<br><code>await expect(locator).to_have_text(\"Hello\")</code>（Playwright）：<strong>有重試機制</strong>，是測試穩定性的關鍵。<strong>一律建議使用 expect。</strong>"
          },
          {
            title: "Async 模式下忘記 await expect",
            html: "在 <code>sync_playwright</code> 中寫 <code>expect(locator).to_be_visible()</code>；在 <code>async_playwright</code> 中<strong>必須</strong>寫 <code>await expect(locator).to_be_visible()</code>。這是新手切換模式時最常忘記的。"
          },
          {
            title: "Timeout 錯誤其實是正常的",
            html: "如果 5 秒後元素真的沒出現，程式會報 <code>AssertionError: Locator expected to be visible</code>。這代表網頁真的有問題（或太慢）。需要的話可自訂超時：<code>await expect(locator).to_be_visible(timeout=10000)</code>（10 秒）。"
          }
        ]
      },

      { type: "heading", text: "小作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "全程用 expect 把關（禁用 if/else）",
        intro: "回到熟悉的 <a href=\"https://www.saucedemo.com/\" target=\"_blank\" rel=\"noopener\">Sauce Demo</a>，建立 <code>lesson4_homework.py</code>（Async），完成以下任務。<strong>目標：整段程式碼裡不能出現任何 <code>if/else</code>，全部用 expect 把關</strong>，讓程式碼乾淨又專業！",
        tasks: [
          "登入 <code>standard_user</code>。",
          "用 expect 驗證登入後的標題（App Logo）文字是 <code>Swag Labs</code>（<code>to_have_text</code>）。",
          "用 expect 驗證購物車圖示是可見的（<code>to_be_visible</code>）。",
          "點擊左上角的漢堡選單 <code>Open Menu</code>，再用 expect 驗證 <code>Logout</code> 按鈕出現在選單中。",
          "點擊 <code>Logout</code>，最後用 expect 驗證目前網址變回 <code>https://www.saucedemo.com/</code>（<code>to_have_url</code>）。"
        ],
        hint: "購物車圖示沒有文字，用 ID 定位最穩：<code>page.locator(\"#shopping_cart_container\")</code>。App Logo 的 HTML 是 <code>&lt;div class=\"app_logo\"&gt;Swag Labs&lt;/div&gt;</code>。"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "注意整段<strong>沒有任何 <code>if/else</code></strong>——每個驗證點都交給 expect 自動等待與把關。",
        code: {
          lang: "python",
          filename: "lesson4_homework.py",
          code:
`import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=1000)
        context = await browser.new_context(record_video_dir="videos/")
        page = await context.new_page()

        await page.goto("https://www.saucedemo.com/")

        # 登入
        await page.get_by_placeholder("Username").fill("standard_user")
        await page.get_by_placeholder("Password").fill("secret_sauce")
        await page.get_by_role("button", name="Login").click()

        # 驗證標題 (App Logo) 文字是 "Swag Labs"
        await expect(page.locator(".app_logo")).to_have_text("Swag Labs")

        # 驗證購物車圖示可見（圖示無文字，用 ID 定位較穩）
        await expect(page.locator("#shopping_cart_container")).to_be_visible()

        # 點擊左上角漢堡選單
        await page.get_by_role("button", name="Open Menu").click()

        # 驗證 "Logout" 出現在選單中
        await expect(page.get_by_text("Logout")).to_be_visible()

        # 登出
        await page.get_by_text("Logout").click()

        # 驗證網址變回首頁
        await expect(page).to_have_url("https://www.saucedemo.com/")

        await asyncio.sleep(3)
        await context.close()
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
        }
      },

      { type: "heading", text: "📋 expect 斷言速查表", anchor: "cheatsheet" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開 expect 斷言速查表（常用斷言一覽）",
        intro: "用法：<code>await expect(目標).斷言()</code>。目標可以是 <strong>Locator</strong>（元素）或 <strong>page</strong>（整個頁面）。所有斷言都會<strong>自動重試</strong>，也都能加 <code>timeout=</code> 參數。",
        groups: [
          {
            label: "① 元素狀態（目標為 Locator）",
            items: [
              { name: '.to_be_visible()', desc: "元素<strong>可見</strong>（最常用）" },
              { name: '.to_be_hidden()', desc: "元素<strong>隱藏</strong>或不存在" },
              { name: '.to_be_enabled()', desc: "元素<strong>可用</strong>（沒被 disabled）" },
              { name: '.to_be_disabled()', desc: "元素<strong>被停用</strong>" },
              { name: '.to_be_checked()', desc: "checkbox / radio <strong>已勾選</strong>" },
              { name: '.to_be_editable()', desc: "元素<strong>可編輯</strong>" },
              { name: '.to_be_focused()', desc: "元素目前<strong>取得焦點</strong>" },
              { name: '.to_be_empty()', desc: "元素內<strong>沒有文字 / 子元素</strong>" }
            ]
          },
          {
            label: "② 文字與內容（目標為 Locator）",
            items: [
              { name: '.to_have_text("...")', desc: "文字<strong>完全相符</strong>（可傳正則）", ex: 'await expect(page.locator(".app_logo")).to_have_text("Swag Labs")' },
              { name: '.to_contain_text("...")', desc: "文字<strong>包含</strong>某段字串" },
              { name: '.to_have_value("...")', desc: "輸入框目前的<strong>值</strong>" },
              { name: '.to_have_count(n)', desc: "符合條件的元素<strong>共 n 個</strong>", ex: 'await expect(page.get_by_role("listitem")).to_have_count(6)' }
            ]
          },
          {
            label: "③ 屬性與 class（目標為 Locator）",
            items: [
              { name: '.to_have_id("finish")', desc: "元素的 <code>id</code> 屬性" },
              { name: '.to_have_attribute("href", "...")', desc: "任意 <strong>HTML 屬性</strong>的值" },
              { name: '.to_have_class("...")', desc: "元素的 <code>class</code>" }
            ]
          },
          {
            label: "④ 頁面層級（目標為 page）",
            items: [
              { name: 'expect(page).to_have_url("...")', desc: "目前<strong>網址</strong>（可傳正則）", ex: 'await expect(page).to_have_url("https://www.saucedemo.com/")' },
              { name: 'expect(page).to_have_title("...")', desc: "頁面<strong>標題</strong>" }
            ]
          },
          {
            label: "⑤ 通用技巧",
            note: "適用於上面所有斷言",
            items: [
              { name: 'not_', desc: "<strong>否定</strong>任何斷言：在前面加 <code>not_</code>，如 <code>not_to_be_visible()</code>、<code>not_to_have_text()</code>" },
              { name: 'timeout=10000', desc: "<strong>自訂等待時間</strong>（毫秒），預設 5000（5 秒）", ex: 'await expect(locator).to_be_visible(timeout=10000)' }
            ]
          }
        ]
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "用 is_visible() 搭配 if/else 來判斷元素，最大的缺點是什麼？",
            options: [
              "速度太慢",
              "沒有重試機制，元素晚一點出現就會誤判失敗（Flaky）",
              "不支援 Async",
              "只能用在 Chromium"
            ],
            answer: 1,
            explain: "is_visible() 是當下的一次性檢查，沒有等待/重試；元素若稍晚出現就回傳 False，造成不穩定的 Flaky Test。"
          },
          {
            q: "當你寫 await expect(locator).to_be_visible()，元素還沒出現時 Playwright 會？",
            options: [
              "立刻丟出錯誤",
              "自動重試，預設在 5 秒內持續等待直到出現或超時",
              "永遠無限等待",
              "跳過這一行"
            ],
            answer: 1,
            explain: "expect 是 Web-First Assertion，會自動重試，預設等待 5 秒；這正是 Playwright 穩定的關鍵。"
          },
          {
            q: "Python 內建的 assert 與 Playwright 的 expect 最大差別是？",
            options: [
              "assert 比較快",
              "expect 有自動重試機制，assert 條件不符會馬上 crash",
              "兩者完全一樣",
              "assert 只能用在 async"
            ],
            answer: 1,
            explain: "assert 沒有等待能力、條件不符立即失敗；expect 會重試等待，因此測試動態網頁時一律建議用 expect。"
          },
          {
            q: "在 async_playwright 中，下列哪個寫法正確？",
            options: [
              "expect(locator).to_be_visible()",
              "await expect(locator).to_be_visible()",
              "await expect(locator)",
              "expect(await locator).to_be_visible()"
            ],
            answer: 1,
            explain: "async 模式下，斷言方法（to_be_visible 等）要加 await；expect(locator) 本身不用 await。"
          },
          {
            q: "想把某個斷言的等待時間改成 10 秒，怎麼寫？",
            options: [
              "await expect(locator).to_be_visible(10)",
              "await expect(locator).to_be_visible(timeout=10000)",
              "await expect(locator, 10).to_be_visible()",
              "await expect(locator).wait(10)"
            ],
            answer: 1,
            explain: "timeout 參數的單位是毫秒，10 秒就是 timeout=10000，加在斷言方法裡。"
          }
        ]
      }
    ]
  },

  {
    id: "ch05",
    number: 5,
    title: "處理複雜網頁元素 (Dialogs, Tabs, Iframes)",
    summary: "搞定不乖乖待在同一頁的元素：彈出警告、新分頁/視窗，以及網頁裡的「小世界」iframe。",
    blocks: [
      {
        type: "lead",
        text: "現代網頁不總是乖乖待在同一個頁面裡。這一章處理三種「跑出去」的情況：跳出來的彈窗 (Dialog)、開到新分頁/視窗 (Tab/Window)，以及嵌在頁面裡的另一個小世界 (iframe)。Playwright 對這三種都有專門的機制。"
      },

      { type: "heading", text: "概念解析：三種特殊情境", anchor: "concepts" },
      {
        type: "concepts",
        items: [
          {
            term: "彈出警告 (Dialogs / Alerts)",
            html: "當網頁跳出 <code>alert(\"你好\")</code> 時，Playwright 預設會<strong>自動關閉 (Dismiss)</strong> 它，以免卡住測試。如果你想<strong>讀取內容</strong>或<strong>點「確定」</strong>，就需要設定一個<strong>事件監聽器 (Event Listener)</strong>。"
          },
          {
            term: "新分頁 (New Tabs / Windows)",
            html: "核心鐵則：「Playwright <strong>不會自動切換到新分頁</strong>，你必須『<strong>預期</strong>』它會出現、『<strong>捕捉</strong>』它，再產生一個專屬物件來控制它。」點 <code>&lt;a target=\"_blank\"&gt;</code> 開新分頁時，原本的 <code>page</code> 還停在舊分頁，要用 <code>context.expect_page()</code> 來「抓」住新頁面。"
          },
          {
            term: "嵌入框架 (Iframes)",
            html: "<code>iframe</code> 就像是網頁裡的「<strong>另一個小世界</strong>」，外面的 <code>page</code> <strong>抓不到</strong>裡面的元素。你需要用 <code>page.frame_locator(...)</code> 鑽進去才能操作；甚至能像<strong>俄羅斯套娃</strong>一樣，一層一層鑽進巢狀框架。"
          }
        ]
      },

      {
        type: "paragraph",
        html: "我們用 <a href=\"https://the-internet.herokuapp.com/\" target=\"_blank\" rel=\"noopener\">The Internet</a> 與 <a href=\"https://letcode.in/frame\" target=\"_blank\" rel=\"noopener\">LetCode</a> 測試站練習。三個情境各自獨立成一支腳本，並附「處理流程」逐步拆解。"
      },

      { type: "heading", text: "情境一：彈出警告視窗 (Dialogs)", anchor: "dialogs" },
      {
        type: "code",
        lang: "python",
        filename: "lesson5_Dialogs&Alerts.py",
        code:
`import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=2000)
        context = await browser.new_context()
        page = await context.new_page()

        print("--- 處理 Alert ---")
        await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

        # 步驟 A: 設定監聽器（必須在點擊按鈕「之前」設定好）
        async def handle_dialog(dialog):
            print(f"抓到了彈窗！內容是: {dialog.message}")
            await asyncio.sleep(2)
            await dialog.accept()        # accept() = 點擊「確定」
            # 不處理的話，Playwright 預設會自動 dismiss（關閉）

        # 告訴 page：當有 'dialog' 事件發生時，執行 handle_dialog
        page.on("dialog", handle_dialog)

        # 步驟 B: 點擊「Click for JS Confirm」觸發彈窗
        await page.get_by_role("button", name="Click for JS Confirm").click()

        # 驗證結果：確定後應出現 "You clicked: Ok"
        await expect(page.get_by_text("You clicked: Ok")).to_be_visible()

        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
      },
      {
        type: "concepts",
        items: [
          { term: "① 定義彈窗處理邏輯 (Handler)", html: "先寫好 <code>handle_dialog</code> 函式，告訴系統「遇到彈窗要做什麼」。<code>dialog.message</code> 讀視窗文字；<code>dialog.accept()</code> = 點「確定」；<code>dialog.dismiss()</code> = 點「取消」（也是預設行為）。" },
          { term: "② ⭐ 綁定監聽器（最關鍵）", html: "<code>page.on(\"dialog\", handle_dialog)</code> 等於裝一個「警報感測器」。<strong>絕不能放在點擊按鈕之後</strong>——否則彈窗跳出時沒人接應，會走預設（自動關閉），你的 <code>accept()</code> 就不會執行。" },
          { term: "③ 觸發彈窗 (Trigger)", html: "監聽器就緒後，再安心點擊按鈕 <code>...click()</code>。按鈕一按、彈窗一出現，就被 <code>handle_dialog</code> 攔截並自動點確定。" },
          { term: "④ 驗證結果 (Verify)", html: "用 <code>expect(page.get_by_text(\"You clicked: Ok\")).to_be_visible()</code> 確認整個「觸發 → 攔截 → 點確定」流程順利走完。" }
        ]
      },
      {
        type: "callout",
        variant: "tip",
        title: "一句話總結：Dialog 處理流程",
        html: "「先想好對策」→「派人盯哨」→「觸發事件」→「檢查戰果」。"
      },

      { type: "heading", text: "情境二：新分頁 / 新視窗 (New Tabs)", anchor: "tabs" },
      {
        type: "image",
        src: "images/ch05-new-window.png",
        width: 1059,
        height: 247,
        alt: "The Internet 練習頁面，標題 Opening a new window，下方有 Click Here 連結",
        caption: "練習頁面：點擊 <code>Click Here</code> 會開啟新分頁。"
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson5_NewTabs.py",
        code:
`import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=2000)
        context = await browser.new_context()
        page = await context.new_page()

        print("--- 處理新分頁 ---")
        await page.goto("https://the-internet.herokuapp.com/windows")

        # 步驟 A: 設下埋伏——預期 context 會誕生一個新分頁
        async with context.expect_page() as new_page_info:
            # 步驟 B: 在守備範圍內點擊會開新分頁的連結
            await page.get_by_text("Click Here").click()

        # 步驟 C: 取得新頁面物件並等它載入完成
        new_page = await new_page_info.value
        await new_page.wait_for_load_state()

        print(f"原本的頁面標題: {await page.title()}")     # The Internet
        print(f"新頁面的標題:  {await new_page.title()}")  # New Window

        # 在「新分頁」上操作，必須明確用 new_page
        await expect(new_page.get_by_text("New Window")).to_be_visible()

        # 功成身退：關閉新分頁，回到原本的 page
        await new_page.close()

        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
      },
      {
        type: "concepts",
        items: [
          { term: "① 設下埋伏 (Expect)", html: "<code>async with context.expect_page() as new_page_info:</code> 建立一個「守備範圍」，告訴 context：這區塊內的動作會生出新分頁，請幫我攔截下來。" },
          { term: "② 觸發動作 (Trigger)", html: "在守備範圍內執行會開新分頁的點擊：<code>await page.get_by_text(\"Click Here\").click()</code>。" },
          { term: "③ 取得並等待 (Capture & Wait)", html: "<code>new_page = await new_page_info.value</code> 把承諾 (Promise) 變成實體物件；<code>await new_page.wait_for_load_state()</code> 確保 DOM 載入完成，避免後續抓不到元素。" },
          { term: "④ 獨立操控新頁面 (Operate)", html: "此時手上有兩張牌：<code>page</code>（舊）與 <code>new_page</code>（新）。要在新分頁操作<strong>必須明確用 <code>new_page</code></strong>，否則 Playwright 會在舊分頁傻傻地找、回報找不到元素。" },
          { term: "⑤ 功成身退 (Clean up)", html: "<code>await new_page.close()</code> 關掉新分頁，保持環境整潔，再順勢用原本的 <code>page</code> 繼續後續測試。" }
        ]
      },
      {
        type: "callout",
        variant: "tip",
        title: "一句話總結：新分頁處理流程",
        html: "「預設捕捉網」→「觸發開新頁」→「取得新分頁控制權」→「針對新分頁操作」→「用完關閉」。"
      },

      { type: "heading", text: "情境三：嵌入框架 (Iframes) — 俄羅斯套娃", anchor: "iframes" },
      {
        type: "paragraph",
        html: "這次用 <a href=\"https://letcode.in/frame\" target=\"_blank\" rel=\"noopener\">LetCode</a> 練習<strong>巢狀 iframe</strong>（框架中的框架）。核心觀念只有一個：「網頁主體 (page) 與框架 (Frame) 是平行世界，你必須<strong>取得通行證</strong>才能跨越。」"
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson5_iframe.py",
        code:
`import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        context = await browser.new_context()
        page = await context.new_page()

        print("--- 處理 LetCode 巢狀 iframe ---")
        await page.goto("https://letcode.in/frame")

        # === 挑戰 1：鑽進第一層框架 ===
        # 步驟 A: 鎖定第一層 iframe（它的 id 是 firstFr）
        first_frame = page.frame_locator("#firstFr")

        # 步驟 B: 在這個框架內尋找輸入框並填寫
        print("正在第一層 iframe 中輸入...")
        await first_frame.get_by_placeholder("Enter name").fill("Roy")
        await first_frame.get_by_placeholder("Enter email").fill("roy@gmail.com")

        # === 挑戰 2：鑽進「框架中的框架」(俄羅斯套娃) ===
        # 步驟 C: 從第一層繼續往下鑽，找第二層框架（用 title 定位較穩）
        inner_frame = first_frame.frame_locator("iframe[title='Inner Frame']")

        # 步驟 D: 在第二層框架內操作
        print("正在第二層 iframe 中輸入 Email...")
        await inner_frame.get_by_placeholder("Enter email").fill("roy@example.com")

        print("挑戰成功！")
        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
      },
      {
        type: "concepts",
        items: [
          { term: "① 取得通行證 (Frame Locator)", html: "預設的 <code>page</code> 站在房子外，看不到 iframe 房間裡的家具。用 <code>page.frame_locator(\"#firstFr\")</code> 找到通往框架的門，存成 <code>first_frame</code>。" },
          { term: "② 限定範圍操作", html: "拿到 <code>first_frame</code> 後，所有操作都要掛在它底下。若還用 <code>page.get_by_...</code>，會在最外層房子裡找、絕對找不到並 <strong>Timeout</strong>。" },
          { term: "③ 巢狀框架：俄羅斯套娃", html: "iframe 裡還包著 iframe 時，用 <code>first_frame.frame_locator(\"iframe[title='Inner Frame']\")</code> 一層接一層往下鑽——這種串接寫法讓巢狀定位非常直覺穩健。" },
          { term: "④ 在最深處執行任務", html: "鎖定 <code>inner_frame</code> 後，邏輯跟前面完全一樣，直接 <code>.fill()</code> 就能把文字填進最深處的欄位。" }
        ]
      },
      {
        type: "image",
        src: "images/ch05-iframe-first.png",
        width: 838,
        height: 210,
        alt: "DevTools 中選取第一層 iframe，可看到 id 為 firstFr",
        caption: "<strong>對應步驟 ①</strong>：按 F12 檢查元素，可看到第一層 iframe 的 <code>id=\"firstFr\"</code>，所以用 <code>#firstFr</code> 定位。"
      },
      {
        type: "image",
        src: "images/ch05-iframe-form.png",
        width: 715,
        height: 313,
        alt: "第一層 iframe 內的表單，兩個輸入框的提示字為 Enter name 與 Enter email",
        caption: "<strong>對應步驟 ②</strong>：第一層框架裡的表單。第二個欄位的標籤是 Last Name，但提示字是 <code>Enter email</code>；程式用 placeholder 定位，所以要以提示字為準。"
      },
      {
        type: "image",
        src: "images/ch05-iframe-inner.png",
        width: 1330,
        height: 460,
        alt: "DevTools 中選取第二層 iframe，沒有 id，但 title 為 Inner Frame",
        caption: "<strong>對應步驟 ③</strong>：第二層 iframe 沒有 <code>id</code>，但有 <code>title=\"Inner Frame\"</code>，所以改用 title 屬性定位。"
      },
      {
        type: "callout",
        variant: "tip",
        title: "Iframe 處理鐵則總結",
        html: "<ul style='margin:6px 0 0;padding-left:20px'>" +
          "<li><strong>絕對隔離</strong>：永遠不要試圖用 <code>page.locator()</code> 去抓 iframe 裡面的元素。</li>" +
          "<li><strong>標準 SOP</strong>：外層 <code>page</code> → 找到 <code>frame_locator</code> → 基於 frame 去找 <code>locator</code> → 執行動作。</li>" +
          "<li><strong>無限向下鑽</strong>：遇到多層框架，只要把 <code>frame_locator</code> 像接火車一樣一直往下接即可！</li>" +
          "</ul>"
      },

      { type: "heading", text: "常見陷阱 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "Dialog 監聽器順序錯了",
            html: "一定要在<strong>點擊按鈕之前</strong>寫 <code>page.on(\"dialog\", ...)</code>。如果你先按了按鈕，彈窗跳出來、程式碼停在按鈕那一行，監聽器卻還沒掛上去，就會出錯（或彈窗被 Playwright 預設關掉）。"
          },
          {
            title: "新分頁沒抓到",
            html: "一定要用 <code>async with context.expect_page() as ...:</code> 把「點擊動作」<strong>包起來</strong>。這是 Python context manager 的語法，確保它能精準捕捉到那個「點擊瞬間」產生的新分頁。"
          },
          {
            title: "iframe 的 ID 會變動",
            html: "有些 iframe 的 <code>id</code> 是動態產生的。如果沒有固定 ID，可以改用屬性來找，例如 <code>page.frame_locator('iframe[name=\"...\"]')</code>。"
          }
        ]
      },

      { type: "heading", text: "小作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "三道關卡：Tab、Window、Prompt",
        intro: "建立 <code>lesson5_homework.py</code>，前往 <a href=\"https://demoqa.com/browser-windows\" target=\"_blank\" rel=\"noopener\">demoqa.com/browser-windows</a>，完成以下三道關卡：",
        tasks: [
          "<strong>關卡 1 (Tab)</strong>：點擊 <code>New Tab</code>，捕捉新開的分頁，取得並列印上面的文字（應該是 <code>This is a sample page</code>），然後關閉新分頁。",
          "<strong>關卡 2 (Window)</strong>：點擊 <code>New Window</code> 會開一個新視窗（原理跟 Tab 一樣），用 expect 驗證新視窗網址<strong>包含 <code>sample</code></strong>，然後關閉。",
          "<strong>關卡 3 (Prompt)</strong>：前往 <a href=\"https://demoqa.com/alerts\" target=\"_blank\" rel=\"noopener\">demoqa.com/alerts</a>，點擊會跳出 prompt 的按鈕，在輸入框輸入你的名字（例如 <code>Playwright Student</code>），驗證網頁出現 <code>You entered Playwright Student</code>。"
        ],
        hint: "Prompt 要輸入文字：<code>dialog.accept(prompt_text=\"...\")</code>。驗證「網址包含某字串」要用正則：<code>import re</code> 後 <code>to_have_url(re.compile(\"sample\"))</code>。由 page 自己觸發的彈出視窗，也可以用 <code>page.expect_popup()</code> 捕捉。"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "三道關卡分別示範 <code>context.expect_page()</code>（新分頁）、<code>page.expect_popup()</code>（新視窗）、<code>page.on(\"dialog\")</code> + <code>accept(prompt_text=...)</code>（輸入型彈窗）。",
        code: {
          lang: "python",
          filename: "lesson5_homework.py",
          code:
`import re
import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=2000)
        context = await browser.new_context()
        page = await context.new_page()

        # --- 關卡 1：處理新分頁 (New Tab) ---
        print("--- 關卡 1：New Tab ---")
        await page.goto("https://demoqa.com/browser-windows")

        async with context.expect_page() as new_page_info:
            await page.get_by_text("New Tab").click()

        new_page = await new_page_info.value
        await new_page.wait_for_load_state()

        # 新分頁沒有 title，只有 h1，改抓 #sampleHeading
        heading = new_page.locator("#sampleHeading")
        await expect(heading).to_be_visible()
        print("New Tab 內容:", await heading.text_content())  # This is a sample page
        await new_page.close()

        # --- 關卡 2：處理新視窗 (New Window) ---
        await page.bring_to_front()  # 把主頁面拉回前景

        # 由此 page 觸發的 popup 用 page.expect_popup() 捕捉
        # 用 locator 點擊，避免被廣告 / 遮罩攔截
        async with page.expect_popup() as popup_info:
            await page.locator("#windowButton").click()

        wb_page = await popup_info.value
        await wb_page.wait_for_load_state("domcontentloaded")

        # 驗證網址「包含」sample（用正則）
        await expect(wb_page).to_have_url(re.compile("sample"))
        print("New Window URL:", wb_page.url)
        await wb_page.close()

        # --- 關卡 3：處理輸入型彈窗 (Prompt Dialog) ---
        await page.bring_to_front()
        await page.goto("https://demoqa.com/alerts")

        # 設定監聽器（必須在點擊「之前」）
        async def handle_dialog(dialog):
            print("抓到彈窗：", dialog.message)
            await dialog.accept(prompt_text="Playwright Student")  # 輸入文字後按確定

        page.on("dialog", handle_dialog)

        # 點擊會跳出 prompt 的按鈕（注意 demoqa 的 id 拼字是 promtButton）
        await page.locator("#promtButton").click()

        # 驗證結果
        await expect(page.get_by_text("You entered Playwright Student")).to_be_visible()

        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
        }
      },

      { type: "heading", text: "🧩 複雜元素處理速查表", anchor: "cheatsheet" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開複雜元素速查表（Dialog / Tab / Window / Iframe）",
        intro: "處理「跑出頁面外」的元素時最常用到的 API 一覽。",
        groups: [
          {
            label: "① 彈窗 Dialog（alert / confirm / prompt）",
            note: "監聽器一定要在觸發前設定",
            items: [
              { name: 'page.on("dialog", handler)', desc: "<strong>註冊彈窗監聽器</strong>；handler 收到 dialog 物件" },
              { name: 'dialog.message', desc: "讀取彈窗<strong>顯示的文字</strong>" },
              { name: 'dialog.accept()', desc: "點「<strong>確定</strong>」" },
              { name: 'dialog.accept(prompt_text="...")', desc: "在 prompt 輸入框<strong>填字後按確定</strong>" },
              { name: 'dialog.dismiss()', desc: "點「<strong>取消</strong>」（也是預設行為）" }
            ]
          },
          {
            label: "② 新分頁 / 新視窗 Tab & Window",
            items: [
              { name: 'context.expect_page()', desc: "等待 <code>&lt;a target=\"_blank\"&gt;</code> 等開出的<strong>新分頁</strong>，包住點擊動作", ex: 'async with context.expect_page() as info:\n    await link.click()' },
              { name: 'page.expect_popup()', desc: "等待由<strong>該 page 自己觸發</strong>的 popup / 新視窗" },
              { name: 'await info.value', desc: "取得捕捉到的<strong>新 Page 物件</strong>" },
              { name: 'new_page.wait_for_load_state()', desc: "等新頁面<strong>載入完成</strong>（可帶 \"domcontentloaded\"）" },
              { name: 'page.bring_to_front()', desc: "把某個分頁<strong>拉回前景</strong>" },
              { name: 'new_page.close()', desc: "<strong>關閉</strong>分頁 / 視窗" }
            ]
          },
          {
            label: "③ 嵌入框架 Iframe",
            items: [
              { name: 'page.frame_locator("#firstFr")', desc: "<strong>鑽進 iframe</strong>，回傳 FrameLocator（通行證）" },
              { name: 'first_frame.get_by_placeholder("...")', desc: "鑽進去後，所有定位都<strong>掛在框架物件底下</strong>" },
              { name: 'first_frame.frame_locator("...")', desc: "<strong>巢狀框架（俄羅斯套娃）</strong>：在框架物件後再接一次往下鑽", ex: 'first_frame.frame_locator("iframe[title=\'Inner Frame\']")' },
              { name: "frame_locator('iframe[title=\"...\"]')", desc: "iframe 的 id 是<strong>動態</strong>時，改用 title / name 等屬性來找" }
            ]
          }
        ]
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "網頁跳出 alert 時，Playwright 的預設行為是？",
            options: [
              "自動點「確定」",
              "自動關閉 (dismiss) 它，以免卡住測試",
              "暫停程式等你手動處理",
              "直接報錯"
            ],
            answer: 1,
            explain: "預設會自動 dismiss（關閉）彈窗避免卡住。想讀內容或按確定，要自己用 page.on(\"dialog\", ...) 設監聽器。"
          },
          {
            q: "要讀取彈窗內容或點「確定」，必須？",
            options: [
              "在點擊按鈕「之後」設定監聽器",
              "在點擊按鈕「之前」用 page.on(\"dialog\", handler) 設好監聽器",
              "用 expect(dialog).to_be_visible()",
              "完全不用設定"
            ],
            answer: 1,
            explain: "監聽器必須在觸發彈窗的點擊之前掛好，否則彈窗跳出時還沒有人接手，就會出錯或被預設關掉。"
          },
          {
            q: "點擊 target=\"_blank\" 連結會開新分頁，如何抓住它？",
            options: [
              "page 會自動切換過去，直接用 page 就好",
              "用 async with context.expect_page() 把點擊動作包起來",
              "用 page.goto() 重新載入",
              "用 page.reload()"
            ],
            answer: 1,
            explain: "原本的 page 不會自動切換。要用 context.expect_page()（或 page.expect_popup()）包住點擊，才能捕捉到新頁面物件。"
          },
          {
            q: "iframe 裡面的元素，外面的 page 直接抓得到嗎？",
            options: [
              "抓得到，跟一般元素一樣",
              "抓不到，要先用 page.frame_locator(...) 鑽進去",
              "要先把 iframe 刪掉",
              "只有 Chromium 抓得到"
            ],
            answer: 1,
            explain: "iframe 是獨立的「小世界」，外層 page 抓不到裡面的元素，必須透過 frame_locator 進入後再定位。"
          },
          {
            q: "在 prompt 彈窗中輸入文字再按確定，正確寫法是？",
            options: [
              "dialog.accept()",
              "dialog.fill(\"...\")",
              "dialog.accept(prompt_text=\"...\")",
              "dialog.type(\"...\")"
            ],
            answer: 2,
            explain: "prompt 要帶入文字時用 dialog.accept(prompt_text=\"...\")；單純 accept() 只會按確定但不填字。"
          }
        ]
      }
    ]
  },

  {
    id: "ch06",
    number: 6,
    title: "規模化設計模式 — Page Object Model (POM)",
    summary: "把「頁面」與「測試」分家，用類別封裝定位器與操作，讓測試腳本乾淨得像在讀英文句子。",
    blocks: [
      {
        type: "lead",
        text: "前五章你已經會操作各種元素了。但當腳本越來越多，問題來了：同一個 ID 被 10 支腳本用到，一改版你就要改 10 次。這一章用 Page Object Model (POM) 解決它——把程式碼切分成「頁面 (Pages)」與「測試 (Tests)」兩部分。"
      },

      { type: "heading", text: "概念解析：什麼是 POM？", anchor: "concepts" },
      {
        type: "concepts",
        items: [
          {
            term: "沒有 POM：義大利麵程式碼 🍝",
            html: "測試腳本裡塞滿 <code>page.locator(\"#user-name\").fill(...)</code> 這種細節。<br><strong>缺點</strong>：如果 <code>#user-name</code> 改成 <code>#login-user</code>，而你有 10 支腳本用到它，就要改 10 次。"
          },
          {
            term: "使用 POM：樂高積木 🧱",
            html: "建立一個 Python 類別 <code>LoginPage</code>，把所有關於登入的 ID 和操作都<strong>封裝</strong>在裡面。測試腳本只要呼叫 <code>login_page.login(\"standard_user\", \"secret\")</code>。<br><strong>優點</strong>：ID 變了？只要去 <code>LoginPage</code> 類別<strong>改一次</strong>，所有測試腳本自動修好。"
          }
        ]
      },
      {
        type: "compare",
        intro: "同一段「登入並加入商品」的邏輯，左邊是把細節攤在測試裡，右邊是 POM 封裝後的測試——讀起來就像英文句子：",
        left: {
          label: "🍝 義大利麵（細節外露）",
          lang: "python",
          code:
`# 每支測試都重複這些細節，ID 一改全部要跟著改
await page.get_by_placeholder("Username").fill("standard_user")
await page.get_by_placeholder("Password").fill("secret_sauce")
await page.get_by_role("button", name="Login").click()
await page.locator(".inventory_item").filter(
    has_text="Sauce Labs Backpack"
).get_by_role("button", name="Add to cart").click()`
        },
        right: {
          label: "🧱 POM（只剩意圖）",
          lang: "python",
          code:
`# 細節封裝在 Page Object 裡，測試只讀得到「意圖」
await login_page.login("standard_user", "secret_sauce")
await inventory_page.add_item_to_cart("Sauce Labs Backpack")`
        }
      },

      { type: "heading", text: "核心程式碼：拆成兩個檔案", anchor: "code" },
      {
        type: "paragraph",
        html: "這次我們需要<strong>兩個檔案</strong>。<code>models.py</code> 存放頁面的「地圖」與「操作邏輯」（完全不寫測試流程）；<code>lesson6_pom_test.py</code> 才是真正的測試腳本。"
      },
      {
        type: "code",
        lang: "python",
        filename: "models.py（頁面物件）",
        code:
`# models.py
from playwright.async_api import Page, expect

class LoginPage:
    def __init__(self, page: Page):
        self.page = page
        # 定義定位器 (Locators)：將來要改 ID，只要改這裡！
        self.username_input = page.get_by_placeholder("Username")
        self.password_input = page.get_by_placeholder("Password")
        self.login_button = page.get_by_role("button", name="Login")
        self.error_message = page.locator("[data-test='error']")

    async def navigate(self):
        await self.page.goto("https://www.saucedemo.com/")

    async def login(self, username, password):
        await self.username_input.fill(username)
        await self.password_input.fill(password)
        await self.login_button.click()


class InventoryPage:
    def __init__(self, page: Page):
        self.page = page
        self.header_title = page.locator(".app_logo")
        self.shopping_cart_link = page.locator(".shopping_cart_link")

    async def add_item_to_cart(self, item_name: str):
        # 用第二章學過的「鏈式定位」技巧：
        # 找到包含特定文字的商品卡片 -> 再找裡面的 "Add to cart" 按鈕
        await (
            self.page.locator(".inventory_item")
            .filter(has_text=item_name)
            .get_by_role("button", name="Add to cart")
            .click()
        )`
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson6_pom_test.py（測試腳本）",
        code:
`# lesson6_pom_test.py
import asyncio
from playwright.async_api import async_playwright, expect
from models import LoginPage, InventoryPage  # 匯入我們寫好的類別

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=1000)
        page = await browser.new_page()

        # --- 初始化 Page Objects ---
        # 把 page 傳進去，讓這些物件能控制瀏覽器
        login_page = LoginPage(page)
        inventory_page = InventoryPage(page)

        # --- 測試流程開始 ---
        print("1. 前往首頁")
        await login_page.navigate()

        print("2. 執行登入")
        # 你看！這裡完全不需要知道 username 的 ID 是什麼，邏輯被隱藏了
        await login_page.login("standard_user", "secret_sauce")

        print("3. 驗證登入成功")
        await expect(inventory_page.header_title).to_have_text("Swag Labs")

        print("4. 購買商品")
        await inventory_page.add_item_to_cart("Sauce Labs Backpack")
        await inventory_page.add_item_to_cart("Sauce Labs Bike Light")

        print("POM 測試完成！程式碼是否乾淨很多？")

        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
      },
      {
        type: "callout",
        variant: "tip",
        title: "POM 的黃金原則：什麼放哪裡？",
        html: "<strong>定位器 (Locators)</strong> → 放在類別的 <code>__init__</code> 裡（集中管理，改一次就好）。<br><strong>操作方法</strong>（navigate / login / add_item…）→ 寫成 <code>async def</code> 方法。<br><strong>斷言 (expect)</strong> → 通常留在測試腳本裡（也可以封裝成像 <code>expect_loaded()</code> 的方法）。"
      },
      {
        type: "callout",
        variant: "note",
        title: "小修正",
        html: "測試腳本裡用到了 <code>expect</code>，所以 import 那行要記得寫成 <code>from playwright.async_api import async_playwright, expect</code>（上面已修正）。"
      },

      { type: "heading", text: "常見陷阱 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "循環引用 (Circular Import)",
            html: "不要在 <code>models.py</code> 裡面 <code>import lesson6_pom_test.py</code>。資料流是單向的：測試腳本 import models，而 <code>models.py</code> 通常是<strong>獨立、不反過來依賴測試</strong>的。"
          },
          {
            title: "忘記傳 page",
            html: "初始化時一定要寫 <code>LoginPage(page)</code>，因為類別裡面需要這個 <code>page</code> 物件才能操作瀏覽器。"
          },
          {
            title: "Locator vs await",
            html: "在 <code>__init__</code> 定義 Locator 時（如 <code>self.btn = page.locator(...)</code>）<strong>不需要</strong> <code>await</code>，因為那時還沒真正去抓元素。只有在 <code>async def</code> 方法裡<strong>執行動作</strong>時（如 <code>await self.btn.click()</code>）才需要 <code>await</code>。"
          }
        ]
      },

      { type: "heading", text: "小作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "把購物流程補完整",
        intro: "請擴充上面的 <code>models.py</code> 和 <code>lesson6_pom_test.py</code>，完成完整的購物 → 結帳流程。",
        tasks: [
          "<strong>擴充 <code>InventoryPage</code></strong>：新增方法 <code>async def go_to_cart(self):</code>，點擊購物車圖示。",
          "<strong>在 <code>models.py</code> 新增 <code>CartPage</code> 類別</strong>：定義定位器「結帳按鈕 (Checkout)」，並新增方法 <code>async def checkout(self):</code> 點擊結帳。",
          "<strong>修改測試腳本</strong>：用 <code>InventoryPage</code> 把兩個商品加入購物車 → 呼叫 <code>go_to_cart()</code> 進入購物車 → 用 <code>CartPage</code> 點 Checkout。",
          "<strong>斷言</strong>：驗證網址變成 <code>https://www.saucedemo.com/checkout-step-one.html</code>。"
        ],
        hint: "這次的重點是<strong>體驗程式碼的整潔感</strong>——你會發現寫測試變成一種享受，因為你只是在組裝積木而已。跨過這一步，你就具備企業級自動化測試架構的雛形了！"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "解答分兩個檔案。先看 <code>models.py</code> 的新增（<code>go_to_cart</code> 與整個 <code>CartPage</code>），再看測試腳本怎麼組裝這些積木：",
        codes: [
          {
            lang: "python",
            filename: "models.py（新增部分）",
            code:
`# 在 InventoryPage 類別中，新增這個方法：
    async def go_to_cart(self):
        await self.shopping_cart_link.click()


# 在 models.py 檔案最後，新增 CartPage 類別：
class CartPage:
    def __init__(self, page: Page):
        self.page = page
        self.checkout_button = page.get_by_role("button", name="Checkout")

    async def checkout(self):
        await self.checkout_button.click()`
          },
          {
            lang: "python",
            filename: "lesson6_pom_test.py（完整版）",
            code:
`import asyncio
from playwright.async_api import async_playwright, expect
from models import LoginPage, InventoryPage, CartPage

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=1000)
        page = await browser.new_page()

        # 組裝積木
        login_page = LoginPage(page)
        inventory_page = InventoryPage(page)
        cart_page = CartPage(page)

        # 登入並驗證
        await login_page.navigate()
        await login_page.login("standard_user", "secret_sauce")
        await expect(inventory_page.header_title).to_have_text("Swag Labs")

        # 加入兩個商品
        await inventory_page.add_item_to_cart("Sauce Labs Backpack")
        await inventory_page.add_item_to_cart("Sauce Labs Bike Light")

        # 進入購物車 -> 結帳
        await inventory_page.go_to_cart()
        await cart_page.checkout()

        # 驗證進入結帳第一步
        await expect(page).to_have_url("https://www.saucedemo.com/checkout-step-one.html")
        print("結帳流程完成，POM 架構成功！")

        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
          }
        ]
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "POM (Page Object Model) 的核心精神是？",
            options: [
              "把所有程式碼寫在同一個檔案裡",
              "把『頁面（定位器+操作）』與『測試流程』分家、各司其職",
              "完全不使用類別",
              "只用 XPath 定位"
            ],
            answer: 1,
            explain: "POM 把頁面的定位器與操作封裝成類別（Pages），測試腳本（Tests）只負責流程，兩者分離、好維護。"
          },
          {
            q: "如果某個元素的 ID 改版了，用 POM 的好處是？",
            options: [
              "每支用到的測試腳本都要各改一次",
              "只要去對應的 Page 類別改一個地方，所有測試自動修好",
              "完全不用改",
              "要重寫整個專案"
            ],
            answer: 1,
            explain: "定位器集中在 Page 類別的 __init__，改一次就好——這正是 POM 對抗『義大利麵程式碼』的關鍵。"
          },
          {
            q: "在 Page 類別的 __init__ 裡寫 self.btn = page.locator(...)，需要 await 嗎？",
            options: [
              "需要，否則會報錯",
              "不需要，因為那時只是定義 Locator、還沒真正抓元素",
              "看情況",
              "只有 Chromium 不需要"
            ],
            answer: 1,
            explain: "定位器是惰性的，__init__ 裡定義不需 await；只有在方法中真正執行 .click()/.fill() 等動作時才要 await。"
          },
          {
            q: "初始化 Page Object 時，為什麼要寫 LoginPage(page)？",
            options: [
              "只是習慣，不寫也可以",
              "因為類別內部需要這個 page 物件才能操作瀏覽器",
              "為了讓程式碼變長",
              "為了避免 import"
            ],
            answer: 1,
            explain: "Page 類別透過建構子收到 page，存成 self.page，之後所有方法才能用它去操作瀏覽器。"
          },
          {
            q: "關於 models.py 與測試腳本的 import 關係，正確的是？",
            options: [
              "兩邊互相 import 最保險",
              "測試腳本 import models，models 不要反過來 import 測試（避免循環引用）",
              "models.py 一定要 import 測試腳本",
              "都不需要 import"
            ],
            answer: 1,
            explain: "依賴方向要單向：測試 → models。若 models 反過來 import 測試腳本，會造成 Circular Import 錯誤。"
          }
        ]
      }
    ]
  },

  {
    id: "ch07",
    number: 7,
    title: "進階互動（上傳/下載、拖曳、模擬手機）",
    summary: "解鎖四個進階技能：檔案上傳、檔案下載、拖曳操作、模擬手機設備——這些用 Selenium 常讓人痛不欲生，Playwright 都優雅解決了。",
    blocks: [
      {
        type: "lead",
        text: "以前用 Selenium 處理上傳/下載常讓人痛不欲生，因為這牽涉到「作業系統層級」的彈窗。但別擔心，Playwright 把這些痛點都優雅地解決了。本章解鎖四個進階技能。"
      },

      { type: "heading", text: "技能一：檔案上傳 (File Upload)", anchor: "upload" },
      {
        type: "callout",
        variant: "warning",
        title: "核心觀念：別去點作業系統的檔案視窗",
        html: "<strong>永遠不要</strong>試圖點「上傳按鈕」然後期待能控制 Windows / Mac 的檔案選擇視窗——自動化工具<strong>看不見</strong>作業系統的視窗！Playwright 有兩種優雅的做法。"
      },
      {
        type: "paragraph",
        html: "<strong>方法 A（最簡單，推薦）：直接塞給 <code>&lt;input type=\"file\"&gt;</code></strong><br>如果上傳元素是標準的 input 標籤，直接用 <code>set_input_files</code> 餵檔案路徑給它。"
      },
      {
        type: "code",
        lang: "python",
        filename: "方法 A：set_input_files",
        code:
`# 準備好你要上傳的檔案（確保檔案存在於專案目錄）
file_path = "test_image.png"

# 直接對 input 元素設定檔案
await page.locator("input[type='file']").set_input_files(file_path)

# 如果要清除已選取的檔案，傳入空陣列
await page.locator("input[type='file']").set_input_files([])`
      },
      {
        type: "paragraph",
        html: "<strong>方法 B（適用於非標準按鈕）：攔截 File Chooser 事件</strong><br>有時上傳按鈕不是標準 input，點擊後會觸發事件。這時就像處理彈窗 (Popup) 一樣，用 <code>expect_file_chooser()</code> 來捕捉它。"
      },
      {
        type: "code",
        lang: "python",
        filename: "方法 B：expect_file_chooser",
        code:
`# 用 async with 等待觸發 file_chooser 事件
async with page.expect_file_chooser() as fc_info:
    await page.get_by_text("Upload Profile Picture").click()

# 取得檔案選擇器物件，並設定檔案
file_chooser = await fc_info.value
await file_chooser.set_files("test_image.png")`
      },

      { type: "heading", text: "技能二：檔案下載 (File Download)", anchor: "download" },
      {
        type: "paragraph",
        html: "核心觀念：點擊下載按鈕時，瀏覽器會觸發一個下載事件。我們必須<strong>先「預期」</strong>這個事件會發生，<strong>再點擊</strong>按鈕，最後把檔案<strong>存到本機</strong>。"
      },
      {
        type: "code",
        lang: "python",
        filename: "檔案下載",
        code:
`# 等待下載事件（先預期，再點擊）
async with page.expect_download() as download_info:
    await page.get_by_text("Download Report").click()

download = await download_info.value

# 取得原始檔名
print(f"下載的檔名是: {download.suggested_filename}")

# 將檔案存到指定位置（否則測試結束時，暫存檔會被刪除）
await download.save_as(f"./downloads/{download.suggested_filename}")`
      },

      { type: "heading", text: "技能三：拖曳操作 (Drag and Drop)", anchor: "drag" },
      {
        type: "paragraph",
        html: "核心觀念：把元素 A（來源）拖到元素 B（目標）上。Playwright 提供了非常直覺的 API：<code>drag_to()</code>。"
      },
      {
        type: "code",
        lang: "python",
        filename: "拖曳",
        code:
`# 找到來源元素（例如：待辦事項卡片）
source = page.locator("#todo-item-1")

# 找到目標元素（例如：完成區域）
target = page.locator("#done-column")

# 執行拖曳
await source.drag_to(target)`
      },
      {
        type: "callout",
        variant: "tutor",
        title: "導師補充：drag_to 失效時怎麼辦？",
        html: "如果網頁的拖曳是用很複雜的 JavaScript 寫的（例如某些 Canvas 遊戲），<code>drag_to</code> 可能會失效。這時就需要最底層的方法：手動控制滑鼠 <code>mouse.move</code> / <code>mouse.down</code> / <code>mouse.up</code>。但 95% 的情況下 <code>drag_to</code> 就足夠了。"
      },

      { type: "heading", text: "技能四：模擬手機設備 (Mobile Emulation)", anchor: "mobile" },
      {
        type: "paragraph",
        html: "核心觀念：不需要真的接一台手機，Playwright 內建了各種設備參數的字典（User Agent、螢幕尺寸、觸控支援），只要在開啟 <code>context</code> 時<strong>解包 (unpack)</strong> 套用即可。"
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson7_mobile.py",
        code:
`import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        # 從內建設備庫中拿出 iPhone 13 的設定
        iphone_13 = p.devices["iPhone 13"]

        browser = await p.chromium.launch(headless=False)

        # 開啟 Context 時，把 iPhone 13 的設定解包 (**) 傳進去
        context = await browser.new_context(**iphone_13)
        page = await context.new_page()

        # 前往網站，你會看到手機版的排版
        await page.goto("https://www.apple.com/")
        print("目前頁面寬度:", await page.evaluate("window.innerWidth"))

        await asyncio.sleep(3)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
      },

      { type: "heading", text: "導師的避坑指南 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "上傳時找不到 <input type=\"file\">",
            html: "有些前端框架會把真正的 input <strong>藏起來</strong>（設成 <code>display: none</code>），再用一個漂亮的按鈕蓋在上面。不用擔心——Playwright 的 <code>set_input_files</code> <strong>可以直接對隱藏的元素作用</strong>，這點比 Selenium 聰明很多。"
          },
          {
            title: "下載路徑不存在",
            html: "執行 <code>download.save_as(\"./downloads/file.txt\")</code> 時，請確保專案目錄底下<strong>真的有 <code>downloads</code> 這個資料夾</strong>，否則 Python 會報 <code>FileNotFoundError</code>。（用 <code>os.makedirs(\"./downloads\", exist_ok=True)</code> 先建好最保險。）"
          }
        ]
      },

      { type: "heading", text: "本章作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "下載一個檔案，再把它上傳回去",
        intro: "挑戰 Herokuapp 測試網站的上傳與下載功能。建立 <code>lesson7_advanced.py</code>，完成以下兩個任務（寫在同一個腳本即可）：",
        tasks: [
          "<strong>任務一・下載</strong>：前往 <a href=\"https://the-internet.herokuapp.com/download\" target=\"_blank\" rel=\"noopener\">/download</a>，點擊清單上的第一個檔案（可用 <code>page.locator(\"a\").nth(1)</code>），攔截下載事件並存到專案的 <code>./temp/</code> 資料夾，最後印出成功下載的檔名。",
          "<strong>任務二・上傳</strong>：前往 <a href=\"https://the-internet.herokuapp.com/upload\" target=\"_blank\" rel=\"noopener\">/upload</a>，把剛下載的檔案餵給 <code>#file-upload</code> 元素，點擊 <code>#file-submit</code> 按鈕。",
          "<strong>驗證</strong>：頁面是否出現 <code>File Uploaded!</code> 的 h3 標題。"
        ],
        hint: "記得先用 <code>os.makedirs(\"./temp\", exist_ok=True)</code> 把資料夾建好。下載與上傳可以串起來：把 <code>download.save_as()</code> 存的路徑，直接拿去 <code>set_input_files()</code>。"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "把下載到的檔案路徑直接接到上傳——一條龍完成。",
        code: {
          lang: "python",
          filename: "lesson7_advanced.py",
          code:
`import os
import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=1000)
        page = await browser.new_page()

        # 先確保 temp 資料夾存在
        os.makedirs("./temp", exist_ok=True)

        # --- 任務一：檔案下載 ---
        await page.goto("https://the-internet.herokuapp.com/download")

        async with page.expect_download() as download_info:
            await page.locator("a").nth(1).click()   # 點清單上的第一個檔案

        download = await download_info.value
        file_name = download.suggested_filename
        save_path = f"./temp/{file_name}"
        await download.save_as(save_path)
        print(f"已下載檔案: {file_name}")

        # --- 任務二：檔案上傳 ---
        await page.goto("https://the-internet.herokuapp.com/upload")

        # 把剛下載的檔案餵給（可能隱藏的）input
        await page.locator("#file-upload").set_input_files(save_path)
        await page.locator("#file-submit").click()

        # 驗證上傳成功
        await expect(page.get_by_role("heading", name="File Uploaded!")).to_be_visible()
        print("上傳成功！")

        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
        }
      },

      { type: "heading", text: "🧰 進階互動 API 速查表", anchor: "cheatsheet" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開進階互動速查表（上傳 / 下載 / 拖曳 / 設備）",
        intro: "四個進階技能最常用到的 API 一覽。",
        groups: [
          {
            label: "① 檔案上傳",
            items: [
              { name: 'locator.set_input_files("path")', desc: "直接餵檔案給 <code>&lt;input type=file&gt;</code>（<strong>隱藏元素也有效</strong>）" },
              { name: 'locator.set_input_files([])', desc: "<strong>清除</strong>已選取的檔案" },
              { name: 'locator.set_input_files(["a.png", "b.png"])', desc: "一次上傳<strong>多個檔案</strong>" },
              { name: 'page.expect_file_chooser()', desc: "攔截<strong>非標準上傳按鈕</strong>觸發的 file chooser" },
              { name: 'file_chooser.set_files("path")', desc: "在 file chooser 中<strong>設定檔案</strong>" }
            ]
          },
          {
            label: "② 檔案下載",
            items: [
              { name: 'page.expect_download()', desc: "<strong>先預期</strong>下載事件，再點擊（包住點擊動作）" },
              { name: 'download.suggested_filename', desc: "下載的<strong>原始檔名</strong>" },
              { name: 'download.save_as("path")', desc: "把檔案<strong>存到指定位置</strong>（不存會被當暫存刪掉）" },
              { name: 'download.path()', desc: "取得下載暫存檔的<strong>實際路徑</strong>" }
            ]
          },
          {
            label: "③ 拖曳",
            items: [
              { name: 'source.drag_to(target)', desc: "把來源元素<strong>拖到目標</strong>上（95% 情況夠用）" },
              { name: 'page.mouse.move / down / up', desc: "手動控制滑鼠，應付複雜 Canvas / JS 拖曳" }
            ]
          },
          {
            label: "④ 模擬設備",
            items: [
              { name: 'p.devices["iPhone 13"]', desc: "從內建設備庫取出<strong>設備設定字典</strong>（UA、尺寸、觸控）" },
              { name: 'browser.new_context(**device)', desc: "用 <code>**</code> <strong>解包</strong>把設備設定套到 Context" }
            ]
          }
        ]
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "上傳檔案最推薦、最簡單的做法是？",
            options: [
              "點上傳按鈕後去控制作業系統的檔案視窗",
              "用 locator.set_input_files(\"路徑\") 直接餵給 input",
              "把檔案拖進瀏覽器",
              "手動複製貼上"
            ],
            answer: 1,
            explain: "標準做法是用 set_input_files 直接把路徑餵給 <input type=file>，完全不碰作業系統的檔案選擇視窗。"
          },
          {
            q: "為什麼不能讓 Playwright 去控制作業系統的檔案選擇視窗？",
            options: [
              "因為速度太慢",
              "因為自動化工具看不見作業系統層級的視窗",
              "因為會中毒",
              "因為需要管理員權限"
            ],
            answer: 1,
            explain: "OS 的檔案選擇視窗不屬於網頁 DOM，自動化工具看不見也控制不了，所以要改用 set_input_files / file_chooser。"
          },
          {
            q: "處理檔案下載的正確順序是？",
            options: [
              "先點按鈕，再用 expect_download 抓",
              "用 async with page.expect_download() 包住點擊，再 download.save_as()",
              "直接用 requests 下載",
              "用 screenshot 截圖"
            ],
            answer: 1,
            explain: "必須先『預期』下載事件（expect_download 包住點擊），取得 download 物件後再 save_as 存檔，否則暫存檔會被刪除。"
          },
          {
            q: "要把瀏覽器模擬成 iPhone 13，正確寫法是？",
            options: [
              "browser.new_context(device=\"iPhone 13\")",
              "browser.new_context(**p.devices[\"iPhone 13\"])",
              "page.set_device(\"iPhone 13\")",
              "p.launch(device=\"iPhone 13\")"
            ],
            answer: 1,
            explain: "p.devices[\"iPhone 13\"] 是一個設定字典，用 ** 解包傳進 new_context，就會套用該設備的 UA、尺寸與觸控。"
          },
          {
            q: "前端把真正的 <input type=file> 設成 display:none 藏起來，set_input_files 還有效嗎？",
            options: [
              "無效，要先把它顯示出來",
              "有效，Playwright 可以直接對隱藏的 input 作用",
              "只有 Firefox 有效",
              "要先用 JavaScript 改 CSS"
            ],
            answer: 1,
            explain: "set_input_files 能直接對隱藏的 input 設定檔案，不需要先顯示它——這點比 Selenium 聰明很多。"
          }
        ]
      }
    ]
  },

  {
    id: "ch08",
    number: 8,
    title: "網路層級控制（API 測試、攔截與修改）",
    summary: "像「魔術師」一樣在底層動手腳：攔截/阻擋請求加速載入、竄改 API 回應 (Mock)、直接發送 API 請求做測試。",
    blocks: [
      {
        type: "lead",
        text: "前面我們都像「一般使用者」透過點擊輸入來操作瀏覽器。但專業的測試工程師有時需要像「魔術師」一樣，直接在網路底層動手腳——攔截、修改、甚至偽造伺服器的回應。"
      },

      { type: "heading", text: "為什麼要控制網路層？", anchor: "why" },
      {
        type: "concepts",
        items: [
          {
            term: "追求極致速度",
            html: "阻擋不必要的圖片、廣告或第三方追蹤腳本載入，頁面載入速度會快非常多。"
          },
          {
            term: "解除對後端的依賴 (Mocking)",
            html: "後端 API 還沒寫好？或想測試「如果伺服器大當機 (HTTP 500)，前端會不會優雅地顯示錯誤訊息」？我們可以直接<strong>竄改 (Mock)</strong> 網路回應。"
          },
          {
            term: "直接進行 API 測試",
            html: "繞過緩慢的 UI，直接發送 HTTP 請求來建立測試資料或驗證後端邏輯。"
          }
        ]
      },

      { type: "heading", text: "技能一：攔截與阻擋請求 (Intercept & Abort)", anchor: "intercept" },
      {
        type: "paragraph",
        html: "核心觀念：用 <code>page.route()</code> 攔截符合特定網址規則的請求。如果測試根本不需要圖片，就把它們全部擋掉（<code>route.abort()</code>），載入速度大幅提升。"
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson8_block.py",
        code:
`import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()

        # 攔截路由：只要網址結尾是 png/jpg/jpeg，就直接中斷 (abort)
        await page.route("**/*.{png,jpg,jpeg}", lambda route: route.abort())

        print("前往維基百科首頁（你會發現圖片都破圖或不見了！）")
        await page.goto("https://zh.wikipedia.org/wiki/Wikipedia:首頁")

        await asyncio.sleep(3)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
      },

      { type: "heading", text: "技能二：竄改 API 回應 (Mocking)", anchor: "mock" },
      {
        type: "paragraph",
        html: "核心觀念：攔截到請求後，<strong>不讓它真的發到伺服器</strong>，而是由 Playwright 直接回傳我們自己捏造的假資料（<code>route.fulfill()</code>）。測試邊界條件時非常有用。"
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson8_mock.py",
        code:
`import asyncio
from playwright.async_api import async_playwright

async def run_mock():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()

        # 定義我們要竄改的假資料
        fake_data = {
            "data": {
                "id": 999,
                "first_name": "Playwright",
                "last_name": "Student",
                "avatar": "https://reqres.in/img/faces/1-image.jpg"
            }
        }

        # 攔截規則：當前端呼叫這個 API 時，回傳假資料
        await page.route(
            "https://reqres.in/api/users/1",
            lambda route: route.fulfill(
                status=200,
                content_type="application/json",
                json=fake_data
            )
        )

        # 前往會呼叫該 API 的頁面（此處示意，實務多為你自家產品）
        await page.goto("https://reqres.in/")

        await asyncio.sleep(3)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run_mock())`
      },

      { type: "heading", text: "技能三：直接發送 API 請求 (API Testing)", anchor: "apitest" },
      {
        type: "paragraph",
        html: "核心觀念：Playwright 不只能測 UI，還內建強大的 API 測試工具 <code>APIRequestContext</code>（透過 <code>page.request</code> 或 <code>context.request</code> 呼叫）。它能完全取代 Python 的 <code>requests</code> 套件，在同一個腳本裡結合 UI 與 API 測試。"
      },
      {
        type: "code",
        lang: "python",
        filename: "lesson8_apitest.py",
        code:
`import asyncio
from playwright.async_api import async_playwright

async def run_api_test():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        print("發送 GET 請求...")
        response = await page.request.get("https://reqres.in/api/users/2")

        # 驗證 HTTP 狀態碼
        assert response.status == 200, "API 請求失敗！"

        data = await response.json()
        print(f"取得使用者姓名: {data['data']['first_name']} {data['data']['last_name']}")

        print("發送 POST 請求...")
        post_response = await page.request.post(
            "https://reqres.in/api/users",
            data={"name": "morpheus", "job": "leader"}  # Playwright 會自動處理 JSON 轉換
        )
        print("POST 狀態碼:", post_response.status)
        print("POST 回應:", await post_response.json())

        await browser.close()

if __name__ == "__main__":
    asyncio.run(run_api_test())`
      },
      {
        type: "callout",
        variant: "note",
        title: "小提醒：reqres.in 現在需要免費 API key",
        html: "reqres.in 近期改版後，未帶金鑰會回 <code>401</code>。若遇到，請在請求加上標頭：<code>headers={\"x-api-key\": \"reqres-free-v1\"}</code>，例如 <code>await page.request.get(url, headers={\"x-api-key\": \"reqres-free-v1\"})</code>。"
      },

      { type: "heading", text: "導師的避坑指南 (Common Pitfalls)", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "忘記放行請求 route.continue_()",
            html: "如果你用 <code>page.route</code> 只是為了印出請求網址 (Log)，<strong>千萬要記得呼叫 <code>await route.continue_()</code></strong>！否則瀏覽器會一直停在那裡等指令，導致網頁卡死、載入不出來。"
          },
          {
            title: "Mock 的網址比對錯誤",
            html: "<code>page.route(\"**/api/data\", ...)</code> 裡的 <code>**</code> 是萬用字元 (Glob pattern)，代表<strong>忽略前面所有網域層級</strong>。這比寫死完整網址 (Hardcode) 更有彈性，但也要小心別攔截到不相干的 API。"
          }
        ]
      },
      {
        type: "code",
        lang: "python",
        filename: "只 Log 不阻擋：記得放行",
        code:
`async def log_and_continue(route):
    print("攔截到請求:", route.request.url)
    await route.continue_()  # 放行！很重要！

await page.route("**/*", log_and_continue)`
      },

      { type: "heading", text: "💼 實戰情境：模擬金流當機 (Mock 500)", anchor: "scenario" },
      {
        type: "paragraph",
        html: "情境描述：你在測試購物網站的結帳頁。PM 規定：「如果金流伺服器大當機（回傳 HTTP 500），前端必須優雅地跳出『系統維護中，請稍後再試』的可愛狗狗圖片，<strong>絕對不可以白畫面或噴亂碼</strong>。」"
      },
      {
        type: "callout",
        variant: "warning",
        title: "沒有 Mocking 的痛點",
        html: "你要怎麼測？難道打電話跟後端說「欸，你把測試環境的金流伺服器關掉 5 分鐘好嗎？」——這顯然不切實際，還會影響其他正在測試的同事。"
      },
      {
        type: "callout",
        variant: "tip",
        title: "Mocking 的超能力",
        html: "只要在腳本裡加一行攔截規則，<strong>假裝金流 API 壞掉了</strong>，就能安心驗證錯誤畫面。"
      },
      {
        type: "code",
        lang: "python",
        filename: "模擬伺服器 500",
        code:
`# 攔截結帳 API，強制回傳 500 錯誤
await page.route("**/api/checkout", lambda route: route.fulfill(
    status=500,
    body="Internal Server Error"
))

# 點擊結帳按鈕，驗證「系統維護中」畫面有沒有出現
await page.locator("#checkout-btn").click()
await expect(page.locator(".dog-error-image")).to_be_visible()`
      },
      {
        type: "callout",
        variant: "tutor",
        title: "導師總結",
        html: "Mocking 的核心精神是「<strong>解耦 (Decoupling)</strong>」：讓「前端的 UI 測試」完全<strong>不用依賴</strong>「後端 API 的穩定度與資料狀態」。這在大型企業的測試架構中是非常關鍵的技術！"
      },

      { type: "heading", text: "本章作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "發送 API、阻擋資源",
        intro: "建立 <code>lesson8_network.py</code>，實際操作 API 的發送與攔截：",
        tasks: [
          "<strong>直接發送 API</strong>：用 <code>page.request.get()</code> 呼叫 <code>https://reqres.in/api/users/3</code>，印出回傳 JSON 中的 <code>email</code> 欄位。",
          "<strong>阻擋資源載入</strong>：攔截所有以 <code>.css</code> 結尾的請求並 <code>abort()</code>，前往 <a href=\"https://demoqa.com/\" target=\"_blank\" rel=\"noopener\">demoqa.com</a>，你會看到一個失去所有排版、只剩純文字的醜網頁。截圖證明你成功剝奪了它的 CSS！"
        ],
        hint: "若 reqres.in 回 401，記得加上 <code>headers={\"x-api-key\": \"reqres-free-v1\"}</code>。阻擋 CSS 的 glob 是 <code>\"**/*.css\"</code>。"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "兩個任務寫在同一支腳本：先打 API 拿 email，再攔截 CSS 後截圖。",
        code: {
          lang: "python",
          filename: "lesson8_network.py",
          code:
`import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()

        # --- 任務一：直接發送 API ---
        response = await page.request.get(
            "https://reqres.in/api/users/3",
            headers={"x-api-key": "reqres-free-v1"},  # reqres 新版需要金鑰
        )
        data = await response.json()
        print("使用者 email:", data["data"]["email"])

        # --- 任務二：阻擋所有 CSS ---
        await page.route("**/*.css", lambda route: route.abort())
        await page.goto("https://demoqa.com/")
        await page.screenshot(path="demoqa_no_css.png")
        print("已截圖：失去排版的 demoqa")

        await asyncio.sleep(2)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())`
        }
      },

      { type: "heading", text: "🌐 網路控制 API 速查表", anchor: "cheatsheet" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開網路控制速查表（route / request / glob）",
        intro: "攔截修改請求、直接打 API 時最常用到的 API 一覽。",
        groups: [
          {
            label: "① 攔截路由 page.route(pattern, handler)",
            items: [
              { name: 'page.route("**/*.png", handler)', desc: "<strong>攔截</strong>符合 glob 規則的請求" },
              { name: 'route.abort()', desc: "<strong>中斷</strong>請求（擋掉資源、加速）" },
              { name: 'route.continue_()', desc: "<strong>放行</strong>請求（原樣送出，常用於 log）" },
              { name: 'route.fulfill(status=, json=, body=)', desc: "<strong>直接回傳假資料 (Mock)</strong>，不發到伺服器" },
              { name: 'route.request.url', desc: "取得被攔截請求的<strong>網址</strong>" }
            ]
          },
          {
            label: "② API 測試 page.request",
            items: [
              { name: 'page.request.get(url)', desc: "送出 <strong>GET</strong> 請求" },
              { name: 'page.request.post(url, data={...})', desc: "送出 <strong>POST</strong>（自動轉 JSON）" },
              { name: 'response.status', desc: "HTTP <strong>狀態碼</strong>" },
              { name: 'response.json()', desc: "回應轉成 <strong>JSON</strong>" },
              { name: 'response.ok', desc: "狀態碼是否落在 <strong>2xx</strong>" }
            ]
          },
          {
            label: "③ Glob 比對技巧",
            items: [
              { name: '"**/api/data"', desc: "<code>**</code> 忽略前面所有網域層級，<strong>比寫死網址更有彈性</strong>" },
              { name: '"**/*.{png,jpg,css}"', desc: "用 <code>{}</code> 一次比對<strong>多種副檔名</strong>" }
            ]
          }
        ]
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "用 page.route 攔截請求後，若只是想印出網址 (log)，一定要記得做什麼？",
            options: [
              "呼叫 route.abort()",
              "呼叫 await route.continue_() 放行，否則網頁會卡死",
              "什麼都不用做",
              "重新整理頁面"
            ],
            answer: 1,
            explain: "攔截後若不處理，瀏覽器會一直等指令。只 log 不阻擋時，務必 await route.continue_() 放行請求。"
          },
          {
            q: "想假裝伺服器回傳一份自己捏造的假資料 (Mock)，用哪個方法？",
            options: [
              "route.abort()",
              "route.continue_()",
              "route.fulfill(...)",
              "route.reload()"
            ],
            answer: 2,
            explain: "route.fulfill() 直接由 Playwright 回傳你指定的 status / json / body，請求不會真的送到伺服器。"
          },
          {
            q: "要擋掉所有圖片以加速頁面載入，應該？",
            options: [
              "route.fulfill() 回傳空圖",
              "route.abort() 中斷這些請求",
              "route.continue_() 放行",
              "把網路斷線"
            ],
            answer: 1,
            explain: "對圖片網址規則用 route.abort() 直接中斷，瀏覽器就不會去下載它們，載入大幅加快。"
          },
          {
            q: "Playwright 內建、可取代 Python requests 套件做 API 測試的是？",
            options: [
              "page.goto",
              "page.request（APIRequestContext）",
              "page.evaluate",
              "page.screenshot"
            ],
            answer: 1,
            explain: "page.request / context.request 提供 get/post 等方法，能在同一腳本裡同時做 UI 與 API 測試。"
          },
          {
            q: "Mocking（竄改回應）的核心精神是什麼？",
            options: [
              "讓測試跑得更慢但更準",
              "解耦 (Decoupling)：讓前端 UI 測試不依賴後端 API 的穩定度與資料",
              "把後端伺服器真的關掉",
              "只測 API 不測 UI"
            ],
            answer: 1,
            explain: "Mocking 讓前端測試與後端解耦，不必受後端是否寫好、是否當機、資料狀態影響，是企業級測試架構的關鍵。"
          }
        ]
      }
    ]
  },

  {
    id: "ch09",
    number: 9,
    title: "測試框架整合（pytest、資料驅動、測試報告）",
    summary: "從「會寫腳本的工程師」蛻變成「測試架構師」：導入 pytest 與 fixture、用參數化做資料驅動測試、產出精美報表與 Trace 時光機。",
    blocks: [
      {
        type: "lead",
        text: "前面章節的程式碼總是包在 async def run() 裡，每次都要手動啟動瀏覽器、開 Context、最後記得關閉。一兩個檔案還好，但企業級專案有 500 個測試案例呢？這會是災難。業界標準解法就是導入測試框架——Python 世界無庸置疑的王者：pytest。"
      },

      { type: "heading", text: "為什麼要導入 pytest？", anchor: "why" },
      {
        type: "concepts",
        items: [
          {
            term: "自動發現與執行測試",
            html: "你不需要寫 <code>if __name__ == \"__main__\":</code>，只要檔名是 <code>test_*.py</code>，pytest 就會自動找出來全部跑一遍。"
          },
          {
            term: "強大的斷言 (Assertions)",
            html: "發生錯誤時，pytest 會提供非常詳細的報告，告訴你<strong>預期是什麼、實際是什麼</strong>。"
          },
          {
            term: "無敵的 Fixture 機制（pytest 的靈魂）",
            html: "它能自動幫你<strong>準備好測試環境</strong>（例如：自動給你一個開好的瀏覽器分頁），測試結束後<strong>自動清理</strong>。"
          }
        ]
      },

      { type: "heading", text: "革命性套件：pytest-playwright", anchor: "plugin" },
      {
        type: "paragraph",
        html: "官方為 Playwright 開發了專屬外掛，內建你需要的所有 Fixtures（<code>page</code>、<code>context</code>、<code>browser</code>）。先安裝："
      },
      {
        type: "code",
        lang: "bash",
        filename: "終端機：安裝套件",
        code: `pip install pytest pytest-playwright pytest-html`
      },
      {
        type: "callout",
        variant: "tutor",
        title: "導師的心態轉換：改用 Sync 同步寫法！",
        html: "前面為了讓你理解底層非同步運作，我們用 <code>async_playwright</code>（一堆 async / await）。但導入 pytest 後，<strong>業界強烈建議改用 Sync 同步寫法</strong>！因為有了框架的保護，同步寫法能讓測試碼乾淨得像散文，不用再寫滿滿的 await。"
      },
      {
        type: "compare",
        intro: "同一個登入測試，左邊是之前手動管理瀏覽器的寫法，右邊是 pytest + fixture——沒有 launch / close、沒有 async / await、沒有 asyncio.run：",
        left: {
          label: "😓 之前：手動管理（async）",
          lang: "python",
          code:
`import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page()
        await page.goto("https://www.saucedemo.com/")
        await page.locator("#user-name").fill("standard_user")
        await page.locator("#password").fill("secret_sauce")
        await page.locator("#login-button").click()
        await expect(page.locator(".title")).to_have_text("Products")
        await browser.close()

asyncio.run(run())`
        },
        right: {
          label: "✨ pytest：fixture 自動管理（sync）",
          lang: "python",
          code:
`# test_login.py（檔名一定要 test_ 開頭）
from playwright.sync_api import Page, expect

# 參數寫上 page，pytest-playwright 就自動「餵」一個開好的分頁給你
def test_successful_login(page: Page):
    page.goto("https://www.saucedemo.com/")
    page.locator("#user-name").fill("standard_user")
    page.locator("#password").fill("secret_sauce")
    page.locator("#login-button").click()
    expect(page.locator(".title")).to_have_text("Products")`
        }
      },
      {
        type: "paragraph",
        html: "執行測試只要在終端機輸入下面指令。加上 <code>--headed</code> 可以看到瀏覽器畫面，否則預設在背景無頭執行："
      },
      {
        type: "code",
        lang: "bash",
        filename: "終端機：執行測試",
        code: `pytest test_login.py --headed`
      },

      { type: "heading", text: "資料驅動測試 (Data-Driven Testing)", anchor: "ddt" },
      {
        type: "paragraph",
        html: "核心觀念：要測登入，你可能要測「正確帳密」「密碼錯誤」「帳號空白」等多種情況。你<strong>不應該</strong>寫三支重複的程式，而是寫「<strong>一套邏輯</strong>」，再把「<strong>多組資料</strong>」灌進去。用 <code>@pytest.mark.parametrize</code> 就能輕鬆達成："
      },
      {
        type: "code",
        lang: "python",
        filename: "test_login_ddt.py",
        code:
`import pytest
from playwright.sync_api import Page, expect

# 測試資料庫 (List of Tuples)
# 格式: ("帳號", "密碼", "預期出現的錯誤訊息")
login_test_data = [
    ("locked_out_user", "secret_sauce", "Sorry, this user has been locked out."),
    ("standard_user", "wrong_password", "Username and password do not match"),
    ("", "secret_sauce", "Username is required"),
]

# 把資料參數化注入測試函式
@pytest.mark.parametrize("username, password, expected_error", login_test_data)
def test_login_errors(page: Page, username, password, expected_error):
    page.goto("https://www.saucedemo.com/")

    # username / password 不是空白才填入
    if username:
        page.locator("#user-name").fill(username)
    if password:
        page.locator("#password").fill(password)
    page.locator("#login-button").click()

    # 驗證錯誤訊息是否符合預期
    error_element = page.locator("[data-test='error']")
    expect(error_element).to_contain_text(expected_error)`
      },
      {
        type: "callout",
        variant: "tip",
        title: "一份程式，三個測試案例",
        html: "執行這支腳本時，pytest 會自動把它當作 <strong>3 個獨立的測試案例</strong>來跑（每組資料一個）！這就是資料驅動測試的威力。"
      },

      { type: "heading", text: "生成測試報告 (Test Reports)", anchor: "reports" },
      {
        type: "paragraph",
        html: "向老闆或 PM 報告時，你不可能給他們看終端機的黑底白字。我們需要產出精美的報表。"
      },
      {
        type: "paragraph",
        html: "<strong>方法 A：HTML 報表（pytest-html）</strong>——執行時加上 <code>--html</code>，會產生一份有通過率、錯誤日誌的清晰表格："
      },
      {
        type: "code",
        lang: "bash",
        filename: "終端機：產 HTML 報表",
        code: `pytest test_login_ddt.py --html=report.html --self-contained-html`
      },
      {
        type: "paragraph",
        html: "<strong>方法 B：Playwright Trace Viewer（終極武器）</strong>——測試失敗時，光看報表不知道當下畫面長怎樣。Trace 可以錄下整個過程的 DOM 變化、網路請求與截圖，簡直是時光機："
      },
      {
        type: "code",
        lang: "bash",
        filename: "終端機：錄製並開啟 Trace",
        code:
`# 跑測試時開啟 tracing，結束後會產生 trace.zip
pytest test_login_ddt.py --tracing on

# 打開「時光機」回放整個測試過程
playwright show-trace trace.zip`
      },

      { type: "heading", text: "本章作業 (Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "用 pytest + DDT 測維基百科搜尋",
        intro: "建立 <code>test_search.py</code>，使用 <strong>Sync API + pytest</strong> 完成實戰挑戰：",
        tasks: [
          "<strong>目標網站</strong>：前往 <a href=\"https://www.wikipedia.org/\" target=\"_blank\" rel=\"noopener\">維基百科首頁</a>。",
          "<strong>資料驅動 (DDT)</strong>：用 <code>@pytest.mark.parametrize</code> 準備三組關鍵字（例如 <code>Python</code>、<code>Playwright</code>、<code>Automation</code>）。",
          "<strong>測試邏輯</strong>：接收 <code>page</code> 與參數化的 <code>keyword</code> → 把關鍵字輸入搜尋框 → 送出搜尋 → 斷言：跳轉後的主標題 <code>h1</code> 必須<strong>包含</strong>你搜尋的關鍵字。",
          "<strong>產出報表</strong>：用命令列執行測試，並產出一份 <code>wiki_report.html</code> 測試報告。"
        ],
        hint: "維基百科首頁搜尋框是 <code>#searchInput</code>，填完用 <code>.press(\"Enter\")</code> 送出最省事。文章主標題是 <code>h1#firstHeading</code>，用 <code>to_contain_text</code> 驗證。"
      },
      {
        type: "solution",
        title: "參考解答（卡住再看）",
        intro: "一套邏輯、三組關鍵字，pytest 會跑成三個案例。執行指令在程式碼下方。",
        code: {
          lang: "python",
          filename: "test_search.py",
          code:
`import pytest
from playwright.sync_api import Page, expect

# 三組搜尋關鍵字
search_keywords = ["Python", "Playwright", "Automation"]

@pytest.mark.parametrize("keyword", search_keywords)
def test_wikipedia_search(page: Page, keyword):
    page.goto("https://www.wikipedia.org/")

    # 輸入關鍵字並送出搜尋
    page.locator("#searchInput").fill(keyword)
    page.locator("#searchInput").press("Enter")

    # 驗證跳轉後的主標題 h1 包含關鍵字
    expect(page.locator("h1#firstHeading")).to_contain_text(keyword)`
        },
        note: "執行並產出報表：<br><code>pytest test_search.py --html=wiki_report.html --self-contained-html --headed</code>"
      },

      { type: "heading", text: "⚙️ pytest + Playwright 速查表", anchor: "cheatsheet" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開 pytest 速查表（規則 / fixtures / 命令列）",
        intro: "導入 pytest 後最常用到的規則、fixture 與命令列參數。",
        groups: [
          {
            label: "① pytest 基本規則",
            items: [
              { name: 'test_*.py / def test_*()', desc: "檔名與函式以 <code>test_</code> 開頭，會被<strong>自動發現執行</strong>" },
              { name: 'def test_x(page):', desc: "參數寫 fixture 名稱，pytest 自動注入（這裡是開好的分頁）" },
              { name: '@pytest.mark.parametrize("a,b", data)', desc: "<strong>資料驅動</strong>：一組資料跑成一個獨立案例" },
              { name: 'assert / expect(...)', desc: "斷言；失敗時 pytest 給出詳細對比" }
            ]
          },
          {
            label: "② pytest-playwright fixtures",
            items: [
              { name: 'page', desc: "<strong>自動開好的分頁</strong>（最常用）" },
              { name: 'context', desc: "隔離的瀏覽器 <strong>Context</strong>" },
              { name: 'browser', desc: "<strong>瀏覽器實體</strong>" }
            ]
          },
          {
            label: "③ 常用命令列 (CLI)",
            items: [
              { name: 'pytest', desc: "跑當前資料夾所有 <code>test_*.py</code>" },
              { name: 'pytest test_x.py', desc: "只跑<strong>指定檔案</strong>" },
              { name: '--headed', desc: "<strong>顯示瀏覽器</strong>畫面（預設無頭）" },
              { name: '--browser firefox', desc: "換瀏覽器（chromium / firefox / webkit）" },
              { name: '-k "login"', desc: "只跑<strong>名稱含 login</strong> 的測試" },
              { name: '--html=report.html --self-contained-html', desc: "產出 <strong>HTML 報表</strong>" },
              { name: '--tracing on', desc: "錄製 <strong>trace.zip</strong>（時光機）" },
              { name: 'playwright show-trace trace.zip', desc: "<strong>打開 Trace Viewer</strong> 回放" }
            ]
          }
        ]
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "pytest 會自動發現並執行哪些測試？",
            options: [
              "任何 .py 檔",
              "檔名 test_*.py、函式 def test_*() 的測試",
              "只有 main.py",
              "需要手動列出每個檔案"
            ],
            answer: 1,
            explain: "pytest 依命名慣例自動收集：檔名 test_*.py、函式 test_*()，不必再寫 if __name__ == '__main__'。"
          },
          {
            q: "在測試函式參數寫上 page（如 def test_x(page):）會發生什麼？",
            options: [
              "報錯，因為 page 沒定義",
              "pytest-playwright 會自動注入一個開好的分頁 (fixture)",
              "需要自己 launch browser",
              "會開啟三個瀏覽器"
            ],
            answer: 1,
            explain: "page 是 pytest-playwright 提供的 fixture，框架自動幫你開好分頁、測試結束自動清理。"
          },
          {
            q: "導入 pytest 後，業界建議改用哪種寫法？",
            options: [
              "繼續用 async / await",
              "改用 Sync 同步寫法，程式碼更乾淨（不用再寫 await）",
              "兩種混用",
              "改用 JavaScript"
            ],
            answer: 1,
            explain: "有框架保護後，Sync 寫法讓測試碼像散文一樣乾淨，是 pytest-playwright 的業界慣例。"
          },
          {
            q: "想用『一套邏輯』測『多組資料』，該用什麼？",
            options: [
              "複製貼上寫很多支函式",
              "@pytest.mark.parametrize",
              "for 迴圈包整個瀏覽器",
              "page.parametrize()"
            ],
            answer: 1,
            explain: "@pytest.mark.parametrize 把多組資料注入同一個測試函式，pytest 會展開成多個獨立案例。"
          },
          {
            q: "測試失敗了，想回放「當下畫面、DOM 變化、網路請求」，用哪個工具？",
            options: [
              "HTML 報表就夠了",
              "Playwright Trace Viewer（--tracing on 後 playwright show-trace）",
              "print 大法",
              "重跑十次"
            ],
            answer: 1,
            explain: "Trace Viewer 像時光機，能回放整個測試過程的畫面、DOM、網路與截圖，最適合排查失敗原因。"
          }
        ]
      }
    ]
  },

  {
    id: "ch10",
    number: 10,
    title: "CI/CD 持續整合（GitHub Actions 自動化執行）",
    summary: "核心修練的最後一站：把測試交給雲端。有人 push 程式碼或每天排程，雲端伺服器就自動開機、跑測試、產報告——你的最忠實守門員。",
    blocks: [
      {
        type: "lead",
        text: "🏆 恭喜來到核心修練地圖的最後一站！前面的測試都是在「你自己的電腦」上手動執行。但企業環境裡，工程師半夜推了新程式碼，總不能叫你起床跑測試吧？CI/CD 的精神就是讓測試「全自動化」——只要有人 push 到 GitHub，或設定每天早上 8 點，雲端伺服器就自動幫你開機、跑測試、產出報告。本章用業界最普及且免費的 GitHub Actions 達成。"
      },

      { type: "heading", text: "什麼是 GitHub Actions？", anchor: "what" },
      {
        type: "paragraph",
        html: "簡單來說，GitHub Actions 會<strong>借你一台免費的雲端電腦</strong>（通常是 Linux 虛擬機）。你寫一張「任務清單」（YAML 檔），告訴這台電腦該做什麼："
      },
      {
        type: "concepts",
        items: [
          { term: "1. 下載我的程式碼", html: "把 GitHub 上的專案 checkout 到雲端電腦。" },
          { term: "2. 安裝環境", html: "裝好 Python 與 Playwright（含瀏覽器）。" },
          { term: "3. 執行測試", html: "幫我輸入 <code>pytest</code> 指令跑測試。" },
          { term: "4. 保存報表", html: "把測試產生的 HTML 報表存下來（Artifact）給我看。" }
        ]
      },

      { type: "heading", text: "準備工作：依賴清單 requirements.txt", anchor: "requirements" },
      {
        type: "paragraph",
        html: "雲端電腦是一張白紙，不知道你的專案需要什麼套件。因此要在專案根目錄準備一個 <code>requirements.txt</code>，寫明版本："
      },
      {
        type: "code",
        lang: "text",
        filename: "requirements.txt",
        code:
`pytest==8.0.0
playwright==1.41.0
pytest-playwright==0.4.3
pytest-html==4.1.1`
      },

      { type: "heading", text: "建立 Workflow 設定檔 (YAML)", anchor: "workflow" },
      {
        type: "paragraph",
        html: "在專案根目錄建立特定的資料夾結構 <code>.github/workflows/</code>，並在裡面新增 <code>playwright.yml</code>。整個專案結構長這樣："
      },
      {
        type: "code",
        lang: "text",
        filename: "專案結構",
        code:
`你的專案資料夾/
├── .github/
│   └── workflows/
│       └── playwright.yml   <-- 告訴 GitHub 要做什麼的清單
├── tests/
│   └── test_login.py        <-- 你的測試腳本
└── requirements.txt         <-- 套件清單`
      },
      {
        type: "paragraph",
        html: "<code>playwright.yml</code> 完整範例（每一步都加了註解）："
      },
      {
        type: "code",
        lang: "yaml",
        filename: ".github/workflows/playwright.yml",
        code:
`name: Playwright Tests

# 觸發條件：什麼時候要跑這份清單？
on:
  push:
    branches: [ main, master ]      # 有人 push 到 main 分支時
  pull_request:
    branches: [ main, master ]      # 有 PR 要合併到 main 時
  schedule:
    - cron: '0 0 * * 1-5'           # 排程：週一到週五 UTC 0 點（台灣早上 8 點）

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest          # 使用最新版的 Ubuntu Linux 虛擬機
    steps:
      - name: 1. 下載程式碼 (Checkout)
        uses: actions/checkout@v4

      - name: 2. 安裝 Python 環境
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'    # 指定 Python 版本

      - name: 3. 安裝 Python 套件
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt

      - name: 4. 安裝 Playwright 瀏覽器與系統依賴
        run: playwright install --with-deps

      - name: 5. 執行 pytest 並產生 HTML 報表
        run: pytest --html=report.html --self-contained-html

      - name: 6. 上傳測試報告 (Artifact)
        if: always()                # 即使測試失敗，也要上傳報告，才能看哪裡出錯
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: report.html
          retention-days: 7`
      },

      { type: "heading", text: "雲端執行的三大鐵則（避坑指南）", anchor: "pitfalls" },
      {
        type: "pitfalls",
        items: [
          {
            title: "無頭模式 (Headless) 是強制的",
            html: "雲端 Linux 虛擬機<strong>沒有螢幕</strong>！如果你程式碼裡寫死 <code>headless=False</code>，在 GitHub Actions 執行絕對會崩潰。導入 pytest-playwright 後預設就是 Headless，所以<strong>保持預設、不要加 <code>--headed</code></strong>。"
          },
          {
            title: "永遠用相對路徑",
            html: "如果你測試「檔案上傳/下載」，<strong>不要寫死</strong> <code>C:\\Users\\Name\\Desktop\\test.png</code>——雲端是 Linux，沒有 C 槽。請永遠用相對路徑，例如 <code>./test_data/test.png</code>。"
          },
          {
            title: "機密資料管理 (Secrets)",
            html: "如果測試需要真實帳密，<strong>絕對不可以</strong>把密碼明碼寫在 <code>.py</code> 檔推上 GitHub。請存到 <strong>Settings → Secrets and variables → Actions</strong>，再用 <code>os.getenv(\"MY_PASSWORD\")</code> 讀取。"
          }
        ]
      },

      { type: "heading", text: "🎓 最終結業任務 (Final Assignment)", anchor: "assignment" },
      {
        type: "assignment",
        title: "把測試送上雲端，讓它自動跑起來",
        intro: "這是你作為 Playwright 自動化工程師的最後一哩路：",
        tasks: [
          "把第 9 章寫好的 <code>test_search.py</code>（維基百科搜尋測試）與 <code>requirements.txt</code> 準備好。",
          "建立 <code>.github/workflows/playwright.yml</code>，貼上上面的 YAML 程式碼。",
          "將整個專案 <code>git commit</code> 並 <code>git push</code> 到你的 GitHub 儲存庫。",
          "打開 GitHub 專案頁面，點上方的 <strong>Actions</strong> 標籤頁，你會看到一個旋轉的黃色圓圈——點進去觀察雲端電腦一步步執行你的測試。",
          "等它變成 ✅ 綠色打勾，在頁面下方找到 <strong>Artifacts</strong>，下載你的 <code>report.html</code>！"
        ],
        hint: "推上去之前，先確認資料夾結構正確（<code>.github/workflows/playwright.yml</code> 路徑一個字都不能錯）。GitHub Actions 偵測到這個檔案就會自動啟動。"
      },
      {
        type: "solution",
        title: "推送指令（參考）",
        intro: "確認三個檔案（測試、requirements.txt、playwright.yml）都就位後，在專案根目錄執行：",
        code: {
          lang: "bash",
          filename: "終端機：推上 GitHub",
          code:
`# 第一次推送（假設已 git init 並設好 remote）
git add .
git commit -m "Add Playwright CI workflow"
git push origin main

# 之後到 GitHub 專案頁 -> Actions 分頁，觀察雲端執行
# 跑完在頁面下方 Artifacts 區下載 report.html`
        },
        note: "若是全新 repo，記得先 <code>git init</code>、在 GitHub 建好儲存庫，再 <code>git remote add origin &lt;你的repo網址&gt;</code>。"
      },

      { type: "heading", text: "⚙️ GitHub Actions 速查表", anchor: "cheatsheet" },
      {
        type: "reference",
        collapsible: true,
        summary: "📖 點此展開 GitHub Actions / CI 速查表",
        intro: "撰寫 <code>playwright.yml</code> 時最常用到的設定一覽。",
        groups: [
          {
            label: "① 觸發條件 on:",
            items: [
              { name: 'on: push:', desc: "有人 <strong>push</strong> 程式碼時觸發" },
              { name: 'on: pull_request:', desc: "有 <strong>PR</strong> 要合併時觸發" },
              { name: 'on: schedule: cron:', desc: "<strong>排程</strong>定時觸發（用 cron 語法，時間為 UTC）" },
              { name: 'workflow_dispatch:', desc: "允許在 Actions 頁面<strong>手動按鈕</strong>觸發" }
            ]
          },
          {
            label: "② 工作與步驟 jobs / steps",
            items: [
              { name: 'runs-on: ubuntu-latest', desc: "指定<strong>虛擬機作業系統</strong>（Linux 最便宜常用）" },
              { name: 'uses: actions/checkout@v4', desc: "<strong>下載你的程式碼</strong>到虛擬機" },
              { name: 'uses: actions/setup-python@v5', desc: "<strong>安裝 Python</strong> 環境" },
              { name: 'run: <命令>', desc: "在虛擬機<strong>執行 shell 指令</strong>（多行用 <code>run: |</code>）" },
              { name: 'if: always()', desc: "<strong>即使前面失敗</strong>也要執行這步（常用於上傳報告）" }
            ]
          },
          {
            label: "③ Playwright / 報表相關",
            items: [
              { name: 'playwright install --with-deps', desc: "安裝瀏覽器<strong>與 Linux 系統依賴</strong>（雲端必加 --with-deps）" },
              { name: 'pytest --html=report.html', desc: "跑測試並<strong>產 HTML 報表</strong>" },
              { name: 'actions/upload-artifact@v4', desc: "把報表存成 <strong>Artifact</strong> 供下載" }
            ]
          }
        ]
      },

      { type: "heading", text: "🎉 結語", anchor: "outro" },
      {
        type: "callout",
        variant: "tutor",
        title: "你已經走完整張地圖",
        html: "從第 1 章的基礎點擊，到第 6 章的 POM 架構，再到第 10 章的雲端 CI/CD 整合——你已經走完現代軟體測試工程師最核心的技術棧。自動化測試的價值在於「<strong>建立團隊對程式碼的信心</strong>」。有了 GitHub Actions，未來只要程式碼一有變動，雲端就會成為你最忠實的守門員。<br><br>恭喜你順利完成所有 Playwright 核心課程，你已具備挑戰企業級自動化測試專案的硬實力！祝你在 QA 與自動化測試的道路上武運昌隆。🚀"
      },

      { type: "heading", text: "隨堂測驗", anchor: "quiz" },
      {
        type: "quiz",
        questions: [
          {
            q: "CI/CD（持續整合）的核心精神是？",
            options: [
              "讓工程師手動跑測試跑得更快",
              "讓測試全自動化：push 程式碼或排程時，雲端自動跑測試",
              "把所有測試刪掉",
              "只在本機執行測試"
            ],
            answer: 1,
            explain: "CI/CD 讓測試自動化——程式碼一有變動（push / PR）或到了排程時間，雲端就自動開機、跑測試、產報告。"
          },
          {
            q: "雲端 Linux 虛擬機沒有螢幕，所以執行測試時必須？",
            options: [
              "外接一台螢幕",
              "用無頭模式 (headless)，不要加 --headed",
              "改用 Windows 虛擬機",
              "關掉所有測試"
            ],
            answer: 1,
            explain: "雲端沒有顯示器，寫死 headless=False 會崩潰。pytest-playwright 預設就是 headless，保持預設即可。"
          },
          {
            q: "測試需要真實帳號密碼時，正確的做法是？",
            options: [
              "直接把密碼寫在 .py 檔推上 GitHub",
              "存到 GitHub Secrets，再用 os.getenv() 讀取",
              "寫在 README 裡",
              "用註解藏起來"
            ],
            answer: 1,
            explain: "機密絕不可明碼進版控。存到 Settings → Secrets，程式用 os.getenv(\"MY_PASSWORD\") 讀取才安全。"
          },
          {
            q: "GitHub Actions 的 workflow YAML 檔要放在哪個資料夾？",
            options: [
              "專案根目錄",
              ".github/workflows/",
              "tests/",
              "actions/"
            ],
            answer: 1,
            explain: "必須放在 .github/workflows/ 底下（路徑一字不能錯），GitHub 偵測到就會自動啟用該 workflow。"
          },
          {
            q: "上傳報告那一步為什麼要加 if: always()？",
            options: [
              "讓它跑得更快",
              "即使測試失敗，也要上傳報表，我們才能看哪裡出錯",
              "避免上傳成功的報告",
              "這是必填語法，沒有意義"
            ],
            answer: 1,
            explain: "預設某步驟失敗後，後續步驟會被跳過。加 if: always() 確保不論成敗都上傳報告，方便事後排查失敗原因。"
          }
        ]
      }
    ]
  }
];
