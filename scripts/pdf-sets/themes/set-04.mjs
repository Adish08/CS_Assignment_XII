import { esc } from "../utils.mjs"

export const theme = { name: "Windows XP Notepad + Command Prompt" }

/* ------------------------------------------------------------------ */
/* Small pixel/CSS-style icons (inline SVG)                            */
/* ------------------------------------------------------------------ */

const ICONS = {
  monitor: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="3" width="20" height="14" rx="1.5" fill="#e8f3ff" stroke="#0b3a8c" stroke-width="1.6"/><rect x="4" y="5" width="16" height="10" fill="#2f86e8"/><path d="M7 8h7v1.6H7zM7 11h4.5v1.4H7z" fill="#bfe0ff"/><path d="M7 21h10l-1.2-3.2H8.2z" fill="#c3cfdd" stroke="#0b3a8c" stroke-width="1.3"/><path d="M3 20.2h18" stroke="#0b3a8c" stroke-width="1.6"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M2 6.2c0-.8.6-1.4 1.4-1.4h5.2l2 2h10c.8 0 1.4.6 1.4 1.4V9H2z" fill="#f2b52e" stroke="#a56a06" stroke-width="1.3"/><path d="M2 8.6h20l-1.6 10.2c-.1.7-.7 1.2-1.4 1.2H5c-.7 0-1.3-.5-1.4-1.2z" fill="#ffd85a" stroke="#a56a06" stroke-width="1.3"/><path d="M4 10.4h16" stroke="#fff2b0" stroke-width="1.1"/></svg>`,
  bin: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M6 8h12l-1.2 12.4c-.1.9-.8 1.6-1.7 1.6H8.9c-.9 0-1.6-.7-1.7-1.6z" fill="#dbe6ee" stroke="#3c5d7c" stroke-width="1.4"/><path d="M4.6 6.4h14.8v2H4.6z" fill="#b9d0e2" stroke="#3c5d7c" stroke-width="1.3"/><path d="M9.5 3.6h5l.8 2.8H8.7z" fill="#c9dcea" stroke="#3c5d7c" stroke-width="1.3"/><path d="M9.6 10.6v7.4M12 10.6v7.4M14.4 10.6v7.4" stroke="#5e86a6" stroke-width="1.3"/><path d="M10 12.6l2.2 2.2M12.2 12.6L10 14.8" stroke="#3f9e3f" stroke-width="1.4"/></svg>`,
  ie: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="9.6" fill="#3f8fe8" stroke="#0b3a8c" stroke-width="1.4"/><path d="M5.4 15.6c4.2 1.8 10.6 1.2 14-1.8M5.8 11.2c1.6-3.8 7.2-6.2 11.4-3.6 2.6 1.6 1.8 4.2-1.6 4.4-2.8.2-5.6-.6-7.4.6-1.2.8-1.4 2 .4 2.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M6 18.6c4.6-4 9.6-8.4 13.2-12" stroke="#ffd24a" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
  pyfile: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M5 2.5h9.5L19.5 7.5v14H5z" fill="#fff" stroke="#3c5d7c" stroke-width="1.4"/><path d="M14.5 2.5v5h5" fill="#dbe6ee" stroke="#3c5d7c" stroke-width="1.4"/><rect x="7.4" y="10" width="9.2" height="2.2" fill="#2f86e8"/><rect x="7.4" y="13.8" width="6.4" height="1.8" fill="#ffd24a"/><path d="M7.4 18h9.2" stroke="#9db4c8" stroke-width="1.4"/></svg>`,
  sqlfile: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M5 2.5h9.5L19.5 7.5v14H5z" fill="#fff" stroke="#3c5d7c" stroke-width="1.4"/><path d="M14.5 2.5v5h5" fill="#dbe6ee" stroke="#3c5d7c" stroke-width="1.4"/><rect x="7" y="10" width="10" height="2.2" fill="#7a4bd6"/><rect x="7" y="13.8" width="8" height="1.8" fill="#bfa6ff"/><path d="M7 18h10" stroke="#9db4c8" stroke-width="1.4"/></svg>`,
  flag: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 5.2c3-1.6 5.2-1.8 8.2-.4 3 1.3 5.6 1.6 9.6.2v13.8c-4 1.4-6.6 1.1-9.6-.2-3-1.4-5.2-1.2-8.2.4z" fill="#fff" opacity=".14"/><path d="M2.8 4.8l8.3-1.6.5 7.7-8.8.8z" fill="#f25022"/><path d="M12.2 3l8.8-1.4.5 7.5-8.8.8z" fill="#7fba00"/><path d="M2.8 12.2l8.8-.8.5 8.2-8.3-1.4z" fill="#00a4ef"/><path d="M12.2 11.4l8.8-.8.5 8.2-8.3 1.4z" fill="#ffb900"/></svg>`,
  console: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="4" width="20" height="16" rx="1.6" fill="#111" stroke="#9db4c8" stroke-width="1.4"/><path d="M5.4 9l3 2.6-3 2.6M10.4 14.6h5.2" fill="none" stroke="#e8e8e8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  db: `<svg viewBox="0 0 24 24" width="100%" height="100%"><ellipse cx="12" cy="5.4" rx="7.4" ry="3" fill="#d9ccff" stroke="#5b38b8" stroke-width="1.4"/><path d="M4.6 5.4v6.2c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3V5.4" fill="#b79cff" stroke="#5b38b8" stroke-width="1.4"/><path d="M4.6 11.6v6.2c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3v-6.2" fill="#9f7df5" stroke="#5b38b8" stroke-width="1.4"/></svg>`,
  bulb: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 2.2c-4 0-6.8 2.9-6.8 6.6 0 2.3 1.1 4 2.4 5.2.8.8 1.2 1.5 1.2 2.4h6.4c0-.9.4-1.6 1.2-2.4 1.3-1.2 2.4-2.9 2.4-5.2 0-3.7-2.8-6.6-6.8-6.6z" fill="#ffe45c" stroke="#b8860b" stroke-width="1.5"/><path d="M9.4 19.2h5.2M10.2 21.6h3.6" stroke="#7a5b00" stroke-width="1.8" stroke-linecap="round"/><path d="M10.2 7.6c.4-1.2 1.2-1.8 2.4-1.9" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>`,
}

const TIPS = {
  F: "In mysql.connector, commit() saves changes and close() frees the connection. Never forget either one in the exam.",
  G: "Run SQL queries one at a time in the mysql> prompt. Check the table names and the WHERE clause before pressing Enter.",
  H: "finally always runs, whether an error occurs or not. In file programs, always close the file after reading or writing.",
  A: "Dry run loops with a small example before writing the final answer. Slicing like s[::-1] is the shortest way to reverse a string.",
  B: "Every recursive function needs a base case. random.randint(a, b) includes both a and b.",
  C: "Binary files open in 'rb' or 'wb' mode and pickle.load() raises EOFError at the end of the file.",
  D: "Stack is LIFO (append and pop). Queue is FIFO (append and pop(0)). Draw the list after every operation.",
  E: "Binary search needs a sorted list. Bubble, insertion and selection sort all arrange numbers in ascending order.",
}

/* ------------------------------------------------------------------ */
/* Layout helpers                                                      */
/* ------------------------------------------------------------------ */

const wrapLines = (text, max) =>
  String(text)
    .split("\n")
    .reduce((n, line) => n + Math.max(1, Math.ceil((line.length || 1) / max)), 0)

const FLOW_H = 995
const GAP = 9
const HEAD_H = 30

function estimateCard(q) {
  const promptLines = wrapLines(q.prompt, 96)
  const codeLines = wrapLines(q.code, 98)
  const outLines = wrapLines(q.output, 96)
  const fileLines = q.fileSample ? wrapLines(q.fileSample.text, 100) : 0
  return (
    126 +
    promptLines * 15.2 +
    codeLines * 14.85 +
    (q.fileSample ? 20 + fileLines * 14 : 0) +
    outLines * 14.85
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
body { margin: 0; background: #1f5fc4; font-family: Tahoma, Verdana, "Segoe UI", sans-serif; color: #111; }
.sheet, .sheet * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sheet {
  width: 210mm; height: 297mm; position: relative; overflow: hidden;
  page-break-after: always; break-after: page;
  padding: 7mm 8mm 12mm;
  background: linear-gradient(180deg, #1c5fc9 0%, #3785e2 22%, #7fb9f2 44%, #c7e4fb 60%, #e2f1fb 67%, #9ccf5a 67.3%, #69aa28 80%, #46881a 100%);
}
.sheet::before { content: ""; position: absolute; z-index: 0; left: -18%; top: 61%; width: 92%; height: 50%; background: #7cc238; border-radius: 55% 60% 0 0 / 70% 80% 0 0; transform: rotate(5deg); }
.sheet::after { content: ""; position: absolute; z-index: 0; right: -20%; top: 68%; width: 88%; height: 45%; background: #5a9f20; border-radius: 60% 50% 0 0 / 75% 65% 0 0; transform: rotate(-4deg); }
.sheet:last-child { page-break-after: auto; break-after: auto; }

/* ---------- desktop icon strip ---------- */
.topstrip { height: 46px; display: flex; align-items: flex-start; justify-content: space-between; position: relative; z-index: 3; }
.dicons { display: flex; gap: 14px; align-items: flex-start; }
.dicon { width: 56px; text-align: center; }
.dicon-img { width: 24px; height: 24px; margin: 0 auto 2px; display: block; filter: drop-shadow(1px 1px 1px rgba(0,0,0,.35)); }
.dicon-lbl { display: block; font: bold 8.6px/1.15 Tahoma, sans-serif; color: #fff; text-shadow: 1px 1px 1px rgba(0,0,0,.75); letter-spacing: .1px; }
.topstrip-right { margin-top: 7px; display: flex; align-items: center; gap: 8px; }
.strip-tag { background: rgba(255,255,255,.2); border: 1px solid rgba(255,255,255,.55); border-radius: 9px; color: #fff; font: bold 9.5px Tahoma, sans-serif; padding: 2px 9px; text-shadow: 1px 1px 1px rgba(0,0,0,.45); }
.strip-page { color: #fff; font: bold 10px Tahoma, sans-serif; text-shadow: 1px 1px 2px rgba(0,0,0,.6); }

/* ---------- taskbar (fixed footer) ---------- */
.taskbar {
  position: absolute; left: 0; right: 0; bottom: 0; height: 40px; z-index: 5;
  display: flex; align-items: center; gap: 8px; padding-right: 4px;
  background: linear-gradient(180deg, #4f9cff 0%, #245edb 6%, #1e56d6 18%, #2563e4 82%, #1941a5 96%, #143688 100%);
  border-top: 1px solid #5fa8ff;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35);
}
.startbtn {
  height: 36px; margin-top: 2px; padding: 0 15px 0 10px; display: flex; align-items: center; gap: 6px;
  background: linear-gradient(180deg, #79c95b 0%, #3f9a2c 12%, #2f861e 45%, #3a9a27 82%, #226b14 100%);
  border-radius: 0 12px 12px 0; border-right: 1px solid #14440c;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.45), 1px 1px 2px rgba(0,0,0,.35);
  font: italic bold 15px/1 "Trebuchet MS", Tahoma, sans-serif; color: #fff; text-shadow: 1px 1px 2px rgba(0,0,0,.6);
}
.startbtn .flag { width: 19px; height: 19px; display: inline-block; }
.task-item {
  flex: 1; min-width: 0; height: 29px; display: flex; align-items: center; gap: 6px; padding: 0 10px;
  background: linear-gradient(180deg, rgba(255,255,255,.28), rgba(255,255,255,.12));
  border: 1px solid rgba(255,255,255,.42); border-radius: 3px;
  box-shadow: inset 1px 1px 1px rgba(255,255,255,.25), 1px 1px 2px rgba(0,0,0,.25);
  color: #fff; font: bold 10.6px Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.55);
  white-space: nowrap; overflow: hidden;
}
.task-item .ti-ico { width: 15px; height: 15px; flex: none; }
.tray {
  height: 33px; display: flex; align-items: center; gap: 6px; padding: 0 10px; margin: 3px 3px 0 0;
  background: linear-gradient(180deg, #1c9cf0 0%, #1290e8 10%, #0d7fd6 60%, #0b6fc2 100%);
  border-left: 1px solid #10a3ff; border-radius: 0 0 2px 2px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35);
  color: #fff; font: bold 10px Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.5); white-space: nowrap;
}
.tray .dot { width: 7px; height: 7px; border-radius: 50%; background: #7dff7d; border: 1px solid #1a5a1a; box-shadow: 0 0 0 1px rgba(255,255,255,.4); display: inline-block; }

/* ---------- generic XP window ---------- */
.xpwin {
  border: 1px solid #0831d9; border-radius: 8px 8px 5px 5px; background: #ece9d8; overflow: hidden;
  box-shadow: 0 0 0 2px #2c7cf0 inset, 2px 3px 7px rgba(0,0,0,.35);
  position: relative;
}
.titlebar {
  height: 22px; display: flex; align-items: center; gap: 5px; padding: 0 3px 0 6px;
  background: linear-gradient(180deg, #0997ff 0%, #0053ee 8%, #0050ee 40%, #0060ff 88%, #0053ee 93%, #003dd7 96%, #003dd7 100%);
  border-radius: 6px 6px 0 0;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.5), inset 0 -1px 0 rgba(0,0,0,.25);
  position: relative; z-index: 2;
}
.tb-icon { width: 15px; height: 15px; flex: none; display: inline-block; }
.tb-title { flex: 1; min-width: 0; color: #fff; font: bold 12px/1 Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.55); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-top: 1px; }
.tb-btns { display: flex; gap: 2px; flex: none; }
.tb-btns b { width: 17px; height: 16px; border-radius: 3px; border: 1px solid rgba(255,255,255,.85); color: #fff; font: bold 10px/14px Tahoma, sans-serif; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 0 1px 1px rgba(0,0,0,.25); }
.tb-btns .b-min, .tb-btns .b-max { background: linear-gradient(180deg, #4a97ff 0%, #0f5ce8 55%, #0a46c4 100%); }
.tb-btns .b-close { background: linear-gradient(180deg, #f39a7c 0%, #e64d27 50%, #b82f12 100%); width: 19px; }
.menubar { height: 17px; display: flex; align-items: center; gap: 11px; padding: 0 8px; background: #ece9d8; border-bottom: 1px solid #aca899; font: 10px Tahoma, sans-serif; color: #111; }
.menubar .menu-right { margin-left: auto; color: #0a3a9c; font-weight: bold; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.winbody { background: #ece9d8; padding: 4px; }

/* ---------- solution flow ---------- */
.flow { position: relative; z-index: 3; height: ${FLOW_H}px; display: flex; flex-direction: column; gap: ${GAP}px; }
.sechead {
  height: ${HEAD_H}px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 10px;
  border-radius: 5px; border: 1px solid #003399;
  background: linear-gradient(180deg, #5aa8ff 0%, #1666ea 46%, #0a46bd 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.5), 1px 2px 4px rgba(0,0,0,.28);
  color: #fff;
}
.sechead .sec-ico { width: 19px; height: 19px; flex: none; }
.sechead .sec-letter { font: bold 12.5px Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.55); }
.sechead .sec-title { font: bold 12px Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.5); }
.sechead .sec-range { margin-left: auto; font: bold 10px Tahoma, sans-serif; background: rgba(255,255,255,.2); border: 1px solid rgba(255,255,255,.45); padding: 2px 8px; border-radius: 9px; white-space: nowrap; }

.qcard { flex: none; }
.notepad { background: #fff; border: 1px solid #7f9db9; box-shadow: inset 1px 1px 0 rgba(0,0,0,.05); padding: 4px 7px 5px; }
.qhead { display: flex; align-items: flex-start; gap: 7px; }
.qnum { flex: none; background: linear-gradient(180deg, #4a97ff, #0b4fd6); border: 1px solid #083a9e; border-radius: 3px; color: #fff; font: bold 10.8px/1 Tahoma, sans-serif; padding: 2px 6px; margin-top: 1px; text-shadow: 1px 1px 1px rgba(0,0,0,.45); box-shadow: inset 0 1px 0 rgba(255,255,255,.4); }
.qprompt { font: bold 11.7px/1.26 Tahoma, sans-serif; color: #0b1f44; }
.concept { font: bold 10.3px/1.32 Tahoma, sans-serif; color: #4a3a00; margin-top: 2px; padding-left: 1px; }
.concept .hl { background: linear-gradient(180deg, transparent 22%, #ffe66d 22%, #ffe66d 88%, transparent 88%); padding: 0 4px; margin-right: 4px; color: #5a3d00; }
.codehead { display: flex; align-items: flex-end; justify-content: space-between; margin-top: 3px; }
.code-tab { background: linear-gradient(180deg, #4a97ff, #0b4fd6); border: 1px solid #083a9e; border-bottom: none; color: #fff; font: bold 9.8px/1 Tahoma, sans-serif; padding: 2px 8px; border-radius: 3px 3px 0 0; text-shadow: 1px 1px 1px rgba(0,0,0,.4); }
.code-meta { font: 9px Tahoma, sans-serif; color: #555; padding-bottom: 1px; }
pre.code { margin: 0; border-top: 2px solid #2f7cf0; background: #fff; padding: 4px 6px 3px; font: 10.7px/1.36 "Lucida Console", Consolas, monospace; color: #101010; white-space: pre-wrap; overflow-wrap: anywhere; }

.filesample { margin-top: 4px; background: #fffbe0; border: 1px dashed #b99a2e; border-radius: 2px; padding: 2px 7px 4px; box-shadow: 1px 2px 0 rgba(0,0,0,.08); }
.fs-head { font: bold 9.4px Tahoma, sans-serif; color: #7a5b00; margin-bottom: 0; }
.fs-body { font: 10.1px/1.36 "Lucida Console", Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; color: #3a2f00; }

.outwrap { margin-top: 5px; }
.outlab { display: inline-block; font: bold 9.4px/1.25 Tahoma, sans-serif; color: #fff; background: #1f5fc4; padding: 1px 7px 2px; border-radius: 3px 3px 0 0; letter-spacing: .3px; }
.console { border-radius: 6px 6px 4px 4px; border: 1px solid #0a2a7a; box-shadow: 1px 2px 4px rgba(0,0,0,.25); overflow: hidden; background: #000; }
.console .titlebar { height: 20px; border-radius: 5px 5px 0 0; }
.console .tb-title { font-size: 10.4px; }
.console .tb-btns b { width: 14px; height: 13px; font-size: 8.5px; line-height: 11px; }
.console .tb-btns .b-close { width: 16px; }
pre.outpre { margin: 0; background: #000; color: #f4f4f4; padding: 4px 7px 5px; font: 10.7px/1.36 "Lucida Console", Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
pre.outpre::before { content: ">>> "; color: #ffd866; font-weight: bold; }
pre.outpre.mysql::before { content: "mysql> "; color: #64d8ff; font-weight: bold; }

.sticky { position: relative; margin: 5px 3px 1px 4px; background: linear-gradient(180deg, #fff9b8 0%, #ffef86 100%); border: 1px solid #e0cb54; box-shadow: 2px 2px 0 rgba(0,0,0,.14); padding: 4px 9px 5px 24px; font: 10.3px/1.36 Tahoma, sans-serif; color: #3a3000; transform: rotate(-.22deg); border-radius: 1px 7px 2px 6px; }
.sticky::before { content: ""; position: absolute; left: 7px; top: 6px; width: 9px; height: 9px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ff9c9c, #cf2323 62%, #7a0d0d); box-shadow: 1px 1px 1px rgba(0,0,0,.45); }
.sticky::after { content: ""; position: absolute; right: 0; bottom: 0; border-width: 0 0 9px 9px; border-style: solid; border-color: transparent transparent #d9c24c transparent; }
.sticky b { color: #8a1f00; }

/* ---------- cover ---------- */
.coverflow { position: relative; z-index: 3; height: ${FLOW_H}px; }
.coverflow > .desktop-cols { display: flex; gap: 12px; align-items: flex-start; }
.cover-icons { width: 62px; flex: none; padding-top: 4px; display: flex; flex-direction: column; gap: 15px; }
.coverwin { flex: 1; min-width: 0; }
.coverwin .winbody { padding: 8px; }
.cover-toolbar { height: 31px; display: flex; align-items: center; gap: 10px; padding: 0 10px; background: linear-gradient(180deg, #f6f4ec 0%, #e3dfd0 100%); border-bottom: 1px solid #aca899; font: 10.5px Tahoma, sans-serif; color: #222; }
.tool-btn { display: inline-flex; align-items: center; gap: 4px; padding: 2px 5px; border-radius: 3px; }
.tool-btn .circ { width: 19px; height: 19px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #fff; font: bold 11px/1 Tahoma, sans-serif; border: 1px solid rgba(0,0,0,.3); box-shadow: inset 0 1px 0 rgba(255,255,255,.55); }
.circ.green { background: radial-gradient(circle at 35% 30%, #9be37f, #2c8c1e 70%); }
.circ.grey { background: radial-gradient(circle at 35% 30%, #d6d6d6, #8f8f8f 70%); }
.addrbar { margin-left: 8px; flex: 1; height: 21px; display: flex; align-items: center; gap: 5px; background: #fff; border: 1px solid #7f9db9; border-radius: 2px; padding: 0 6px; font-size: 10.5px; color: #222; box-shadow: inset 1px 1px 0 rgba(0,0,0,.06); }
.addrbar .addr-lbl { color: #555; }
.addrbar .addr-ico { width: 14px; height: 14px; }
.cover-white { background: #fff; border: 1px solid #7f9db9; padding: 11px 12px 9px; display: flex; flex-direction: column; gap: 8px; }
.hero { display: flex; gap: 14px; align-items: center; padding-bottom: 9px; border-bottom: 2px solid #0b4fd6; }
.set-badge { width: 96px; height: 96px; flex: none; border-radius: 9px; background: linear-gradient(150deg, #4aa3ff 0%, #0b55e0 48%, #06329c 100%); border: 2px solid #052a86; box-shadow: inset 0 0 0 3px rgba(255,255,255,.35), 3px 4px 0 rgba(0,0,0,.18); color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; text-shadow: 1px 2px 2px rgba(0,0,0,.45); transform: rotate(-1.4deg); }
.set-badge .sb-set { font: bold 10px Tahoma, sans-serif; letter-spacing: 2.5px; opacity: .95; }
.set-badge .sb-num { font: bold 45px/1 Tahoma, sans-serif; letter-spacing: -1px; }
.set-badge .sb-sub { font: bold 8.5px Tahoma, sans-serif; letter-spacing: 1.2px; margin-top: 2px; }
.hero-text { flex: 1; min-width: 0; }
.eyebrow { display: inline-block; font: bold 9.5px Tahoma, sans-serif; letter-spacing: 1.1px; color: #fff; background: #1652b5; padding: 2px 7px; border-radius: 2px; margin-bottom: 4px; }
.hero-text h1 { margin: 0; font: bold 22.5px/1.12 Tahoma, sans-serif; color: #0a2f6e; }
.hero-text h2 { margin: 4px 0 3px; font: bold 19.5px/1.15 Tahoma, sans-serif; color: #111; display: inline-block; background: linear-gradient(180deg, transparent 52%, #ffe66d 52%, #ffe66d 92%, transparent 92%); padding: 0 4px 0 1px; }
.hero-text p { margin: 2px 0 0; font: 10.5px/1.35 Tahoma, sans-serif; color: #444; }

.cover-grid { display: flex; gap: 10px; align-items: flex-start; }
.cover-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.panelhead { display: flex; align-items: center; gap: 6px; height: 23px; padding: 0 8px; border-radius: 4px 4px 0 0; background: linear-gradient(180deg, #5aa8ff 0%, #1666ea 50%, #0a46bd 100%); border: 1px solid #003399; border-bottom: none; color: #fff; font: bold 11px Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.5); }
.panelhead .ph-ico { width: 14px; height: 14px; }
.panel { border: 1px solid #7f9db9; background: #fff; }
.panelpad { padding: 6px 8px 7px; }
.cover-toolbar { flex: none; }
.readme { border: 1px solid #0831d9; border-radius: 5px 5px 3px 3px; overflow: hidden; box-shadow: 1px 2px 4px rgba(0,0,0,.18); }
.readme-bar { height: 18px; display: flex; align-items: center; gap: 5px; padding: 0 6px; background: linear-gradient(180deg, #0997ff 0%, #0053ee 8%, #0050ee 40%, #0060ff 88%, #003dd7 100%); color: #fff; font: bold 9.8px Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.5); }
.readme-bar .tb-icon { width: 12px; height: 12px; }
.readme-body { background: #fff; padding: 5px 8px 6px; font: 9.7px/1.46 "Lucida Console", Consolas, monospace; color: #222; white-space: pre-wrap; }
.checklist { border: 1px solid #7f9db9; background: #fff; padding: 6px 9px 7px; }
.checklist h4 { margin: 0 0 3px; font: bold 10.4px Tahoma, sans-serif; color: #0a3a9c; }
.checklist .ck { display: flex; align-items: center; gap: 6px; font: 10.2px/1.62 Tahoma, sans-serif; color: #222; }
.checklist .cbox { width: 11px; height: 11px; border: 1px solid #3b5b80; background: #fff; display: inline-block; box-shadow: inset 1px 1px 1px rgba(0,0,0,.15); flex: none; }
.kv { width: 100%; border-collapse: collapse; font: 10.8px/1.3 Tahoma, sans-serif; }
.kv td { padding: 2px 3px; border-bottom: 1px dotted #c3cfdf; vertical-align: top; }
.kv td.k { width: 86px; color: #555; }
.kv td.v { font-weight: bold; color: #0a2f6e; }
.kv td.v small { font-weight: normal; color: #666; font-size: 9.5px; }
.subhead { margin: 7px 0 3px; font: bold 10.5px Tahoma, sans-serif; color: #0a3a9c; display: flex; align-items: center; gap: 5px; }
.subhead .ph-ico { width: 14px; height: 14px; flex: none; }
.subhead::after { content: ""; flex: 1; border-top: 1px solid #b8c7dc; }
table.rectable { width: 100%; border-collapse: collapse; font: 10.2px/1.3 Tahoma, sans-serif; }
table.rectable th { background: linear-gradient(180deg, #fafafa, #e4e4e4); border: 1px solid #b6b6b6; color: #222; font-weight: bold; padding: 2px 4px; text-align: left; }
table.rectable td { border: 1px solid #d2d2d2; padding: 2px 6px; color: #222; }
table.rectable tr:nth-child(even) td { background: #f3f8ff; }
.statrow { display: flex; gap: 6px; margin-bottom: 7px; }
.statbox { flex: 1; text-align: center; background: linear-gradient(180deg, #fffbe6, #fff1a8); border: 1px solid #d9bd4a; border-radius: 4px; padding: 4px 3px 5px; box-shadow: 1px 1px 0 rgba(0,0,0,.1); }
.statbox b { display: block; font: bold 20px/1 Tahoma, sans-serif; color: #0a2f6e; }
.statbox span { font: bold 8.8px Tahoma, sans-serif; color: #5a4a00; letter-spacing: .4px; }
.chipgrid { display: flex; flex-wrap: wrap; gap: 4px; }
.sechip { display: inline-flex; align-items: center; gap: 4px; border: 1px solid #9bb6d8; background: #f2f7ff; border-radius: 3px; padding: 2px 6px 2px 4px; font: 9.7px/1.25 Tahoma, sans-serif; color: #12356f; }
.sechip b { display: inline-flex; width: 15px; height: 15px; border-radius: 2px; background: linear-gradient(180deg, #4a97ff, #0b4fd6); color: #fff; font: bold 9px/15px Tahoma, sans-serif; text-align: center; justify-content: center; }
.cover-sticky { position: relative; background: linear-gradient(180deg, #fff9b8 0%, #ffea78 100%); border: 1px solid #dcc24a; box-shadow: 2px 2px 0 rgba(0,0,0,.16); padding: 8px 10px 8px 30px; font: 10.8px/1.42 Tahoma, sans-serif; color: #3a3000; transform: rotate(-.5deg); }
.cover-sticky::before { content: ""; position: absolute; left: 10px; top: 9px; width: 11px; height: 11px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ff9c9c, #cf2323 62%, #7a0d0d); box-shadow: 1px 1px 1px rgba(0,0,0,.45); }
.cover-sticky b { color: #8a1f00; font-size: 11.2px; }
.ownerbox { flex: none; background: #ece9d8; border: 1px solid #9aa7b8; padding: 6px 9px 7px; display: flex; gap: 12px; flex-wrap: wrap; font: 10px Tahoma, sans-serif; color: #333; border-radius: 2px; }
.ownerbox .line { flex: 1; white-space: nowrap; }
.ownerbox .line i { display: inline-block; min-width: 70px; border-bottom: 1px dotted #555; height: 11px; margin-left: 3px; }
.ownerbox .line i.short { min-width: 38px; }
.cover-footnote { flex: none; display: flex; justify-content: space-between; align-items: center; font: 9.6px Tahoma, sans-serif; color: #444; padding: 1px 2px 0; }

/* ---------- contents (Explorer) ---------- */
.explorer { flex: 1; display: flex; flex-direction: column; min-height: 0; }
.explorer .winbody { flex: 1; min-height: 0; display: flex; padding: 5px; }
.exp-body { flex: 1; min-width: 0; display: flex; gap: 6px; background: #fff; border: 1px solid #7f9db9; overflow: hidden; }
.taskpane { width: 176px; flex: none; padding: 8px 7px; background: linear-gradient(180deg, #7aa3e8 0%, #6d86da 55%, #6474d2 100%); display: flex; flex-direction: column; gap: 7px; }
.taskpane .tp-title { font: bold 12px Tahoma, sans-serif; color: #fff; text-shadow: 1px 1px 1px rgba(0,0,0,.4); padding: 0 2px; }
.tp-box { background: rgba(255,255,255,.94); border: 1px solid rgba(255,255,255,.8); border-radius: 5px; overflow: hidden; box-shadow: 1px 2px 3px rgba(0,0,0,.2); }
.tp-box .tpb-head { background: linear-gradient(180deg, #4a97ff, #0b4fd6); color: #fff; font: bold 10px Tahoma, sans-serif; padding: 3px 7px; }
.tp-box .tpb-body { padding: 5px 7px 6px; font: 10px/1.45 Tahoma, sans-serif; color: #1a2b4a; }
.tp-box .tpb-body b { color: #0a2f6e; }
.tp-box ul { margin: 0; padding: 0; list-style: none; }
.tp-box li { padding: 1.5px 0; border-bottom: 1px dotted #c9d4e6; }
.tp-box li:last-child { border-bottom: none; }
.tp-sticky { background: linear-gradient(180deg, #fff8b0, #ffe873); border: 1px solid #d8bf4a; box-shadow: 1px 2px 2px rgba(0,0,0,.2); padding: 6px 8px; font: bold 10px/1.4 Tahoma, sans-serif; color: #4a3a00; transform: rotate(-.8deg); border-radius: 2px 6px 2px 5px; }
.tp-sticky span { display: block; font-weight: normal; font-size: 9.4px; margin-top: 2px; }
.listpane { flex: 1; min-width: 0; padding: 5px 9px 7px; overflow: hidden; }
.listhead { display: flex; align-items: center; justify-content: space-between; font: bold 11.5px Tahoma, sans-serif; color: #0a2f6e; border-bottom: 1px solid #b8c7dc; padding-bottom: 3px; margin-bottom: 3px; }
.listhead span { font: 9.5px Tahoma, sans-serif; color: #666; }
.grph { display: flex; align-items: center; gap: 6px; height: 24px; margin: 7px 0 2px; padding: 0 7px; border-radius: 3px 3px 0 0; background: linear-gradient(180deg, #5aa8ff 0%, #1666ea 52%, #0a46bd 100%); border: 1px solid #0a3a9e; color: #fff; font: bold 11px Tahoma, sans-serif; text-shadow: 1px 1px 1px rgba(0,0,0,.45); }
.grph .gh-count { margin-left: auto; font: 9.6px Tahoma, sans-serif; background: rgba(255,255,255,.18); padding: 1px 6px; border-radius: 8px; }
.grph .gh-ico { width: 15px; height: 15px; flex: none; }
.qrow { display: flex; align-items: flex-start; gap: 6px; padding: 4.5px 5px 4.5px 4px; border-bottom: 1px dotted #c9d4e6; font: 11.6px/1.34 Tahoma, sans-serif; color: #10254a; }
.qrow:nth-child(even) { background: #f4f8ff; }
.qrow .row-ico { width: 14px; height: 14px; flex: none; margin-top: 1px; }
.qrow .qn { flex: none; width: 23px; font-weight: bold; color: #0b4fd6; }
.qrow .qt { flex: 1; min-width: 0; }
.qrow .qs { flex: none; width: 17px; height: 17px; border-radius: 2px; background: #e7eefb; border: 1px solid #9bb6d8; color: #12356f; font: bold 9.5px/15px Tahoma, sans-serif; text-align: center; }
.listnote { margin-top: 7px; font: italic 10px Tahoma, sans-serif; color: #555; display: flex; align-items: center; gap: 5px; }
.listnote .ol-ico { width: 13px; height: 13px; }

/* ---------- page filler (tips / completion) ---------- */
.pagefiller { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.tipwin { width: 90%; }
.tipbody { display: flex; align-items: center; gap: 11px; padding: 9px 13px 10px; background: linear-gradient(180deg, #fffdf0 0%, #f5efd4 100%); border-radius: 0 0 4px 4px; font: 10.8px/1.42 Tahoma, sans-serif; color: #2a2a2a; }
.tipbody .tip-ico { width: 34px; height: 34px; flex: none; filter: drop-shadow(1px 2px 1px rgba(0,0,0,.2)); }
.tipbody b { color: #0a3a9c; }
.tipbody .tip-sub { display: block; margin-top: 2px; color: #666; font-size: 9.8px; }
.donebody { background: linear-gradient(180deg, #ffffff 0%, #eef5ff 100%); padding: 10px 13px 11px; border-radius: 0 0 4px 4px; display: flex; gap: 12px; align-items: center; }
.donebody .done-ico { width: 38px; height: 38px; flex: none; }
.donebody .done-txt { flex: 1; font: 10.6px/1.4 Tahoma, sans-serif; color: #2a2a2a; }
.donebody .done-txt b { display: block; font-size: 12px; color: #0a3a9c; margin-bottom: 2px; }
.progress { height: 14px; margin-top: 5px; background: #fff; border: 1px solid #7f9db9; border-radius: 2px; padding: 1px; }
.progress i { display: block; height: 100%; width: 100%; background: linear-gradient(180deg, #8fe28f 0%, #3fae3f 55%, #2c8f2c 100%); border-radius: 1px; }
`

/* ------------------------------------------------------------------ */
/* Render helpers                                                      */
/* ------------------------------------------------------------------ */

const svgIcon = (name, cls = "") => `<span class="${cls}">${ICONS[name] || ""}</span>`

function desktopIcons(names) {
  return names
    .map(
      ([icon, label]) =>
        `<div class="dicon"><span class="dicon-img">${ICONS[icon] || ""}</span><span class="dicon-lbl">${esc(label)}</span></div>`,
    )
    .join("")
}

function taskbar(data, page, total) {
  return `<div class="taskbar">
    <div class="startbtn"><span class="flag">${ICONS.flag}</span>start</div>
    <div class="task-item"><span class="ti-ico">${ICONS.folder}</span>Class XII Computer Science (083) &mdash; Practical Assignment</div>
    <div class="tray"><span class="dot"></span>Page ${page} of ${total}</div>
  </div>`
}

function sectionHead(g) {
  const nums = g.questions.map((q) => q.number)
  const range = nums.length === 1 ? `Question ${nums[0]}` : `Questions ${nums[0]}&ndash;${nums[nums.length - 1]}`
  return `<div class="sechead">
    <span class="sec-ico">${ICONS.folder}</span>
    <span class="sec-letter">Section ${esc(g.section)}</span>
    <span class="sec-title">&mdash; ${esc(g.title)}</span>
    <span class="sec-range">${range}</span>
  </div>`
}

function renderCard(q) {
  const isSql = q.language === "SQL"
  const outTitle = q.outputKind === "mysql" ? "MySQL 8.0 Command Line Client" : "IDLE Shell 3.12.2"
  const outLabel = q.outputKind === "mysql" ? "Output \u2014 MySQL Command Line Client" : "Output \u2014 IDLE Shell"
  const icon = isSql ? "sqlfile" : "pyfile"
  const ext = isSql ? "sql" : "py"
  const fname = `Q${String(q.number).padStart(2, "0")}_${q.key}.${ext}`
  const file = q.fileSample
    ? `<div class="filesample">
        <div class="fs-head">File sample &mdash; ${esc(q.fileSample.name)}</div>
        <div class="fs-body">${esc(q.fileSample.text)}</div>
      </div>`
    : ""
  return `<article class="xpwin qcard" data-q="${q.number}" data-est="${Math.round(estimateCard(q))}">
    <div class="titlebar">
      <span class="tb-icon">${ICONS[icon]}</span>
      <span class="tb-title">${esc(fname)} - Notepad</span>
      <span class="tb-btns"><b class="b-min">_</b><b class="b-max">&#9633;</b><b class="b-close">&times;</b></span>
    </div>
    <div class="menubar"><span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span><span class="menu-right">Section ${esc(q.section)} &middot; ${esc(q.sectionTitle)}</span></div>
    <div class="winbody">
      <div class="notepad">
        <div class="qhead">
          <span class="qnum">Q${String(q.number).padStart(2, "0")}</span>
          <div class="qprompt">${esc(q.prompt)}</div>
        </div>
        <div class="codehead">
          <span class="code-tab">${esc(q.codeLabel)}</span>
          <span class="code-meta">${esc(q.language)} &middot; ${esc(fname)}</span>
        </div>
        <pre class="code">${esc(q.code)}</pre>
        ${file}
        <div class="outwrap">
          <div class="outlab">${esc(outLabel)}</div>
          <div class="console xpwin">
            <div class="titlebar">
              <span class="tb-icon">${ICONS.console}</span>
              <span class="tb-title">${esc(outTitle)}</span>
              <span class="tb-btns"><b class="b-min">_</b><b class="b-max">&#9633;</b><b class="b-close">&times;</b></span>
            </div>
            <pre class="outpre${q.outputKind === "mysql" ? " mysql" : ""}">${esc(q.output)}</pre>
          </div>
        </div>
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
  const chips = data.groups
    .map(
      (g) =>
        `<span class="sechip"><b>${esc(g.section)}</b>${esc(g.title)} (${g.questions.length})</span>`,
    )
    .join("")
  return `<section class="sheet cover">
    <div class="topstrip">
      <div class="dicons">${desktopIcons([["monitor", "My Computer"], ["folder", "My Documents"], ["bin", "Recycle Bin"], ["ie", "Internet Explorer"]])}</div>
      <div class="topstrip-right"><span class="strip-tag">Windows XP Edition</span><span class="strip-page">${esc(data.label)} &middot; Cover</span></div>
    </div>
    <div class="coverflow">
      <div class="desktop-cols">
        <div class="cover-icons">
          ${desktopIcons([
            ["monitor", "My Computer"],
            ["folder", "CS_Assignment"],
            ["pyfile", "python.exe"],
            ["sqlfile", "MySQL Query"],
            ["bin", "Recycle Bin"],
            ["ie", "Internet Explorer"],
          ])}
        </div>
        <div class="xpwin coverwin">
          <div class="titlebar">
            <span class="tb-icon">${ICONS.folder}</span>
            <span class="tb-title">CS_Assignment_${esc(data.label.replace(" ", ""))} &mdash; Assignment &amp; Solution Reference</span>
            <span class="tb-btns"><b class="b-min">_</b><b class="b-max">&#9633;</b><b class="b-close">&times;</b></span>
          </div>
          <div class="menubar"><span>File</span><span>Edit</span><span>View</span><span>Favorites</span><span>Tools</span><span>Help</span><span class="menu-right">C:\\XII_CS\\${esc(data.label.replace(" ", ""))}</span></div>
          <div class="cover-toolbar">
            <span class="tool-btn"><span class="circ green">&larr;</span>Back</span>
            <span class="tool-btn"><span class="circ grey">&rarr;</span></span>
            <span class="addrbar"><span class="addr-lbl">Address</span><span class="addr-ico">${ICONS.folder}</span>C:\\XII_CS\\${esc(data.label.replace(" ", ""))}\\Reference</span>
          </div>
          <div class="winbody">
            <div class="cover-white">
              <div class="hero">
                <div class="set-badge"><span class="sb-set">SET</span><span class="sb-num">${esc(String(data.id).padStart(2, "0"))}</span><span class="sb-sub">PRACTICAL FILE</span></div>
                <div class="hero-text">
                  <div class="eyebrow">SET ${esc(String(data.id).padStart(2, "0"))} &middot; PRACTICAL FILE &middot; WINDOWS XP EDITION</div>
                  <h1>Class XII Computer Science (083)</h1>
                  <h2>Assignment &amp; Solution Reference</h2>
                  <p>${esc(ctx.dbCap)} database &middot; ${esc(ctx.table)} &amp; ${esc(ctx.feeTable)} tables &middot; Python 3.12 + MySQL 8.0 &middot; ${esc(data.totalQuestions)} solved questions</p>
                </div>
              </div>
              <div class="cover-grid">
                <div class="cover-col">
                  <div class="panelhead"><span class="ph-ico">${ICONS.monitor}</span>System Information</div>
                  <div class="panel">
                    <div class="panelpad">
                      <table class="kv">
                        <tr><td class="k">Database</td><td class="v">${esc(ctx.dbCap)} <small>(${esc(ctx.db)})</small></td></tr>
                        <tr><td class="k">Table</td><td class="v">${esc(ctx.table)} <small>(RollNo, Name, Class, Marks)</small></td></tr>
                        <tr><td class="k">Fee table</td><td class="v">${esc(ctx.feeTable)} <small>(RollNo, Amount)</small></td></tr>
                        <tr><td class="k">Questions</td><td class="v">${esc(data.totalQuestions)} questions <small>in ${data.groups.length} sections</small></td></tr>
                      </table>
                      <div class="subhead"><span class="ph-ico">${ICONS.db}</span><span>Sample records &mdash; ${esc(ctx.table)}</span></div>
                      <table class="rectable">
                        <thead><tr><th>RollNo</th><th>Name</th><th>Class</th><th>Marks</th><th>Fee</th></tr></thead>
                        <tbody>${rows}</tbody>
                      </table>
                      <div class="subhead"><span class="ph-ico">${ICONS.sqlfile}</span><span>Fee table &mdash; ${esc(ctx.feeTable)}</span></div>
                      <table class="rectable">
                        <thead><tr><th>RollNo</th><th>Amount</th></tr></thead>
                        <tbody>${feeRows}</tbody>
                      </table>
                    </div>
                  </div>
                  <div class="readme">
                    <div class="readme-bar"><span class="tb-icon">${ICONS.pyfile}</span>readme.txt - Notepad</div>
                    <div class="readme-body">Welcome to Set ${esc(String(data.id).padStart(2, "0"))}, Class XII CS!
--------------------------------
This file has ${esc(data.totalQuestions)} solved practical questions
covering Python and MySQL.
Every answer window shows:
  * the question and the concept
  * the complete code
  * the output window
  * a sticky-note explanation
Open Contents (page 2) to find any question.
Good luck and happy coding!</div>
                  </div>
                </div>
                <div class="cover-col">
                  <div class="panelhead"><span class="ph-ico">${ICONS.folder}</span>Assignment at a Glance</div>
                  <div class="panel">
                    <div class="panelpad">
                      <div class="statrow">
                        <div class="statbox"><b>${esc(data.totalQuestions)}</b><span>QUESTIONS</span></div>
                        <div class="statbox"><b>${data.groups.length}</b><span>SECTIONS</span></div>
                        <div class="statbox"><b>100%</b><span>SOLVED</span></div>
                      </div>
                      <div class="subhead">Sections in this set</div>
                      <div class="chipgrid">${chips}</div>
                    </div>
                  </div>
                  <div class="checklist">
                    <h4>How to use this file</h4>
                    <div class="ck"><span class="cbox"></span>Read the question and the concept carefully.</div>
                    <div class="ck"><span class="cbox"></span>Copy the code neatly into your practical file.</div>
                    <div class="ck"><span class="cbox"></span>Run it and match every output line.</div>
                    <div class="ck"><span class="cbox"></span>Learn the sticky-note explanation for exams.</div>
                    <div class="ck"><span class="cbox"></span>Get each answer checked by your teacher.</div>
                  </div>
                  <div class="cover-sticky"><b>Spiral binding reminder:</b> print this file single-sided and bind it along the LEFT edge with a spiral or tape binding before submission. Keep every page inside the file!</div>
                </div>
              </div>
              <div class="ownerbox">
                <div class="line">Name:<i></i></div>
                <div class="line">Class &amp; Sec:<i class="short"></i></div>
                <div class="line">Roll No:<i class="short"></i></div>
                <div class="line">Checked by:<i></i></div>
              </div>
              <div class="cover-footnote">
                <span>Print: A4 &middot; colour &middot; single-sided &middot; ${esc(data.totalQuestions)} questions in ${data.groups.length} sections</span>
                <span>Theme: ${esc(data.theme?.name || "Windows XP Notepad + Command Prompt")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${taskbar(data, 1, total)}
  </section>`
}

/* ------------------------------------------------------------------ */
/* Contents (Explorer list)                                            */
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
  const ctx = data.context
  const rows = partGroups
    .map((g) => {
      const nums = g.questions.map((q) => q.number)
      const range = nums.length === 1 ? `Q${nums[0]}` : `Q${nums[0]}&ndash;Q${nums[nums.length - 1]}`
      const items = g.questions
        .map(
          (q) =>
            `<div class="qrow"><span class="row-ico">${ICONS[q.language === "SQL" ? "sqlfile" : "pyfile"]}</span><span class="qn">${String(q.number).padStart(2, "0")}.</span><span class="qt">${esc(q.prompt)}</span><span class="qs" title="Section ${esc(q.section)}">${esc(q.section)}</span></div>`,
        )
        .join("")
      return `<div class="grph"><span class="gh-ico">${ICONS.folder}</span>Section ${esc(g.section)} &mdash; ${esc(g.title)}${g.partial ? " (continued)" : ""}<span class="gh-count">${range} &middot; ${g.questions.length} question${g.questions.length === 1 ? "" : "s"}</span></div>${items}`
    })
    .join("")
  return `<section class="sheet contents">
    <div class="topstrip">
      <div class="dicons">${desktopIcons([["monitor", "My Computer"], ["folder", "CS_Assignment"], ["bin", "Recycle Bin"], ["ie", "Internet Explorer"]])}</div>
      <div class="topstrip-right"><span class="strip-tag">Contents ${partNo} of ${partTotal}</span><span class="strip-page">${esc(data.label)} &middot; Page ${page} of ${total}</span></div>
    </div>
    <div class="flow" style="display:flex">
      <div class="xpwin explorer">
        <div class="titlebar">
          <span class="tb-icon">${ICONS.folder}</span>
          <span class="tb-title">CS_Assignment_${esc(data.label.replace(" ", ""))} &mdash; Contents (Q${from}&ndash;Q${to})</span>
          <span class="tb-btns"><b class="b-min">_</b><b class="b-max">&#9633;</b><b class="b-close">&times;</b></span>
        </div>
        <div class="menubar"><span>File</span><span>Edit</span><span>View</span><span>Favorites</span><span>Tools</span><span>Help</span><span class="menu-right">Address: C:\\XII_CS\\${esc(data.label.replace(" ", ""))}\\Contents</span></div>
        <div class="cover-toolbar">
          <span class="tool-btn"><span class="circ green">&larr;</span>Back</span>
          <span class="tool-btn"><span class="circ grey">&rarr;</span>Forward</span>
          <span class="addrbar"><span class="addr-lbl">Address</span><span class="addr-ico">${ICONS.folder}</span>C:\\XII_CS\\${esc(data.label.replace(" ", ""))}\\Contents &rsaquo; Q${from}&ndash;Q${to}</span>
        </div>
        <div class="winbody">
          <div class="exp-body">
            <aside class="taskpane">
              <div class="tp-title">${esc(data.label)} Details</div>
              <div class="tp-box">
                <div class="tpb-head">Assignment Info</div>
                <div class="tpb-body">
                  <b>Database:</b> ${esc(ctx.dbCap)}<br>
                  <b>File name:</b> ${esc(ctx.db)}<br>
                  <b>Table:</b> ${esc(ctx.table)}<br>
                  <b>Fee table:</b> ${esc(ctx.feeTable)}<br>
                  <b>Questions:</b> ${esc(data.totalQuestions)} in ${data.groups.length} sections
                </div>
              </div>
              <div class="tp-box">
                <div class="tpb-head">Question Sections</div>
                <div class="tpb-body"><ul>${data.groups.map((g) => `<li><b>${esc(g.section)}</b> &mdash; ${esc(g.title)}</li>`).join("")}</ul></div>
              </div>
              <div class="tp-sticky">Spiral binding reminder:<span>Print single-sided and bind along the LEFT edge before you submit.</span></div>
            </aside>
            <main class="listpane">
              <div class="listhead"><span style="font:bold 11.5px Tahoma;color:#0a2f6e">Contents &mdash; Part ${partNo} (Q${from} to Q${to})</span><span>30 questions &middot; 8 sections</span></div>
              ${rows}
              <div class="listnote"><span class="ol-ico">${ICONS.pyfile}</span>Each question opens in its own Notepad window: prompt, concept, code, output window and sticky note.</div>
            </main>
          </div>
        </div>
      </div>
    </div>
    ${taskbar(data, page, total)}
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
    const body = pg.blocks
      .map((b) => (b.kind === "section" ? sectionHead(b.group) : renderCard(b.q)))
      .join("\n")
    return `<section class="sheet solution">
      <div class="topstrip">
        <div class="dicons">${desktopIcons([["monitor", "My Computer"], ["folder", "CS_Assignment"], ["pyfile", "python.exe"], ["sqlfile", "MySQL"], ["bin", "Recycle Bin"]])}</div>
        <div class="topstrip-right"><span class="strip-tag">Class XII CS (083)</span><span class="strip-page">Page ${page} of ${total}</span></div>
      </div>
      <div class="flow">
        ${body}
      </div>
      ${taskbar(data, page, total)}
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
