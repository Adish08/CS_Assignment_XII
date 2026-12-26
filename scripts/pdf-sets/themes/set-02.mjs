import { esc } from "../utils.mjs"
import { renderTheme, chunkGroups, FLOW_H } from "./_handmade.mjs"

export const theme = { name: "MS Word 2003 Beginner" }

const SEC = {
  A: { c: "#2f62b5", cs: "#e4eefc", cd: "#173f7a" },
  B: { c: "#1a8a8a", cs: "#dff5f4", cd: "#0d5a5a" },
  C: { c: "#b5651d", cs: "#fbeede", cd: "#7a400c" },
  D: { c: "#6a4fb3", cs: "#ece7fa", cd: "#453080" },
  E: { c: "#3b8a2f", cs: "#e5f4df", cd: "#255f1b" },
  F: { c: "#c0392b", cs: "#fbe5e2", cd: "#852216" },
  G: { c: "#2a7fb8", cs: "#e1f1fb", cd: "#17557f" },
  H: { c: "#a63b8a", cs: "#f8e4f3", cd: "#74235e" },
}
const sec = (s) => SEC[s] || SEC.A

const TIPS = {
  A: "Dry run your loop on paper first, then type the program neatly in your practical file.",
  B: "Write the base case of every recursive function before the recursive call.",
  C: "Close every file after use. Binary files need 'rb' or 'wb' and pickle.load().",
  D: "Stack is LIFO (append / pop) and Queue is FIFO (append / pop(0)).",
  E: "Binary search needs a sorted list. Show the list after each sorting pass.",
  F: "Call commit() after changes and close() at the end. Use %s placeholders.",
  G: "Run one query at a time at the mysql> prompt and check quotes carefully.",
  H: "The finally block always runs. Read file questions line by line.",
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
body { margin: 0; font-family: "Times New Roman", Georgia, serif; color: #1c1c1c; background: #fff; }
.sheet, .sheet * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sheet {
  position: relative; width: 210mm; height: 297mm; overflow: hidden;
  page-break-after: always; break-after: page;
  padding: 4px 9mm 0;
  background: #ffffff;
  border-top: 3px solid #2457a6;
}
.sheet:last-child { page-break-after: auto; break-after: auto; }

/* Word 2003 window chrome */
.topbar { position: relative; z-index: 8; height: 66px; margin: 0 -9mm 4px; background: #d6e2f5; border-bottom: 1px solid #8ba0c4; }
.w-title { height: 21px; display: flex; align-items: center; gap: 6px; padding: 0 8px; background: linear-gradient(90deg, #184a9c 0%, #2f72cf 55%, #5aa0ec 100%); color: #fff; font: bold 11px/1 Tahoma, Arial, sans-serif; text-shadow: 1px 1px 1px #102f66; }
.w-title .w-icon { width: 14px; height: 14px; background: #fff; color: #1d57b0; font: bold 10px/14px Georgia, serif; text-align: center; border-radius: 2px; text-shadow: none; }
.w-title .w-btns { margin-left: auto; display: flex; gap: 2px; }
.w-title .w-btns i { display: block; width: 16px; height: 15px; border: 1px solid #fff; background: #3f7bd4; color: #fff; font: normal 10px/13px Tahoma, sans-serif; text-align: center; font-style: normal; }
.w-title .w-btns i.x { background: #d9534f; }
.w-menu { height: 17px; display: flex; align-items: center; gap: 13px; padding: 0 10px; background: #ece9d8; border-bottom: 1px solid #aca899; font: 10px/1 Tahoma, Arial, sans-serif; color: #1c1c1c; }
.w-tools { height: 27px; display: flex; align-items: center; gap: 4px; padding: 0 8px; background: linear-gradient(180deg, #f7f4e8 0%, #ded9c8 100%); border-bottom: 1px solid #aca899; font: 9px/1 Tahoma, Arial, sans-serif; color: #333; }
.w-tools .tb { display: inline-flex; align-items: center; justify-content: center; height: 18px; min-width: 21px; padding: 0 5px; border: 1px solid transparent; border-radius: 2px; background: #fff; font-weight: bold; }
.w-tools .tb.plain { background: transparent; }
.w-tools .tb.on { background: #c9d8f2; border-color: #7d9dcf; }
.w-tools .sep { width: 1px; height: 17px; background: #aca899; margin: 0 3px; }
.w-tools .ruler { flex: 1; height: 13px; margin-left: 8px; border: 1px solid #aca899; background: repeating-linear-gradient(90deg, #fdfbf3 0 9px, #9b9b8b 9px 10px); opacity: .85; }
.page-tag { margin-left: 5px; font: bold 10px/1 Tahoma, sans-serif; color: #2457a6; background: #fff; border: 1px solid #8ba0c4; padding: 3px 7px; white-space: nowrap; }

/* Footer like Word status bar */
.footer {
  position: absolute; left: 0; right: 0; bottom: 0; height: 33px; z-index: 9;
  display: flex; align-items: center; gap: 7px; padding: 0 10px;
  background: #ece9d8; border-top: 1px solid #aca899;
  font: 9px/1.15 Tahoma, Arial, sans-serif; color: #333;
}
.footer .f-rem { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #5c3b00; background: #fff7cf; border: 1px solid #d9c26b; padding: 3px 6px; }
.footer .f-stat { flex: none; border-left: 1px solid #aca899; padding: 0 6px; white-space: nowrap; color: #222; }
.footer .f-page { flex: none; background: #fff; border: 1px solid #aca899; padding: 3px 7px; white-space: nowrap; font-weight: bold; color: #2457a6; }

/* Flow + cards */
.flow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: 11px; margin-top: 2px; }
.sechead {
  flex: none; height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 9px;
  background: linear-gradient(180deg, var(--cs) 0%, #fff 100%);
  border: 1.5px solid var(--c); border-left: 8px solid var(--c); color: var(--cd);
  box-shadow: 2px 2px 0 #d8d8d8;
}
.sechead .sec-letter { background: var(--c); color: #fff; font: bold 11px/1 Tahoma, Arial, sans-serif; padding: 4px 7px; white-space: nowrap; }
.sechead .sec-title { font: bold 14px/1 "Times New Roman", Georgia, serif; letter-spacing: .2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sechead .sec-range { margin-left: auto; font: 10px/1 Tahoma, Arial, sans-serif; color: var(--cd); background: #fff; border: 1px solid var(--c); padding: 3px 6px; white-space: nowrap; }

.qcard {
  flex: none; position: relative; background: #fff;
  border: 2px solid var(--c); outline: 1px solid #fff; box-shadow: 0 0 0 1px var(--c), 3px 3px 0 #dcdcdc;
  padding: 8px 11px 9px;
}
.qcard::before { content: ""; position: absolute; left: 3px; top: 3px; width: 5px; height: 5px; background: var(--c); }
.qcard::after { content: ""; position: absolute; right: 3px; bottom: 3px; width: 5px; height: 5px; background: var(--c); }
.qhead { display: flex; gap: 8px; align-items: flex-start; }
.qbadge {
  flex: none; min-width: 38px; height: 27px; background: linear-gradient(180deg, #5b8fe0 0%, #2861bd 100%);
  border: 1px solid #173f7a; color: #fff; font: bold 12px/25px Tahoma, Arial, sans-serif; text-align: center;
  box-shadow: 1px 1px 0 #fff, 2px 2px 0 #9bb4d6; padding: 0 3px;
}
.qmain { flex: 1; min-width: 0; }
.qmeta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-bottom: 1px; }
.sec-chip { font: bold 9.5px/1.2 Tahoma, Arial, sans-serif; background: var(--cs); color: var(--cd); border: 1px solid var(--c); padding: 2px 6px; }
.lang-chip { font: 9.5px/1.2 Tahoma, Arial, sans-serif; background: #fff7cf; color: #6b4a00; border: 1px solid #d9c26b; padding: 2px 6px; }
.qprompt { margin: 1px 0 2px; font: bold 13px/1.26 "Times New Roman", Georgia, serif; color: #111; }
.concept { font: italic 11.2px/1.32 "Times New Roman", Georgia, serif; color: #444; }
.concept .clab { font: bold 10.5px/1.3 Tahoma, Arial, sans-serif; font-style: normal; color: var(--cd); }

.codebox { margin-top: 6px; border: 1px solid #a9b8cf; background: #f7f9fd; padding: 5px 7px 6px; }
.code-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px; }
.cap-lab { font: bold 10.8px/1.2 Tahoma, Arial, sans-serif; color: #173f7a; border-bottom: 2px solid #7ba4dc; padding-bottom: 1px; }
.filepill { font: 9.5px/1.2 Tahoma, Arial, sans-serif; color: #555; white-space: nowrap; }
pre.code { margin: 0; padding: 5px 7px; background: #fff; border: 1px solid #cfd8e6; font: 10.8px/1.38 "Courier New", Consolas, monospace; color: #111; white-space: pre-wrap; overflow-wrap: anywhere; }

.filenote { margin-top: 6px; border: 1px dashed var(--c); background: #fffdf2; padding: 4px 8px 6px; }
.fn-head { font: bold 10.2px/1.35 Tahoma, Arial, sans-serif; color: var(--cd); }
.fn-body { font: 10.4px/1.4 "Courier New", Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; color: #2b2b2b; }

.outblock { margin-top: 6px; }
.outcap { margin-bottom: 3px; }
.outcap .hl { font: bold 10.8px/1.2 Tahoma, Arial, sans-serif; color: #173f7a; border-bottom: 2px solid #7ba4dc; padding-bottom: 1px; }
.win { border: 1px solid #173f7a; background: #fff; box-shadow: 2px 2px 0 #d7d7d7; overflow: hidden; }
.win .wtitle { height: 22px; display: flex; align-items: center; gap: 5px; padding: 0 5px 0 7px; background: linear-gradient(180deg, #4d8ee3 0%, #2561be 55%, #1b4da0 100%); color: #fff; font: bold 10.8px/1 Tahoma, Arial, sans-serif; text-shadow: 1px 1px 1px #0e326b; }
.win .wtitle .wico { width: 14px; height: 14px; background: #fff; color: #1f59b3; font: bold 8px/14px "Courier New", monospace; text-align: center; flex: none; text-shadow: none; }
.win .wtitle .wbtns { margin-left: auto; display: flex; gap: 2px; }
.win .wtitle .wbtn { width: 15px; height: 14px; display: inline-flex; align-items: center; justify-content: center; background: #4d8ee3; border: 1px solid #fff; color: #fff; font: bold 9px/1 Tahoma, sans-serif; font-style: normal; }
.win .wtitle .wbtn.r { background: #d9534f; }
.wmenu { height: 16px; display: flex; align-items: center; gap: 11px; padding: 0 8px; background: #ece9d8; border-bottom: 1px solid #aca899; font: 9.5px/1 Tahoma, Arial, sans-serif; color: #222; }
.wtitle.mysql-title { background: linear-gradient(180deg, #595959 0%, #262626 100%); }
.wtitle.mysql-title .wico { color: #333; }
pre.outpre { margin: 0; padding: 5px 8px 6px; font: 10.8px/1.4 "Courier New", Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; background: #fff; color: #111; }
pre.outpre.mysql { background: #000; color: #f2f2f2; }

.explain { margin-top: 6px; background: var(--cs); border: 1px solid var(--c); border-left: 5px solid var(--c); padding: 5px 9px 6px; font: 11.2px/1.4 "Times New Roman", Georgia, serif; color: #262626; }
.explain b { font-family: Tahoma, Arial, sans-serif; font-size: 10.5px; color: var(--cd); }

.pagefiller { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.fillcard { width: 88%; background: #fffde9; border: 1px solid #c9a227; border-left: 6px solid #c9a227; padding: 9px 13px; display: flex; gap: 10px; align-items: center; box-shadow: 2px 2px 0 #e4e0c8; }
.fill-ico { width: 32px; height: 32px; flex: none; background: #2f62b5; color: #fff; font: bold 18px/30px Tahoma, sans-serif; text-align: center; }
.fill-txt { font: 11.2px/1.4 "Times New Roman", Georgia, serif; color: #2b2b2b; }
.fill-txt b { font: bold 11px/1.3 Tahoma, sans-serif; color: #173f7a; }
.fill-sub { display: block; margin-top: 2px; font: italic 10.4px/1.35 Georgia, serif; color: #63531e; }

/* Cover */
.coverflow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: 10px; margin-top: 2px; }
.doc-banner { background: linear-gradient(90deg, #1d55a8 0%, #4784d8 50%, #1d55a8 100%); color: #fff; text-align: center; font: bold 11px/1 Tahoma, Arial, sans-serif; letter-spacing: 1px; padding: 5px 8px; border: 1px solid #173f7a; }
.cv-main { border: 3px double #2f62b5; background: #fff; padding: 12px 16px 11px; position: relative; box-shadow: 4px 4px 0 #dbe5f4; }
.cv-main::before { content: "W"; position: absolute; right: 13px; top: 11px; width: 38px; height: 38px; background: linear-gradient(145deg, #68a4ef, #1f58ae); color: #fff; font: bold 26px/38px Georgia, serif; text-align: center; border: 2px solid #fff; box-shadow: 0 0 0 1.5px #1f58ae; transform: rotate(4deg); }
.cv-set { display: inline-block; font: bold 12px/1 Tahoma, Arial, sans-serif; background: #1f58ae; color: #fff; padding: 4px 10px; margin-bottom: 5px; }
.cv-main h1 { margin: 0; font: bold italic 31px/1.1 "Times New Roman", Georgia, serif; letter-spacing: -.5px; color: #1b4e9c; text-shadow: 2px 2px 0 #c7d9f5, 3px 3px 0 #8eb2e6; }
.cv-main h1 span { color: #c0392b; }
.cv-main h2 { margin: 4px 0 5px; font: bold 18px/1.15 "Times New Roman", Georgia, serif; color: #2c2c2c; text-decoration: underline; text-decoration-color: #e0a800; text-decoration-thickness: 3px; text-underline-offset: 3px; display: inline-block; }
.cv-meta { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
.cv-meta span { font: 10px/1.2 Tahoma, Arial, sans-serif; border: 1px solid #8ba0c4; background: #f3f7fd; padding: 2px 7px; color: #173f7a; }

.cv-cols { display: flex; gap: 12px; align-items: flex-start; }
.cv-left { flex: 1.15; min-width: 0; }
.cv-right { flex: .85; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.word-table { width: 100%; border-collapse: collapse; font: 10px/1.22 Tahoma, Arial, sans-serif; background: #fff; }
.word-table caption { caption-side: top; text-align: left; font: bold 10.5px/1.4 Tahoma, sans-serif; color: #173f7a; padding-bottom: 2px; }
.word-table th { background: #2f62b5; color: #fff; border: 1px solid #173f7a; padding: 3px 4px; text-align: left; font-weight: bold; }
.word-table td { border: 1px solid #9bb4d6; padding: 2.5px 4px; color: #222; }
.word-table tr:nth-child(even) td { background: #eef4fd; }
.word-table.fees th { background: #3b8a2f; border-color: #255f1b; }
.word-table.fees td { border-color: #a7cfa0; }
.cv-caption { font: italic 9.5px/1.35 Georgia, serif; color: #555; text-align: center; margin-top: 3px; }

.panel { border: 1px solid #8ba0c4; background: #f7faff; padding: 8px 10px; box-shadow: 2px 2px 0 #e2e8f2; }
.panel h3 { margin: 0 0 4px; font: bold 11px/1.2 Tahoma, Arial, sans-serif; color: #1d55a8; border-bottom: 1px solid #c3d3ea; padding-bottom: 3px; }
.panel p, .panel li { margin: 0 0 2px; font: 10.6px/1.42 "Times New Roman", Georgia, serif; color: #222; }
.panel ol { margin: 0; padding-left: 16px; }
.panel.warn { background: #fffbe6; border-color: #d6b656; }
.panel.warn h3 { color: #7a5a00; border-color: #e6d08a; }
.belongs { border: 1px solid #8ba0c4; background: #fff; padding: 7px 10px; font: 11px/1.6 "Times New Roman", Georgia, serif; color: #222; }
.belongs i { display: inline-block; min-width: 96px; border-bottom: 1px solid #333; height: 11px; }
.statline { display: flex; align-items: baseline; gap: 6px; font: 10.5px/1.4 Tahoma, sans-serif; color: #333; }
.statline b { font-size: 20px; color: #2f62b5; }
.seclist { display: flex; flex-wrap: wrap; gap: 4px; }
.seclist span { font: 9.5px/1.25 Tahoma, sans-serif; border: 1px solid var(--c); background: var(--cs); color: var(--cd); padding: 2px 6px; }
.seclist b { color: var(--c); }

/* Contents */
.idxwrap { position: relative; z-index: 3; height: ${FLOW_H}px; overflow: hidden; margin-top: 2px; }
.idx-head { display: flex; align-items: flex-end; justify-content: space-between; border-bottom: 3px double #2f62b5; margin-bottom: 8px; padding-bottom: 4px; }
.idx-head h2 { margin: 0; font: bold italic 25px/1.1 "Times New Roman", Georgia, serif; color: #1b4e9c; text-shadow: 1.5px 1.5px 0 #d3e0f5; }
.idx-sub { font: bold 10px/1.2 Tahoma, sans-serif; color: #173f7a; background: #e9f1fc; border: 1px solid #8ba0c4; padding: 4px 8px; }
.idxgroup { margin-bottom: 7px; }
.idxsec { display: flex; align-items: center; gap: 6px; background: var(--c); color: #fff; padding: 3px 8px; font: bold 11.5px/1.3 Tahoma, Arial, sans-serif; }
.idxsec .n { background: #fff; color: var(--cd); width: 18px; height: 18px; line-height: 18px; text-align: center; font-size: 10px; flex: none; }
.idxsec .cnt { margin-left: auto; font-weight: normal; font-size: 9.5px; opacity: .95; white-space: nowrap; }
.idxrow { display: flex; align-items: center; gap: 7px; border-bottom: 1px dotted #9bb4d6; padding: 3px 6px; font: 11.3px/1.3 "Times New Roman", Georgia, serif; color: #1c1c1c; background: #fff; }
.idxrow:nth-child(even) { background: #f5f8fd; }
.idxrow .qn { flex: none; font: bold 10px/1 Tahoma, sans-serif; color: var(--cd); width: 32px; }
.idxrow .qt { flex: 1; min-width: 0; }
.idxrow .qs { flex: none; width: 18px; height: 18px; line-height: 18px; text-align: center; background: var(--c); color: #fff; font: bold 9.5px/18px Tahoma, sans-serif; }
.idxfoot { margin-top: 5px; text-align: center; font: italic 10.5px/1.3 Georgia, serif; color: #555; }
`

const secColor = (s) => sec(s)

function topbar(data, page, total, tag) {
  const tagText = tag === "solutions" ? "Class XII CS (083)" : tag
  return `<div class="topbar">
    <div class="w-title"><span class="w-icon">W</span><span>Microsoft Word &mdash; CS_Practical_Assignment.doc</span><span class="w-btns"><i>_</i><i>&#9633;</i><i class="x">&times;</i></span></div>
    <div class="w-menu"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Tools</span><span>Table</span><span>Window</span><span>Help</span></div>
    <div class="w-tools">
      <span class="tb">B</span><span class="tb" style="font-style:italic;">I</span><span class="tb" style="text-decoration:underline;">U</span>
      <span class="sep"></span><span class="tb" style="font-weight:normal;">Arial</span><span class="tb" style="font-weight:normal;">12</span>
      <span class="sep"></span><span class="tb plain">&#9776;</span><span class="tb on">&#9635;</span><span class="tb plain">&#128196;</span>
      <span class="ruler"></span><span class="page-tag">${tagText} &middot; Page ${page} of ${total}</span>
    </div>
  </div>`
}

function footer(data, page, total) {
  return `<div class="footer">
    <span class="f-stat" style="border-left:0;">Class XII Computer Science (083)</span>
    <span style="flex:1;"></span>
    <span class="f-stat">${page}/${total}</span>
    <span class="f-page">Page ${page} of ${total}</span>
  </div>`
}

function sectionHead(g) {
  const col = secColor(g.section)
  const nums = g.questions.map((q) => q.number)
  const range = nums.length === 1 ? `Q${nums[0]}` : `Q${nums[0]}&ndash;Q${nums[nums.length - 1]}`
  return `<div class="sechead" style="--c:${col.c};--cs:${col.cs};--cd:${col.cd};">
    <span class="sec-letter">${esc(g.section)}</span>
    <span class="sec-title">${esc(g.title)}</span>
    <span class="sec-range">${range} &middot; ${g.questions.length} question${g.questions.length === 1 ? "" : "s"}</span>
  </div>`
}

function renderCard(q) {
  const col = secColor(q.section)
  const isSql = q.language === "SQL"
  const isMysql = q.outputKind === "mysql"
  const fname = `Q${String(q.number).padStart(2, "0")}_${q.key}.${isSql ? "sql" : "py"}`
  const outTitle = isMysql ? "MySQL 8.0 Command Line Client" : "IDLE Shell 3.12.4"
  const outCap = isMysql ? "Output \u2014 MySQL Command Line Client" : "Output \u2014 IDLE Shell"
  const menu = isMysql
    ? ""
    : `<div class="wmenu"><span>File</span><span>Edit</span><span>Shell</span><span>Debug</span><span>Options</span><span>Window</span><span>Help</span></div>`
  const file = q.fileSample
    ? `<div class="filenote"><div class="fn-head">Inserted sample file &mdash; ${esc(q.fileSample.name)}</div><div class="fn-body">${esc(q.fileSample.text)}</div></div>`
    : ""
  return `<article class="qcard" data-q="${q.number}" style="--c:${col.c};--cs:${col.cs};--cd:${col.cd};">
    <div class="qhead">
      <span class="qbadge">Q${q.number}</span>
      <div class="qmain">
        <div class="qmeta">
          <span class="sec-chip">Section ${esc(q.section)} &middot; ${esc(q.sectionTitle)}</span>
          <span class="lang-chip">${esc(q.language)}</span>
        </div>
        <div class="qprompt">${esc(q.prompt)}</div>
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
        <div class="wtitle${isMysql ? " mysql-title" : ""}">
          <span class="wico">${isMysql ? "DB" : "Py"}</span><span>${esc(outTitle)}</span>
          <span class="wbtns"><span class="wbtn">_</span><span class="wbtn">&#9633;</span><span class="wbtn r">&times;</span></span>
        </div>
        ${menu}
        <pre class="outpre${isMysql ? " mysql" : ""}">${esc(q.output)}</pre>
      </div>
    </div>
  </article>`
}

function renderCover(data) {
  const ctx = data.context
  const rows = ctx.students
    .map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.name)}</td><td>${esc(s.cls)}</td><td>${esc(s.marks)}</td><td>${esc(s.fee)}</td></tr>`)
    .join("")
  const feeRows = ctx.students.map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.fee)}</td></tr>`).join("")
  const secChips = data.groups
    .map((g) => {
      const c = secColor(g.section)
      return `<span style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};"><b>${esc(g.section)}</b> ${esc(g.title)} (${g.questions.length})</span>`
    })
    .join("")
  return `<section class="sheet cover">
    ${topbar(data, 1, 1, "Cover Page")}
    <div class="coverflow">
      <div class="doc-banner">CLASS XII &nbsp;&middot;&nbsp; COMPUTER SCIENCE (083) &nbsp;&middot;&nbsp; PRACTICAL ASSIGNMENT FILE</div>
      <div class="cv-main">
        <span class="cv-set">${esc(data.label)} &middot; MS Word 2003 Beginner Edition</span>
        <h1>Class XII Computer Science <span>(083)</span></h1>
        <h2>Assignment &amp; Solution Reference</h2>
        <div class="cv-meta"><span>&#9679; ${esc(data.totalQuestions)} Questions</span><span>&#9679; ${data.groups.length} Sections (A&ndash;H)</span><span>&#9679; Python 3 + MySQL 8.0</span><span>&#9679; All answers solved</span></div>
      </div>
      <div class="cv-cols">
        <div class="cv-left">
          <table class="word-table">
            <caption>Table 1 &mdash; Database ${esc(ctx.dbCap)} (${esc(ctx.db)}): table ${esc(ctx.table)}</caption>
            <thead><tr><th>RollNo</th><th>Name</th><th>Class</th><th>Marks</th><th>Fee</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <table class="word-table fees" style="margin-top:7px;">
            <caption>Table 2 &mdash; Fee table: ${esc(ctx.feeTable)}</caption>
            <thead><tr><th>RollNo</th><th>Fee Paid</th></tr></thead>
            <tbody>${feeRows}</tbody>
          </table>
          <div class="cv-caption">Data used in the SQL and Python file questions of Set ${String(data.id).padStart(2, "0")}.</div>
        </div>
        <div class="cv-right">
          <div class="panel">
            <h3>Document Properties</h3>
            <p><b>Database:</b> ${esc(ctx.dbCap)} (${esc(ctx.db)})</p>
            <p><b>Table:</b> ${esc(ctx.table)} &nbsp;|&nbsp; <b>Fee table:</b> ${esc(ctx.feeTable)}</p>
            <p><b>Questions:</b> ${esc(data.totalQuestions)} &nbsp;|&nbsp; <b>Sections:</b> A to H</p>
            <div class="statline"><b>${esc(data.totalQuestions)}</b><span>questions with code, output &amp; explanation</span></div>
          </div>
          <div class="panel">
            <h3>How to use this file</h3>
            <ol><li>Read the question and the concept line.</li><li>Type the code neatly in your practical file.</li><li>Run it and match the output window.</li><li>Learn the explanation before the exam.</li></ol>
          </div>
          <div class="panel warn">
            <h3>&#9986; Spiral binding reminder</h3>
            <p>Print this file single-sided and bind along the LEFT edge with a spiral or ribbon before you submit it. Keep all pages in order!</p>
          </div>
          <div class="belongs">Name: <i></i> &nbsp; Roll No: <i style="min-width:54px;"></i><br>Class &amp; Section: <i></i></div>
        </div>
      </div>
      <div class="panel" style="padding:7px 9px;">
        <h3 style="display:inline;border:0;margin-right:6px;">Sections in this set:</h3>
        <span class="seclist">${secChips}</span>
      </div>
      <div class="idxfoot">A4 &middot; single-sided &middot; colour &middot; &ldquo;${esc(data.label)}&rdquo; &middot; ${esc(data.totalQuestions)} questions, fully solved</div>
    </div>
    ${footer(data, 1, 1)}
  </section>`
}

function renderContents(data, partGroups, page, total, partNo, partTotal, from, to) {
  const groupsHtml = partGroups
    .map((g) => {
      const c = secColor(g.section)
      const items = g.questions
        .map((q) => {
          const qc = secColor(q.section)
          return `<div class="idxrow" style="--c:${qc.c};--cs:${qc.cs};--cd:${qc.cd};">
            <span class="qn">Q${String(q.number).padStart(2, "0")}</span>
            <span class="qt">${esc(q.prompt)}</span>
            <span class="qs">${esc(q.section)}</span>
          </div>`
        })
        .join("")
      return `<div class="idxgroup" style="--c:${c.c};">
        <div class="idxsec" style="--c:${c.c};--cd:${c.cd};"><span class="n">${esc(g.section)}</span><span>Section ${esc(g.section)} &mdash; ${esc(g.title)}${g.partial ? " (continued)" : ""}</span><span class="cnt">${g.questions.length} question${g.questions.length === 1 ? "" : "s"}</span></div>
        ${items}
      </div>`
    })
    .join("")
  return `<section class="sheet contents">
    ${topbar(data, page, total, "Contents")}
    <div class="idxwrap">
      <div class="idx-head"><h2>Contents</h2><div class="idx-sub">Part ${partNo} of ${partTotal} &middot; Questions ${from} to ${to}</div></div>
      ${groupsHtml}
      <div class="idxfoot">Solutions begin on the next page &mdash; each question has code, runtime output and a revision note.</div>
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
  })
}
