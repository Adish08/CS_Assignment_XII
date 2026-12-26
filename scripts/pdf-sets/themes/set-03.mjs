import { esc } from "../utils.mjs"
import { renderTheme, FLOW_H } from "./_handmade.mjs"

export const theme = { name: "Graph Paper Pencil Doodles" }

const SEC = {
  A: { c: "#355c9a", cs: "#e8eef8", cd: "#203d6e", hi: "#f4e58a" },
  B: { c: "#2e7a6a", cs: "#e3f1ee", cd: "#1a5246", hi: "#bfe4d9" },
  C: { c: "#a45a2a", cs: "#f7ece2", cd: "#713a16", hi: "#f6d8bd" },
  D: { c: "#6a4c9a", cs: "#eee8f7", cd: "#46306e", hi: "#ddd0f2" },
  E: { c: "#4d7a2e", cs: "#eaf2e2", cd: "#31531c", hi: "#d5e8c4" },
  F: { c: "#a33a3a", cs: "#f8e7e7", cd: "#722323", hi: "#f3caca" },
  G: { c: "#2f6f9a", cs: "#e4f0f8", cd: "#1c4a69", hi: "#c7e1f2" },
  H: { c: "#94477a", cs: "#f6e8f1", cd: "#682d54", hi: "#eac8de" },
}
const sc = (s) => SEC[s] || SEC.A

const TIPS = {
  A: "Trace every loop on rough paper before writing the final code.",
  B: "Base case first, then the recursive step. Check random output with a sample run.",
  C: "Close the file after reading or writing, and use 'rb'/'wb' for binary files.",
  D: "Draw the stack or queue after each operation to avoid silly mistakes.",
  E: "Binary search needs sorted data; show the list after each sorting pass.",
  F: "Remember commit() and close(), and use %s placeholders in queries.",
  G: "Write queries one line at a time and double-check quotes and table names.",
  H: "finally always runs. Read the file question carefully before coding.",
}

const PAL = {
  ink: "#36445a",
  ink2: "#52627a",
  paper: "#fbf8ec",
  blue: "#2f5f9f",
  red: "#c0504d",
  orange: "#d98b2b",
  yellow: "#ffec8b",
  green: "#4d8a4a",
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
body { margin: 0; font-family: "Segoe Print", "Comic Sans MS", "Ink Free", cursive; color: #35435a; background: #fbf8ec; }
.sheet, .sheet * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sheet {
  position: relative; width: 210mm; height: 297mm; overflow: hidden;
  page-break-after: always; break-after: page;
  padding: 7.5mm 9mm 12mm 10mm;
  background-color: #fbf9ee;
  background-image:
    linear-gradient(rgba(255,255,255,.65), rgba(255,255,255,.65)),
    repeating-linear-gradient(0deg, rgba(88,136,170,.28) 0 1px, transparent 1px 19px),
    repeating-linear-gradient(90deg, rgba(88,136,170,.28) 0 1px, transparent 1px 19px),
    repeating-linear-gradient(0deg, rgba(70,118,155,.38) 0 1px, transparent 1px 95px),
    repeating-linear-gradient(90deg, rgba(70,118,155,.38) 0 1px, transparent 1px 95px);
  background-size: auto, 19px 19px, 19px 19px, 95px 95px, 95px 95px;
  box-shadow: inset 0 0 40px rgba(150,130,80,.1);
}
.sheet:last-child { page-break-after: auto; break-after: auto; }
.sheet::before { content: ""; position: absolute; left: 16px; top: 0; bottom: 0; width: 1.5px; background: rgba(192,80,77,.45); z-index: 1; }
.sheet::after { content: ""; position: absolute; left: 21px; top: 0; bottom: 0; width: 1px; background: rgba(192,80,77,.28); z-index: 1; }

/* header */
.topbar { position: relative; z-index: 4; height: 31px; display: flex; align-items: center; gap: 8px; margin-bottom: 7px; border-bottom: 2px solid #5c6b80; }
.topbar::after { content: ""; position: absolute; left: 0; right: 0; bottom: -5px; height: 2px; background: linear-gradient(90deg, transparent, #6d7c90 10%, #6d7c90 90%, transparent); opacity: .55; }
.top-tag { font: bold 12px/1 "Segoe Print", "Comic Sans MS", cursive; color: #2f5f9f; background: #fff; border: 1.5px solid #53657e; border-radius: 3px 8px 4px 7px; padding: 3px 10px 4px; transform: rotate(-1deg); box-shadow: 2px 2px 0 rgba(80,100,120,.16); white-space: nowrap; }
.top-doodle { font: bold 13px/1 "Comic Sans MS", cursive; color: #b8563a; letter-spacing: 2px; white-space: nowrap; }
.top-page { margin-left: auto; font: bold 11px/1 "Segoe Print", cursive; color: #36445a; background: #ffec8b; border: 1.5px solid #7b6a2a; padding: 4px 9px 5px; transform: rotate(.8deg); box-shadow: 2px 2px 0 rgba(90,80,40,.15); white-space: nowrap; }

/* footer */
.footer { position: absolute; left: 0; right: 0; bottom: 0; height: 34px; z-index: 6; display: flex; align-items: center; gap: 9px; padding: 0 12px; background: #f2ecd4; border-top: 2px dashed #6f7c8e; font: bold 10.4px/1 "Segoe Print", "Comic Sans MS", cursive; color: #445166; }
.footer .f-rem { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.footer .f-doodle { color: #b8563a; font-size: 12px; letter-spacing: 1px; white-space: nowrap; }
.footer .f-page { background: #fff; border: 1.5px solid #53657e; border-radius: 10px 4px 10px 4px; padding: 3px 8px 4px; white-space: nowrap; color: #2f4f78; font-size: 10px; }

/* flow */
.flow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: 11px; }
.sechead { flex: none; height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 10px; background: rgba(255,255,255,.76); border: 2px solid var(--c); border-radius: 9px 13px 8px 14px / 12px 8px 13px 8px; box-shadow: 2px 3px 0 rgba(70,85,105,.18); transform: rotate(var(--tilt, -0.4deg)); }
.sechead .sec-star { color: var(--c); font-size: 14px; line-height: 1; }
.sechead .sec-letter { background: var(--hi); border: 1.5px solid var(--c); color: var(--cd); font: bold 11px/1 "Segoe Print", cursive; padding: 3px 7px 4px; white-space: nowrap; transform: rotate(-1deg); }
.sechead .sec-title { font: bold 13.5px/1 "Segoe Print", "Comic Sans MS", cursive; color: #2b384c; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sechead .sec-range { margin-left: auto; font: bold 10.2px/1 "Segoe Print", cursive; color: var(--cd); background: #fff; border-bottom: 1.5px dashed var(--c); padding: 2px 6px 3px; white-space: nowrap; }

.qcard { flex: none; position: relative; background: rgba(255,255,255,.84); border: 2px solid #516078; border-radius: 4px 10px 5px 9px / 8px 5px 10px 5px; box-shadow: 3px 4px 0 rgba(75,90,110,.15); padding: 9px 12px 10px; transform: rotate(var(--tilt)); }
.qcard::before { content: ""; position: absolute; inset: 3px; border: 1px dashed rgba(81,96,120,.35); border-radius: 3px 8px 4px 7px; pointer-events: none; }
.qcard .paperclip { position: absolute; right: 16px; top: -8px; font: bold 18px/1 "Comic Sans MS", cursive; color: #718096; transform: rotate(18deg); text-shadow: 1px 1px 0 #fff; }
.qhead { display: flex; gap: 8px; align-items: flex-start; }
.qbadge { flex: none; min-width: 39px; height: 39px; border-radius: 50% 46% 52% 49%; background: var(--hi); border: 2px solid var(--c); color: var(--cd); display: flex; align-items: center; justify-content: center; font: bold 13px/1 "Segoe Print", cursive; transform: rotate(-4deg); box-shadow: 1.5px 2px 0 rgba(60,75,95,.16); margin-top: 1px; }
.qmain { flex: 1; min-width: 0; }
.qmeta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-bottom: 1px; }
.sec-chip { font: bold 9.8px/1.2 "Segoe Print", cursive; color: var(--cd); border-bottom: 1.5px solid var(--c); padding: 1px 3px 2px 0; }
.lang-chip { font: bold 9.6px/1.2 "Segoe Print", cursive; color: #5b4a20; background: #fff4b8; border: 1px dashed #a38a3b; padding: 1px 6px 2px; }
.qprompt { margin: 1px 0 2px; font: bold 12.8px/1.27 "Segoe Print", "Comic Sans MS", cursive; color: #273448; }
.concept { font: italic 11.1px/1.32 "Ink Free", "Segoe Print", cursive; color: #4e5f78; }
.concept .clab { font: bold 10.5px/1.3 "Segoe Print", cursive; font-style: normal; color: var(--cd); }

.codebox { margin-top: 6px; background: rgba(241,246,251,.72); border: 1.7px dashed #617690; border-radius: 5px 9px 6px 8px; padding: 5px 8px 6px; transform: rotate(var(--tilt2, .1deg)); }
.code-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px; }
.cap-lab { font: bold 10.7px/1.2 "Segoe Print", cursive; color: #284a78; background: linear-gradient(180deg, transparent 45%, #cfe0f2 45%, #cfe0f2 94%, transparent 94%); padding: 1px 5px 1px 2px; }
.filepill { font: bold 9.5px/1.2 "Segoe Print", cursive; color: #5e6d82; white-space: nowrap; }
pre.code { margin: 0; padding: 4px 7px 5px; background: rgba(255,255,255,.8); border: 1px solid rgba(100,120,145,.35); border-radius: 3px; font: 10.8px/1.38 Consolas, "Courier New", monospace; color: #243247; white-space: pre-wrap; overflow-wrap: anywhere; }

.filenote { margin-top: 6px; border: 1.5px dashed var(--c); background: #fffbe6; padding: 4px 8px 6px; }
.fn-head { font: bold 10.2px/1.35 "Segoe Print", cursive; color: var(--cd); }
.fn-body { font: 10.4px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; color: #3a3320; }

.outblock { margin-top: 6px; }
.outcap { margin-bottom: 3px; }
.outcap .hl { font: bold 10.7px/1.2 "Segoe Print", cursive; color: #3d3320; background: linear-gradient(180deg, transparent 35%, #ffe98a 35%, #ffe98a 93%, transparent 93%); padding: 1px 6px 1px 3px; }
.win { border: 1.8px solid #46566e; background: #fff; border-radius: 3px 5px 3px 4px; overflow: hidden; box-shadow: 2px 3px 0 rgba(70,85,105,.18); }
.win .wtitle { height: 22px; display: flex; align-items: center; gap: 5px; padding: 0 5px 0 7px; background: repeating-linear-gradient(135deg, #dfe3e8 0 2px, #f2f4f6 2px 4px); border-bottom: 1.5px solid #52627a; color: #1f2c40; font: bold 10.8px/1 "Segoe Print", cursive; }
.win .wtitle .wico { width: 14px; height: 14px; background: #fff; border: 1px solid #52627a; color: #2f5f9f; font: bold 8px/12px Consolas, monospace; text-align: center; flex: none; }
.win .wtitle .wbtns { margin-left: auto; display: flex; gap: 2px; }
.win .wtitle .wbtn { width: 14px; height: 14px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #52627a; background: #fff; color: #33445c; font: bold 9px/1 Consolas, monospace; font-style: normal; }
.win .wtitle .wbtn.r { background: #f3d2d0; }
.wmenu { height: 16px; display: flex; align-items: center; gap: 11px; padding: 0 8px; background: #eef1f4; border-bottom: 1px dashed #8b98a8; font: 9.4px/1 "Segoe Print", cursive; color: #3a4a60; }
.wtitle.mysql-title { background: repeating-linear-gradient(135deg, #3b4758 0 2px, #4b596e 2px 4px); color: #fff; border-bottom-color: #263242; }
.wtitle.mysql-title .wico { color: #fff; background: #2b3646; border-color: #fff; }
pre.outpre { margin: 0; padding: 5px 8px 6px; font: 10.8px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; background: #fff; color: #1e293b; }
pre.outpre.mysql { background: #222c3a; color: #edf2f7; }

.explain { margin-top: 6px; background: rgba(255,249,214,.7); border: 1.5px dashed #7b8797; border-radius: 4px 10px 5px 9px; padding: 5px 9px 6px; font: 11px/1.4 "Ink Free", "Segoe Print", cursive; color: #3d4b60; }
.explain b { font: bold 10.6px/1.3 "Segoe Print", cursive; color: #884a1e; }
.explain .pen { color: #b8563a; margin-right: 3px; }

.pagefiller { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.fillcard { width: 88%; background: rgba(255,255,255,.82); border: 2px dashed #68768a; border-radius: 6px 12px 6px 10px; box-shadow: 3px 4px 0 rgba(70,85,105,.14); padding: 10px 14px; display: flex; align-items: center; gap: 11px; transform: rotate(-.4deg); }
.fill-ico { width: 36px; height: 36px; flex: none; border: 2px solid #68768a; border-radius: 50% 46% 52% 48%; background: #fff3a5; color: #7b4a1e; font: bold 19px/32px "Comic Sans MS", cursive; text-align: center; }
.fill-txt { font: bold 11.3px/1.42 "Segoe Print", "Comic Sans MS", cursive; color: #35435a; }
.fill-txt b { color: #2f5f9f; }
.fill-sub { display: block; margin-top: 2px; font: italic 10.4px/1.35 "Ink Free", cursive; color: #5e6d82; }

/* cover */
.coverflow { position: relative; z-index: 3; height: 1008px; display: flex; flex-direction: column; gap: 10px; }
.cv-top { position: relative; text-align: center; padding: 8px 10px 6px; border: 2.5px solid #4e5f76; border-radius: 8px 14px 9px 13px / 12px 8px 14px 8px; background: rgba(255,255,255,.72); box-shadow: 4px 5px 0 rgba(70,85,105,.15); transform: rotate(-.35deg); }
.cv-top .cv-set { display: inline-block; font: bold 12px/1 "Segoe Print", cursive; color: #fff; background: #355c9a; padding: 4px 11px 5px; border-radius: 3px 8px 4px 7px; transform: rotate(-1.4deg); margin-bottom: 3px; }
.cv-top h1 { margin: 0; font: bold 31px/1.1 "Segoe Print", "Comic Sans MS", cursive; color: #27456f; text-shadow: 2px 2px 0 rgba(255,236,139,.9); letter-spacing: -.5px; }
.cv-top h1 span { color: #b8503a; }
.cv-top h2 { margin: 3px 0 4px; font: bold 17px/1.2 "Ink Free", "Segoe Print", cursive; color: #36445a; display: inline-block; border-bottom: 2.5px solid #d98b2b; padding: 0 5px 2px; }
.cv-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; margin-top: 4px; }
.cv-tags span { font: bold 10px/1.2 "Segoe Print", cursive; border: 1.5px solid #61748c; background: #fff; padding: 2px 8px 3px; border-radius: 8px 3px 8px 4px; color: #36445a; }
.cover-grid { display: flex; gap: 12px; align-items: flex-start; }
.cv-left { flex: 1.12; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.cv-right { flex: .88; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.sketch-table { width: 100%; border-collapse: collapse; background: rgba(255,255,255,.82); font: 9.7px/1.25 "Segoe Print", cursive; color: #2e3c50; }
.sketch-table caption { caption-side: top; text-align: left; font: bold 10.4px/1.4 "Segoe Print", cursive; color: #27456f; padding-bottom: 2px; }
.sketch-table th { border: 1.5px solid #4e5f76; background: #f2e8b8; padding: 3px 4px; text-align: left; }
.sketch-table td { border: 1.5px solid #68788e; padding: 2.5px 4px; }
.sketch-table tr:nth-child(even) td { background: rgba(232,238,248,.55); }
.sketch-table.fees th { background: #dcebd9; }
.cv-note { background: rgba(255,255,255,.82); border: 2px solid #5a6a80; border-radius: 7px 11px 6px 12px; padding: 8px 11px; box-shadow: 3px 3px 0 rgba(70,85,105,.14); transform: rotate(.35deg); }
.cv-note h3 { margin: 0 0 3px; font: bold 11.2px/1.25 "Segoe Print", cursive; color: #2f5f9f; border-bottom: 1.5px dashed #6d7d90; padding-bottom: 2px; }
.cv-note p, .cv-note li { margin: 0 0 1px; font: 10.6px/1.42 "Ink Free", "Segoe Print", cursive; color: #37465b; }
.cv-note ol { margin: 0; padding-left: 17px; }
.cv-note.yellow { background: rgba(255,247,196,.88); border-color: #a08732; transform: rotate(-.4deg); }
.cv-note.yellow h3 { color: #7a5610; }
.big-count { display: flex; align-items: center; gap: 10px; }
.big-count .num { width: 56px; height: 56px; flex: none; border: 2.5px solid #355c9a; border-radius: 50% 46% 52% 48%; background: #fff3a5; color: #27456f; font: bold 29px/50px "Comic Sans MS", cursive; text-align: center; transform: rotate(-4deg); }
.big-count .txt { font: bold 11px/1.42 "Segoe Print", cursive; color: #36445a; }
.big-count .txt b { color: #b8503a; }
.belongs { background: rgba(255,255,255,.8); border: 1.5px dashed #4e5f76; padding: 7px 10px; font: bold 11px/1.65 "Segoe Print", cursive; color: #36445a; transform: rotate(.25deg); }
.belongs i { display: inline-block; min-width: 92px; border-bottom: 1.5px solid #4e5f76; height: 11px; }
.seclist { display: flex; flex-wrap: wrap; gap: 4px; }
.seclist span { font: bold 9.4px/1.25 "Segoe Print", cursive; border: 1.5px solid var(--c); background: var(--cs); color: var(--cd); padding: 2px 6px 3px; border-radius: 5px 2px 5px 3px; }
.seclist b { color: var(--c); }
.doodle { position: absolute; font: bold 22px "Comic Sans MS", cursive; color: #b8563a; z-index: 4; pointer-events: none; }

/* contents */
.idxwrap { position: relative; z-index: 3; height: 1008px; overflow: hidden; }
.idx-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 8px; border-bottom: 2.5px solid #4e5f76; padding-bottom: 4px; }
.idx-head h2 { margin: 0; font: bold 27px/1.1 "Segoe Print", "Comic Sans MS", cursive; color: #27456f; text-shadow: 2px 2px 0 #ffec8b; }
.idx-head h2 span { color: #b8503a; }
.idx-sub { font: bold 10.2px/1.25 "Segoe Print", cursive; color: #36445a; background: #fff; border: 1.5px solid #61748c; border-radius: 8px 3px 8px 4px; padding: 4px 8px; transform: rotate(1deg); white-space: nowrap; }
.idxgroup { margin-bottom: 7px; }
.idxsec { display: flex; align-items: center; gap: 6px; width: fit-content; max-width: 100%; padding: 2px 9px 3px; border: 1.5px solid var(--c); border-radius: 6px 10px 5px 9px; background: var(--hi); color: var(--cd); font: bold 11.8px/1.28 "Segoe Print", cursive; box-shadow: 2px 2px 0 rgba(70,85,105,.14); transform: rotate(-.35deg); margin-bottom: 3px; }
.idxsec .n { background: var(--c); color: #fff; width: 19px; height: 19px; border-radius: 50%; line-height: 19px; text-align: center; font-size: 10px; flex: none; }
.idxsec .cnt { font-size: 9.5px; opacity: .85; white-space: nowrap; }
.idxrow { display: flex; align-items: center; gap: 7px; padding: 3px 8px 4px 5px; margin: 0 1px 2px; background: rgba(255,255,255,.72); border-bottom: 1px dashed #7b8a9d; font: bold 11.1px/1.3 "Segoe Print", "Comic Sans MS", cursive; color: #2b394d; }
.idxrow .qn { flex: none; width: 29px; font: bold 10.2px/1 "Segoe Print", cursive; color: var(--cd); }
.idxrow .qt { flex: 1; min-width: 0; }
.idxrow .qcheck { flex: none; width: 16px; height: 16px; border: 1.5px solid var(--c); border-radius: 3px 5px 3px 4px; background: #fff; color: #fff; font: bold 11px/14px "Comic Sans MS", cursive; text-align: center; }
.idxrow .qs { flex: none; width: 20px; height: 20px; border-radius: 50% 46% 52% 48%; background: var(--hi); border: 1.5px solid var(--c); color: var(--cd); font: bold 9.5px/18px "Segoe Print", cursive; text-align: center; }
.idxfoot { margin-top: 5px; text-align: center; font: italic 10.6px/1.35 "Ink Free", "Segoe Print", cursive; color: #52627a; }
`

function topbar(data, page, total, tag) {
  const t = tag === "solutions" ? "Class XII CS (083)" : tag
  return `<div class="topbar">
    <span class="top-tag">${t}</span>
    <span class="top-doodle">&#9734; &#9998; &#9734;</span>
    <span class="top-page">Page ${page} of ${total}</span>
  </div>`
}

function footer(data, page, total) {
  return `<div class="footer">
    <span class="f-doodle">&#9998;</span>
    <span class="f-rem">Class XII Computer Science (083) &middot; Practical Assignment</span>
    <span class="f-doodle">&#9734;</span>
    <span class="f-page">p. ${page}/${total}</span>
  </div>`
}

function sectionHead(g, idx) {
  const c = sc(g.section)
  const nums = g.questions.map((q) => q.number)
  const range = nums.length === 1 ? `Q${nums[0]}` : `Q${nums[0]}&ndash;Q${nums[nums.length - 1]}`
  return `<div class="sechead" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};--hi:${c.hi};--tilt:${idx % 2 ? ".3deg" : "-.4deg"};">
    <span class="sec-star">&#9734;</span>
    <span class="sec-letter">Section ${esc(g.section)}</span>
    <span class="sec-title">${esc(g.title)}</span>
    <span class="sec-range">${range} &middot; ${g.questions.length} question${g.questions.length === 1 ? "" : "s"}</span>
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
    ? `<div class="filenote"><div class="fn-head">&#9998; Sample file &mdash; ${esc(q.fileSample.name)}</div><div class="fn-body">${esc(q.fileSample.text)}</div></div>`
    : ""
  return `<article class="qcard" data-q="${q.number}" style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};--hi:${c.hi};--tilt:${q.number % 2 ? "-.24deg" : ".22deg"};--tilt2:${q.number % 2 ? ".14deg" : "-.13deg"};">
    <span class="paperclip">&#128206;</span>
    <div class="qhead">
      <span class="qbadge">Q${q.number}</span>
      <div class="qmain">
        <div class="qmeta"><span class="sec-chip">Section ${esc(q.section)} &middot; ${esc(q.sectionTitle)}</span><span class="lang-chip">${esc(q.language)}</span></div>
        <div class="qprompt">${esc(q.prompt)}</div>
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
  </article>`
}

function renderCover(data) {
  const ctx = data.context
  const rows = ctx.students.map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.name)}</td><td>${esc(s.cls)}</td><td>${esc(s.marks)}</td><td>${esc(s.fee)}</td></tr>`).join("")
  const feeRows = ctx.students.map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.fee)}</td></tr>`).join("")
  const secChips = data.groups.map((g) => { const c = sc(g.section); return `<span style="--c:${c.c};--cs:${c.cs};--cd:${c.cd};"><b>${esc(g.section)}</b> ${esc(g.title)} (${g.questions.length})</span>` }).join("")
  return `<section class="sheet cover">
    ${topbar(data, 1, 1, "\u270E Graph Paper Notes")}
    <div class="coverflow">
      <div class="cv-top">
        <span class="cv-set">${esc(data.label)} &middot; Graph Paper &amp; Pencil Doodles</span>
        <h1>Class XII Computer Science <span>(083)</span></h1>
        <h2>Assignment &amp; Solution Reference</h2>
        <div class="cv-tags"><span>&#9734; ${esc(data.totalQuestions)} Questions</span><span>&#9998; ${data.groups.length} Sections</span><span>&#9734; Python + MySQL</span><span>&#9998; Handwritten style</span></div>
      </div>
      <div class="cover-grid">
        <div class="cv-left">
          <table class="sketch-table">
            <caption>&#9998; Database ${esc(ctx.dbCap)} (${esc(ctx.db)}) &mdash; table ${esc(ctx.table)}</caption>
            <thead><tr><th>Roll</th><th>Name</th><th>Class</th><th>Marks</th><th>Fee</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <table class="sketch-table fees">
            <caption>&#9998; Fee table: ${esc(ctx.feeTable)}</caption>
            <thead><tr><th>Roll</th><th>Fee paid</th></tr></thead>
            <tbody>${feeRows}</tbody>
          </table>
          <div class="cv-note yellow">
            <h3>&#9986; Spiral binding reminder</h3>
            <p>Print these pages single-sided and bind along the LEFT edge with a spiral or ribbon. Keep the pages in order and submit before the practical exam!</p>
          </div>
        </div>
        <div class="cv-right">
          <div class="cv-note">
            <h3>&#9734; About this set</h3>
            <div class="big-count"><span class="num">${esc(String(data.totalQuestions))}</span><span class="txt"><b>30 solved questions</b><br>across ${data.groups.length} sections (A&ndash;H)<br>code + output + pencil notes</span></div>
          </div>
          <div class="cv-note">
            <h3>&#9998; How to use these notes</h3>
            <ol><li>Read the question and the concept line.</li><li>Copy the code neatly in your practical file.</li><li>Run it and check every output line.</li><li>Read the pencil note once again.</li></ol>
          </div>
          <div class="cv-note">
            <h3>&#9734; Database facts</h3>
            <p><b>Database:</b> ${esc(ctx.dbCap)} (${esc(ctx.db)})<br><b>Table:</b> ${esc(ctx.table)}<br><b>Fee table:</b> ${esc(ctx.feeTable)}<br><b>Total questions:</b> ${esc(data.totalQuestions)}</p>
          </div>
          <div class="belongs">Name: <i></i> &nbsp; Class: <i style="min-width:48px;"></i><br>Roll No: <i></i> &nbsp; Section: <i style="min-width:48px;"></i></div>
        </div>
      </div>
      <div class="cv-note" style="padding:7px 10px;">
        <h3 style="display:inline;border:0;margin-right:6px;">&#9734; Sections in this set:</h3>
        <span class="seclist">${secChips}</span>
      </div>
      <div class="idxfoot">Print on A4 &middot; single-sided &middot; &ldquo;${esc(data.label)}&rdquo; &middot; ${esc(data.totalQuestions)} questions with code, output and pencil notes &#9998;</div>
    </div>
    <span class="doodle" style="right:18px;top:42px;transform:rotate(12deg);">&#9734;</span>
    <span class="doodle" style="left:26px;bottom:52px;transform:rotate(-10deg);color:#2f5f9f;">&#9998;</span>
    <span class="doodle" style="right:34px;bottom:64px;transform:rotate(8deg);color:#4d8a4a;font-size:18px;">&#9734;</span>
    ${footer(data, 1, 1)}
  </section>`
}

function renderContents(data, partGroups, page, total, partNo, partTotal, from, to) {
  const html = partGroups.map((g) => {
    const c = sc(g.section)
    const rows = g.questions.map((q) => {
      const qc = sc(q.section)
      return `<div class="idxrow" style="--c:${qc.c};--cs:${qc.cs};--cd:${qc.cd};--hi:${qc.hi};">
        <span class="qn">Q${String(q.number).padStart(2, "0")}</span>
        <span class="qt">${esc(q.prompt)}</span>
        <span class="qcheck"></span>
        <span class="qs">${esc(q.section)}</span>
      </div>`
    }).join("")
    return `<div class="idxgroup" style="--c:${c.c};--cd:${c.cd};--hi:${c.hi};">
      <div class="idxsec"><span class="n">${esc(g.section)}</span><span>Section ${esc(g.section)} &mdash; ${esc(g.title)}${g.partial ? " (continued)" : ""}</span><span class="cnt">(${g.questions.length} question${g.questions.length === 1 ? "" : "s"})</span></div>
      ${rows}
    </div>`
  }).join("")
  return `<section class="sheet contents">
    ${topbar(data, page, total, "\u270E My Contents")}
    <div class="idxwrap">
      <div class="idx-head"><h2>Contents <span>&#9734;</span></h2><div class="idx-sub">Part ${partNo} of ${partTotal} &middot; Q${from}&ndash;Q${to}</div></div>
      ${html}
      <div class="idxfoot">Tick each box as you finish a question. Solutions begin on the next page &#10132;</div>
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
