import { esc } from "../utils.mjs"
import { renderTheme, FLOW_H } from "./_handmade.mjs"

export const theme = { name: "Pastel Marker Zine" }

const SEC = {
  A: { c: "#ff7aa8", cb: "#ffe0eb", cs: "#fff3f7", cd: "#a81d54" },
  B: { c: "#4fb8d8", cb: "#d9f4fb", cs: "#f0fbfe", cd: "#17657d" },
  C: { c: "#f39a3e", cb: "#ffe8cf", cs: "#fff8ef", cd: "#9b5512" },
  D: { c: "#9a7cf0", cb: "#e8e0ff", cs: "#f6f2ff", cd: "#5538a3" },
  E: { c: "#66bf72", cb: "#dcf4df", cs: "#f3fbf4", cd: "#277436" },
  F: { c: "#ef6f65", cb: "#ffdfdb", cs: "#fff5f3", cd: "#a12a22" },
  G: { c: "#5c98e8", cb: "#dceaff", cs: "#f2f7ff", cd: "#245795" },
  H: { c: "#d17ac4", cb: "#f6def2", cs: "#fdf4fb", cd: "#823178" },
}
const sc = (s) => SEC[s] || SEC.A

const TIPS = {
  A: "Trace every loop on scratch paper before you copy the program in your file.",
  B: "Write the base case first. For random programs remember the output can change every run.",
  C: "Close every file after use. Binary files use 'rb' / 'wb' and pickle.load().",
  D: "Stack = LIFO (append / pop). Queue = FIFO (append / pop(0)). Draw each step.",
  E: "Binary search only works on a sorted list. Trace the list after every sorting pass.",
  F: "Call commit() to save changes and close() to end the connection.",
  G: "Run one query at a time and check quotes, table names and WHERE clause.",
  H: "finally always runs even after an error. Read file questions carefully.",
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
body { margin: 0; font-family: "Ink Free", "Segoe Print", "Comic Sans MS", cursive; color: #25233a; background: #fffaf2; }
.sheet, .sheet * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sheet {
  position: relative; width: 210mm; height: 297mm; overflow: hidden;
  page-break-after: always; break-after: page;
  padding: 7.5mm 9mm 12.4mm;
  background-color: #fffaf2;
  background-image:
    radial-gradient(circle at 8px 8px, rgba(255,138,176,.18) 0 1.4px, transparent 1.8px),
    radial-gradient(circle at 22px 22px, rgba(128,190,235,.18) 0 1.4px, transparent 1.8px),
    linear-gradient(155deg, rgba(255,236,190,.25) 0 70px, transparent 70px 210px, rgba(216,206,255,.22) 210px 270px, transparent 270px);
  background-size: 30px 30px, 30px 30px, 100% 100%;
}
.sheet:last-child { page-break-after: auto; break-after: auto; }

.topbar { position: relative; z-index: 4; height: 31px; display: flex; align-items: center; gap: 8px; margin-bottom: 7px; }
.top-tag { font: bold 12.4px/1 "Ink Free", "Segoe Print", cursive; color: #25233a; background: #ffe27a; padding: 4px 12px 5px 10px; transform: rotate(-1.3deg); box-shadow: 3px 3px 0 #ffb3c9; white-space: nowrap; clip-path: polygon(0 8%, 3% 0, 97% 2%, 100% 12%, 98% 92%, 94% 100%, 4% 97%, 0 88%); }
.top-doodle { font: bold 13px/1 "Ink Free", cursive; color: #ff7aa8; letter-spacing: 3px; white-space: nowrap; }
.top-page { margin-left: auto; font: bold 11px/1 "Segoe Print", cursive; color: #25233a; background: #fff; border: 2.2px solid #9a7cf0; border-radius: 16px 4px 15px 5px; padding: 3px 10px 4px; transform: rotate(1deg); box-shadow: 2px 2px 0 #e8e0ff; white-space: nowrap; }

.footer { position: absolute; left: 0; right: 0; bottom: 0; height: 36px; z-index: 6; display: flex; align-items: center; gap: 9px; padding: 0 12px; background: linear-gradient(90deg, #ffe0eb 0 28%, #fff4c9 28% 52%, #dff4e2 52% 75%, #e8e0ff 75% 100%); border-top: 2.5px solid #25233a; font: bold 10.2px/1 "Segoe Print", "Ink Free", cursive; color: #25233a; }
.footer .f-rem { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.footer .f-issue { flex: none; background: #25233a; color: #fffaf2; padding: 3px 7px 4px; transform: rotate(-1.5deg); font-size: 9px; letter-spacing: .4px; white-space: nowrap; }
.footer .f-page { flex: none; background: #fff; border: 1.8px solid #25233a; padding: 3px 8px 4px; white-space: nowrap; font-size: 10px; }

.flow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: 11px; }
.sechead { flex: none; height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 11px; background: var(--cb); border: 2.2px solid #25233a; border-left: 9px solid var(--c); box-shadow: 3px 3px 0 var(--c); color: var(--cd); transform: rotate(var(--tilt, -.45deg)); }
.sechead .sec-star { color: #25233a; font-size: 13px; line-height: 1; }
.sechead .sec-letter { background: #25233a; color: #fff; font: bold 10.6px/1 "Ink Free", "Segoe Print", cursive; padding: 3px 7px 4px; white-space: nowrap; transform: rotate(-1deg); }
.sechead .sec-title { font: bold 13.4px/1 "Ink Free", "Segoe Print", cursive; color: #25233a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sechead .sec-range { margin-left: auto; font: bold 9.8px/1 "Segoe Print", cursive; background: #fff; border: 1.5px solid #25233a; padding: 2px 6px 3px; color: #25233a; white-space: nowrap; box-shadow: 1.5px 1.5px 0 var(--c); }

.qcard { flex: none; position: relative; background: #fff; border: 2.4px solid #25233a; border-radius: 13px 5px 15px 6px / 8px 13px 6px 12px; box-shadow: 4px 4px 0 var(--cb), 4px 4px 0 2px #25233a; padding: 9px 12px 10px; transform: rotate(var(--tilt)); }
.qcard .tape { position: absolute; top: -8px; left: 36px; width: 66px; height: 15px; background: repeating-linear-gradient(90deg, var(--c) 0 7px, var(--cb) 7px 14px); opacity: .75; transform: rotate(-4deg); clip-path: polygon(0 12%, 4% 0, 96% 5%, 100% 0, 98% 90%, 100% 100%, 4% 95%, 0 100%); }
.qcard .issue-no { position: absolute; top: -9px; right: 18px; font: bold 9.4px/1 "Segoe Print", cursive; background: var(--c); color: #fff; padding: 3px 8px 4px; border: 1.8px solid #25233a; transform: rotate(3deg); box-shadow: 1.5px 1.5px 0 #25233a; }
.qhead { display: flex; gap: 8px; align-items: flex-start; }
.qbadge { flex: none; min-width: 40px; height: 32px; background: var(--c); border: 2px solid #25233a; color: #fff; font: bold 12.5px/28px "Ink Free", "Segoe Print", cursive; text-align: center; box-shadow: 2px 2px 0 #25233a; padding: 0 4px; margin-top: 1px; }
.qmain { flex: 1; min-width: 0; }
.qmeta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-bottom: 1px; }
.sec-chip { font: bold 9.8px/1.2 "Ink Free", "Segoe Print", cursive; color: #25233a; background: linear-gradient(180deg, transparent 48%, var(--cb) 48%, var(--cb) 95%, transparent 95%); padding: 1px 4px 2px 2px; }
.lang-chip { font: bold 9.4px/1.2 "Segoe Print", cursive; color: var(--cd); border: 1.5px solid var(--c); border-radius: 9px 3px 9px 3px; padding: 1px 6px 2px; background: #fff; }
.qprompt { margin: 1px 0 2px; font: bold 13px/1.27 "Ink Free", "Segoe Print", cursive; color: #1f1d33; }
.concept { font: 11px/1.32 "Segoe Print", "Ink Free", cursive; color: #514d6b; }
.concept .clab { font: bold 10.4px/1.3 "Ink Free", cursive; color: var(--cd); }

.codebox { margin-top: 6px; background: var(--cs); border: 2px solid #25233a; border-radius: 5px 10px 6px 9px; padding: 5px 8px 6px; transform: rotate(var(--tilt2, .08deg)); box-shadow: 2px 2px 0 var(--cb); }
.code-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px; }
.cap-lab { font: bold 10.7px/1.2 "Ink Free", "Segoe Print", cursive; color: #25233a; background: linear-gradient(180deg, transparent 45%, var(--cb) 45%, var(--cb) 94%, transparent 94%); padding: 1px 6px 1px 2px; }
.filepill { font: bold 9.4px/1.2 "Segoe Print", cursive; color: #5e5a78; white-space: nowrap; }
pre.code { margin: 0; padding: 4px 7px 5px; background: #fff; border: 1.5px dashed #8a84a6; border-radius: 3px; font: 10.8px/1.38 Consolas, "Courier New", monospace; color: #22203b; white-space: pre-wrap; overflow-wrap: anywhere; }

.filenote { margin-top: 6px; border: 2px dashed var(--c); background: #fffbe8; border-radius: 5px 10px 5px 9px; padding: 4px 8px 6px; }
.fn-head { font: bold 10.1px/1.35 "Ink Free", "Segoe Print", cursive; color: var(--cd); }
.fn-body { font: 10.4px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; color: #3b3720; }

.outblock { margin-top: 6px; }
.outcap { margin-bottom: 3px; }
.outcap .hl { font: bold 10.7px/1.2 "Ink Free", "Segoe Print", cursive; color: #25233a; background: linear-gradient(180deg, transparent 35%, #ffe27a 35%, #ffe27a 93%, transparent 93%); padding: 1px 6px 1px 2px; }
.win { border: 2px solid #25233a; border-radius: 6px 6px 3px 3px; background: #fff; overflow: hidden; box-shadow: 3px 3px 0 var(--cb), 3px 3px 0 1.5px #25233a; }
.win .wtitle { height: 22px; display: flex; align-items: center; gap: 5px; padding: 0 5px 0 7px; background: linear-gradient(180deg, #a9c8ff 0%, #739aee 48%, #557cd6 100%); color: #fff; font: bold 10.8px/1 "Segoe Print", "Ink Free", cursive; text-shadow: 1px 1px 1px rgba(30,40,90,.45); }
.win .wtitle .wico { width: 14px; height: 14px; background: #fff; color: #557cd6; font: bold 8px/14px Consolas, monospace; text-align: center; flex: none; text-shadow: none; border-radius: 2px; }
.win .wtitle .wbtns { margin-left: auto; display: flex; gap: 2px; }
.win .wtitle .wbtn { width: 15px; height: 15px; display: inline-flex; align-items: center; justify-content: center; background: #fff; color: #3e4c7a; border: 1px solid #2f4785; font: bold 9px/1 "Segoe Print", cursive; font-style: normal; }
.win .wtitle .wbtn.r { background: #ff8f8f; color: #fff; }
.wmenu { height: 16px; display: flex; align-items: center; gap: 11px; padding: 0 8px; background: #f4f1ff; border-bottom: 1px solid #b9b2de; font: 9.4px/1 "Segoe Print", cursive; color: #363252; }
.wtitle.mysql-title { background: linear-gradient(180deg, #6e6a9e 0%, #45416f 52%, #2e2a54 100%); color: #fff; }
pre.outpre { margin: 0; padding: 5px 8px 6px; font: 10.8px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; background: #fff; color: #1d1b30; }
pre.outpre.mysql { background: #17152c; color: #f4f1ff; }

.explain { margin-top: 6px; background: #fffbe6; border: 1.7px dashed #25233a; border-left: 6px solid var(--c); padding: 5px 9px 6px; font: 10.9px/1.4 "Segoe Print", "Ink Free", cursive; color: #2c2a45; }
.explain b { font: bold 10.5px/1.3 "Ink Free", cursive; color: var(--cd); }
.explain .mk { color: var(--c); margin-right: 3px; }

.pagefiller { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.fillcard { width: 88%; background: #fff; border: 2.3px solid #25233a; border-radius: 6px 14px 5px 11px; box-shadow: 4px 4px 0 #dff4e2, 4px 4px 0 2px #25233a; padding: 10px 14px; display: flex; align-items: center; gap: 11px; transform: rotate(-.4deg); }
.fill-ico { width: 35px; height: 35px; flex: none; background: #ffe27a; border: 2px solid #25233a; color: #25233a; font: bold 20px/30px "Comic Sans MS", cursive; text-align: center; transform: rotate(-4deg); box-shadow: 1.5px 1.5px 0 #25233a; }
.fill-txt { font: bold 11.1px/1.42 "Ink Free", "Segoe Print", cursive; color: #25233a; }
.fill-txt b { color: #98306f; }
.fill-sub { display: block; margin-top: 2px; font: italic 10.2px/1.35 "Segoe Print", cursive; color: #615d7c; }

/* cover */
.coverflow { position: relative; z-index: 3; height: 1008px; display: flex; flex-direction: column; gap: 10px; }
.zine-strip { height: 14px; background: repeating-linear-gradient(90deg, #ff7aa8 0 24px, #ffe27a 24px 48px, #9fe0c2 48px 72px, #b9d9ff 72px 96px, #d7c6ff 96px 120px); border: 1.8px solid #25233a; transform: rotate(-.7deg); margin: 0 5px; }
.cv-mast { position: relative; border: 2.8px solid #25233a; background: #fff; box-shadow: 5px 5px 0 #ffe0eb, 5px 5px 0 2px #25233a; padding: 10px 14px 9px; transform: rotate(-.3deg); }
.cv-mast .cv-issue { position: absolute; right: 12px; top: 11px; width: 60px; height: 60px; border-radius: 50% 46% 52% 48%; background: #ffe27a; border: 2.2px solid #25233a; text-align: center; font: bold 10px/1 "Segoe Print", cursive; padding-top: 9px; transform: rotate(7deg); box-shadow: 2px 2px 0 #25233a; }
.cv-mast .cv-issue b { display: block; font: bold 25px/1 "Ink Free", "Segoe Print", cursive; color: #d63f78; }
.cv-set { display: inline-block; font: bold 10.8px/1 "Segoe Print", cursive; background: #25233a; color: #fff; padding: 4px 10px 5px; transform: rotate(-1deg); margin-bottom: 4px; }
.cv-mast h1 { margin: 0; font: bold 31px/1.03 "Ink Free", "Segoe Print", cursive; color: #25233a; letter-spacing: -.6px; }
.cv-mast h1 .hl1 { background: linear-gradient(180deg, transparent 52%, #ffb3c9 52%, #ffb3c9 94%, transparent 94%); padding: 0 5px; }
.cv-mast h1 .hl2 { color: #5a48b5; background: linear-gradient(180deg, transparent 58%, #d9ceff 58%, #d9ceff 95%, transparent 95%); padding: 0 5px; }
.cv-mast h2 { margin: 4px 0 4px; font: bold 18px/1.18 "Segoe Print", "Ink Free", cursive; color: #25233a; display: inline-block; border-bottom: 3px solid #58b6d2; padding: 0 3px 2px; }
.cv-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
.cv-tags span { font: bold 9.8px/1.2 "Segoe Print", cursive; border: 1.7px solid #25233a; background: #fff; padding: 2px 8px 3px; box-shadow: 1.5px 1.5px 0 #e8e0ff; }
.cv-tags span:nth-child(2) { box-shadow: 1.5px 1.5px 0 #ffe0eb; }
.cv-tags span:nth-child(3) { box-shadow: 1.5px 1.5px 0 #dff4e2; }
.cover-grid { display: flex; gap: 12px; align-items: flex-start; }
.cv-left { flex: 1.1; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.cv-right { flex: .9; min-width: 0; display: flex; flex-direction: column; gap: 9px; }
.zine-table { width: 100%; border-collapse: collapse; background: #fff; font: 9.7px/1.25 "Segoe Print", cursive; color: #25233a; box-shadow: 3px 3px 0 #dff4e2, 3px 3px 0 1.5px #25233a; }
.zine-table caption { caption-side: top; text-align: left; font: bold 10.5px/1.4 "Ink Free", "Segoe Print", cursive; color: #25233a; background: linear-gradient(180deg, transparent 45%, #ffe27a 45%, #ffe27a 95%, transparent 95%); width: fit-content; padding: 1px 5px 2px 2px; margin-bottom: 2px; }
.zine-table th { border: 1.6px solid #25233a; background: #ffe0eb; padding: 3px 4px; text-align: left; }
.zine-table td { border: 1.3px solid #25233a; padding: 2.5px 4px; }
.zine-table tr:nth-child(even) td { background: #fff5fa; }
.zine-table.fees th { background: #dcf4df; }
.zine-table.fees tr:nth-child(even) td { background: #f4fbf5; }
.zine-box { position: relative; border: 2.2px solid #25233a; background: #fff; border-radius: 5px 12px 5px 10px; padding: 8px 10px; box-shadow: 3px 3px 0 var(--cb, #ffe0eb), 3px 3px 0 1.5px #25233a; transform: rotate(.35deg); }
.zine-box h3 { margin: 0 0 3px; font: bold 11.2px/1.25 "Ink Free", "Segoe Print", cursive; color: #25233a; border-bottom: 2px dashed #9a94b8; padding-bottom: 2px; }
.zine-box p, .zine-box li { margin: 0 0 1px; font: 10.4px/1.42 "Segoe Print", "Ink Free", cursive; color: #2c2a45; }
.zine-box ol { margin: 0; padding-left: 17px; }
.zine-box.warn { background: #fffbe6; box-shadow: 3px 3px 0 #ffe27a, 3px 3px 0 1.5px #25233a; transform: rotate(-.35deg); }
.big-count { display: flex; align-items: center; gap: 10px; }
.big-count .num { width: 54px; height: 54px; flex: none; background: #ffe27a; border: 2.3px solid #25233a; color: #25233a; font: bold 28px/48px "Ink Free", "Comic Sans MS", cursive; text-align: center; transform: rotate(-4deg); box-shadow: 2px 2px 0 #25233a; }
.big-count .txt { font: bold 10.6px/1.42 "Segoe Print", cursive; color: #2c2a45; }
.big-count .txt b { color: #b02c68; }
.belongs { background: #fff; border: 1.8px dashed #25233a; border-radius: 8px 3px 8px 4px; padding: 7px 10px; font: bold 10.6px/1.65 "Segoe Print", cursive; color: #25233a; box-shadow: 2px 2px 0 #e8e0ff; }
.belongs i { display: inline-block; min-width: 92px; border-bottom: 1.5px solid #25233a; height: 11px; }
.seclist { display: flex; flex-wrap: wrap; gap: 4px; }
.seclist span { font: bold 9px/1.25 "Segoe Print", cursive; border: 1.5px solid #25233a; background: var(--cb); color: #25233a; padding: 2px 6px 3px; box-shadow: 1.5px 1.5px 0 var(--c); }
.seclist b { color: var(--cd); }
.doodle { position: absolute; font: bold 21px "Comic Sans MS", cursive; z-index: 4; pointer-events: none; }

/* contents */
.idxwrap { position: relative; z-index: 3; height: 1008px; overflow: hidden; }
.idx-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 8px; border-bottom: 2.5px solid #25233a; padding-bottom: 4px; }
.idx-head h2 { margin: 0; font: bold 29px/1.05 "Ink Free", "Segoe Print", cursive; color: #25233a; background: linear-gradient(180deg, transparent 56%, #ffb3c9 56%, #ffb3c9 95%, transparent 95%); padding: 0 7px 0 2px; }
.idx-head h2 span { color: #d63f78; }
.idx-sub { font: bold 10px/1.25 "Segoe Print", cursive; color: #25233a; background: #fff; border: 1.8px solid #25233a; border-radius: 9px 3px 9px 4px; padding: 4px 8px; transform: rotate(1deg); box-shadow: 2px 2px 0 #e8e0ff; white-space: nowrap; }
.idxgroup { margin-bottom: 7px; }
.idxsec { display: flex; align-items: center; gap: 6px; width: fit-content; max-width: 100%; padding: 2px 9px 3px; background: var(--cb); border: 1.8px solid #25233a; border-left: 7px solid var(--c); color: #25233a; font: bold 11.7px/1.28 "Ink Free", "Segoe Print", cursive; transform: rotate(-.35deg); margin-bottom: 3px; box-shadow: 2px 2px 0 var(--c); }
.idxsec .n { background: #25233a; color: #fff; width: 19px; height: 19px; line-height: 19px; text-align: center; font-size: 9.6px; flex: none; }
.idxsec .cnt { font: bold 9.2px/1 "Segoe Print", cursive; white-space: nowrap; }
.idxrow { display: flex; align-items: center; gap: 7px; padding: 3px 8px 4px 5px; margin: 0 1px 2px; background: rgba(255,255,255,.72); border-bottom: 1.5px dashed #a6a0bd; font: bold 11.1px/1.3 "Ink Free", "Segoe Print", cursive; color: #25233a; }
.idxrow .qn { flex: none; width: 31px; font: bold 10.2px/1 "Segoe Print", cursive; color: var(--cd); background: var(--cb); padding: 2px 3px; border: 1px solid #25233a; text-align: center; }
.idxrow .qt { flex: 1; min-width: 0; }
.idxrow .qs { flex: none; width: 21px; height: 21px; background: var(--c); border: 1.5px solid #25233a; color: #fff; font: bold 9.5px/18px "Segoe Print", cursive; text-align: center; }
.idxfoot { margin-top: 5px; text-align: center; font: italic 10.4px/1.35 "Segoe Print", cursive; color: #5e5a78; }
`

function topbar(data, page, total, tag) {
  const t = tag === "solutions" ? "Class XII CS (083)" : tag
  return `<div class="topbar">
    <span class="top-tag">${t}</span>
    <span class="top-doodle">&#9733; &#10047; &#9733;</span>
    <span class="top-page">p. ${page}/${total}</span>
  </div>`
}

function footer(data, page, total) {
  return `<div class="footer">
    <span class="f-rem">Class XII Computer Science (083) &middot; Practical Assignment</span>
    <span class="f-page">${page}/${total}</span>
  </div>`
}

function sectionHead(g, idx) {
  const c = sc(g.section)
  const nums = g.questions.map((q) => q.number)
  const range = nums.length === 1 ? `Q${nums[0]}` : `Q${nums[0]}&ndash;Q${nums[nums.length - 1]}`
  return `<div class="sechead" style="--c:${c.c};--cb:${c.cb};--cd:${c.cd};--tilt:${idx % 2 ? ".3deg" : "-.45deg"};">
    <span class="sec-star">&#9733;</span>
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
    ? `<div class="filenote"><div class="fn-head">&#10047; Sample file &mdash; ${esc(q.fileSample.name)}</div><div class="fn-body">${esc(q.fileSample.text)}</div></div>`
    : ""
  return `<article class="qcard" data-q="${q.number}" style="--c:${c.c};--cb:${c.cb};--cs:${c.cs};--cd:${c.cd};--tilt:${q.number % 2 ? "-.24deg" : ".22deg"};--tilt2:${q.number % 2 ? ".12deg" : "-.12deg"};">
    <span class="tape"></span>
    <span class="issue-no">Q${String(q.number).padStart(2, "0")}</span>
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
  const secChips = data.groups.map((g) => { const c = sc(g.section); return `<span style="--c:${c.c};--cb:${c.cb};--cd:${c.cd};"><b>${esc(g.section)}</b> ${esc(g.title)} (${g.questions.length})</span>` }).join("")
  return `<section class="sheet cover">
    ${topbar(data, 1, 1, "\u270E Pastel Marker Zine")}
    <div class="coverflow">
      <div class="zine-strip"></div>
      <div class="cv-mast">
        <div class="cv-issue">ISSUE<b>${esc(String(data.id).padStart(2, "0"))}</b>SET</div>
        <span class="cv-set">${esc(data.label)} &middot; Pastel Marker Zine Edition</span>
        <h1><span class="hl1">Computer</span> <span class="hl2">Science</span> (083)</h1>
        <h2>Assignment &amp; Solution Reference</h2>
        <div class="cv-tags"><span>&#9733; ${esc(data.totalQuestions)} Questions</span><span>&#10047; ${data.groups.length} Sections</span><span>&#9998; Python + MySQL</span><span>&#9733; Hand-made zine</span></div>
      </div>
      <div class="cover-grid">
        <div class="cv-left">
          <table class="zine-table">
            <caption>&#9733; Database ${esc(ctx.dbCap)} (${esc(ctx.db)}) / table ${esc(ctx.table)}</caption>
            <thead><tr><th>Roll</th><th>Name</th><th>Class</th><th>Marks</th><th>Fee</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <table class="zine-table fees">
            <caption>&#9733; Fee table: ${esc(ctx.feeTable)}</caption>
            <thead><tr><th>Roll</th><th>Fee paid</th></tr></thead>
            <tbody>${feeRows}</tbody>
          </table>
          <div class="zine-box warn" style="--cb:#ffe27a;">
            <h3>&#9986; Spiral binding reminder</h3>
            <p>Print this zine single-sided and bind along the LEFT edge with a spiral or ribbon before submitting. Keep all pages in order!</p>
          </div>
        </div>
        <div class="cv-right">
          <div class="zine-box" style="--cb:#ffe0eb;transform:rotate(-.35deg);">
            <h3>&#9733; In this issue</h3>
            <div class="big-count"><span class="num">${esc(String(data.totalQuestions))}</span><span class="txt"><b>30 solved questions</b><br>across ${data.groups.length} sections (A&ndash;H)<br>code + output + sticky notes</span></div>
          </div>
          <div class="zine-box" style="--cb:#d9f4fb;">
            <h3>&#10047; How to use it</h3>
            <ol><li>Read the question and concept.</li><li>Copy the code in your practical file.</li><li>Run it and match every output line.</li><li>Revise the sticky note before the exam.</li></ol>
          </div>
          <div class="zine-box" style="--cb:#e8e0ff;transform:rotate(.35deg);">
            <h3>&#9998; Database details</h3>
            <p><b>Database:</b> ${esc(ctx.dbCap)} (${esc(ctx.db)})<br><b>Table:</b> ${esc(ctx.table)}<br><b>Fee table:</b> ${esc(ctx.feeTable)}<br><b>Total questions:</b> ${esc(data.totalQuestions)}</p>
          </div>
          <div class="belongs">Name: <i></i> Class: <i style="min-width:44px;"></i><br>Roll No: <i></i> Section: <i style="min-width:44px;"></i></div>
        </div>
      </div>
      <div class="zine-box" style="--cb:#dff4e2;padding:6px 9px;transform:rotate(-.25deg);">
        <h3 style="display:inline;border:0;margin-right:6px;">&#9733; Sections in this zine:</h3>
        <span class="seclist">${secChips}</span>
      </div>
      <div class="idxfoot">Print on A4 &middot; single-sided &middot; colour &middot; &ldquo;${esc(data.label)}&rdquo; &middot; ${esc(data.totalQuestions)} questions with code, output and notes &#10047;</div>
    </div>
    <span class="doodle" style="right:20px;top:50px;color:#ff7aa8;transform:rotate(12deg);">&#10047;</span>
    <span class="doodle" style="left:24px;bottom:58px;color:#5a98e8;transform:rotate(-10deg);">&#9998;</span>
    <span class="doodle" style="right:40px;bottom:76px;color:#66bf72;transform:rotate(8deg);font-size:17px;">&#9733;</span>
    <span class="doodle" style="left:70px;top:92px;color:#d17ac4;transform:rotate(-12deg);font-size:17px;">&#9733;</span>
    ${footer(data, 1, 1)}
  </section>`
}

function renderContents(data, partGroups, page, total, partNo, partTotal, from, to) {
  const html = partGroups.map((g) => {
    const c = sc(g.section)
    const rows = g.questions.map((q) => {
      const qc = sc(q.section)
      return `<div class="idxrow" style="--c:${qc.c};--cb:${qc.cb};--cd:${qc.cd};">
        <span class="qn">Q${String(q.number).padStart(2, "0")}</span>
        <span class="qt">${esc(q.prompt)}</span>
        <span class="qs">${esc(q.section)}</span>
      </div>`
    }).join("")
    return `<div class="idxgroup" style="--c:${c.c};--cb:${c.cb};--cd:${c.cd};">
      <div class="idxsec"><span class="n">${esc(g.section)}</span><span>Section ${esc(g.section)} &mdash; ${esc(g.title)}${g.partial ? " (continued)" : ""}</span><span class="cnt">(${g.questions.length} question${g.questions.length === 1 ? "" : "s"})</span></div>
      ${rows}
    </div>`
  }).join("")
  return `<section class="sheet contents">
    ${topbar(data, page, total, "\u270E Zine Index")}
    <div class="idxwrap">
      <div class="idx-head"><h2>Contents <span>&#10047;</span></h2><div class="idx-sub">Part ${partNo}/${partTotal} &middot; Q${from}&ndash;Q${to}</div></div>
      ${html}
      <div class="idxfoot">Solutions start on the next page &#10132; every question has code, output and a sticky note &#9733;</div>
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
