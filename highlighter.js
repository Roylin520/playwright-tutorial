/* =====================================================================
 * highlighter.js — 自製極簡語法高亮（無外部相依，可離線/內網使用）
 * ---------------------------------------------------------------------
 * 支援 python 與 bash。採「sticky regex 逐 token 掃描」做法，
 * 每個 token 各自做 HTML escape，避免 span 標籤互相破壞。
 * 對外只匯出一個函式：highlightCode(code, lang) -> HTML 字串
 * ===================================================================== */

(function (global) {
  "use strict";

  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // 各語言的 token 規則：[className, sticky-regex]，順序即優先序
  const RULES = {
    python: [
      ["comment", /#[^\n]*/y],
      ["string", /(?:[rbfuRBFU]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/y],
      ["keyword", /\b(?:from|import|as|def|class|with|if|elif|else|return|for|while|in|not|and|or|is|lambda|try|except|finally|raise|yield|async|await|pass|break|continue|global|nonlocal|del|assert)\b/y],
      ["literal", /\b(?:None|True|False)\b/y],
      ["builtin", /\b(?:print|len|range|str|int|float|bool|list|dict|set|tuple|open|input|type|isinstance|enumerate|zip|map|filter|sorted|sum|min|max|abs)\b/y],
      ["decorator", /@[A-Za-z_]\w*/y],
      ["number", /\b\d+\.?\d*\b/y],
      // 函式呼叫：名稱後面緊跟著 (
      ["call", /\b[A-Za-z_]\w*(?=\s*\()/y],
      ["name", /\b[A-Za-z_]\w*\b/y],
      ["op", /[+\-*/%=<>!&|^~.,:;()\[\]{}]+/y],
      ["ws", /\s+/y],
      ["other", /[\s\S]/y]
    ],
    bash: [
      ["comment", /#[^\n]*/y],
      ["string", /"(?:\\.|[^"\\])*"|'[^']*'/y],
      ["command", /\b(?:pip|playwright|python|python3|cd|ls|dir|mkdir|cp|copy|set|export|echo|git|pytest)\b/y],
      ["flag", /(?:^|\s)(--?[A-Za-z][\w-]*)/y],
      ["number", /\b\d+\b/y],
      ["name", /[A-Za-z_][\w.-]*/y],
      ["op", /[=|&><]+/y],
      ["ws", /\s+/y],
      ["other", /[\s\S]/y]
    ],
    yaml: [
      ["comment", /#[^\n]*/y],
      ["string", /"(?:\\.|[^"\\])*"|'[^']*'/y],
      ["key", /[A-Za-z_][\w-]*(?=\s*:)/y],
      ["literal", /\b(?:true|false|null|yes|no)\b/y],
      ["number", /\b\d[\d.]*\b/y],
      ["name", /[A-Za-z_][\w./@-]*/y],
      ["op", /[:\-\[\]{}|>,*]+/y],
      ["ws", /\s+/y],
      ["other", /[\s\S]/y]
    ]
  };

  function highlightCode(code, lang) {
    const rules = RULES[lang] || null;
    if (!rules) return escapeHtml(code);

    let out = "";
    let pos = 0;
    const len = code.length;

    while (pos < len) {
      let matched = false;
      for (const [cls, re] of rules) {
        re.lastIndex = pos;
        const m = re.exec(code);
        if (m && m.index === pos) {
          const text = m[0];
          if (cls === "ws" || cls === "other") {
            out += escapeHtml(text);
          } else if (cls === "flag" && m[1]) {
            // flag 規則會吃掉前置空白，分開處理
            const lead = text.slice(0, text.length - m[1].length);
            out += escapeHtml(lead) + '<span class="tok-flag">' + escapeHtml(m[1]) + "</span>";
          } else {
            out += '<span class="tok-' + cls + '">' + escapeHtml(text) + "</span>";
          }
          pos += text.length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        // 安全網：理論上 "other" 一定會 match，這裡僅防呆
        out += escapeHtml(code[pos]);
        pos += 1;
      }
    }
    return out;
  }

  global.highlightCode = highlightCode;
})(window);
