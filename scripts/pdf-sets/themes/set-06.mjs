import { esc } from "../utils.mjs"
import { renderTheme, FLOW_H } from "./_handmade.mjs"

export const theme = { name: "Old School Typewriter File" }

const SEC = {
  A: { c: "#3a4f66", cs: "#e8e3d2", cd: "#243342" },
  B: { c: "#5a4630", cs: "#eee5cf", cd: "#3c2c1a" },
  C: { c: "#7a3a2e", cs: "#f1dfd6", cd: "#542219" },
  D: { c: "#4b4a63", cs: "#e8e5ee", cd: "#302f46" },
  E: { c: "#4e5b32", cs: "#e8ecd9", cd: "#313c1c" },
  F: { c: "#6a3f5a", cs: "#efe2ea", cd: "#48263c" },
  G: { c: "#365d63", cs: "#dfeaeb", cd: "#204146" },
  H: { c: "#6b4c1f", cs: "#efe6d2", cd: "#493111" },
}
const sc = (s) => SEC[s] || SEC.A

const TIPS = {
  A: "Trace every loop on rough paper before typing the final program.",
  B: "Write the base case first and test the function with a small number.",
  C: "Close files after use. Use 'rb' and 'wb' for binary files with pickle.",
  D: "Remember: Stack = LIFO, Queue = FIFO. Trace the list after each step.",
  E: "Binary search needs sorted data; show the list after every sorting pass.",
  F: "Call commit() to save changes and close() to end the connection.",
  G: "Run one query at a time and re-check spelling of table and column names.",
  H: "The finally block always executes, even when an exception is raised.",
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
body { margin: 0; font-family: "Courier New", "Lucida Console", monospace; color: #2b241b; background: #e9dfc8; }
.sheet, .sheet * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sheet {
  position: relative; width: 210mm; height: 297mm; overflow: hidden;
  page-break-after: always; break-after: page;
  padding: 7.5mm 9mm 12mm 11mm;
  background-color: #f5edda;
  background-image:
    radial-gradient(circle at 18% 22%, rgba(160,125,70,.12) 0 1.2px, transparent 1.8px),
    radial-gradient(circle at 72% 64%, rgba(130,100,55,.1) 0 1px, transparent 1.6px),
    linear-gradient(90deg, rgba(155,60,50,.22) 0 1px, transparent 1px),
    linear-gradient(180deg, rgba(255,255,255,.28), rgba(120,90,40,.08));
  background-size: 17px 19px, 23px 27px, auto, auto;
  box-shadow: inset 0 0 35px rgba(120,90,45,.16);
}
.sheet:last-child { page-break-after: auto; break-after: auto; }
.sheet::before { content: ""; position: absolute; left: 28px; top: 0; bottom: 0; width: 1px; background: rgba(155,60,50,.38); z-index: 1; }
.sheet::after { content: ""; position: absolute; left: 31px; top: 0; bottom: 0; width: 1px; background: rgba(155,60,50,.2); z-index: 1; }

.topbar { position: relative; z-index: 4; height: 34px; display: flex; align-items: center; gap: 8px; padding: 0 2px 5px; margin-bottom: 7px; border-bottom: 3px double #3b3023; }
.top-tag { font: bold 11.5px/1 "Courier New", monospace; letter-spacing: .7px; color: #2b241b; text-transform: uppercase; white-space: nowrap; }
.top-doodle { font: bold 11px/1 "Courier New", monospace; color: #8b3a2e; letter-spacing: 1px; white-space: nowrap; }
.top-page { margin-left: auto; font: bold 10.5px/1 "Courier New", monospace; color: #7c2f24; border: 1.5px solid #7c2f24; padding: 3px 7px 4px; transform: rotate(-1deg); white-space: nowrap; background: rgba(255,250,235,.55); }

.footer { position: absolute; left: 0; right: 0; bottom: 0; height: 35px; z-index: 6; display: flex; align-items: center; gap: 8px; padding: 0 11px; background: #e9dec3; border-top: 3px double #3b3023; font: bold 9.6px/1.2 "Courier New", monospace; color: #2b241b; }
.footer .f-rem { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.footer .f-stamp { flex: none; color: #7c2f24; border: 1px solid #7c2f24; padding: 2px 4px; font-size: 8.8px; transform: rotate(1deg); background: rgba(255,250,235,.5); white-space: nowrap; }
.footer .f-page { flex: none; background: #f9f3e3; border: 1.5px solid #3b3023; padding: 3px 6px; white-space: nowrap; color: #2b241b; }

.flow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: 11px; }
.sechead { flex: none; height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 9px; background: var(--cs); border: 2px solid var(--c); border-left: 7px double var(--c); color: var(--cd); box-shadow: 2px 2px 0 rgba(70,55,30,.18); }
.sechead .sec-letter { color: var(--c); font: bold 11px/1 "Courier New", monospace; letter-spacing: .6px; text-transform: uppercase; white-space: nowrap; }
.sechead .sec-title { font: bold 12.3px/1 "Courier New", monospace; text-transform: uppercase; letter-spacing: .2px; color: #2b241b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sechead .sec-range { margin-left: auto; font: bold 9.6px/1 "Courier New", monospace; color: var(--cd); background: #fbf5e6; border: 1px solid var(--c); padding: 3px 5px; white-space: nowrap; }

.qcard { flex: none; position: relative; background: rgba(255,250,235,.78); border: 1.8px solid #4a3b2a; border-top: 3px double #4a3b2a; border-bottom: 3px double #4a3b2a; padding: 8px 11px 9px; box-shadow: 2px 3px 0 rgba(80,60,30,.14); }
.qcard::after { content: "SOLVED"; position: absolute; right: 11px; top: 7px; font: bold 8.6px/1 "Courier New", monospace; letter-spacing: 1px; color: rgba(145,46,36,.65); border: 1.5px solid rgba(145,46,36,.6); padding: 3px 5px; transform: rotate(4deg); pointer-events: none; }
.qhead { display: flex; gap: 8px; align-items: flex-start; }
.qbadge { flex: none; min-width: 40px; height: 25px; background: #f9f2df; border: 1.8px solid #4a3b2a; color: #2b241b; font: bold 11.5px/22px "Courier New", monospace; text-align: center; letter-spacing: .4px; box-shadow: 1.5px 1.5px 0 rgba(80,60,30,.18); padding: 0 4px; margin-right: 46px; }
.qmain { flex: 1; min-width: 0; }
.qmeta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-bottom: 1px; }
.sec-chip { font: bold 9px/1.2 "Courier New", monospace; text-transform: uppercase; letter-spacing: .3px; color: var(--cd); background: var(--cs); border: 1px solid var(--c); padding: 1px 5px 2px; }
.lang-chip { font: bold 9px/1.2 "Courier New", monospace; text-transform: uppercase; color: #5e4a00; background: #f6e7a8; border: 1px dashed #8e761c; padding: 1px 5px 2px; }
.qprompt { margin: 1px 0 2px; font: bold 12.4px/1.3 "Courier New", monospace; color: #1f1a13; padding-right: 4px; }
.concept { font: 11px/1.34 "Courier New", monospace; color: #4e4030; }
.concept .clab { font-weight: bold; color: var(--cd); text-transform: uppercase; }

.codebox { margin-top: 6px; background: #f8f1de; border: 1.5px dashed #6e5b44; border-left: 4px solid var(--c); padding: 5px 7px 6px; }
.code-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 2px; border-bottom: 1px dotted #8a785f; padding-bottom: 2px; }
.cap-lab { font: bold 10.2px/1.25 "Courier New", monospace; text-transform: uppercase; letter-spacing: .4px; color: var(--cd); }
.filepill { font: bold 9.2px/1.2 "Courier New", monospace; color: #6c5b45; white-space: nowrap; }
pre.code { margin: 0; padding: 4px 6px 5px; background: rgba(255,252,243,.72); border: 1px solid rgba(100,82,55,.28); font: 10.7px/1.38 "Courier New", monospace; color: #211b13; white-space: pre-wrap; overflow-wrap: anywhere; }

.filenote { margin-top: 6px; border: 1.5px dashed #6e5b44; background: #fff8df; padding: 4px 8px 6px; }
.fn-head { font: bold 9.8px/1.35 "Courier New", monospace; text-transform: uppercase; color: var(--cd); }
.fn-body { font: 10.4px/1.4 "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; color: #3a2f20; }

.outblock { margin-top: 6px; }
.outcap { margin-bottom: 3px; }
.outcap .hl { font: bold 10.1px/1.2 "Courier New", monospace; text-transform: uppercase; color: #3b2f1e; border-bottom: 2px solid var(--c); padding-bottom: 1px; }
.win { border: 2px solid; border-color: #fdfaf0 #5c5140 #5c5140 #fdfaf0; background: #d4ccb8; padding: 2px; box-shadow: 2px 2px 0 rgba(70,55,30,.22); }
.win .wtitle { height: 21px; display: flex; align-items: center; gap: 5px; padding: 0 4px 0 6px; background: linear-gradient(90deg, #1a2f55 0%, #3a5a92 100%); color: #fff; font: bold 10px/1 "Courier New", monospace; letter-spacing: .2px; }
.win .wtitle .wico { width: 13px; height: 13px; background: #d4ccb8; color: #1a2f55; font: bold 8px/13px "Courier New", monospace; text-align: center; flex: none; }
.win .wtitle .wbtns { margin-left: auto; display: flex; gap: 1px; }
.win .wtitle .wbtn { width: 15px; height: 14px; display: inline-flex; align-items: center; justify-content: center; background: #d4ccb8; color: #111; border: 1px solid; border-color: #fff #3a3327 #3a3327 #fff; font: bold 9px/1 "Courier New", monospace; font-style: normal; }
.wmenu { height: 16px; display: flex; align-items: center; gap: 11px; padding: 0 7px; background: #d4ccb8; border-bottom: 1px solid #8a806d; font: 9.2px/1 "Courier New", monospace; color: #1e1a14; }
.wtitle.mysql-title { background: linear-gradient(90deg, #1b1b1b 0%, #4b4b4b 100%); }
pre.outpre { margin: 0; padding: 5px 7px 6px; font: 10.7px/1.4 "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; background: #fffdf7; color: #17130d; border: 1px solid #9d9179; }
pre.outpre.mysql { background: #11100e; color: #f6efdb; border-color: #11100e; }

.explain { margin-top: 6px; background: rgba(246,235,203,.75); border: 1.5px dashed #6e5b44; padding: 5px 8px 6px; font: 11px/1.4 "Courier New", monospace; color: #3a3022; }
.explain b { font-weight: bold; color: #7c2f24; text-transform: uppercase; }

.pagefiller { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.fillcard { width: 89%; background: #fbf4df; border: 2px dashed #6e5b44; border-top: 3px double #6e5b44; border-bottom: 3px double #6e5b44; padding: 9px 12px; display: flex; align-items: center; gap: 10px; transform: rotate(-.3deg); box-shadow: 2px 2px 0 rgba(70,55,30,.14); }
.fill-ico { width: 34px; height: 34px; flex: none; border: 2px solid #7c2f24; color: #7c2f24; font: bold 19px/30px "Courier New", monospace; text-align: center; transform: rotate(-3deg); }
.fill-txt { font: bold 10.8px/1.42 "Courier New", monospace; color: #2b241b; }
.fill-txt b { color: #7c2f24; text-transform: uppercase; }
.fill-sub { display: block; margin-top: 2px; font-weight: normal; font-size: 9.8px; color: #5a4a35; }

/* cover */
.coverflow { position: relative; z-index: 3; height: 1008px; display: flex; flex-direction: column; gap: 10px; }
.folder-tab { align-self: flex-start; background: #d8c294; border: 1.8px solid #5a4630; border-bottom: 0; padding: 4px 16px 5px 12px; font: bold 10px/1 "Courier New", monospace; text-transform: uppercase; letter-spacing: .8px; color: #3d2c18; margin-bottom: -10px; clip-path: polygon(0 0, 100% 0, 93% 100%, 0 100%); }
.cv-top { position: relative; border: 2.5px double #433424; background: rgba(255,250,235,.8); padding: 12px 14px 10px; text-align: center; box-shadow: 4px 4px 0 rgba(80,60,30,.15); }
.cv-stamp { position: absolute; right: 16px; top: 15px; border: 2.5px solid rgba(145,46,36,.7); color: rgba(145,46,36,.78); font: bold 13px/1.05 "Courier New", monospace; letter-spacing: 1px; text-align: center; padding: 5px 7px; transform: rotate(7deg); background: rgba(255,250,235,.5); }
.cv-stamp small { display: block; font-size: 8px; letter-spacing: .6px; margin-top: 2px; }
.cv-set { display: inline-block; font: bold 11px/1 "Courier New", monospace; letter-spacing: 1.2px; color: #f8f0dc; background: #3d3020; padding: 4px 10px; text-transform: uppercase; }
.cv-top h1 { margin: 6px 0 0; font: bold 28px/1.15 "Courier New", monospace; letter-spacing: -.6px; color: #231c13; text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 4px; }
.cv-top h1 span { color: #7c2f24; }
.cv-top h2 { margin: 5px 0 5px; font: bold 16px/1.2 "Courier New", monospace; text-transform: uppercase; letter-spacing: 1.2px; color: #3e3020; }
.cv-meta { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; }
.cv-meta span { font: bold 9.4px/1.2 "Courier New", monospace; text-transform: uppercase; border: 1px solid #5b4a35; background: #fbf3de; padding: 2px 7px; color: #33291d; }
.cv-grid { display: flex; gap: 12px; align-items: flex-start; }
.cv-left { flex: 1.1; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.cv-right { flex: .9; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.type-table { width: 100%; border-collapse: collapse; background: rgba(255,251,240,.82); font: 9.5px/1.25 "Courier New", monospace; }
.type-table caption { caption-side: top; text-align: left; font: bold 9.6px/1.4 "Courier New", monospace; text-transform: uppercase; color: #443322; padding-bottom: 2px; }
.type-table th { border: 1.5px solid #4a3b2a; background: #e3d3ae; padding: 3px 4px; text-align: left; text-transform: uppercase; font-size: 9px; }
.type-table td { border: 1.5px solid #6b5942; padding: 2.5px 4px; }
.type-table tr:nth-child(even) td { background: rgba(232,220,190,.55); }
.type-table.fees th { background: #d9d3b4; }
.cv-box { border: 1.7px solid #5a4630; background: rgba(255,251,240,.78); padding: 8px 10px; box-shadow: 2px 2px 0 rgba(80,60,30,.13); }
.cv-box h3 { margin: 0 0 3px; padding-bottom: 2px; border-bottom: 1.5px dashed #6b5942; font: bold 10px/1.3 "Courier New", monospace; text-transform: uppercase; letter-spacing: .5px; color: #7c2f24; }
.cv-box p, .cv-box li { margin: 0 0 1px; font: 10.3px/1.42 "Courier New", monospace; color: #332a1e; }
.cv-box ol { margin: 0; padding-left: 17px; }
.cv-box.reminder { background: #f7e8bb; border-style: double; border-width: 2.5px; }
.big-count { display: flex; align-items: center; gap: 9px; }
.big-count .num { width: 52px; height: 52px; flex: none; border: 2.5px double #7c2f24; color: #7c2f24; font: bold 26px/47px "Courier New", monospace; text-align: center; background: #fbf3de; }
.big-count .txt { font: bold 10.3px/1.42 "Courier New", monospace; color: #332a1e; }
.big-count .txt b { color: #7c2f24; }
.belongs { border: 1.5px dashed #5a4630; background: rgba(255,251,240,.65); padding: 7px 9px; font: bold 10.6px/1.7 "Courier New", monospace; color: #332a1e; }
.belongs i { display: inline-block; min-width: 92px; border-bottom: 1.5px solid #4a3b2a; height: 11px; }
.seclist { display: flex; flex-wrap: wrap; gap: 4px; }
.seclist span { font: bold 9px/1.25 "Courier New", monospace; border: 1px solid var(--c); background: var(--cs); color: var(--cd); padding: 2px 5px; }
.seclist b { color: var(--c); }

/* contents */
.idxwrap { position: relative; z-index: 3; height: 1008px; overflow: hidden; }
.idx-head { display: flex; align-items: flex-end; justify-content: space-between; border-bottom: 3px double #3b3023; margin-bottom: 8px; padding-bottom: 4px; }
.idx-head h2 { margin: 0; font: bold 24px/1.1 "Courier New", monospace; text-transform: uppercase; letter-spacing: 1.5px; color: #2b241b; }
.idx-head h2 span { color: #7c2f24; }
.idx-sub { font: bold 9.8px/1.25 "Courier New", monospace; text-transform: uppercase; color: #5a4630; border: 1px solid #5a4630; padding: 3px 6px; background: #fbf3de; }
.idxgroup { margin-bottom: 7px; }
.idxsec { display: flex; align-items: center; gap: 6px; background: var(--cs); border: 1.5px solid var(--c); border-left: 6px double var(--c); color: var(--cd); padding: 3px 7px; font: bold 10.5px/1.3 "Courier New", monospace; text-transform: uppercase; letter-spacing: .3px; }
.idxsec .n { background: var(--c); color: #fbf5e6; width: 18px; height: 18px; line-height: 18px; text-align: center; font-size: 9.5px; flex: none; }
.idxsec .cnt { margin-left: auto; font-weight: normal; font-size: 9px; white-space: nowrap; }
.idxrow { display: flex; align-items: center; gap: 7px; border-bottom: 1px dotted #7a6851; padding: 3px 5px; font: 11px/1.3 "Courier New", monospace; color: #2b241b; background: rgba(255,251,240,.35); }
.idxrow:nth-child(even) { background: rgba(237,225,197,.35); }
.idxrow .qn { flex: none; font-weight: bold; color: var(--cd); width: 33px; }
.idxrow .qt { flex: 1; min-width: 0; }
.idxrow .qs { flex: none; width: 18px; height: 18px; line-height: 18px; text-align: center; background: var(--c); color: #fbf5e6; font: bold 9.5px/18px "Courier New", monospace; }
.idxfoot { margin-top: 5px; text-align: center; font: italic 10px/1.35 "Courier New", monospace; color: #5a4a35; }
`

function topbar(data, page, total, tag) {
  const t = tag === "solutions" ? "Solutions \u2014 Program Listings" : tag
  return `<div class="topbar">
    <span class="top-tag">${t}</span>
    <span class="top-doodle">/ ${esc(data.label)} /</span>
    <span class="top-page">Page ${page} of ${total}</span>
  </div>`
}

function footer(data, page, total) {
  return `<div class="footer">
    <span class="f-rem">&#9986; SPIRAL BINDING REMINDER: PRINT SINGLE-SIDED AND BIND ALONG THE LEFT EDGE BEFORE SUBMITTING.</span>
    <span class="f-stamp">FILE COPY</span>
    <span class="f-page">${esc(data.label)} &middot; ${page}/${total}</span>
  </div>`
}

function sectionHead(g) {
  const c = sc(g.section)
  const nums = g.questions.map((q) => q.number)
  const range = nums.length === 1 ? `Q${nums[0]}` : `Q${nums[0]}&ndash;Q${nums[nums.length - 1]}`
  return `<div class="sechead" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};">
    <span class="sec-letter">Section ${esc(g.section)}</span>
    <span class="sec-title">${esc(g.title)}</span>
    <span class="sec-range">${range} / ${g.questions.length} Q</span>
  </div>`
}

function renderCard(q) {
  const c = sc(q.section)
  const isSql = q.language === "SQL"
  const isMysql = q.outputKind === "mysql"
  const fname = `Q${String(q.number).padStart(2, "0")}_${q.key}.${isSql ? "sql" : "py"}`
  const outTitle = isMysql ? "MySQL 8.0 Command Line Client" : "IDLE Shell 3.12.4"
  const outCap = isMysql ? "Output \u2014 MySQL Command Line Client" : "Output \u2014 IDLE Shell"
  const menu = isMysql ? "" : `<div class="wmenu"><span>File</span><span>Edit</span><span>Shell</span><span>Debug</span><span>Options</span><span>Window</span><span>Help</span></div>`
  const file = q.fileSample
    ? `<div class="filenote"><div class="fn-head">Attached sample file &mdash; ${esc(q.fileSample.name)}</div><div class="fn-body">${esc(q.fileSample.text)}</div></div>`
    : ""
  return `<article class="qcard" data-q="${q.number}" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};">
    <div class="qhead">
      <span class="qbadge">Q.${String(q.number).padStart(2, "0")}</span>
      <div class="qmain">
        <div class="qmeta"><span class="sec-chip">Section ${esc(q.section)} / ${esc(q.sectionTitle)}</span><span class="lang-chip">${esc(q.language)}</span></div>
        <div class="qprompt">${esc(q.prompt)}</div>
        <div class="concept"><span class="clab">Concept:</span> ${esc(q.concept)}</div>
      </div>
    </div>
    <div class="codebox">
      <div class="code-top"><span class="cap-lab">${esc(q.codeLabel)}</span><span class="filepill">${esc(fname)}</span></div>
      <pre class="code">${esc(q.code)}</pre>
    </div>
    ${file}
    <div class="outblock">
      <div class="outcap"><span class="hl">${outCap}</span></div>
      <div class="win">
        <div class="wtitle${isMysql ? " mysql-title" : ""}"><span class="wico">${isMysql ? "DB" : "Py"}</span><span>${esc(outTitle)}</span><span class="wbtns"><span class="wbtn">_</span><span class="wbtn">&#9633;</span><span class="wbtn">&times;</span></span></div>
        ${menu}
        <pre class="outpre${isMysql ? " mysql" : ""}">${esc(q.output)}</pre>
      </div>
    </div>
    <div class="explain"><b>Remark:</b> ${esc(q.explanation)}</div>
  </article>`
}

function renderCover(data) {
  const ctx = data.context
  const rows = ctx.students.map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.name)}</td><td>${esc(s.cls)}</td><td>${esc(s.marks)}</td><td>${esc(s.fee)}</td></tr>`).join("")
  const feeRows = ctx.students.map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.fee)}</td></tr>`).join("")
  const secChips = data.groups.map((g) => { const c = sc(g.section); return `<span style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};"><b>${esc(g.section)}</b> ${esc(g.title)} (${g.questions.length})</span>` }).join("")
  return `<section class="sheet cover">
    ${topbar(data, 1, 1, "Practical File Record")}
    <div class="coverflow">
      <div class="folder-tab">CS Practical File &mdash; ${esc(data.label)}</div>
      <div class="cv-top">
        <div class="cv-stamp">SOLVED<small>30 / 30</small></div>
        <span class="cv-set">${esc(data.label)} &middot; Old School Typewriter File</span>
        <h1>Class XII Computer Science <span>(083)</span></h1>
        <h2>Assignment &amp; Solution Reference</h2>
        <div class="cv-meta"><span>${esc(data.totalQuestions)} Questions</span><span>${data.groups.length} Sections A&ndash;H</span><span>Python 3 + MySQL 8.0</span><span>Complete File Copy</span></div>
      </div>
      <div class="cv-grid">
        <div class="cv-left">
          <table class="type-table">
            <caption>Record table 1 &mdash; database ${esc(ctx.dbCap)} (${esc(ctx.db)}) / table ${esc(ctx.table)}</caption>
            <thead><tr><th>Roll</th><th>Name</th><th>Class</th><th>Marks</th><th>Fee</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <table class="type-table fees">
            <caption>Record table 2 &mdash; fee table: ${esc(ctx.feeTable)}</caption>
            <thead><tr><th>Roll</th><th>Fee paid</th></tr></thead>
            <tbody>${feeRows}</tbody>
          </table>
          <div class="cv-box reminder">
            <h3>&#9986; Spiral binding reminder</h3>
            <p>Print this file single-sided and bind along the LEFT edge with a spiral or ribbon before submitting. Keep all pages in serial order and write your name on the cover.</p>
          </div>
        </div>
        <div class="cv-right">
          <div class="cv-box">
            <h3>File summary</h3>
            <div class="big-count"><span class="num">${esc(String(data.totalQuestions))}</span><span class="txt"><b>Questions solved</b><br>${data.groups.length} sections (A to H)<br>code, output &amp; remarks</span></div>
          </div>
          <div class="cv-box">
            <h3>Instructions</h3>
            <ol><li>Read the question and concept.</li><li>Copy the program neatly in your file.</li><li>Run and match each output line.</li><li>Learn the remark before the exam.</li></ol>
          </div>
          <div class="cv-box">
            <h3>Database file</h3>
            <p><b>Database:</b> ${esc(ctx.dbCap)} (${esc(ctx.db)})<br><b>Table:</b> ${esc(ctx.table)}<br><b>Fee table:</b> ${esc(ctx.feeTable)}<br><b>Questions:</b> ${esc(data.totalQuestions)}</p>
          </div>
          <div class="belongs">Name: <i></i> Roll: <i style="min-width:50px;"></i><br>Class: <i></i> Section: <i style="min-width:50px;"></i><br>Date: <i></i> Sign: <i style="min-width:52px;"></i></div>
        </div>
      </div>
      <div class="cv-box" style="padding:6px 9px;">
        <h3 style="display:inline;border:0;margin-right:6px;">Sections in this file:</h3>
        <span class="seclist">${secChips}</span>
      </div>
      <div class="idxfoot">A4 &middot; single-sided &middot; file copy &middot; &ldquo;${esc(data.label)}&rdquo; &middot; ${esc(data.totalQuestions)} questions with code, output and remarks</div>
    </div>
    ${footer(data, 1, 1)}
  </section>`
}

function renderContents(data, partGroups, page, total, partNo, partTotal, from, to) {
  const html = partGroups.map((g) => {
    const c = sc(g.section)
    const rows = g.questions.map((q) => {
      const qc = sc(q.section)
      return `<div class="idxrow" style="--c:${qc.c};--cs:${qc.cs};--cd:${qc.cd};">
        <span class="qn">Q.${String(q.number).padStart(2, "0")}</span>
        <span class="qt">${esc(q.prompt)}</span>
        <span class="qs">${esc(q.section)}</span>
      </div>`
    }).join("")
    return `<div class="idxgroup" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};">
      <div class="idxsec"><span class="n">${esc(g.section)}</span><span>Section ${esc(g.section)} &mdash; ${esc(g.title)}${g.partial ? " (continued)" : ""}</span><span class="cnt">${g.questions.length} question${g.questions.length === 1 ? "" : "s"}</span></div>
      ${rows}
    </div>`
  }).join("")
  return `<section class="sheet contents">
    ${topbar(data, page, total, "Table of Contents")}
    <div class="idxwrap">
      <div class="idx-head"><h2>Contents <span>/</span></h2><div class="idx-sub">Part ${partNo} of ${partTotal} &middot; Q${from}&ndash;Q${to}</div></div>
      ${html}
      <div class="idxfoot">-- Program listings, outputs and remarks begin on the next page --</div>
    </div>
    ${footer(data, page, total)}
  </section>`
}

export function render(setData) {
  return renderTheme(setData, theme, {
    css: CSS,
    renderTopbar: topbar,
    renderFooter: footer,
    renderSectionHead: sectionHead,
    renderCard,
    renderCover,
    renderContents,
    renderFiller: ({ data, pg, isLast }) => {
      const last = pg.blocks[pg.blocks.length - 1]
      const s = last?.q?.section || data.groups[data.groups.length - 1].section
      const title = isLast ? "END OF FILE \u2014 ALL 30 QUESTIONS COMPLETED" : `Typist remark for Section ${s} \u2014 ${data.groups.find((g) => g.section === s)?.title || ""}`
      const text = isLast
        ? "Check the page order, sign the practical file and bind it along the left edge before submission."
        : TIPS[s] || "Rewrite the program once from memory before the exam."
      return `<div class="pagefiller"><div class="fillcard">
        <span class="fill-ico">&#10003;</span>
        <div class="fill-txt"><b>${esc(title)}</b> ${esc(text)}<span class="fill-sub">-- File copy verified for Set ${String(data.id).padStart(2, "0")} --</span></div>
      </div></div>`
    },
  })
}
