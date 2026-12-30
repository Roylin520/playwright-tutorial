/* =====================================================================
 * app.js — 教學系統的渲染與互動邏輯
 * ---------------------------------------------------------------------
 * 讀取 content.js 的 CHAPTERS，建立側欄章節清單、渲染內容區塊、
 * 處理：程式碼複製、隨堂測驗批改、學習進度記憶、章節內目錄、主題切換。
 * 不依賴任何外部框架。
 * ===================================================================== */

(function () {
  "use strict";

  const STORE_KEY = "pw-tutorial-progress";
  const THEME_KEY = "pw-tutorial-theme";

  // ---- 進度（localStorage）-----------------------------------------
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
  }
  let progress = loadProgress();

  // ---- 小工具 -------------------------------------------------------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (k === "class") node.className = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else if (k.startsWith("on") && typeof attrs[k] === "function") {
          node.addEventListener(k.slice(2), attrs[k]);
        } else node.setAttribute(k, attrs[k]);
      }
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  // ---- 區塊渲染器 ---------------------------------------------------
  const renderers = {
    lead: function (b) {
      return el("p", { class: "lead" }, [b.text]);
    },

    heading: function (b) {
      return el("h2", { class: "section-heading", id: b.anchor || "" }, [b.text]);
    },

    paragraph: function (b) {
      return el("p", { class: "para", html: b.html });
    },

    concepts: function (b) {
      const list = el("div", { class: "concept-grid" });
      b.items.forEach(function (it) {
        list.appendChild(el("div", { class: "concept-card" }, [
          el("h3", { class: "concept-term" }, [it.term]),
          el("div", { class: "concept-body", html: it.html })
        ]));
      });
      return list;
    },

    callout: function (b) {
      const icons = { tip: "💡", note: "📌", warning: "⚠️", tutor: "🎓" };
      return el("div", { class: "callout callout-" + (b.variant || "note") }, [
        el("div", { class: "callout-head" }, [
          el("span", { class: "callout-icon" }, [icons[b.variant] || "📌"]),
          el("span", { class: "callout-title" }, [b.title || ""])
        ]),
        el("div", { class: "callout-body", html: b.html })
      ]);
    },

    code: function (b) {
      const codeHtml = (window.highlightCode || function (c) { return c; })(b.code, b.lang);
      const pre = el("pre", { class: "code-pre" }, []);
      pre.appendChild(el("code", { class: "code-block lang-" + b.lang, html: codeHtml }));

      const copyBtn = el("button", {
        class: "copy-btn",
        type: "button",
        onclick: function () {
          const done = function () {
            copyBtn.textContent = "已複製 ✓";
            copyBtn.classList.add("copied");
            setTimeout(function () {
              copyBtn.textContent = "複製";
              copyBtn.classList.remove("copied");
            }, 1500);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(b.code).then(done, fallback);
          } else { fallback(); }
          function fallback() {
            const ta = document.createElement("textarea");
            ta.value = b.code;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); } catch (e) {}
            document.body.removeChild(ta);
            done();
          }
        }
      }, ["複製"]);

      return el("div", { class: "code-wrap" }, [
        el("div", { class: "code-bar" }, [
          el("span", { class: "code-filename" }, [b.filename || b.lang]),
          copyBtn
        ]),
        pre
      ]);
    },

    image: function (b) {
      const attrs = { src: b.src, alt: b.alt || "" };
      if (b.width) attrs.width = b.width;
      if (b.height) attrs.height = b.height;
      return el("figure", { class: "figure" }, [
        el("img", attrs),
        b.caption ? el("figcaption", { class: "figure-caption", html: b.caption }) : null
      ]);
    },

    compare: function (b) {
      const wrap = el("div", { class: "compare" });
      if (b.intro) wrap.appendChild(el("p", { class: "para", html: b.intro }));
      const cols = el("div", { class: "compare-cols" }, [
        el("div", { class: "compare-col" }, [
          renderers.code({ lang: b.left.lang, filename: b.left.label, code: b.left.code })
        ]),
        el("div", { class: "compare-col" }, [
          renderers.code({ lang: b.right.lang, filename: b.right.label, code: b.right.code })
        ])
      ]);
      wrap.appendChild(cols);
      return wrap;
    },

    reference: function (b) {
      const hl = window.highlightCode || function (c) { return c; };
      const wrap = el("div", { class: "reference" });
      if (b.intro && !b.collapsible) wrap.appendChild(el("p", { class: "para", html: b.intro }));
      (b.groups || []).forEach(function (g) {
        const card = el("div", { class: "ref-group" });
        card.appendChild(el("div", { class: "ref-group-head" }, [
          el("span", { class: "ref-group-label" }, [g.label]),
          g.note ? el("span", { class: "ref-group-note" }, [g.note]) : null
        ]));
        const tbl = el("div", { class: "ref-table" });
        (g.items || []).forEach(function (it) {
          const sig = el("code", { class: "ref-sig" });
          sig.innerHTML = hl(it.name, it.lang || "python");
          const dwrap = el("div", { class: "ref-desc-wrap" }, [
            el("div", { class: "ref-desc", html: it.desc })
          ]);
          if (it.ex) {
            const ex = el("code", { class: "ref-ex" });
            ex.innerHTML = hl(it.ex, "python");
            dwrap.appendChild(ex);
          }
          tbl.appendChild(el("div", { class: "ref-row" }, [sig, dwrap]));
        });
        card.appendChild(tbl);
        wrap.appendChild(card);
      });

      if (b.collapsible) {
        const details = el("details", { class: "solution" });
        details.appendChild(el("summary", { class: "solution-summary" }, [
          b.summary || "展開速查表"
        ]));
        const body = el("div", { class: "solution-body" });
        if (b.intro) body.appendChild(el("p", { class: "para", html: b.intro }));
        body.appendChild(wrap);
        details.appendChild(body);
        return details;
      }
      return wrap;
    },

    assignment: function (b) {
      const wrap = el("div", { class: "assignment" }, [
        el("div", { class: "assignment-head" }, [
          el("span", { class: "assignment-icon" }, ["📝"]),
          el("span", { class: "assignment-title" }, [b.title || "小作業"])
        ])
      ]);
      if (b.intro) wrap.appendChild(el("div", { class: "assignment-intro", html: b.intro }));
      if (b.tasks && b.tasks.length) {
        const ol = el("ol", { class: "assignment-tasks" });
        b.tasks.forEach(function (t) { ol.appendChild(el("li", { html: t })); });
        wrap.appendChild(ol);
      }
      if (b.hint) wrap.appendChild(el("div", { class: "assignment-hint", html: "💡 " + b.hint }));
      return wrap;
    },

    solution: function (b) {
      const details = el("details", { class: "solution" });
      details.appendChild(el("summary", { class: "solution-summary" }, [
        b.title || "參考解答（點此展開）"
      ]));
      const body = el("div", { class: "solution-body" });
      if (b.intro) body.appendChild(el("p", { class: "para", html: b.intro }));
      if (b.code) body.appendChild(renderers.code(b.code));
      if (b.codes) b.codes.forEach(function (c) { body.appendChild(renderers.code(c)); });
      if (b.note) body.appendChild(el("div", { class: "callout callout-note" }, [
        el("div", { class: "callout-body", html: b.note })
      ]));
      details.appendChild(body);
      return details;
    },

    pitfalls: function (b) {
      const wrap = el("div", { class: "pitfall-list" });
      b.items.forEach(function (it, i) {
        wrap.appendChild(el("div", { class: "pitfall-item" }, [
          el("div", { class: "pitfall-num" }, [String(i + 1)]),
          el("div", { class: "pitfall-content" }, [
            el("h4", { class: "pitfall-title" }, [it.title]),
            el("div", { class: "pitfall-body", html: it.html })
          ])
        ]));
      });
      return wrap;
    },

    quiz: function (b) {
      const wrap = el("div", { class: "quiz" });
      const state = b.questions.map(function () { return { picked: null, done: false }; });

      b.questions.forEach(function (q, qi) {
        const card = el("div", { class: "quiz-card" });
        card.appendChild(el("div", { class: "quiz-q" }, [
          el("span", { class: "quiz-q-num" }, ["Q" + (qi + 1)]),
          el("span", {}, [q.q])
        ]));

        const opts = el("div", { class: "quiz-opts" });
        const explain = el("div", { class: "quiz-explain", style: "display:none" });

        q.options.forEach(function (opt, oi) {
          const btn = el("button", {
            class: "quiz-opt",
            type: "button",
            onclick: function () {
              if (state[qi].done) return;
              state[qi].picked = oi;
              state[qi].done = true;
              const correct = oi === q.answer;
              btn.classList.add(correct ? "correct" : "wrong");
              if (!correct) {
                // 同時標出正確答案
                opts.children[q.answer].classList.add("correct");
              }
              Array.prototype.forEach.call(opts.children, function (c) {
                c.disabled = true;
              });
              explain.innerHTML =
                '<strong>' + (correct ? "答對了！" : "再想想～") + "</strong> " + q.explain;
              explain.className = "quiz-explain " + (correct ? "ok" : "no");
              explain.style.display = "block";
            }
          }, [
            el("span", { class: "quiz-opt-key" }, [String.fromCharCode(65 + oi)]),
            el("span", {}, [opt])
          ]);
          opts.appendChild(btn);
        });

        card.appendChild(opts);
        card.appendChild(explain);
        wrap.appendChild(card);
      });
      return wrap;
    }
  };

  // ---- 章節渲染 -----------------------------------------------------
  const main = document.getElementById("content");
  const chapList = document.getElementById("chapter-list");

  function animateMain() {
    main.classList.remove("view-fade");
    void main.offsetWidth; // 強制 reflow，讓動畫重新觸發
    main.classList.add("view-fade");
  }
  function finishView() {
    main.scrollTop = 0;
    window.scrollTo(0, 0);
    animateMain();
  }
  function navBtn(dir, dirLabel, name, targetId) {
    return el("button", {
      class: "navbtn " + dir, type: "button",
      onclick: function () { selectChapter(targetId); }
    }, [
      el("span", { class: "navbtn-dir" }, [dirLabel]),
      el("span", { class: "navbtn-name" }, [name])
    ]);
  }
  function computeStats() {
    let quiz = 0, assignments = 0;
    CHAPTERS.forEach(function (ch) {
      ch.blocks.forEach(function (b) {
        if (b.type === "quiz" && b.questions) quiz += b.questions.length;
        if (b.type === "assignment") assignments += 1;
      });
    });
    return { chapters: CHAPTERS.length, quiz: quiz, assignments: assignments };
  }

  function renderChapter(ch) {
    main.innerHTML = "";

    // 章節標頭
    const header = el("header", { class: "chapter-header" }, [
      el("div", { class: "chapter-eyebrow" }, ["第 " + ch.number + " 章"]),
      el("h1", { class: "chapter-title" }, [ch.title]),
      el("p", { class: "chapter-summary" }, [ch.summary || ""])
    ]);
    main.appendChild(header);

    // 內容區塊
    ch.blocks.forEach(function (b) {
      const r = renderers[b.type];
      if (r) main.appendChild(r(b));
    });

    // 完成按鈕
    const done = !!progress[ch.id];
    const completeBtn = el("button", {
      class: "complete-btn" + (done ? " is-done" : ""),
      type: "button",
      onclick: function () {
        progress[ch.id] = !progress[ch.id];
        saveProgress(progress);
        renderSidebar();
        setupScrollSpy(); // 側欄重建後重新掛載捲動高亮
        completeBtn.className = "complete-btn" + (progress[ch.id] ? " is-done" : "");
        completeBtn.textContent = progress[ch.id] ? "✓ 已完成本章" : "標記本章為已完成";
      }
    }, [done ? "✓ 已完成本章" : "標記本章為已完成"]);

    // 上一章 / 下一章（章節邊界接到首頁 / 課程總結）
    const idx = CHAPTERS.findIndex(function (c) { return c.id === ch.id; });
    const nav = el("div", { class: "chapter-nav" });
    if (idx > 0) {
      const prev = CHAPTERS[idx - 1];
      nav.appendChild(navBtn("prev", "← 上一章", "第 " + prev.number + " 章 " + prev.title, prev.id));
    } else {
      nav.appendChild(navBtn("prev", "← 回首頁", "課程介紹與地圖", "home"));
    }
    if (idx < CHAPTERS.length - 1) {
      const next = CHAPTERS[idx + 1];
      nav.appendChild(navBtn("next", "下一章 →", "第 " + next.number + " 章 " + next.title, next.id));
    } else {
      nav.appendChild(navBtn("next", "課程總結 →", "恭喜完課！回顧學習成果", "summary"));
    }

    main.appendChild(el("div", { class: "chapter-footer" }, [completeBtn]));
    main.appendChild(nav);
    finishView();
  }

  // ---- 首頁 ---------------------------------------------------------
  function renderHome() {
    main.innerHTML = "";
    const stats = computeStats();

    const completedCount = CHAPTERS.filter(function (c) { return progress[c.id]; }).length;
    const firstIncomplete = CHAPTERS.find(function (c) { return !progress[c.id]; });
    let resume = el("span", {});
    if (completedCount > 0) {
      resume = firstIncomplete
        ? el("button", { class: "btn btn-ghost", type: "button", onclick: function () { selectChapter(firstIncomplete.id); } }, ["繼續：第 " + firstIncomplete.number + " 章 →"])
        : el("button", { class: "btn btn-ghost", type: "button", onclick: function () { selectChapter("summary"); } }, ["看課程總結 →"]);
    }

    main.appendChild(el("section", { class: "home-hero" }, [
      el("div", { class: "home-eyebrow" }, ["🎭 互動式教學 · 完全離線"]),
      el("h1", { class: "home-title" }, ["Python Playwright", el("br", {}), "從入門到企業級自動化"]),
      el("p", { class: "home-subtitle" }, ["十章循序漸進——從第一支 Hello World 腳本，一路到 POM 架構、網路攔截與雲端 CI/CD。專為「會 Python、想學瀏覽器自動化」的你打造。"]),
      el("div", { class: "home-actions" }, [
        el("button", { class: "btn btn-primary", type: "button", onclick: function () { selectChapter(CHAPTERS[0].id); } }, ["開始學習 →"]),
        resume
      ])
    ]));

    function stat(num, label) {
      return el("div", { class: "stat" }, [
        el("div", { class: "stat-num" }, [String(num)]),
        el("div", { class: "stat-label" }, [label])
      ]);
    }
    main.appendChild(el("div", { class: "stats" }, [
      stat(stats.chapters, "章課程"),
      stat(stats.quiz, "道隨堂測驗"),
      stat(stats.assignments, "個實作練習")
    ]));

    main.appendChild(el("h2", { class: "home-section-title" }, ["📚 課程地圖"]));
    const grid = el("div", { class: "home-grid" });
    CHAPTERS.forEach(function (ch) {
      const done = !!progress[ch.id];
      grid.appendChild(el("button", {
        class: "home-card" + (done ? " done" : ""), type: "button",
        onclick: function () { selectChapter(ch.id); }
      }, [
        el("div", { class: "home-card-num" }, [done ? "✓" : String(ch.number)]),
        el("div", { class: "home-card-body" }, [
          el("div", { class: "home-card-title" }, [ch.title]),
          el("div", { class: "home-card-summary" }, [ch.summary || ""])
        ])
      ]));
    });
    main.appendChild(grid);
    finishView();
  }

  // ---- 課程總結 -----------------------------------------------------
  function renderSummary() {
    main.innerHTML = "";
    const total = CHAPTERS.length;
    const completed = CHAPTERS.filter(function (c) { return progress[c.id]; }).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;

    main.appendChild(el("section", { class: "summary-hero" }, [
      el("div", { class: "home-eyebrow" }, ["🎓 課程總結"]),
      el("h1", { class: "home-title" }, ["恭喜你走完整張學習地圖！"]),
      el("p", { class: "home-subtitle" }, ["從基礎點擊到雲端 CI/CD，你已經走完現代軟體測試工程師最核心的技術棧。自動化測試的價值，在於「建立團隊對程式碼的信心」。"])
    ]));

    main.appendChild(el("div", { class: "summary-progress" }, [
      el("div", { class: "summary-ring", style: "--pct:" + pct }, [el("span", {}, [pct + "%"])]),
      el("div", {}, [
        el("div", { class: "summary-progress-num" }, ["已完成 " + completed + " / " + total + " 章"]),
        el("div", { class: "summary-progress-hint" }, [completed === total ? "全部完成，太強了！🎉" : "還有幾章等你征服，加油！"])
      ])
    ]));

    main.appendChild(el("h2", { class: "home-section-title" }, ["🗺️ 你學到了什麼"]));
    const recap = el("ol", { class: "recap" });
    CHAPTERS.forEach(function (ch) {
      const done = !!progress[ch.id];
      recap.appendChild(el("li", {
        class: "recap-item", onclick: function () { selectChapter(ch.id); }
      }, [
        el("span", { class: "recap-badge" + (done ? " done" : "") }, [done ? "✓" : String(ch.number)]),
        el("div", {}, [
          el("div", { class: "recap-title" }, [ch.title]),
          el("div", { class: "recap-summary" }, [ch.summary || ""])
        ])
      ]));
    });
    main.appendChild(recap);

    main.appendChild(el("h2", { class: "home-section-title" }, ["🚀 下一步"]));
    const steps = [
      { t: "讀官方文件", d: "playwright.dev/python 有最完整的 API 與範例", u: "https://playwright.dev/python/" },
      { t: "多寫多練", d: "找一個你常用的網站，試著自動化它的核心流程" },
      { t: "挑戰真實專案", d: "把測試接上你團隊的 CI，成為程式碼的守門員" }
    ];
    const next = el("div", { class: "nextsteps" });
    steps.forEach(function (s) {
      const attrs = { class: "nextstep-card" };
      if (s.u) { attrs.href = s.u; attrs.target = "_blank"; attrs.rel = "noopener"; }
      next.appendChild(el(s.u ? "a" : "div", attrs, [
        el("div", { class: "nextstep-title" }, [s.t]),
        el("div", { class: "nextstep-desc" }, [s.d])
      ]));
    });
    main.appendChild(next);

    main.appendChild(el("div", { class: "summary-actions" }, [
      el("button", { class: "btn btn-ghost", type: "button", onclick: function () { selectChapter("home"); } }, ["← 回首頁"]),
      el("button", { class: "btn btn-primary", type: "button", onclick: function () { selectChapter(CHAPTERS[0].id); } }, ["重新複習第 1 章 →"])
    ]));
    finishView();
  }

  // ---- 側欄 ---------------------------------------------------------
  let currentId = null;
  let spyCleanup = null;

  // 捲動高亮：依捲動位置高亮側欄「本章目錄」中目前所在的段落
  function setupScrollSpy() {
    if (spyCleanup) { spyCleanup(); spyCleanup = null; }
    const headings = Array.prototype.slice.call(main.querySelectorAll(".section-heading"));
    const links = {};
    document.querySelectorAll(".subnav-link").forEach(function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });
    if (!headings.length || !Object.keys(links).length) return;

    function update() {
      const offset = 120; // 觸發線距視窗頂端的距離
      let activeId = headings[0].id;
      for (let i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top - offset <= 0) {
          activeId = headings[i].id;
        } else { break; }
      }
      // 捲到底時，最後一節視為目前（避免短段落永遠選不到）
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        activeId = headings[headings.length - 1].id;
      }
      Object.keys(links).forEach(function (id) {
        links[id].classList.toggle("active", id === activeId);
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    spyCleanup = function () { window.removeEventListener("scroll", update); };
    update();
  }

  function renderSidebar() {
    chapList.innerHTML = "";

    function simpleNavItem(id, icon, label) {
      const active = currentId === id;
      return el("li", {}, [
        el("a", {
          class: "chap-link special" + (active ? " active" : ""),
          href: "#" + id,
          onclick: function (e) { e.preventDefault(); selectChapter(id); }
        }, [
          el("span", { class: "chap-badge special" }, [icon]),
          el("span", { class: "chap-text" }, [label])
        ])
      ]);
    }
    chapList.appendChild(simpleNavItem("home", "🏠", "首頁"));

    CHAPTERS.forEach(function (ch) {
      const isDone = !!progress[ch.id];
      const isActive = ch.id === currentId;
      const item = el("li", {}, [
        el("a", {
          class: "chap-link" + (isActive ? " active" : ""),
          href: "#" + ch.id,
          onclick: function (e) {
            e.preventDefault();
            selectChapter(ch.id);
          }
        }, [
          el("span", { class: "chap-badge" + (isDone ? " done" : "") }, [
            isDone ? "✓" : String(ch.number)
          ]),
          el("span", { class: "chap-text" }, [ch.title])
        ])
      ]);

      // 目前章節：在側欄該章節底下展開「本章目錄」
      if (isActive) {
        const heads = ch.blocks.filter(function (b) { return b.type === "heading"; });
        if (heads.length) {
          const sub = el("ul", { class: "subnav" });
          heads.forEach(function (h) {
            sub.appendChild(el("li", {}, [
              el("a", {
                class: "subnav-link",
                href: "#" + h.anchor,
                onclick: function (e) {
                  e.preventDefault();
                  const t = document.getElementById(h.anchor);
                  if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
                  document.body.classList.remove("nav-open");
                }
              }, [h.text])
            ]));
          });
          item.appendChild(sub);
        }
      }

      chapList.appendChild(item);
    });

    chapList.appendChild(simpleNavItem("summary", "🎉", "課程總結"));

    // 進度條
    const total = CHAPTERS.length;
    const completed = CHAPTERS.filter(function (c) { return progress[c.id]; }).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    const bar = document.getElementById("progress-fill");
    const lbl = document.getElementById("progress-label");
    if (bar) bar.style.width = pct + "%";
    if (lbl) lbl.textContent = "完成 " + completed + " / " + total + " 章";
  }

  function selectChapter(id) {
    // 首頁 / 課程總結為特殊頁面
    if (id === "home" || id === "summary") {
      currentId = id;
      if (history.replaceState) history.replaceState(null, "", "#" + id);
      renderSidebar();
      if (id === "home") renderHome(); else renderSummary();
      if (spyCleanup) { spyCleanup(); spyCleanup = null; } // 這些頁面沒有本章目錄
      document.body.classList.remove("nav-open");
      return;
    }
    const ch = CHAPTERS.find(function (c) { return c.id === id; });
    if (!ch) return;
    currentId = id;
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    renderSidebar();
    renderChapter(ch);
    setupScrollSpy();
    // 手機版選完自動收合側欄
    document.body.classList.remove("nav-open");
  }

  // ---- 主題切換 -----------------------------------------------------
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    document.documentElement.setAttribute("data-theme", saved);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = saved === "dark" ? "🌙" : "☀️";
      btn.addEventListener("click", function () {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
        btn.textContent = next === "dark" ? "🌙" : "☀️";
      });
    }
  }

  // ---- 手機選單 -----------------------------------------------------
  function initMobileNav() {
    const btn = document.getElementById("nav-toggle");
    if (btn) btn.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
    const overlay = document.getElementById("overlay");
    if (overlay) overlay.addEventListener("click", function () {
      document.body.classList.remove("nav-open");
    });
  }

  // ---- 啟動 ---------------------------------------------------------
  function start() {
    initTheme();
    initMobileNav();
    renderSidebar();
    const hash = (location.hash || "").replace("#", "");
    if (hash === "home" || hash === "summary") { selectChapter(hash); return; }
    const initial = CHAPTERS.find(function (c) { return c.id === hash; });
    selectChapter(initial ? initial.id : "home");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
