import { esc } from "../utils.mjs"
import { renderTheme, FLOW_H } from "./_handmade.mjs"

export const theme = { name: "Chalkboard Notes" }

const SEC = {
  A: { c: "#ffe27a", cs: "rgba(255,226,122,.12)", cd: "#ffe27a" },
  B: { c: "#9fe3ff", cs: "rgba(159,227,255,.12)", cd: "#b9ecff" },
  C: { c: "#ffb3a7", cs: "rgba(255,179,167,.12)", cd: "#ffc5bb" },
  D: { c: "#c9b6ff", cs: "rgba(201,182,255,.12)", cd: "#d9cbff" },
  E: { c: "#b8f2a8", cs: "rgba(184,242,168,.12)", cd: "#c9f7bc" },
  F: { c: "#ffd08a", cs: "rgba(255,208,138,.12)", cd: "#ffdda6" },
  G: { c: "#8fe4d1", cs: "rgba(143,228,209,.12)", cd: "#a8eddd" },
  H: { c: "#ffc2e2", cs: "rgba(255,194,226,.12)", cd: "#ffd3eb" },
}
const sc = (s) => SEC[s] || SEC.A

const TIPS = {
  A: "Dry run your loop with chalk on the board before writing the final code.",
  B: "Base case first, then recursive step. Check random output with one sample run.",
  C: "Close the file after use; binary files need 'rb'/'wb' and pickle.load().",
  D: "Stack = LIFO (append/pop). Queue = FIFO (append/pop(0)). Draw each step.",
  E: "Binary search only works on sorted data. Show the list after every sorting pass.",
  F: "Remember commit() and close(). Use %s placeholders in queries.",
  G: "Write one query at a time and check quotes, table names and WHERE clause.",
  H: "finally always runs, even after an error. Read file questions carefully.",
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
body { margin: 0; font-family: "Segoe Print", "Comic Sans MS", "Ink Free", cursive; color: #f4f1df; background: #223a31; }
.sheet, .sheet * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sheet {
  position: relative; width: 210mm; height: 297mm; overflow: hidden;
  page-break-after: always; break-after: page;
  padding: 6mm 9mm 11.8mm;
  background-color: #244238;
  background-image:
    radial-gradient(ellipse at 18% 16%, rgba(255,255,255,.075) 0 38px, transparent 72px),
    radial-gradient(ellipse at 78% 38%, rgba(255,255,255,.055) 0 46px, transparent 90px),
    radial-gradient(ellipse at 34% 74%, rgba(255,255,255,.05) 0 52px, transparent 104px),
    radial-gradient(ellipse at 84% 88%, rgba(255,255,255,.06) 0 34px, transparent 74px),
    linear-gradient(135deg, rgba(255,255,255,.025) 0 2px, transparent 2px 8px),
    linear-gradient(180deg, #27463b 0%, #203a30 100%);
  border: 6px solid #7a5230;
  box-shadow: inset 0 0 0 2px #4e3119, inset 0 0 28px rgba(0,0,0,.35);
}
.sheet:last-child { page-break-after: auto; break-after: auto; }

/* header */
.topbar { position: relative; z-index: 4; height: 31px; display: flex; align-items: center; gap: 8px; margin-bottom: 7px; border-bottom: 2px dashed rgba(244,241,223,.55); padding-bottom: 2px; }
.top-tag { font: bold 12px/1 "Ink Free", "Segoe Print", cursive; color: #ffe27a; letter-spacing: .4px; white-space: nowrap; transform: rotate(-1deg); }
.top-doodle { font: bold 13px/1 "Comic Sans MS", cursive; color: #9fe3ff; letter-spacing: 2px; white-space: nowrap; }
.top-page { margin-left: auto; font: bold 10.8px/1 "Segoe Print", cursive; color: #f4f1df; border: 1.5px dashed rgba(244,241,223,.7); padding: 3px 9px 4px; border-radius: 10px 4px 10px 5px; white-space: nowrap; background: rgba(0,0,0,.12); }

/* footer */
.footer { position: absolute; left: 0; right: 0; bottom: 0; height: 34px; z-index: 6; display: flex; align-items: center; gap: 8px; padding: 0 11px; background: rgba(12,27,22,.72); border-top: 2px dashed rgba(244,241,223,.45); font: bold 10.1px/1.1 "Segoe Print", "Comic Sans MS", cursive; color: #f4f1df; }
.footer .f-chalk { width: 38px; height: 8px; flex: none; border-radius: 3px; background: linear-gradient(90deg, #ffe27a 0 45%, #ffb3a7 45% 70%, #9fe3ff 70% 100%); transform: rotate(-2deg); box-shadow: 1px 1px 0 rgba(0,0,0,.35); }
.footer .f-rem { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #f0e6b8; }
.footer .f-page { flex: none; color: #fff; background: rgba(0,0,0,.28); border: 1px solid rgba(244,241,223,.55); border-radius: 9px 3px 9px 4px; padding: 3px 8px 4px; white-space: nowrap; font-size: 9.8px; }

/* flow */
.flow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: 11px; }
.sechead { flex: none; height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 10px; background: var(--cs); border: 2px dashed var(--c); border-radius: 8px 13px 7px 12px / 11px 7px 12px 8px; color: var(--cd); transform: rotate(var(--tilt, -.35deg)); box-shadow: 2px 2px 0 rgba(0,0,0,.2); }
.sechead .sec-star { color: var(--c); font-size: 14px; line-height: 1; }
.sechead .sec-letter { color: var(--c); font: bold 11.2px/1 "Ink Free", "Segoe Print", cursive; border-bottom: 2px solid var(--c); padding: 1px 3px 2px; white-space: nowrap; }
.sechead .sec-title { font: bold 13.4px/1 "Ink Free", "Segoe Print", cursive; color: #f6f3e4; text-shadow: 0 1px 0 rgba(0,0,0,.35); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sechead .sec-range { margin-left: auto; font: bold 10px/1 "Segoe Print", cursive; color: var(--c); border-bottom: 1.5px dotted var(--c); padding: 2px 4px; white-space: nowrap; }

.qcard { flex: none; position: relative; background: rgba(255,255,255,.055); border: 1.8px dashed var(--c); border-radius: 7px 12px 6px 11px / 10px 6px 11px 7px; padding: 9px 12px 10px; transform: rotate(var(--tilt)); box-shadow: 2px 3px 0 rgba(0,0,0,.18); }
.qcard::before { content: ""; position: absolute; inset: 3px; border: 1px solid rgba(255,255,255,.12); border-radius: 5px 9px 5px 9px; pointer-events: none; }
.qhead { display: flex; gap: 8px; align-items: flex-start; }
.qbadge { flex: none; min-width: 39px; height: 39px; border-radius: 50% 46% 52% 49%; background: var(--cs); border: 2px dashed var(--c); color: var(--c); display: flex; align-items: center; justify-content: center; font: bold 13px/1 "Ink Free", "Segoe Print", cursive; transform: rotate(-4deg); margin-top: 1px; }
.qmain { flex: 1; min-width: 0; }
.qmeta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-bottom: 1px; }
.sec-chip { font: bold 9.8px/1.2 "Segoe Print", cursive; color: var(--cd); border-bottom: 1.5px dashed var(--c); padding: 1px 3px 2px 0; }
.lang-chip { font: bold 9.6px/1.2 "Ink Free", "Segoe Print", cursive; color: #ffe27a; border: 1px dashed rgba(255,226,122,.7); padding: 1px 6px 2px; border-radius: 7px 3px 7px 3px; }
.qprompt { margin: 1px 0 2px; font: bold 12.8px/1.27 "Ink Free", "Segoe Print", cursive; color: #fbf8e9; text-shadow: 0 1px 0 rgba(0,0,0,.28); }
.concept { font: italic 11px/1.32 "Segoe Print", cursive; color: #cfe8e1; }
.concept .clab { font: bold 10.4px/1.3 "Ink Free", cursive; font-style: normal; color: var(--c); }

.codebox { margin-top: 6px; background: rgba(8,21,17,.5); border: 1.7px dashed rgba(226,238,228,.5); border-radius: 5px 9px 6px 8px; padding: 5px 8px 6px; transform: rotate(var(--tilt2, .1deg)); }
.code-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px; }
.cap-lab { font: bold 10.7px/1.2 "Ink Free", "Segoe Print", cursive; color: var(--c); border-bottom: 1.5px solid var(--c); padding-bottom: 1px; }
.filepill { font: bold 9.4px/1.2 "Segoe Print", cursive; color: #b9cec6; white-space: nowrap; }
pre.code { margin: 0; padding: 4px 7px 5px; background: rgba(0,0,0,.14); border: 1px solid rgba(255,255,255,.15); border-radius: 3px; font: 10.8px/1.38 Consolas, "Courier New", monospace; color: #eef6ee; white-space: pre-wrap; overflow-wrap: anywhere; }

.filenote { margin-top: 6px; border: 1.5px dashed var(--c); background: rgba(255,255,255,.07); border-radius: 5px 8px 5px 8px; padding: 4px 8px 6px; }
.fn-head { font: bold 10.2px/1.35 "Ink Free", cursive; color: var(--c); }
.fn-body { font: 10.4px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; color: #f2efd9; }

.outblock { margin-top: 6px; }
.outcap { margin-bottom: 3px; }
.outcap .hl { font: bold 10.7px/1.2 "Ink Free", "Segoe Print", cursive; color: #ffe27a; border-bottom: 1.5px dashed #ffe27a; padding-bottom: 1px; }
.win { border: 2px solid #1b335e; border-radius: 6px 6px 4px 4px; overflow: hidden; box-shadow: 3px 4px 0 rgba(0,0,0,.25); background: #fff; }
.win .wtitle { height: 22px; display: flex; align-items: center; gap: 5px; padding: 0 5px 0 7px; background: linear-gradient(180deg, #6aa7f5 0%, #3272d6 52%, #1e53ac 100%); color: #fff; font: bold 10.8px/1 "Segoe Print", "Comic Sans MS", cursive; text-shadow: 1px 1px 1px rgba(0,0,0,.4); }
.win .wtitle .wico { width: 14px; height: 14px; border-radius: 3px; background: #fff; color: #1e53ac; font: bold 8px/14px Consolas, monospace; text-align: center; flex: none; text-shadow: none; }
.win .wtitle .wbtns { margin-left: auto; display: flex; gap: 2px; }
.win .wtitle .wbtn { width: 15px; height: 15px; border-radius: 3px; border: 1px solid rgba(255,255,255,.85); background: rgba(255,255,255,.18); color: #fff; font: bold 9px/13px "Comic Sans MS", cursive; text-align: center; font-style: normal; }
.win .wtitle .wbtn.r { background: #e05a52; }
.wmenu { height: 16px; display: flex; align-items: center; gap: 11px; padding: 0 8px; background: #f1f1e8; border-bottom: 1px solid #b9b9aa; font: 9.4px/1 "Segoe Print", cursive; color: #2a2a22; }
.wtitle.mysql-title { background: linear-gradient(180deg, #596a86 0%, #2d3b55 55%, #1d283c 100%); }
pre.outpre { margin: 0; padding: 5px 8px 6px; font: 10.8px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; background: #fffdf6; color: #1f2a24; }
pre.outpre.mysql { background: #101820; color: #eaf4ee; }

.explain { margin-top: 6px; background: rgba(255,255,255,.055); border: 1.5px dashed rgba(244,241,223,.5); border-radius: 5px 9px 5px 8px; padding: 5px 9px 6px; font: 11px/1.4 "Segoe Print", "Comic Sans MS", cursive; color: #e9f0e8; }
.explain b { font: bold 10.5px/1.3 "Ink Free", cursive; color: #ffe27a; }
.explain .chalk-ico { color: #ffb3a7; margin-right: 3px; }

.pagefiller { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.fillcard { width: 88%; background: rgba(255,255,255,.06); border: 2px dashed #ffe27a; border-radius: 7px 12px 6px 11px; padding: 10px 14px; display: flex; align-items: center; gap: 11px; transform: rotate(-.35deg); box-shadow: 2px 3px 0 rgba(0,0,0,.18); }
.fill-ico { width: 34px; height: 34px; flex: none; border: 2px dashed #ffe27a; border-radius: 50% 46% 52% 48%; color: #ffe27a; font: bold 19px/30px "Comic Sans MS", cursive; text-align: center; }
.fill-txt { font: bold 11.2px/1.42 "Ink Free", "Segoe Print", cursive; color: #f3f0df; }
.fill-txt b { color: #ffe27a; }
.fill-sub { display: block; margin-top: 2px; font: italic 10.2px/1.35 "Segoe Print", cursive; color: #bcd4ca; }

/* cover */
.coverflow { position: relative; z-index: 3; height: 1008px; display: flex; flex-direction: column; gap: 10px; }
.cv-top { position: relative; text-align: center; padding: 8px 12px 7px; border: 2.2px dashed rgba(244,241,223,.65); border-radius: 8px 14px 9px 13px / 12px 8px 14px 8px; background: rgba(255,255,255,.04); }
.cv-set { display: inline-block; font: bold 11.6px/1 "Ink Free", "Segoe Print", cursive; color: #223a31; background: #ffe27a; padding: 4px 11px 5px; border-radius: 4px 9px 4px 8px; transform: rotate(-1.5deg); margin-bottom: 4px; }
.cv-top h1 { margin: 0; font: bold 31px/1.1 "Ink Free", "Segoe Print", cursive; color: #fbf7e5; text-shadow: 2px 2px 0 rgba(0,0,0,.35); letter-spacing: -.4px; }
.cv-top h1 span { color: #ffe27a; }
.cv-top h2 { margin: 3px 0 4px; font: bold 18px/1.2 "Segoe Print", "Comic Sans MS", cursive; color: #ffb3a7; border-bottom: 2.5px dashed #ffb3a7; display: inline-block; padding: 0 7px 2px; }
.cv-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; margin-top: 4px; }
.cv-tags span { font: bold 9.8px/1.2 "Segoe Print", cursive; border: 1.5px dashed rgba(244,241,223,.55); color: #e9f0e8; padding: 2px 8px 3px; border-radius: 8px 3px 8px 4px; }
.cover-grid { display: flex; gap: 12px; align-items: flex-start; }
.cv-left { flex: 1.08; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.cv-right { flex: .92; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.chalk-table { width: 100%; border-collapse: collapse; font: 9.8px/1.26 "Segoe Print", "Comic Sans MS", cursive; color: #f4f1df; }
.chalk-table caption { caption-side: top; text-align: left; font: bold 10.4px/1.4 "Ink Free", cursive; color: #ffe27a; padding-bottom: 2px; }
.chalk-table th { border: 1.5px dashed #b8d6c8; background: rgba(255,255,255,.09); padding: 3px 4px; text-align: left; color: #b8f2a8; }
.chalk-table td { border: 1.3px dashed rgba(230,240,230,.55); padding: 2.5px 4px; }
.chalk-table tr:nth-child(even) td { background: rgba(255,255,255,.04); }
.chalk-table.fees th { color: #ffb3a7; }
.chalk-box { border: 1.7px dashed rgba(244,241,223,.55); background: rgba(255,255,255,.055); border-radius: 7px 11px 6px 12px; padding: 8px 10px; box-shadow: 2px 2px 0 rgba(0,0,0,.18); transform: rotate(.3deg); }
.chalk-box h3 { margin: 0 0 3px; font: bold 11px/1.25 "Ink Free", cursive; color: #ffe27a; border-bottom: 1.5px dashed rgba(255,226,122,.55); padding-bottom: 2px; }
.chalk-box p, .chalk-box li { margin: 0 0 1px; font: 10.5px/1.42 "Segoe Print", "Comic Sans MS", cursive; color: #e9f0e8; }
.chalk-box ol { margin: 0; padding-left: 17px; }
.chalk-box.warn { border-color: #ffb3a7; transform: rotate(-.35deg); }
.chalk-box.warn h3 { color: #ffb3a7; border-color: rgba(255,179,167,.55); }
.big-count { display: flex; align-items: center; gap: 10px; }
.big-count .num { width: 55px; height: 55px; flex: none; border: 2.2px dashed #ffe27a; border-radius: 50% 46% 52% 48%; color: #ffe27a; font: bold 27px/49px "Comic Sans MS", cursive; text-align: center; transform: rotate(-4deg); }
.big-count .txt { font: bold 10.8px/1.42 "Segoe Print", cursive; color: #eef4ea; }
.big-count .txt b { color: #ffe27a; }
.belongs { border: 1.5px dashed rgba(244,241,223,.55); background: rgba(255,255,255,.045); padding: 7px 10px; font: bold 10.8px/1.65 "Segoe Print", cursive; color: #f0eedf; }
.belongs i { display: inline-block; min-width: 88px; border-bottom: 1.5px solid rgba(244,241,223,.65); height: 11px; }
.seclist { display: flex; flex-wrap: wrap; gap: 4px; }
.seclist span { font: bold 9.2px/1.25 "Segoe Print", cursive; border: 1.3px dashed var(--c); background: var(--cs); color: var(--cd); padding: 2px 6px 3px; border-radius: 6px 2px 6px 3px; }
.seclist b { color: var(--c); }
.doodle { position: absolute; font: bold 21px "Comic Sans MS", cursive; z-index: 4; pointer-events: none; opacity: .9; }

/* contents */
.idxwrap { position: relative; z-index: 3; height: 1008px; overflow: hidden; }
.idx-head { display: flex; align-items: flex-end; justify-content: space-between; border-bottom: 2.5px dashed rgba(244,241,223,.65); margin-bottom: 8px; padding-bottom: 4px; }
.idx-head h2 { margin: 0; font: bold 27px/1.1 "Ink Free", "Segoe Print", cursive; color: #ffe27a; text-shadow: 2px 2px 0 rgba(0,0,0,.3); }
.idx-head h2 span { color: #ffb3a7; }
.idx-sub { font: bold 10px/1.25 "Segoe Print", cursive; color: #f4f1df; border: 1.5px dashed rgba(244,241,223,.6); border-radius: 8px 3px 8px 4px; padding: 4px 8px; transform: rotate(1deg); white-space: nowrap; }
.idxgroup { margin-bottom: 7px; }
.idxsec { display: flex; align-items: center; gap: 6px; width: fit-content; max-width: 100%; padding: 2px 9px 3px; border: 1.5px dashed var(--c); border-radius: 6px 10px 5px 9px; background: var(--cs); color: var(--cd); font: bold 11.6px/1.28 "Ink Free", "Segoe Print", cursive; transform: rotate(-.35deg); margin-bottom: 3px; }
.idxsec .n { background: var(--c); color: #223a31; width: 19px; height: 19px; border-radius: 50%; line-height: 19px; text-align: center; font: bold 10px/19px "Comic Sans MS", cursive; flex: none; }
.idxsec .cnt { font: bold 9.2px/1 "Segoe Print", cursive; opacity: .9; white-space: nowrap; }
.idxrow { display: flex; align-items: center; gap: 7px; padding: 3px 8px 4px 5px; margin: 0 1px 2px; border-bottom: 1px dotted rgba(230,240,230,.35); font: bold 11.1px/1.3 "Segoe Print", "Comic Sans MS", cursive; color: #f1eedf; }
.idxrow .qn { flex: none; width: 30px; font: bold 10.1px/1 "Ink Free", cursive; color: var(--c); }
.idxrow .qt { flex: 1; min-width: 0; }
.idxrow .qmark { flex: none; width: 17px; height: 17px; border: 1.5px dashed var(--c); border-radius: 3px 5px 3px 4px; color: var(--c); font: bold 10px/14px "Comic Sans MS", cursive; text-align: center; }
.idxrow .qs { flex: none; width: 20px; height: 20px; border-radius: 50% 46% 52% 48%; border: 1.5px dashed var(--c); color: var(--c); font: bold 9.4px/18px "Segoe Print", cursive; text-align: center; }
.idxfoot { margin-top: 5px; text-align: center; font: italic 10.4px/1.35 "Segoe Print", cursive; color: #bcd4ca; }
`

function topbar(data, page, total, tag) {
  const t = tag === "solutions" ? "\u270E Chalkboard Solutions" : tag
  return `<div class="topbar">
    <span class="top-tag">${t}</span>
    <span class="top-doodle">&#9734; &#9998; &#9734;</span>
    <span class="top-page">${esc(data.label)} &middot; Page ${page} of ${total}</span>
  </div>`
}

function footer(data, page, total) {
  return `<div class="footer">
    <span class="f-chalk"></span>
    <span class="f-rem">&#9986; Spiral binding reminder: print single-sided and bind along the LEFT edge before submitting.</span>
    <span class="f-page">${esc(data.label)} &middot; ${page}/${total}</span>
  </div>`
}

function sectionHead(g, idx) {
  const c = sc(g.section)
  const nums = g.questions.map((q) => q.number)
  const range = nums.length === 1 ? `Q${nums[0]}` : `Q${nums[0]}&ndash;Q${nums[nums.length - 1]}`
  return `<div class="sechead" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};--tilt:${idx % 2 ? ".28deg" : "-.35deg"};">
    <span class="sec-star">&#9734;</span>
    <span class="sec-letter">Section ${esc(g.section)}</span>
    <span class="sec-title">${esc(g.title)}</span>
    <span class="sec-range">${range} &middot; ${g.questions.length} Q</span>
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
    ? `<div class="filenote"><div class="fn-head">&#9734; Sample file &mdash; ${esc(q.fileSample.name)}</div><div class="fn-body">${esc(q.fileSample.text)}</div></div>`
    : ""
  return `<article class="qcard" data-q="${q.number}" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};--tilt:${q.number % 2 ? "-.22deg" : ".2deg"};--tilt2:${q.number % 2 ? ".12deg" : "-.11deg"};">
    <div class="qhead">
      <span class="qbadge">Q${q.number}</span>
      <div class="qmain">
        <div class="qmeta"><span class="sec-chip">Section ${esc(q.section)} &middot; ${esc(q.sectionTitle)}</span><span class="lang-chip">${esc(q.language)}</span></div>
        <div class="qprompt">${esc(q.prompt)}</div>
        <div class="concept"><span class="clab">Concept:</span> ${esc(q.concept)}</div>
      </div>
    </div>
    <div class="codebox">
      <div class="code-top"><span class="cap-lab">&#9998; ${esc(q.codeLabel)}</span><span class="filepill">${esc(fname)}</span></div>
      <pre class="code">${esc(q.code)}</pre>
    </div>
    ${file}
    <div class="outblock">
      <div class="outcap"><span class="hl">&#9635; ${outCap}</span></div>
      <div class="win">
        <div class="wtitle${isMysql ? " mysql-title" : ""}"><span class="wico">${isMysql ? "DB" : "Py"}</span><span>${esc(outTitle)}</span><span class="wbtns"><span class="wbtn">_</span><span class="wbtn">&#9633;</span><span class="wbtn r">&times;</span></span></div>
        ${menu}
        <pre class="outpre${isMysql ? " mysql" : ""}">${esc(q.output)}</pre>
      </div>
    </div>
    <div class="explain"><span class="chalk-ico">&#9734;</span><b>Chalk note:</b> ${esc(q.explanation)}</div>
  </article>`
}

function renderCover(data) {
  const ctx = data.context
  const rows = ctx.students.map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.name)}</td><td>${esc(s.cls)}</td><td>${esc(s.marks)}</td><td>${esc(s.fee)}</td></tr>`).join("")
  const feeRows = ctx.students.map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.fee)}</td></tr>`).join("")
  const secChips = data.groups.map((g) => { const c = sc(g.section); return `<span style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};"><b>${esc(g.section)}</b> ${esc(g.title)} (${g.questions.length})</span>` }).join("")
  return `<section class="sheet cover">
    ${topbar(data, 1, 1, "\u270E Chalkboard Notes")}
    <div class="coverflow">
      <div class="cv-top">
        <span class="cv-set">${esc(data.label)} &middot; Chalkboard Notes</span>
        <h1>Class XII Computer Science <span>(083)</span></h1>
        <h2>Assignment &amp; Solution Reference</h2>
        <div class="cv-tags"><span>&#9734; ${esc(data.totalQuestions)} Questions</span><span>&#9998; ${data.groups.length} Sections</span><span>&#9734; Python + MySQL</span><span>&#9998; White chalk on green board</span></div>
      </div>
      <div class="cover-grid">
        <div class="cv-left">
          <table class="chalk-table">
            <caption>&#9998; Database ${esc(ctx.dbCap)} (${esc(ctx.db)}) &mdash; table ${esc(ctx.table)}</caption>
            <thead><tr><th>Roll</th><th>Name</th><th>Class</th><th>Marks</th><th>Fee</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <table class="chalk-table fees">
            <caption>&#9998; Fee table: ${esc(ctx.feeTable)}</caption>
            <thead><tr><th>Roll</th><th>Fee paid</th></tr></thead>
            <tbody>${feeRows}</tbody>
          </table>
          <div class="chalk-box warn">
            <h3>&#9986; Spiral binding reminder</h3>
            <p>Print this chalkboard file single-sided and bind along the LEFT edge with a spiral or ribbon before submitting. Keep all pages in order!</p>
          </div>
        </div>
        <div class="cv-right">
          <div class="chalk-box">
            <h3>&#9734; On the board today</h3>
            <div class="big-count"><span class="num">${esc(String(data.totalQuestions))}</span><span class="txt"><b>30 solved questions</b><br>${data.groups.length} sections (A&ndash;H)<br>code + output + chalk notes</span></div>
          </div>
          <div class="chalk-box">
            <h3>&#9998; How to study</h3>
            <ol><li>Read the question and concept.</li><li>Copy the code in your practical file.</li><li>Run and match every output line.</li><li>Revise the chalk note before the exam.</li></ol>
          </div>
          <div class="chalk-box">
            <h3>&#9734; Database details</h3>
            <p><b>Database:</b> ${esc(ctx.dbCap)} (${esc(ctx.db)})<br><b>Table:</b> ${esc(ctx.table)}<br><b>Fee table:</b> ${esc(ctx.feeTable)}<br><b>Total questions:</b> ${esc(data.totalQuestions)}</p>
          </div>
          <div class="belongs">Name: <i></i> Class: <i style="min-width:44px;"></i><br>Roll No: <i></i> Section: <i style="min-width:44px;"></i></div>
        </div>
      </div>
      <div class="chalk-box" style="padding:6px 9px;">
        <h3 style="display:inline;border:0;margin-right:6px;">&#9734; Sections in this set:</h3>
        <span class="seclist">${secChips}</span>
      </div>
      <div class="idxfoot">A4 &middot; single-sided &middot; colour &middot; &ldquo;${esc(data.label)}&rdquo; &middot; ${esc(data.totalQuestions)} questions with code, output and chalk notes</div>
    </div>
    <span class="doodle" style="right:20px;top:46px;color:#ffb3a7;transform:rotate(12deg);">&#9734;</span>
    <span class="doodle" style="left:26px;bottom:56px;color:#9fe3ff;transform:rotate(-10deg);">&#9998;</span>
    <span class="doodle" style="right:42px;bottom:74px;color:#ffe27a;transform:rotate(8deg);font-size:18px;">&#9734;</span>
    <span class="doodle" style="left:76px;top:120px;color:#b8f2a8;transform:rotate(-14deg);font-size:17px;">+</span>
    ${footer(data, 1, 1)}
  </section>`
}

function renderContents(data, partGroups, page, total, partNo, partTotal, from, to) {
  const html = partGroups.map((g) => {
    const c = sc(g.section)
    const rows = g.questions.map((q) => {
      const qc = sc(q.section)
      return `<div class="idxrow" style="--c:${qc.c};--cs:${qc.cs};--cd:${qc.cd};">
        <span class="qn">Q${String(q.number).padStart(2, "0")}</span>
        <span class="qt">${esc(q.prompt)}</span>
        <span class="qmark">&#10003;</span>
        <span class="qs">${esc(q.section)}</span>
      </div>`
    }).join("")
    return `<div class="idxgroup" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};">
      <div class="idxsec"><span class="n">${esc(g.section)}</span><span>Section ${esc(g.section)} &mdash; ${esc(g.title)}${g.partial ? " (continued)" : ""}</span><span class="cnt">(${g.questions.length} question${g.questions.length === 1 ? "" : "s"})</span></div>
      ${rows}
    </div>`
  }).join("")
  return `<section class="sheet contents">
    ${topbar(data, page, total, "\u270E Chalkboard Index")}
    <div class="idxwrap">
      <div class="idx-head"><h2>Contents <span>&#9734;</span></h2><div class="idx-sub">Part ${partNo}/${partTotal} &middot; Q${from}&ndash;Q${to}</div></div>
      ${html}
      <div class="idxfoot">Tick each chalk box when done &mdash; solutions start on the next page &#10132;</div>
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
      const title = isLast ? "Board work complete \u2014 all 30 questions solved!" : `Chalk tip for Section ${s} \u2014 ${data.groups.find((g) => g.section === s)?.title || ""}`
      const text = isLast
        ? "Check page order, sign your practical file and bind it along the left edge before submitting."
        : TIPS[s] || "Write every program once from memory before the exam."
      return `<div class="pagefiller"><div class="fillcard">
        <span class="fill-ico">&#9734;</span>
        <div class="fill-txt"><b>${esc(title)}</b> ${esc(text)}<span class="fill-sub">&#9998; Wipe the doubt, keep the concept!</span></div>
      </div></div>`
    },
  })
}
