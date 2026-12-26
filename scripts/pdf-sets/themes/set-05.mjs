import { esc } from "../utils.mjs"

export const theme = { name: "Comic Sans Scrapbook" }

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

const SEC_COLORS = {
  A: { c: "#ff5fa2", cs: "#ffe1ee", cd: "#b3145b" },
  B: { c: "#16a6c9", cs: "#d8f4fb", cd: "#0a6b85" },
  C: { c: "#f08a00", cs: "#fff0d2", cd: "#9a5200" },
  D: { c: "#7c5cff", cs: "#ebe4ff", cd: "#4526bd" },
  E: { c: "#3aaa35", cs: "#e0f6d8", cd: "#1f6f1a" },
  F: { c: "#ff7043", cs: "#ffe5d9", cd: "#b23a12" },
  G: { c: "#2f8fe8", cs: "#dcecff", cd: "#1260ad" },
  H: { c: "#d653c9", cs: "#fbe0f7", cd: "#8e2584" },
}

const TAPES = [
  ["#ffb3d1", "#fff4f9"],
  ["#9fdcf5", "#f2fbff"],
  ["#ffe38a", "#fffdf0"],
  ["#bdeca6", "#f6fff1"],
  ["#d7c6ff", "#faf6ff"],
]

const TIPS = {
  A: "Read the question twice, dry run your loop on paper, then write the code neatly. Highlight the concept line in your practical file!",
  B: "Every recursive function needs a base case. For random programs, remember that the output can change on every run.",
  C: "Always close every file you open. Binary files use 'rb' / 'wb' and pickle.load() stops with EOFError at the end.",
  D: "Stack is LIFO (append / pop). Queue is FIFO (append / pop(0)). Draw the list after each step to score full marks.",
  E: "Binary search only works on a sorted list. For bubble, insertion and selection sort, trace the list after each pass.",
  F: "Always call commit() to save changes and close() to end the connection. Placeholders %s keep your query safe and tidy.",
  G: "Type SQL queries one at a time in the mysql> window. Check table names, quotes and the WHERE clause before running them.",
  H: "finally always runs, even when an error is raised. In file programs, read the question carefully and handle every line.",
}

/* ------------------------------------------------------------------ */
/* Pagination                                                          */
/* ------------------------------------------------------------------ */

const wrapLines = (text, max) =>
  String(text)
    .split("\n")
    .reduce((n, line) => n + Math.max(1, Math.ceil((line.length || 1) / max)), 0)

const FLOW_H = 1008
const GAP = 11
const HEAD_H = 32

function estimateCard(q) {
  const promptLines = wrapLines(q.prompt, 86)
  const codeLines = wrapLines(q.code, 96)
  const outLines = wrapLines(q.output, 96)
  const fileLines = q.fileSample ? wrapLines(q.fileSample.text, 98) : 0
  const menu = q.outputKind === "mysql" ? 0 : 17
  return (
    154 -
    (17 - menu) +
    promptLines * 16.2 +
    codeLines * 14.95 +
    (q.fileSample ? 32 + fileLines * 14.8 : 0) +
    outLines * 15.1
  )
}

function paginate(groups) {
  const pages = []
  let cur = null
  const start = () => {
    cur = { blocks: [], used: 0 }
    pages.push(cur)
  }
  for (const g of groups) {
    const qs = g.questions
    if (!qs.length) continue
    const firstH = estimateCard(qs[0])
    const need = (cur && cur.blocks.length ? GAP : 0) + HEAD_H + GAP + firstH
    if (!cur || FLOW_H - cur.used < need) start()
    if (cur.blocks.length) cur.used += GAP
    cur.blocks.push({ kind: "section", group: g })
    cur.used += HEAD_H + GAP
    cur.blocks.push({ kind: "q", q: qs[0] })
    cur.used += firstH
    for (let i = 1; i < qs.length; i++) {
      const h = estimateCard(qs[i])
      if (FLOW_H - cur.used < GAP + h) start()
      else cur.used += GAP
      cur.blocks.push({ kind: "q", q: qs[i] })
      cur.used += h
    }
  }
  return pages.map((p) => ({ blocks: p.blocks, remaining: FLOW_H - p.used }))
}

/* ------------------------------------------------------------------ */
/* CSS                                                                 */
/* ------------------------------------------------------------------ */

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
body { margin: 0; font-family: "Comic Sans MS", "Comic Sans", "Trebuchet MS", cursive; color: #2b2140; }
.sheet, .sheet * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sheet {
  position: relative; width: 210mm; height: 297mm; overflow: hidden;
  page-break-after: always; break-after: page;
  padding: 7.5mm 9mm 12.5mm;
  background-color: #fff8ea;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='46' height='46' viewBox='0 0 46 46'%3E%3Ccircle cx='9' cy='9' r='3.2' fill='%23ffc2d9'/%3E%3Ccircle cx='33' cy='33' r='3.2' fill='%23bfe4ff'/%3E%3Ccircle cx='33' cy='9' r='1.7' fill='%23ffe08a'/%3E%3Ccircle cx='9' cy='33' r='1.7' fill='%23c9efb8'/%3E%3C/svg%3E");
  background-size: 46px 46px;
}
.sheet:last-child { page-break-after: auto; break-after: auto; }

/* ---------- top label strip ---------- */
.topbar { position: relative; z-index: 4; height: 30px; display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.top-tag { font: bold 12px/1 "Comic Sans MS", cursive; background: #fff; border: 2.5px solid #ff5fa2; color: #b3145b; padding: 4px 12px 5px; border-radius: 15px 19px 16px 21px; transform: rotate(-1.2deg); box-shadow: 2px 2px 0 #ffd0e2; white-space: nowrap; }
.top-doodle { font: bold 14px "Comic Sans MS", cursive; color: #ff8a3d; letter-spacing: 3px; white-space: nowrap; }
.top-page { margin-left: auto; font: bold 12px/1 "Comic Sans MS", cursive; background: #ffe066; border: 2px solid #eaa900; color: #5a3d00; border-radius: 12px; padding: 4px 11px 5px; transform: rotate(1deg); white-space: nowrap; box-shadow: 2px 2px 0 #ffe9a6; }

/* ---------- footer with spiral reminder ---------- */
.footer {
  position: absolute; left: 0; right: 0; bottom: 0; height: 38px; z-index: 6;
  display: flex; align-items: center; gap: 10px; padding: 0 14px;
  background: linear-gradient(180deg, #fff6d2 0%, #ffe58f 100%);
  border-top: 3px dashed #ff9f43;
  font: bold 11.2px/1 "Comic Sans MS", cursive; color: #6b3b00;
}
.footer .f-rem { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-top: 1px; }
.footer .f-hearts { color: #ff5fa2; letter-spacing: 2px; font-size: 12px; }
.footer .f-page { background: #fff; border: 2px solid #ffb703; border-radius: 12px; padding: 3px 10px 4px; white-space: nowrap; font-size: 10.8px; color: #7a4a00; }
.footer .f-rain { width: 46px; height: 8px; border-radius: 5px; background: linear-gradient(90deg, #ff5fa2 0 20%, #ff9f43 20% 40%, #ffe066 40% 60%, #8fdc5a 60% 80%, #59c2ff 80% 100%); flex: none; }

/* ---------- flow ---------- */
.flow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: ${GAP}px; }

.sechead {
  flex: none; height: ${HEAD_H}px; display: flex; align-items: center; gap: 8px; padding: 0 12px 0 10px;
  border-radius: 18px 22px 16px 24px; border: 2.5px solid var(--c);
  background: linear-gradient(90deg, var(--cs) 0%, #fff 78%);
  box-shadow: 3px 3px 0 var(--c); color: var(--cd);
  transform: rotate(var(--tilt, -0.35deg));
}
.sechead .sec-star { color: var(--c); font-size: 15px; line-height: 1; }
.sechead .sec-letter { background: var(--c); color: #fff; font: bold 12px/1 "Comic Sans MS", cursive; padding: 3px 9px 4px; border-radius: 10px; white-space: nowrap; }
.sechead .sec-title { font: bold 13.5px/1 "Comic Sans MS", cursive; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sechead .sec-range { margin-left: auto; font: bold 10.8px/1 "Comic Sans MS", cursive; background: #fff; border: 1.5px dashed var(--c); padding: 3px 9px 4px; border-radius: 10px; color: var(--cd); white-space: nowrap; }

/* ---------- question card ---------- */
.qcard {
  flex: none; position: relative; background: #fff; border: 3px solid var(--c);
  border-radius: 28px 24px 30px 26px / 26px 30px 24px 30px;
  box-shadow: 5px 6px 0 var(--cs), 5px 6px 0 2.5px var(--c);
  padding: 9px 13px 10px; transform: rotate(var(--tilt));
}
.tape {
  position: absolute; z-index: 2; height: 17px; width: 78px; opacity: .9;
  background: linear-gradient(90deg, var(--ta) 0%, var(--tb) 26%, var(--ta) 44%, var(--tb) 66%, var(--ta) 100%);
  box-shadow: 0 1px 2px rgba(0,0,0,.16);
  clip-path: polygon(0 10%, 4% 0, 96% 4%, 100% 0, 98% 90%, 100% 100%, 4% 96%, 0 100%);
}
.tape.tl { top: -9px; left: 22px; transform: rotate(-6deg); }
.sticker {
  position: absolute; z-index: 2; top: -10px; right: 26px; width: 28px; height: 28px; border-radius: 50%;
  background: var(--cs); border: 2.5px solid var(--c); color: var(--cd);
  font: bold 14px/22px "Comic Sans MS", cursive; text-align: center; transform: rotate(9deg);
  box-shadow: 1px 2px 0 rgba(0,0,0,.12);
}

.qhead { display: flex; gap: 9px; align-items: flex-start; }
.qbadge {
  flex: none; min-width: 43px; height: 43px; border-radius: 50% 46% 52% 48%; background: var(--c); color: #fff;
  display: flex; align-items: center; justify-content: center; font: bold 14.5px/1 "Comic Sans MS", cursive;
  border: 2.5px solid #fff; box-shadow: 0 0 0 2px var(--c), 2px 2px 0 2px var(--cs); transform: rotate(-4deg);
  padding-top: 2px; margin: 2px 2px 0 2px;
}
.qmain { flex: 1; min-width: 0; }
.qmeta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-bottom: 1px; }
.sec-chip { font: bold 10.2px/1.2 "Comic Sans MS", cursive; background: var(--cs); color: var(--cd); padding: 2px 9px 3px; border-radius: 10px; border: 1.5px dashed var(--c); }
.lang-chip { font: bold 9.8px/1.2 "Comic Sans MS", cursive; background: #fff3c4; color: #7a4a00; border: 1.5px solid #ffb703; border-radius: 10px; padding: 2px 8px 3px; }
.qprompt { margin: 1px 0 2px; font: bold 13px/1.26 "Comic Sans MS", cursive; color: #251a3d; }
.concept { font: bold 11.3px/1.32 "Comic Sans MS", cursive; color: #4a3a68; }
.concept .clab { color: var(--cd); }

.codebox {
  margin-top: 7px; background: linear-gradient(180deg, #fffdf7 0%, #fff8ea 100%);
  border: 2.5px solid #e9dcc3; border-radius: 12px; box-shadow: 2px 3px 0 rgba(0,0,0,.09);
  padding: 5px 8px 6px; transform: rotate(var(--tilt2, 0.12deg));
}
.code-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px; }
.cap-lab { font: bold 11.3px/1.2 "Comic Sans MS", cursive; color: var(--cd); background: linear-gradient(180deg, transparent 32%, var(--cs) 32%, var(--cs) 92%, transparent 92%); padding: 1px 7px 1px 3px; }
.filepill { font: bold 9.7px/1.2 "Comic Sans MS", cursive; color: #6b5b7a; white-space: nowrap; }
pre.code { margin: 0; padding: 5px 7px 5px; background: #fff; border: 1.5px dashed #d9cbb2; border-radius: 8px; font: 10.8px/1.38 Consolas, "Courier New", monospace; color: #241c35; white-space: pre-wrap; overflow-wrap: anywhere; }

.filenote { margin-top: 6px; background: #fffbe8; border: 2px dashed var(--c); border-radius: 12px 16px 12px 16px; padding: 4px 9px 6px; transform: rotate(-0.25deg); }
.fn-head { font: bold 10.6px/1.3 "Comic Sans MS", cursive; color: var(--cd); margin-bottom: 1px; }
.fn-body { font: 10.4px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; color: #3a2f1d; }

.outblock { margin-top: 7px; }
.outcap { margin-bottom: 3px; }
.outcap .hl { font: bold 11.3px/1.2 "Comic Sans MS", cursive; color: #3a2a00; background: linear-gradient(180deg, transparent 28%, #ffe066 28%, #ffe066 92%, transparent 92%); padding: 1px 7px 1px 3px; }
.win { border: 2.5px solid #3a4a8c; border-radius: 12px 12px 10px 10px; overflow: hidden; box-shadow: 3px 4px 0 rgba(58,74,140,.18); background: #fff; }
.win .wtitle { height: 23px; display: flex; align-items: center; gap: 6px; padding: 0 7px 0 8px; background: linear-gradient(180deg, #82bdff 0%, #5092f7 48%, #3a78e0 100%); color: #fff; font: bold 11.5px/1 "Comic Sans MS", cursive; text-shadow: 1px 1px 1px rgba(0,0,0,.35); }
.wtitle .wico { width: 14px; height: 14px; border-radius: 4px; background: #fff; color: #3a78e0; font: bold 8.5px/14px "Comic Sans MS", cursive; text-align: center; flex: none; text-shadow: none; }
.wtitle .wbtns { margin-left: auto; display: flex; gap: 3px; flex: none; }
.wtitle .wbtn { width: 15px; height: 15px; border-radius: 50%; border: 1.5px solid #fff; font: bold 9px/11px "Comic Sans MS", cursive; text-align: center; color: #3a3a3a; box-shadow: 0 1px 1px rgba(0,0,0,.25); }
.wbtn.y { background: #ffe066; } .wbtn.g { background: #a8e77a; } .wbtn.r { background: #ff8fa6; color: #fff; }
.wmenu { height: 17px; display: flex; align-items: center; gap: 11px; padding: 0 9px; background: #eef4ff; border-bottom: 1.5px solid #bcd0f2; font: 9.8px/1 "Comic Sans MS", cursive; color: #2c3e73; }
.wtitle.mysql-title { background: linear-gradient(180deg, #6675de 0%, #3c49b0 52%, #2b368e 100%); }
.wtitle.mysql-title .wico { color: #3c49b0; }
pre.outpre { margin: 0; padding: 5px 9px 6px; font: 10.8px/1.4 Consolas, "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; background: #fdfdff; color: #1f1b33; }
pre.outpre::before { content: ">>> "; color: #d63384; font-weight: bold; }
pre.outpre.mysql { background: #131a33; color: #f0f4ff; }
pre.outpre.mysql::before { content: "mysql> "; color: #ffe066; font-weight: bold; }

.explain { margin-top: 7px; background: var(--cs); border: 2px dashed var(--c); border-radius: 16px 12px 18px 14px; padding: 5px 11px 6px 10px; font: 11.2px/1.4 "Comic Sans MS", cursive; color: #33264f; }
.explain b { color: var(--cd); }
.explain .star { color: var(--c); margin-right: 3px; font-size: 12px; }

/* ---------- filler ---------- */
.pagefiller { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.fillcard { width: 86%; background: #fff; border: 3px dashed var(--fc, #ffb703); border-radius: 24px 28px 22px 30px; box-shadow: 4px 5px 0 var(--fs, #fff0c2); padding: 11px 16px 12px; display: flex; align-items: center; gap: 12px; transform: rotate(-0.5deg); }
.fillcard .fill-ico { width: 40px; height: 40px; flex: none; border-radius: 50%; background: var(--fs, #fff0c2); border: 2.5px solid var(--fc, #ffb703); color: var(--fd, #8a5a00); font: bold 22px/35px "Comic Sans MS", cursive; text-align: center; transform: rotate(-6deg); }
.fillcard .fill-txt { font: bold 11.8px/1.42 "Comic Sans MS", cursive; color: #38295a; }
.fillcard .fill-txt b { color: var(--fd, #8a5a00); }
.fillcard .fill-sub { display: block; margin-top: 2px; font-weight: normal; font-size: 10.8px; color: #6a5a86; }

/* ---------- cover ---------- */
.coverflow { position: relative; z-index: 3; height: 1012px; display: flex; flex-direction: column; gap: 13px; }
.rainbow { height: 15px; border-radius: 9px; background: linear-gradient(90deg, #ff5fa2 0 20%, #ff9f43 20% 40%, #ffe066 40% 60%, #8fdc5a 60% 80%, #59c2ff 80% 100%); transform: rotate(-1.1deg); box-shadow: 2px 3px 0 rgba(0,0,0,.1); margin: 0 6px; }
.cv-card {
  position: relative; background: #fff; border: 4px solid #ff5fa2;
  border-radius: 32px 38px 28px 42px / 36px 30px 40px 30px;
  box-shadow: 7px 8px 0 #ffd9e8, 7px 8px 0 3px #ff5fa2;
  padding: 17px 22px 15px; transform: rotate(-0.55deg); display: flex; align-items: center; gap: 18px;
  margin: 6px 4px 4px;
}
.cv-set {
  flex: none; width: 112px; height: 112px; border-radius: 50% 46% 52% 48%; background: linear-gradient(145deg, #ff8fbe 0%, #ff4f98 55%, #e0337e 100%);
  border: 4px solid #fff; box-shadow: 0 0 0 4px #ff5fa2, 5px 6px 0 4px #ffd0e2; color: #fff;
  display: flex; flex-direction: column; align-items: center; justify-content: center; transform: rotate(-6deg); text-shadow: 1px 2px 1px rgba(150,10,70,.45);
}
.cv-set .s1 { font: bold 13px "Comic Sans MS", cursive; letter-spacing: 3px; }
.cv-set .s2 { font: bold 50px/0.95 "Comic Sans MS", cursive; }
.cv-set .s3 { font: bold 9.5px "Comic Sans MS", cursive; letter-spacing: 1px; margin-top: 2px; }
.cv-titles { flex: 1; min-width: 0; }
.cv-eyebrow { display: inline-block; font: bold 10.2px/1.2 "Comic Sans MS", cursive; color: #fff; background: #7c5cff; padding: 3px 11px 4px; border-radius: 11px; letter-spacing: .6px; transform: rotate(-0.8deg); margin-bottom: 4px; }
.cv-titles h1 { margin: 0; font: bold 24.5px/1.1 "Comic Sans MS", cursive; color: #2b2140; }
.cv-titles h1 .marks { color: #ff5fa2; }
.cv-titles h2 { margin: 4px 0 3px; font: bold 27px/1.14 "Comic Sans MS", cursive; color: #251a3d; display: inline-block; background: linear-gradient(180deg, transparent 56%, #ffe066 56%, #ffe066 92%, transparent 92%); padding: 0 6px 0 2px; }
.cv-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 5px; }
.cv-tags span { font: bold 10.5px/1.2 "Comic Sans MS", cursive; background: #eaf7ff; border: 2px solid #7cc7f2; color: #0d5c8c; border-radius: 11px; padding: 2px 9px 3px; }
.cv-tags span:nth-child(2) { background: #fff3c4; border-color: #ffb703; color: #7a4a00; }
.cv-tags span:nth-child(3) { background: #e9ffe1; border-color: #7fd05e; color: #2a6b16; }

.cv-grid { display: flex; gap: 14px; align-items: flex-start; padding: 0 4px; }
.cv-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.polaroid { position: relative; background: #fff; border: 2px solid #e8dcc8; border-radius: 4px; padding: 9px 9px 8px; box-shadow: 4px 6px 0 rgba(80,50,20,.14); transform: rotate(-1.5deg); }
.cv-col.right .polaroid { transform: rotate(1.3deg); }
.pola-photo { background: #fff6dc; border: 2px solid #f0dfb8; padding: 9px 11px 10px; border-radius: 2px; }
.pola-db { font: bold 16.5px/1.2 "Comic Sans MS", cursive; color: #0a7f8c; margin-bottom: 5px; display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }
.pola-db small { font: bold 10.5px "Comic Sans MS", cursive; color: #b3145b; white-space: nowrap; }
table.pola-table { width: 100%; border-collapse: collapse; font: bold 11.2px/1.25 "Comic Sans MS", cursive; color: #32264d; background: #fff; }
table.pola-table th { background: #ffe3ef; color: #b3145b; border: 2px solid #ff9ec4; padding: 2.5px 5px; text-align: left; font-size: 10.6px; }
table.pola-table td { border: 2px solid #ffd0e2; padding: 2.5px 5px; }
table.pola-table.fees th { background: #e0f6d8; color: #1f6f1a; border-color: #9ddc85; }
table.pola-table.fees td { border-color: #c6ecb8; }
.pola-facts { display: flex; flex-wrap: wrap; gap: 4px 10px; margin-top: 6px; font: bold 10px/1.35 "Comic Sans MS", cursive; color: #5b4a78; }
.pola-facts b { color: #b3145b; }
.pola-cap { text-align: center; font: bold 13.5px/1.2 "Comic Sans MS", cursive; color: #7a4a8a; margin-top: 6px; }
.smiley { font: bold 60px/1 "Comic Sans MS", "Segoe UI Symbol", cursive; text-align: center; color: #ff8a3d; background: #fff3c4; border: 2px dashed #ffb703; border-radius: 12px; padding: 8px 0 2px; text-shadow: 2px 2px 0 #ffe066; }

.note { position: relative; border-radius: 8px 14px 10px 16px; padding: 9px 13px 10px 14px; font: bold 11.5px/1.42 "Comic Sans MS", cursive; box-shadow: 3px 4px 0 rgba(0,0,0,.13); }
.note b { display: block; font-size: 12.5px; margin-bottom: 2px; }
.note.yellow { background: linear-gradient(180deg, #fff8b8 0%, #ffec7d 100%); border: 2px solid #e4c84a; color: #4a3a00; transform: rotate(0.8deg); }
.note.yellow b { color: #9a3a00; }
.note.blue { background: linear-gradient(180deg, #eaf6ff 0%, #cfeaff 100%); border: 2px solid #7cc7f2; color: #123a63; transform: rotate(-0.7deg); }
.note.blue b { color: #0d5c8c; }
.note.pink { background: linear-gradient(180deg, #ffeef5 0%, #ffd9e8 100%); border: 2px solid #ff9ec4; color: #5c1338; transform: rotate(0.6deg); }
.note.pink b { color: #b3145b; }
.note .tape { top: -10px; left: 50%; margin-left: -34px; transform: rotate(-3deg); width: 68px; height: 15px; }

.statbubble { position: relative; background: #fff3c4; border: 3px dashed #ffb703; border-radius: 26px 32px 24px 34px; padding: 10px 12px; display: flex; align-items: center; gap: 11px; transform: rotate(0.7deg); box-shadow: 4px 5px 0 #ffe9a6; }
.statbubble .big { flex: none; width: 62px; height: 62px; border-radius: 50%; background: #ff5fa2; border: 3px solid #fff; box-shadow: 0 0 0 2.5px #ff5fa2; color: #fff; font: bold 30px/56px "Comic Sans MS", cursive; text-align: center; transform: rotate(-5deg); text-shadow: 1px 2px 0 rgba(150,10,70,.4); }
.statbubble .stxt { font: bold 12px/1.5 "Comic Sans MS", cursive; color: #5a3d00; }
.statbubble .stxt b { color: #c2185b; }

.cv-seclist { display: flex; flex-wrap: wrap; gap: 5px; }
.cv-sec { font: bold 10.2px/1.25 "Comic Sans MS", cursive; background: #fff; border: 2px solid var(--c, #7c5cff); color: var(--cd, #4526bd); border-radius: 11px; padding: 2px 8px 3px; white-space: nowrap; }
.cv-sec b { display: inline-block; background: var(--c, #7c5cff); color: #fff; border-radius: 50%; width: 15px; height: 15px; line-height: 15px; text-align: center; font-size: 9px; margin-right: 3px; }
.belongs { background: #fff; border: 2.5px solid #7c5cff; border-radius: 14px 18px 14px 20px; padding: 7px 12px 8px; font: bold 11.5px/1.55 "Comic Sans MS", cursive; color: #4526bd; transform: rotate(-0.5deg); box-shadow: 3px 3px 0 #e2d9ff; }
.belongs i { display: inline-block; min-width: 100px; border-bottom: 2px dotted #7c5cff; height: 12px; }
.doodle { position: absolute; font: bold 24px "Comic Sans MS", "Segoe UI Symbol", cursive; z-index: 4; color: #ff8a3d; text-shadow: 1px 1px 0 rgba(255,255,255,.9); pointer-events: none; }

/* ---------- contents index ---------- */
.idxwrap { position: relative; z-index: 3; height: 1016px; overflow: hidden; padding: 0 2px; }
.idx-head { position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; margin-bottom: 10px; padding: 0 4px; }
.idx-head h2 { margin: 0; font: bold 28px/1.1 "Comic Sans MS", cursive; color: #251a3d; display: inline-block; background: linear-gradient(180deg, transparent 58%, #ffd0e2 58%, #ffd0e2 94%, transparent 94%); padding: 0 6px 0 2px; }
.idx-head h2 span { color: #ff5fa2; }
.idx-head .idx-sub { font: bold 12px/1.3 "Comic Sans MS", cursive; color: #4526bd; background: #fff; border: 2.5px dashed #7c5cff; border-radius: 14px; padding: 5px 11px 6px; transform: rotate(1deg); white-space: nowrap; }
.idxgroup { margin-bottom: 8px; }
.idxsec { display: flex; align-items: center; gap: 7px; margin-bottom: 4px; padding: 3px 11px 4px; border-radius: 12px 16px 12px 18px; background: var(--cs); border: 2px solid var(--c); color: var(--cd); font: bold 12.5px/1.25 "Comic Sans MS", cursive; box-shadow: 2px 2px 0 var(--c); transform: rotate(-0.3deg); width: fit-content; max-width: 100%; }
.idxsec .n { background: var(--c); color: #fff; border-radius: 50%; width: 20px; height: 20px; line-height: 20px; text-align: center; font-size: 11px; flex: none; }
.idxsec .t { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.idxsec .cnt { font-size: 10px; opacity: .85; white-space: nowrap; }
.idxrow { display: flex; align-items: center; gap: 8px; margin: 0 2px 3px; padding: 4px 10px 5px 6px; background: #fff; border: 2px solid var(--cs); border-radius: 14px 18px 14px 20px; box-shadow: 2px 2px 0 var(--cs); font: bold 12.2px/1.3 "Comic Sans MS", cursive; color: #2b2140; }
.idxrow.alt { transform: rotate(-0.25deg); }
.idxrow .qn { flex: none; width: 30px; height: 27px; border-radius: 10px 12px 10px 13px; background: var(--cs); border: 2px solid var(--c); color: var(--cd); font: bold 11.5px/22px "Comic Sans MS", cursive; text-align: center; }
.idxrow .qt { flex: 1; min-width: 0; }
.idxrow .qs { flex: none; width: 22px; height: 22px; border-radius: 50%; background: var(--c); color: #fff; font: bold 10.5px/22px "Comic Sans MS", cursive; text-align: center; }
.idxfoot { margin-top: 6px; text-align: center; font: bold 11.5px "Comic Sans MS", cursive; color: #6b5b7a; }
.idxfoot span { color: #ff5fa2; }
`

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const secColor = (s) => SEC_COLORS[s] || SEC_COLORS.A

function footer(data, page, total) {
  return `<div class="footer">
    <span class="f-rain"></span>
    <span class="f-rem">Class XII Computer Science (083) &middot; Practical Assignment</span>
    <span class="f-page">p. ${page}/${total}</span>
  </div>`
}

function topbar(label, page, total, tag) {
  return `<div class="topbar">
    <span class="top-tag">${tag}</span>
    <span class="top-doodle">&#9829; &#9733; &#9786;</span>
    <span class="top-page">Page ${page} of ${total}</span>
  </div>`
}

function sectionHead(g, idx) {
  const col = secColor(g.section)
  const nums = g.questions.map((q) => q.number)
  const range = nums.length === 1 ? `Q${nums[0]}` : `Q${nums[0]}&ndash;Q${nums[nums.length - 1]}`
  const tilt = idx % 2 ? "0.3deg" : "-0.35deg"
  return `<div class="sechead" style="--c:${col.c};--cs:${col.cs};--cd:${col.cd};--tilt:${tilt}">
    <span class="sec-star">&#9733;</span>
    <span class="sec-letter">Section ${esc(g.section)}</span>
    <span class="sec-title">${esc(g.title)}</span>
    <span class="sec-range">${range} &middot; ${g.questions.length} question${g.questions.length === 1 ? "" : "s"}</span>
  </div>`
}

function renderCard(q) {
  const col = secColor(q.section)
  const tape = TAPES[q.number % TAPES.length]
  const isSql = q.language === "SQL"
  const isMysql = q.outputKind === "mysql"
  const ext = isSql ? "sql" : "py"
  const fname = `Q${String(q.number).padStart(2, "0")}_${q.key}.${ext}`
  const tilt = q.number % 2 ? "-0.28deg" : "0.24deg"
  const tilt2 = q.number % 2 ? "0.18deg" : "-0.16deg"
  const sticker = ["&#9829;", "&#9733;", "&#9786;", "&#10047;"][q.number % 4]
  const outTitle = isMysql ? "MySQL 8.0 Command Line Client" : "IDLE Shell 3.12.2"
  const outCap = isMysql ? "Output \u2014 MySQL Command Line Client" : "Output \u2014 IDLE Shell"
  const menu = isMysql ? "" : `<div class="wmenu"><span>File</span><span>Edit</span><span>Shell</span><span>Debug</span><span>Options</span><span>Window</span><span>Help</span></div>`
  const file = q.fileSample
    ? `<div class="filenote">
        <div class="fn-head">&#10047; Sample file &mdash; ${esc(q.fileSample.name)}</div>
        <div class="fn-body">${esc(q.fileSample.text)}</div>
      </div>`
    : ""
  return `<article class="qcard" data-q="${q.number}" data-est="${Math.round(estimateCard(q))}" style="--c:${col.c};--cs:${col.cs};--cd:${col.cd};--tilt:${tilt};--tilt2:${tilt2};--ta:${tape[0]};--tb:${tape[1]}">
    <span class="tape tl"></span>
    <span class="sticker">${sticker}</span>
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
      <div class="code-top">
        <span class="cap-lab">&#9998; ${esc(q.codeLabel)}</span>
        <span class="filepill">${esc(fname)}</span>
      </div>
      <pre class="code">${esc(q.code)}</pre>
    </div>
    ${file}
    <div class="outblock">
      <div class="outcap"><span class="hl">&#9635; ${esc(outCap)}</span></div>
      <div class="win">
        <div class="wtitle${isMysql ? " mysql-title" : ""}">
          <span class="wico">${isMysql ? "DB" : "Py"}</span>
          <span>${esc(outTitle)}</span>
          <span class="wbtns"><span class="wbtn y">_</span><span class="wbtn g">&#9633;</span><span class="wbtn r">&times;</span></span>
        </div>
        ${menu}
        <pre class="outpre${isMysql ? " mysql" : ""}">${esc(q.output)}</pre>
      </div>
    </div>
  </article>`
}

/* ------------------------------------------------------------------ */
/* Cover                                                               */
/* ------------------------------------------------------------------ */

function renderCover(data, total) {
  const ctx = data.context
  const rows = ctx.students
    .map(
      (s) =>
        `<tr><td>${esc(s.roll)}</td><td>${esc(s.name)}</td><td>${esc(s.cls)}</td><td>${esc(s.marks)}</td><td>${esc(s.fee)}</td></tr>`,
    )
    .join("")
  const feeRows = ctx.students
    .map((s) => `<tr><td>${esc(s.roll)}</td><td>${esc(s.fee)}</td></tr>`)
    .join("")
  const secChips = data.groups
    .map(
      (g) =>
        `<span class="cv-sec" style="--c:${secColor(g.section).c};--cd:${secColor(g.section).cd}"><b>${esc(g.section)}</b>${esc(g.title)} (${g.questions.length})</span>`,
    )
    .join("")
  return `<section class="sheet cover">
    <div class="coverflow">
      <div class="rainbow"></div>
      <div class="cv-card">
        <span class="tape tl" style="--ta:#ffc2d9;--tb:#fff6fa;--top:-12px;--left:34px;"></span>
        <span class="tape" style="--ta:#bfe4ff;--tb:#f4fbff;top:-12px;right:44px;left:auto;transform:rotate(6deg);"></span>
        <div class="cv-set"><span class="s1">SET</span><span class="s2">${esc(String(data.id).padStart(2, "0"))}</span><span class="s3">SCRAPBOOK</span></div>
        <div class="cv-titles">
          <div class="cv-eyebrow">&#9733; CLASS XII &middot; COMPUTER SCIENCE (083) &middot; PRACTICAL FILE &#9733;</div>
          <h1>Class XII Computer Science <span class="marks">(083)</span></h1>
          <h2>Assignment &amp; Solution Reference</h2>
          <div class="cv-tags"><span>&#10047; Comic Sans Scrapbook Edition</span><span>&#9733; ${esc(data.totalQuestions)} Questions</span><span>&#9829; ${data.groups.length} Sections</span></div>
        </div>
      </div>

      <div class="cv-grid">
        <div class="cv-col left">
          <div class="polaroid">
            <span class="tape tl" style="--ta:#ffe38a;--tb:#fffdf0;top:-11px;left:30px;transform:rotate(-8deg);"></span>
            <div class="pola-photo">
              <div class="pola-db">${esc(ctx.dbCap)} <small>&#9656; table ${esc(ctx.table)}</small></div>
              <table class="pola-table">
                <thead><tr><th>RollNo</th><th>Name</th><th>Class</th><th>Marks</th><th>Fee</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
              <table class="pola-table fees" style="margin-top:7px;">
                <thead><tr><th>Fee table: ${esc(ctx.feeTable)}</th><th>RollNo</th><th>Amount</th></tr></thead>
                <tbody>${feeRows}</tbody>
              </table>
              <div class="pola-facts">
                <span><b>Database:</b> ${esc(ctx.dbCap)} (${esc(ctx.db)})</span>
                <span><b>Table:</b> ${esc(ctx.table)}</span>
                <span><b>Fee table:</b> ${esc(ctx.feeTable)}</span>
                <span><b>Questions:</b> ${esc(data.totalQuestions)}</span>
              </div>
            </div>
            <div class="pola-cap">our database snapshot &#9733;</div>
          </div>
          <div class="polaroid">
            <div class="smiley">&#9786;</div>
            <div class="pola-cap" style="color:#b3145b;">100% handmade &amp; solved &#9829;</div>
          </div>
        </div>
        <div class="cv-col right">
          <div class="statbubble">
            <span class="big">${esc(data.totalQuestions)}</span>
            <div class="stxt">questions, ${data.groups.length} sections,<br><b>all solved &amp; explained!</b><br>Python + MySQL &#9733;</div>
          </div>
          <div class="note blue">
            <b>&#9998; How to use this scrapbook</b>
            1. Read the question and the concept.<br>
            2. Copy the code neatly into your file.<br>
            3. Run it and match every output line.<br>
            4. Star the explanation and revise it!
          </div>
          <div class="note yellow">
            <span class="tape" style="--ta:#ffc2d9;--tb:#fff6fa;"></span>
            <b>&#9986; Spiral binding reminder</b>
            Print this scrapbook single-sided and bind it along the LEFT edge with a spiral or ribbon before you submit. Keep every page safe inside!
          </div>
          <div class="belongs">This scrapbook belongs to:<br><i></i> &nbsp;Class XII &nbsp;<i style="min-width:54px;"></i></div>
        </div>
      </div>

      <div class="note pink" style="transform:rotate(-0.3deg);padding:8px 12px 9px;">
        <b style="display:inline;font-size:12px;">Sections in this set:</b>&nbsp; <span class="cv-seclist">${secChips}</span>
      </div>
      <div class="idxfoot">Print on A4 &middot; single-sided &middot; colour &middot; &ldquo;${esc(data.label)}&rdquo; &middot; ${esc(data.totalQuestions)} questions with code, output &amp; notes <span>&#9829;</span></div>
    </div>
    <span class="doodle" style="left:16px;bottom:54px;color:#7c5cff;transform:rotate(-12deg);">&#9733;</span>
    <span class="doodle" style="left:46px;bottom:84px;color:#ff5fa2;transform:rotate(9deg);font-size:18px;">&#9829;</span>
    <span class="doodle" style="right:22px;bottom:60px;color:#ffb703;transform:rotate(12deg);">&#10047;</span>
    <span class="doodle" style="right:64px;bottom:92px;color:#3aaa35;transform:rotate(-8deg);font-size:18px;">&#9733;</span>
    ${footer(data, 1, total)}
  </section>`
}

/* ------------------------------------------------------------------ */
/* Contents (sticky index)                                             */
/* ------------------------------------------------------------------ */

function chunkGroups(groups, from, to) {
  const out = []
  for (const g of groups) {
    const qs = g.questions.filter((q) => q.number > from && q.number <= to)
    if (qs.length) out.push({ ...g, questions: qs, partial: qs.length < g.questions.length })
  }
  return out
}

function renderContents(data, partGroups, page, total, partNo, partTotal, from, to) {
  const groupsHtml = partGroups
    .map((g) => {
      const col = secColor(g.section)
      const items = g.questions
        .map((q, i) => {
          const qcol = secColor(q.section)
          return `<div class="idxrow${i % 2 ? " alt" : ""}" style="--c:${qcol.c};--cs:${qcol.cs};--cd:${qcol.cd};">
            <span class="qn">Q${String(q.number).padStart(2, "0")}</span>
            <span class="qt">${esc(q.prompt)}</span>
            <span class="qs">${esc(q.section)}</span>
          </div>`
        })
        .join("")
      return `<div class="idxgroup">
        <div class="idxsec" style="--c:${col.c};--cs:${col.cs};--cd:${col.cd};"><span class="n">${esc(g.section)}</span><span class="t">Section ${esc(g.section)} &mdash; ${esc(g.title)}${g.partial ? " (continued)" : ""}</span><span class="cnt">(${g.questions.length} question${g.questions.length === 1 ? "" : "s"})</span></div>
        ${items}
      </div>`
    })
    .join("")
  return `<section class="sheet contents">
    ${topbar(data.label, page, total, "&#9733; My Sticky Index")}
    <div class="idxwrap">
      <div class="idx-head">
        <h2>Contents <span>&#9829;</span></h2>
        <div class="idx-sub">Part ${partNo} of ${partTotal} &middot; Questions ${from} to ${to}</div>
      </div>
      ${groupsHtml}
      <div class="idxfoot">Flip the page for the solution windows &#10132; every question has code, output &amp; a star note <span>&#9829;</span></div>
    </div>
    ${footer(data, page, total)}
  </section>`
}

/* ------------------------------------------------------------------ */
/* Main render                                                         */
/* ------------------------------------------------------------------ */

export function render(setData) {
  const data = { ...setData, theme }
  const qPages = paginate(data.groups)
  const total = qPages.length

  const solutionPages = qPages.map((pg, i) => {
    const page = i + 1
    let secIdx = 0
    const body = pg.blocks
      .map((b) => {
        if (b.kind === "section") {
          secIdx++
          return sectionHead(b.group, secIdx + i)
        }
        return renderCard(b.q)
      })
      .join("\n")
    return `<section class="sheet solution">
      ${topbar(data.label, page, total, "Class XII CS (083)")}
      <div class="flow">
        ${body}
      </div>
      ${footer(data, page, total)}
    </section>`
  })

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Class XII Computer Science (083) &mdash; Practical Assignment</title>
<style>${CSS}</style>
</head>
<body>
${solutionPages.join("\n")}
</body>
</html>`
}
