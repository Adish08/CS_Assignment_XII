import { esc } from "../utils.mjs"

export const theme = { name: "Sticky Notes & Index Cards on a Desk" }

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const SECTION_STYLE = {
  A: { bg: "#ffd6e0", tab: "#e0567f", ink: "#6d1f3a" },
  B: { bg: "#ffeaa0", tab: "#d9a514", ink: "#5e4407" },
  C: { bg: "#c9f0d8", tab: "#2f9c66", ink: "#154a2f" },
  D: { bg: "#cfe3ff", tab: "#3f7fd1", ink: "#173d72" },
  E: { bg: "#ffd9b8", tab: "#e07b2a", ink: "#6b3410" },
  F: { bg: "#e6d6ff", tab: "#8b5fd6", ink: "#3f226f" },
  G: { bg: "#f9f0a8", tab: "#c9a91c", ink: "#574708" },
  H: { bg: "#c8f2ee", tab: "#2aa39b", ink: "#0f4a46" },
}

const NOTE_STYLE = [
  { bg: "#fff3b0", edge: "#e2c85c", ink: "#7a3a12" },
  { bg: "#ffd6e0", edge: "#e8a8ba", ink: "#7c2742" },
  { bg: "#cdeccd", edge: "#a5d6a7", ink: "#215c3a" },
  { bg: "#cfe6ff", edge: "#a9c7e8", ink: "#1d446f" },
]
const NOTE_TILTS = ["-0.6deg", "0.55deg", "-0.35deg", "0.65deg"]
const CARD_TILTS = ["-0.32deg", "0.26deg", "-0.2deg", "0.36deg"]
const PIN_COLOURS = ["#d6453a", "#3f7fd1", "#e0a020", "#2f9c66"]

const svgUri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

const RULED_SVG = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='740' height='27' viewBox='0 0 740 27'><rect width='740' height='27' fill='#fffdf4'/><line x1='0' y1='26.4' x2='740' y2='26.4' stroke='#cfdce9' stroke-width='1.2'/><line x1='36' y1='0' x2='36' y2='27' stroke='#e58a80' stroke-width='1.6'/></svg>`,
)
const GRID_SVG = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'><rect width='16' height='16' fill='#fffef9'/><path d='M15.5 0V16M0 15.5H16' stroke='#d6e2ee' stroke-width='0.9'/></svg>`,
)

const PY_KEYWORDS = new Set([
  "and", "as", "assert", "break", "class", "continue", "def", "del", "elif", "else",
  "except", "False", "finally", "for", "from", "global", "if", "import", "in", "is",
  "lambda", "None", "nonlocal", "not", "or", "pass", "raise", "return", "True", "try",
  "while", "with", "yield", "input", "print", "open", "range", "len", "int", "str",
  "float", "list", "dict",
])

const SQL_KEYWORDS = new Set([
  "SELECT", "FROM", "WHERE", "INSERT", "INTO", "VALUES", "CREATE", "DATABASE", "TABLE",
  "USE", "PRIMARY", "KEY", "INT", "VARCHAR", "FLOAT", "UPDATE", "SET", "DELETE", "ORDER",
  "BY", "AND", "OR", "NOT", "NULL", "JOIN", "ON", "AS", "ASC", "DESC", "DROP", "ALTER",
  "IS", "LIKE", "DISTINCT", "COUNT", "IN", "BETWEEN",
])

function highlightCode(code, language) {
  const isSql = language === "SQL"
  const keywords = isSql ? SQL_KEYWORDS : PY_KEYWORDS
  return code
    .split("\n")
    .map((line) => {
      if (!isSql && /^\s*#/.test(line)) return `<span class="c">${esc(line)}</span>`
      let out = ""
      const re = /('[^']*'|"[^"]*")|([A-Za-z_][A-Za-z0-9_]*)|(\d+(?:\.\d+)?)|([^'"A-Za-z0-9_]+)/g
      let m
      while ((m = re.exec(line))) {
        if (m[1]) out += `<span class="s">${esc(m[1])}</span>`
        else if (m[2]) {
          const word = m[2]
          if (keywords.has(isSql ? word.toUpperCase() : word)) out += `<span class="k">${esc(word)}</span>`
          else out += esc(word)
        } else if (m[3]) out += `<span class="n">${esc(m[3])}</span>`
        else out += esc(m[4])
        if (m[0].length === 0) re.lastIndex++
      }
      return out
    })
    .join("\n")
}

function idleWindow(output) {
  return `<div class="win-wrap">
    <span class="tape tape-win" aria-hidden="true"></span>
    <div class="win win-idle">
      <div class="win-title">
        <span class="win-ico idle-ico"></span>
        <span class="win-title-text">IDLE Shell 3.12.1 — Python 3.12.1 Shell</span>
        <span class="win-btns"><i class="wb">–</i><i class="wb">□</i><i class="wb close">×</i></span>
      </div>
      <div class="win-menu"><span>File</span><span>Edit</span><span>Shell</span><span>Debug</span><span>Options</span><span>Window</span><span>Help</span></div>
      <div class="win-body"><pre class="out">${esc(output)}</pre></div>
    </div>
  </div>`
}

function mysqlWindow(output, db) {
  const lines = output
    .split("\n")
    .map((line) => {
      if (/^\+[-+]+\+$/.test(line)) return `<span class="o-border">${esc(line)}</span>`
      if (line.startsWith("---")) return `<span class="o-head">${esc(line)}</span>`
      if (line.startsWith("|")) return `<span class="o-row">${esc(line)}</span>`
      if (/rows? in set/.test(line)) return `<span class="o-stat">${esc(line)}</span>`
      return `<span class="o-plain">${esc(line)}</span>`
    })
    .join("\n")
  return `<div class="win-wrap">
    <span class="tape tape-win tape-p" aria-hidden="true"></span>
    <div class="win win-mysql">
      <div class="win-title">
        <span class="win-ico mysql-ico"></span>
        <span class="win-title-text">MySQL 8.0 Command Line Client — ${esc(db)}</span>
        <span class="win-btns"><i class="wb">–</i><i class="wb">□</i><i class="wb close">×</i></span>
      </div>
      <div class="win-body"><pre class="out">${lines}</pre></div>
      <div class="win-status"><span>MySQL 8.0 Command Line Client</span><span>database: ${esc(db)} · Connected</span></div>
    </div>
  </div>`
}

const starSvg = (size, colour = "#8a5a22") =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${colour}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6l2.7 6.1 6.6.5-5 4.4 1.5 6.5L12 16.5 6.2 20.1l1.5-6.5-5-4.4 6.6-.5z"/></svg>`

const paperclipSvg = `<svg viewBox="0 0 24 60" width="8.5mm" height="21mm" fill="none" stroke="#6f7a88" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 14v32a7 7 0 0 1-14 0V12a5 5 0 0 1 10 0v30a3 3 0 0 1-6 0V16"/></svg>`

const pencilSvg = `<svg viewBox="0 0 220 34" width="48mm" height="8mm"><g transform="rotate(-4 110 17)"><rect x="26" y="5" width="160" height="22" rx="2" fill="#f2c94c" stroke="#8a5a22" stroke-width="2"/><rect x="26" y="5" width="9" height="22" fill="#e07a8c" stroke="#8a5a22" stroke-width="2"/><rect x="35" y="5" width="6" height="22" fill="#cfd6de" stroke="#8a5a22" stroke-width="2"/><rect x="41" y="5" width="145" height="22" fill="#f2c94c" stroke="#8a5a22" stroke-width="2"/><path d="M186 5 L216 16 L186 27 Z" fill="#f3d8b0" stroke="#8a5a22" stroke-width="2" stroke-linejoin="round"/><path d="M207 13.4 L216 16 L207 18.6 Z" fill="#3a3a3a"/><line x1="55" y1="11" x2="176" y2="11" stroke="#d9a520" stroke-width="1.6"/><line x1="55" y1="21" x2="176" y2="21" stroke="#d9a520" stroke-width="1.6"/></g></svg>`

const curlArrowSvg = (w = 30, colour = "#6b4a2a") =>
  `<svg width="${w}mm" viewBox="0 0 120 60" fill="none" stroke="${colour}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12 C 36 2, 60 14, 78 30 C 88 39, 96 44, 106 46"/><path d="M94 34 L108 46 L92 52"/></svg>`

/* ------------------------------------------------------------------ */
/*  Render                                                             */
/* ------------------------------------------------------------------ */

export function render(setData) {
  const ctx = setData.context
  const setLabel = setData.label
  const total = setData.totalQuestions

  const groupsHtml = setData.groups
    .map((group) => {
      const st = SECTION_STYLE[group.section] || SECTION_STYLE.A
      const qs = group.questions
      const first = qs[0].number
      const last = qs[qs.length - 1].number
      const range = first === last ? `Q${first}` : `Q${first}–Q${last}`

      const cardsHtml = qs
        .map((q) => {
          const idx = q.number - 1
          const qst = SECTION_STYLE[q.section] || st
          const tilt = CARD_TILTS[idx % CARD_TILTS.length]
          const note = NOTE_STYLE[idx % NOTE_STYLE.length]
          const noteTilt = NOTE_TILTS[idx % NOTE_TILTS.length]
          const pinColour = PIN_COLOURS[idx % PIN_COLOURS.length]
          const pinned = idx % 2 === 0
          const isSql = q.language === "SQL"
          const langClass = isSql ? "lang-sql" : "lang-py"
          const langTag = isSql ? "MySQL" : "Python"

          const fileHtml = q.fileSample
            ? `<div class="file-note">
                <div class="file-label">FILE • ${esc(q.fileSample.name)}</div>
                <pre class="file-text">${esc(q.fileSample.text)}</pre>
              </div>`
            : ""

          const outHtml = q.outputKind === "mysql" ? mysqlWindow(q.output, ctx.db) : idleWindow(q.output)

          return `<article class="q-card tilt-${idx % 4}" id="q${q.number}" style="--sec-bg:${qst.bg};--sec-tab:${qst.tab};--sec-ink:${qst.ink};--tilt:${tilt};--note:${note.bg};--note-edge:${note.edge};--note-ink:${note.ink};--tilt2:${noteTilt};--pin:${pinColour}">
  ${pinned ? `<span class="pin" aria-hidden="true"></span>` : `<span class="tape tape-l" aria-hidden="true"></span><span class="tape tape-r tape-p" aria-hidden="true"></span>`}
  <div class="q-head">
    <span class="q-num">Q${q.number}</span>
    <span class="q-sec">SECTION ${esc(q.section)} • ${esc(q.sectionTitle)}</span>
    <span class="q-lang ${langClass}">${langTag}</span>
  </div>
  <p class="prompt">${esc(q.prompt)}</p>
  <div class="slip">
    <div class="code-label">${esc(q.codeLabel)}</div>
    <pre class="code">${highlightCode(q.code, q.language)}</pre>
  </div>
  ${fileHtml}
  ${outHtml}
</article>`
        })
        .join("\n")

      return `<section class="group" id="sec-${group.section}">
  <div class="sec-head">
    <div class="sec-note" style="--sec-bg:${st.bg};--sec-tab:${st.tab};--sec-ink:${st.ink}">
      <span class="tape tape-sec" aria-hidden="true"></span>
      <span class="sec-kicker">SECTION ${esc(group.section)}</span>
      <span class="sec-title">${esc(group.title)}</span>
      <span class="sec-count">${range} • ${qs.length} question${qs.length === 1 ? "" : "s"}</span>
    </div>
  </div>
  ${cardsHtml}
</section>`
    })
    .join("\n")

  const tocHtml = setData.questions
    .map((q, i) => {
      const st = SECTION_STYLE[q.section] || SECTION_STYLE.A
      const tilt = i % 2 === 0 ? "-0.3deg" : "0.34deg"
      return `<div class="toc-item" style="--sec-bg:${st.bg};--sec-tab:${st.tab};--sec-ink:${st.ink};--tilt:${tilt}">
        <span class="toc-q">Q${String(q.number).padStart(2, "0")}</span>
        <span class="toc-sec">${esc(q.section)}</span>
        <span class="toc-prompt">${esc(q.prompt)}</span>
      </div>`
    })
    .join("\n")

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Class XII Computer Science (083) — Practical Assignment</title>
<style>
  @page {
    size: A4;
    margin: 7mm 7mm 13mm 7mm;
    background: #7a4d23;
    @top-left-corner { content: ""; background: #7d5025; }
    @top-center {
      content: "";
      width: 100%; height: 100%;
      background-color: #8a5a2b;
      background-image: repeating-linear-gradient(90deg, rgba(58,32,10,.38) 0 0.45mm, transparent 0.45mm 5mm, rgba(255,225,180,.10) 5mm 5.5mm, transparent 5.5mm 11mm, rgba(58,32,10,.22) 11mm 11.4mm, transparent 11.4mm 19mm), linear-gradient(180deg, #9a6633, #7e5025);
    }
    @top-right-corner { content: ""; background: #7d5025; }
    @left-middle {
      content: "";
      width: 100%; height: 100%;
      background-color: #8a5a2b;
      background-image: repeating-linear-gradient(0deg, rgba(58,32,10,.38) 0 0.45mm, transparent 0.45mm 7mm, rgba(255,225,180,.10) 7mm 7.5mm, transparent 7.5mm 15mm, rgba(58,32,10,.22) 15mm 15.4mm, transparent 15.4mm 26mm), linear-gradient(90deg, #986431, #7b4e24);
    }
    @right-middle {
      content: "";
      width: 100%; height: 100%;
      background-color: #8a5a2b;
      background-image: repeating-linear-gradient(0deg, rgba(58,32,10,.38) 0 0.45mm, transparent 0.45mm 6mm, rgba(255,225,180,.10) 6mm 6.5mm, transparent 6.5mm 13mm, rgba(58,32,10,.22) 13mm 13.4mm, transparent 13.4mm 22mm), linear-gradient(90deg, #7b4e24, #986431);
    }
    @bottom-left-corner { content: ""; background: #6f4520; }
    @bottom-center {
      content: "Class XII Computer Science (083)  •  Practical Assignment  •  Page " counter(page) " of " counter(pages);
      width: 100%; height: 100%;
      background: #f8e7bb;
      color: #4c3115;
      font-family: "Segoe Print", "Comic Sans MS", cursive;
      font-weight: 700;
      font-size: 7.9pt;
      text-align: center;
      vertical-align: middle;
      border-top: 0.7mm dashed #a9763c;
      border-bottom: 0.7mm solid #6f4520;
    }
    @bottom-right-corner { content: ""; background: #6f4520; }
  }

  html {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: "Ink Free", "Segoe Print", "Comic Sans MS", cursive;
    color: #2b2620;
    background-color: #d7a86e;
    background-image:
      radial-gradient(#bd8c55 0.8px, transparent 1.1px),
      radial-gradient(#efd1a4 0.8px, transparent 1.1px),
      linear-gradient(108deg, #e2b780 0%, #d9aa6e 30%, #d2a064 55%, #d9aa6f 78%, #c99558 100%);
    background-size: 7px 7px, 11px 11px, auto;
  }
  * { box-sizing: border-box; }

  /* ---------------- generic tape (solid colours only) ---------------- */
  .tape {
    position: absolute;
    width: 20mm;
    height: 4.5mm;
    background: linear-gradient(180deg, #fff0b5 0%, #f4d98f 100%);
    border-left: 1px dashed #c39a4a;
    border-right: 1px dashed #c39a4a;
    z-index: 6;
  }
  .tape-p { background: linear-gradient(180deg, #ffdbe5 0%, #f7c0d0 100%); border-left-color: #d38fa2; border-right-color: #d38fa2; }
  .tape-b { background: linear-gradient(180deg, #dcefff 0%, #b9dcfb 100%); border-left-color: #8fb4d6; border-right-color: #8fb4d6; }

  /* ================= COVER ================= */
  .cover {
    position: relative;
    height: 276mm;
    overflow: hidden;
    break-after: page;
    page-break-after: always;
  }
  .cv-coffee {
    position: absolute;
    right: 3mm; top: 172mm;
    width: 46mm; height: 46mm;
    border-radius: 50%;
    border: 1.6mm solid #bd8c55;
    box-sizing: border-box;
    transform: rotate(-8deg);
    z-index: 1;
  }
  .cv-coffee::after {
    content: "";
    position: absolute;
    inset: 1.2mm;
    border-radius: 50%;
    border: 0.5mm solid #c79a63;
    border-right-color: transparent;
    border-bottom-color: transparent;
    transform: rotate(35deg);
  }
  .cv-set {
    position: absolute;
    left: 1mm; top: 3mm;
    width: 57mm;
    padding: 6.5mm 4mm 3.6mm;
    background: linear-gradient(160deg, #fff08a 0%, #ffe467 70%, #f7d955 100%);
    border-bottom: 1.6mm solid #d8b53e;
    border-right: 0.6mm solid #e3c14a;
    transform: rotate(-4deg);
    z-index: 4;
    text-align: center;
  }
  .cv-set .tape-top { top: -2.4mm; left: 16mm; width: 24mm; transform: rotate(-3deg); }
  .cv-set-small { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 8.4pt; letter-spacing: 1.2pt; color: #6b4a12; }
  .cv-set-big { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 33pt; line-height: 1.05; color: #2b2418; margin: 1mm 0 0.4mm; }
  .cv-set-sub { font-family: "Ink Free", cursive; font-size: 12.5pt; color: #5b4316; }

  .cv-db {
    position: absolute;
    right: 1mm; top: 3mm;
    width: 63mm;
    padding: 6.5mm 4.5mm 3.4mm;
    background: linear-gradient(155deg, #d9efff 0%, #c4e2fb 75%, #b6d9f7 100%);
    border-bottom: 1.6mm solid #93b9db;
    border-right: 0.6mm solid #a6c7e4;
    transform: rotate(3.4deg);
    z-index: 4;
  }
  .cv-db .tape-top { top: -2.4mm; right: 14mm; width: 24mm; transform: rotate(2.5deg); }
  .cv-db-title { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 11.5pt; color: #1b4066; text-decoration: underline wavy #6b9cc9 1.2pt; text-underline-offset: 2.5pt; margin-bottom: 1.4mm; }
  .cv-db-row { font-family: "Segoe Print", cursive; font-size: 9.8pt; color: #16324e; line-height: 1.48; display: flex; gap: 2mm; }
  .cv-db-row b { flex: none; min-width: 13mm; font-weight: 700; color: #2b6396; }

  .cv-main {
    position: absolute;
    left: 9mm; top: 45mm;
    width: 174mm;
    min-height: 131mm;
    padding: 12.5mm 11mm 8mm 21mm;
    background-color: #fffdf4;
    background-image: ${RULED_SVG};
    background-size: 100% 27px;
    border: 0.35mm solid #e2d4b6;
    border-bottom: 2mm solid #b3824d;
    border-right: 0.7mm solid #c1945d;
    border-radius: 1.8mm;
    transform: rotate(-0.9deg);
    z-index: 3;
  }
  .cv-main .pin { top: -2.4mm; left: 50%; width: 5.4mm; height: 5.4mm; }
  .cv-main .pin::after { height: 2.8mm; }
  .cv-kicker { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 14pt; color: #23324a; margin-bottom: 1.4mm; }
  .hl-yellow {
    background: #ffe45c;
    padding: 0 1.4mm;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
  .cv-title {
    font-family: "Segoe Print", cursive;
    font-weight: 700;
    font-size: 30.5pt;
    line-height: 1.13;
    color: #1c2a44;
    margin: 0;
    letter-spacing: -0.1pt;
  }
  .cv-title-u {
    text-decoration: underline wavy #d6453a 2.2pt;
    text-underline-offset: 5.5pt;
    text-decoration-skip-ink: none;
  }
  .cv-rule { width: 58mm; height: 3.4mm; margin: 2.6mm 0 1.2mm; display: block; }
  .cv-sub { font-family: "Ink Free", cursive; font-size: 13.4pt; line-height: 1.24; color: #3c3328; margin: 2.4mm 0 0; max-width: 140mm; }
  .cv-tags { display: flex; gap: 3.4mm; margin-top: 3.2mm; flex-wrap: wrap; }
  .cv-tag { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 8.4pt; padding: 0.9mm 2.6mm 1mm; border-radius: 0.8mm; background: #fff; border: 0.4mm dashed #a8895c; border-bottom-width: 1mm; }
  .cv-tag:nth-child(1) { transform: rotate(-1.6deg); background: #ffe8ef; color: #8a2747; border-color: #c9879c; }
  .cv-tag:nth-child(2) { transform: rotate(1.1deg); background: #e2f5e6; color: #1f5c3a; border-color: #86b899; }
  .cv-tag:nth-child(3) { transform: rotate(-0.6deg); background: #e8f0ff; color: #1f427a; border-color: #93aad4; }
  .cv-topics {
    list-style: none;
    margin: 3.8mm 0 0;
    padding: 0;
    column-count: 2;
    column-gap: 9mm;
    font-family: "Ink Free", cursive;
    font-size: 11.2pt;
    line-height: 1.46;
    color: #493c2c;
  }
  .cv-topics li { break-inside: avoid; display: flex; align-items: center; gap: 1.8mm; }
  .cv-topics .tick {
    flex: none;
    width: 3.4mm; height: 3.4mm;
    border: 0.45mm solid #8a6234;
    border-radius: 0.7mm;
    background: #fffdf4;
    color: #b23a2f;
    font-family: "Segoe UI Symbol", sans-serif;
    font-size: 8.4pt;
    line-height: 3.1mm;
    text-align: center;
    font-weight: 700;
    transform: rotate(-3deg);
  }
  .cv-arrowline { position: absolute; right: 5mm; bottom: 1.5mm; display: flex; align-items: center; gap: 1.4mm; font-family: "Ink Free", cursive; font-size: 11.5pt; color: #6b4a2a; transform: rotate(-3deg); }
  .cv-note { position: absolute; left: 60mm; top: 253mm; font-family: "Ink Free", cursive; font-size: 12.5pt; color: #4f3519; transform: rotate(-2deg); z-index: 5; }
  .cv-note b { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 10.5pt; }

  .cv-reminder {
    position: absolute;
    left: 5mm; top: 186mm;
    width: 126mm;
    min-height: 50mm;
    padding: 4.6mm 5.5mm 4mm 17mm;
    background-color: #fffdf4;
    background-image: ${RULED_SVG};
    background-size: 100% 27px;
    border: 0.35mm solid #e2d4b6;
    border-bottom: 2mm solid #b3824d;
    border-right: 0.6mm solid #c1945d;
    border-radius: 1.6mm;
    transform: rotate(-0.6deg);
    z-index: 3;
  }
  .cv-reminder .tape-top { top: -2.4mm; left: 14mm; width: 26mm; transform: rotate(-2.5deg); }
  .cv-rem-title { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 15.5pt; color: #a32f27; margin-bottom: 1.2mm; text-decoration: underline wavy #d98b84 1.2pt; text-underline-offset: 2.6pt; }
  .cv-rem-text { font-family: "Ink Free", cursive; font-size: 12.2pt; line-height: 1.26; color: #3a2f22; margin: 0; }

  .cv-30 {
    position: absolute;
    right: 1mm; top: 188mm;
    width: 54mm;
    padding: 6mm 3mm 3mm;
    background: linear-gradient(155deg, #ffdbe6 0%, #ffc4d6 100%);
    border-bottom: 1.6mm solid #d991a9;
    border-right: 0.6mm solid #e5a3b8;
    transform: rotate(4.2deg);
    z-index: 4;
    text-align: center;
  }
  .cv-30 .tape-top { top: -2.4mm; left: 15mm; width: 24mm; transform: rotate(3deg); }
  .cv-30-num { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 38pt; line-height: 1; color: #9c2a4b; }
  .cv-30-txt { font-family: "Ink Free", cursive; font-size: 12.5pt; line-height: 1.12; color: #5d2136; margin-top: 1mm; }

  .cv-clip { position: absolute; right: 4mm; top: 41mm; transform: rotate(20deg); z-index: 7; }
  .cv-pencil { position: absolute; left: 1mm; top: 242mm; transform: rotate(-9deg); z-index: 5; }
  .cv-star-1 { position: absolute; left: 47mm; top: 246mm; z-index: 5; transform: rotate(-10deg); }
  .cv-star-2 { position: absolute; left: 141mm; top: 244mm; z-index: 5; transform: rotate(12deg); }
  .cv-star-3 { position: absolute; left: 4mm; top: 62mm; z-index: 5; transform: rotate(-14deg); }
  .cv-star-4 { position: absolute; right: 3mm; top: 150mm; z-index: 5; transform: rotate(16deg); }

  /* ================= CONTENTS ================= */
  .contents { break-after: page; page-break-after: always; }
  .contents-head {
    position: relative;
    display: inline-block;
    margin: 1mm 0 5.6mm 2mm;
    padding: 4.2mm 9mm 3.8mm 6mm;
    background: linear-gradient(160deg, #fff08a 0%, #ffe66b 75%, #f8db58 100%);
    border-bottom: 1.6mm solid #d8b53e;
    border-right: 0.6mm solid #e3c14a;
    transform: rotate(-0.9deg);
  }
  .contents-head .tape-top { top: -2.5mm; left: 30mm; width: 28mm; transform: rotate(-2deg); }
  .contents-head h2 { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 23pt; margin: 0; color: #2a2318; line-height: 1.1; }
  .contents-head h2 .hl-pink { background: #ffa9c0; padding: 0 1.6mm; }
  .contents-sub { font-family: "Ink Free", cursive; font-size: 12pt; color: #4d3a1b; margin: 1mm 0 0; }
  .contents-doodle { position: absolute; right: -17mm; top: 7mm; display: flex; align-items: center; gap: 1.5mm; font-family: "Ink Free", cursive; font-size: 11pt; color: #6b4a2a; transform: rotate(-6deg); }

  .toc-grid { column-count: 2; column-gap: 4.8mm; }
  .toc-item {
    break-inside: avoid;
    display: flex;
    align-items: flex-start;
    gap: 1.6mm;
    margin: 0 0 2.3mm;
    padding: 2mm 2.2mm 1.9mm 1.8mm;
    background: #fffdf6;
    border-left: 2.2mm solid var(--sec-tab);
    border-bottom: 0.8mm solid #c9a06c;
    border-radius: 0 1.3mm 1.3mm 0;
    transform: rotate(var(--tilt));
    font-family: "Ink Free", cursive;
    font-size: 10.1pt;
    line-height: 1.14;
    color: #2b251d;
  }
  .toc-q { flex: none; font-family: "Segoe Print", cursive; font-weight: 700; font-size: 9.2pt; color: var(--sec-ink); background: var(--sec-bg); padding: 0.25mm 1.3mm 0.45mm; border-bottom: 0.7mm solid var(--sec-tab); border-radius: 0.7mm; }
  .toc-sec { flex: none; width: 4.7mm; height: 4.7mm; border-radius: 50%; background: var(--sec-bg); border: 0.35mm solid var(--sec-tab); color: var(--sec-ink); font-family: "Segoe Print", cursive; font-weight: 700; font-size: 7.6pt; line-height: 3.9mm; text-align: center; }
  .toc-prompt { flex: 1; padding-top: 0.2mm; }

  /* ================= SECTION HEADERS ================= */
  .group { margin-bottom: 1.2mm; }
  .sec-head { break-after: avoid; page-break-after: avoid; margin: 0.4mm 0 3.8mm; }
  .sec-note {
    position: relative;
    display: inline-flex;
    align-items: baseline;
    gap: 3mm;
    padding: 2mm 6mm 2.1mm 5mm;
    background: var(--sec-bg);
    border-left: 2.2mm solid var(--sec-tab);
    border-bottom: 1.2mm solid var(--sec-tab);
    border-radius: 1.2mm 1.8mm 1.3mm 1.6mm;
    transform: rotate(-0.6deg);
  }
  .tape-sec { top: -2.4mm; left: 16mm; width: 20mm; transform: rotate(-2.5deg); }
  .sec-kicker { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 8.8pt; color: var(--sec-ink); background: #fffdf4; border: 0.35mm dashed var(--sec-tab); border-radius: 0.9mm; padding: 0.2mm 2mm 0.4mm; letter-spacing: 0.4pt; }
  .sec-title { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 14.5pt; color: #2b2318; }
  .sec-count { font-family: "Ink Free", cursive; font-size: 10.2pt; color: var(--sec-ink); font-weight: 700; }

  /* ================= QUESTION CARDS ================= */
  .q-card {
    position: relative;
    break-inside: avoid;
    page-break-inside: avoid;
    margin: 0 0 4.2mm;
    padding: 2.9mm 4mm 3.1mm 12.5mm;
    background-color: #fffdf4;
    background-image: ${RULED_SVG};
    background-size: 100% 27px;
    border: 0.35mm solid #e3d6ba;
    border-bottom: 1.5mm solid #b3824d;
    border-right: 0.5mm solid #c1945d;
    border-radius: 1.7mm;
    transform: rotate(var(--tilt));
  }
  .tilt-1 { margin-left: 1.1mm; margin-right: -1.1mm; }
  .tilt-2 { margin-left: -1.1mm; margin-right: 1.1mm; }
  .tilt-3 { margin-left: 0.5mm; margin-right: -0.5mm; }

  .pin {
    position: absolute;
    top: -2.2mm; left: 50%;
    width: 4.6mm; height: 4.6mm;
    margin-left: -2.3mm;
    border-radius: 50%;
    background: radial-gradient(circle at 34% 28%, #ffd9d4 0 14%, var(--pin) 36%, #5c1a12 100%);
    border: 0.25mm solid #4d2a12;
    z-index: 7;
  }
  .pin::after {
    content: "";
    position: absolute;
    left: 45%; top: 74%;
    width: 12%; height: 70%;
    background: #9a9a9a;
    border-left: 0.25mm solid #e6e6e6;
    transform: rotate(16deg);
    z-index: -1;
  }
  .tape-l { top: -2.5mm; left: 7mm; transform: rotate(-37deg); }
  .tape-r { top: -2.5mm; right: 7mm; transform: rotate(37deg); }

  .q-head { display: flex; align-items: center; gap: 2.4mm; margin-bottom: 0.9mm; }
  .q-num {
    flex: none;
    font-family: "Segoe Print", cursive;
    font-weight: 700;
    font-size: 13.6pt;
    line-height: 1.05;
    color: var(--sec-ink);
    background: var(--sec-bg);
    padding: 0.2mm 2.2mm 0.5mm;
    border-radius: 1.1mm;
    border-bottom: 1mm solid var(--sec-tab);
    transform: rotate(-2.2deg);
  }
  .q-sec { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 8.2pt; color: #6b5637; letter-spacing: 0.15pt; }
  .q-lang {
    margin-left: auto;
    flex: none;
    font-family: "Segoe Print", cursive;
    font-weight: 700;
    font-size: 7.9pt;
    color: #fff;
    padding: 0.4mm 2.5mm 0.5mm;
    border-radius: 3mm;
    transform: rotate(1.6deg);
  }
  .lang-py { background: #3f7fd1; border-bottom: 0.7mm solid #285a9e; }
  .lang-sql { background: #c2506e; border-bottom: 0.7mm solid #94374f; }

  .prompt {
    font-family: "Segoe Print", "Ink Free", cursive;
    font-weight: 600;
    font-size: 9.9pt;
    line-height: 1.27;
    color: #221f1b;
    margin: 0 0 1mm;
  }
  .concept { display: flex; align-items: center; flex-wrap: wrap; gap: 2mm; margin: 0 0 1.8mm; }
  .concept-tag {
    font-family: "Segoe Print", cursive;
    font-weight: 700;
    font-size: 7.4pt;
    letter-spacing: 0.4pt;
    color: #fff7e0;
    background: #3b3328;
    padding: 0.3mm 1.8mm 0.4mm;
    border-radius: 0.8mm;
    transform: rotate(-1.2deg);
  }
  .concept-val {
    font-family: "Segoe Print", cursive;
    font-weight: 700;
    font-size: 9.2pt;
    color: #2a2218;
    padding: 0 1.3mm;
    background: #ffe66d;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }

  .slip {
    position: relative;
    margin: 0 0 2.6mm;
    padding: 2.2mm 3.4mm 2.2mm;
    background-color: #fffef9;
    background-image: ${GRID_SVG};
    background-size: 15px 15px;
    border: 0.3mm solid #dccdaa;
    border-bottom: 0.9mm solid #d2bf95;
    border-radius: 1.4mm;
    transform: rotate(-0.14deg);
  }
  .slip::before {
    content: "";
    position: absolute;
    top: -2mm; left: 9mm;
    width: 20mm; height: 4.4mm;
    background: linear-gradient(180deg, #fff0b5 0%, #f4d98f 100%);
    border-left: 1px dashed #c39a4a;
    border-right: 1px dashed #c39a4a;
    transform: rotate(-2.1deg);
  }
  .code-label {
    display: inline-block;
    font-family: "Segoe Print", cursive;
    font-weight: 700;
    font-size: 8.8pt;
    color: #1d3a63;
    background: #bfe0ff;
    padding: 0 1.2mm;
    margin-bottom: 0.8mm;
  }
  pre.code {
    margin: 0;
    font-family: Consolas, "Courier New", monospace;
    font-size: 8.05pt;
    line-height: 1.33;
    color: #1c2a3a;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  pre.code .k { color: #a2338c; font-weight: 700; }
  pre.code .s { color: #b4531c; }
  pre.code .n { color: #1f7a4d; }
  pre.code .c { color: #6b7a6b; font-style: italic; }

  .file-note {
    display: inline-block;
    max-width: 84%;
    margin: 0 0 2.6mm 2mm;
    padding: 1.7mm 3.2mm 1.8mm;
    background: linear-gradient(155deg, #dcf1ff, #c6e4fb);
    border-bottom: 0.9mm solid #9fc0dd;
    border-radius: 1mm 1mm 3.2mm 1mm;
    transform: rotate(0.7deg);
  }
  .file-label { font-family: "Segoe Print", cursive; font-weight: 700; font-size: 8pt; color: #1f4e78; margin-bottom: 0.4mm; }
  pre.file-text {
    margin: 0;
    font-family: Consolas, "Courier New", monospace;
    font-size: 8pt;
    line-height: 1.32;
    color: #15324b;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  /* ---------------- taped-on Windows windows ---------------- */
  .win-wrap { position: relative; margin: 0 0 2.8mm; }
  .tape-win {
    top: -2.1mm; right: 11mm;
    width: 23mm; height: 4.4mm;
    transform: rotate(1.9deg);
  }
  .win {
    background: #fff;
    border: 0.3mm solid #b6c0cd;
    border-bottom: 1.2mm solid #a5906c;
    border-right: 0.45mm solid #bfae8f;
    border-radius: 1.8mm;
    overflow: hidden;
  }
  .win-title {
    display: flex;
    align-items: center;
    gap: 1.6mm;
    height: 5.5mm;
    padding-left: 2.2mm;
    background: linear-gradient(180deg, #ffffff, #eef2f7);
    border-bottom: 0.25mm solid #d5dce6;
    font-family: "Segoe UI", Tahoma, sans-serif;
    font-size: 7.7pt;
    color: #1c2430;
  }
  .win-ico { flex: none; width: 3mm; height: 3mm; border-radius: 0.7mm; border: 0.25mm solid #5c6b80; }
  .idle-ico { background: linear-gradient(135deg, #3a7bd5 0 50%, #f7c948 50% 100%); }
  .mysql-ico { border-radius: 50%; background: linear-gradient(135deg, #f29111 0 48%, #00758f 52% 100%); border-color: #1b2a44; }
  .win-title-text { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; letter-spacing: 0.05pt; }
  .win-btns { display: flex; align-self: stretch; }
  .wb {
    width: 7.7mm;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-style: normal;
    font-family: "Segoe UI", Tahoma, sans-serif;
    font-size: 8pt;
    line-height: 1;
    color: #2a3340;
  }
  .wb.close { background: #e2463d; color: #fff; font-size: 8.6pt; }
  .win-menu {
    display: flex;
    gap: 4mm;
    padding: 0.95mm 3.1mm 1mm;
    background: #f6f7f9;
    border-bottom: 0.25mm solid #e0e5eb;
    font-family: "Segoe UI", Tahoma, sans-serif;
    font-size: 7.4pt;
    color: #232b36;
  }
  .win-body { background: #fff; padding: 1.9mm 3.2mm 2.1mm; }
  pre.out {
    margin: 0;
    font-family: Consolas, "Courier New", monospace;
    font-size: 8.05pt;
    line-height: 1.3;
    color: #14181c;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .win-mysql { border-color: #1b2a44; border-bottom: 1.2mm solid #091322; border-right: 0.45mm solid #12243f; background: #0c0c0c; }
  .win-mysql .win-title { background: linear-gradient(180deg, #3475d6 0%, #1b4c9b 100%); border-bottom: 0.3mm solid #0e2b5c; color: #fff; height: 5.8mm; }
  .win-mysql .wb { color: #fff; }
  .win-mysql .wb.close { background: #e2463d; }
  .win-mysql .win-body { background: #0c0c0c; padding: 2mm 3.4mm 2mm; }
  .win-mysql pre.out { font-size: 8.05pt; line-height: 1.3; }
  .o-border { color: #7fb3ff; }
  .o-head { color: #ffd479; font-weight: 700; }
  .o-row { color: #f3f3f3; }
  .o-stat { color: #8fd694; font-style: italic; }
  .o-plain { color: #e9e9e9; }
  .win-status {
    display: flex;
    justify-content: space-between;
    gap: 4mm;
    padding: 0.7mm 3.1mm 0.8mm;
    background: #1d2e4c;
    border-top: 0.25mm solid #35558c;
    color: #d3e2fb;
    font-family: "Segoe UI", Tahoma, sans-serif;
    font-size: 6.6pt;
  }

  .explain {
    display: inline-flex;
    align-items: flex-start;
    gap: 2.2mm;
    max-width: 97%;
    margin-top: 0.3mm;
    padding: 1.6mm 3.2mm 1.8mm 2.5mm;
    background: var(--note);
    border-bottom: 1.1mm solid var(--note-edge);
    border-radius: 1.3mm 1.3mm 2.4mm 1.3mm;
    transform: rotate(var(--tilt2));
  }
  .explain-label {
    flex: none;
    font-family: "Segoe Print", cursive;
    font-weight: 700;
    font-size: 8pt;
    color: var(--note-ink);
    background: #fffdf4;
    border: 0.35mm dashed var(--note-ink);
    border-radius: 0.9mm;
    padding: 0.3mm 1.6mm 0.4mm;
    margin-top: 0.4mm;
    transform: rotate(-1.4deg);
    white-space: nowrap;
  }
  .explain-text { font-family: "Ink Free", "Segoe Print", cursive; font-size: 10.2pt; line-height: 1.18; color: #2c251c; padding-top: 0.3mm; }
</style>
</head>
<body>

  <!-- ============================ SOLUTIONS ============================ -->
  ${groupsHtml}

</body>
</html>`
}
