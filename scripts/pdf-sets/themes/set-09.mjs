import { esc } from "../utils.mjs"

export const theme = { name: "Windows 98 Retro Paint Computer Lab" }

/* =========================================================================
   SET 09 â€” Windows 98 / Retro Paint Computer Lab
   Classic beveled grey UI, teal desktop, navy gradient title bars, pixel icons,
   Paint palette strips, question cards as dialog windows, taskbar footer.
   ========================================================================= */

const PAL = {
  k: "#000000", w: "#ffffff", s: "#dfdfdf", g: "#c0c0c0", d: "#808080", D: "#404040",
  n: "#000080", t: "#008080", c: "#00ffff", b: "#0000ff", l: "#00ff00", G: "#008000",
  y: "#ffff00", h: "#808000", o: "#ff8000", r: "#ff0000", m: "#ff00ff", p: "#800080",
  f: "#f7f1dc",
}

const ICONS = {
  win: ["kkkkkkkk", "knnnnnnk", "kwwwwwwk", "kwggggwk", "kwggggwk", "kwwwwwwk", ".kkkkkk."],
  folder: [".kkkk...", "kyyyykkk", "kyyyyyyk", "kyyyyyyk", "khyyyyhk", "kkkkkkkk"],
  py: [".kkkkk..", ".kwwwkk.", ".kwwwkwk", ".kwwwwkk", ".kbbwwwk", ".kbywwwk", ".kwbbwwk", ".kkkkkkk"],
  sql: [".kkkkk..", ".kwwwkk.", ".kwwwkwk", ".kwwwwkk", ".ktttwwk", ".ktwttwk", ".ktttwwk", ".kkkkkkk"],
  pc: ["kkkkkkkkkk", "kssssssssk", "kskkkkkksk", "kskttttksk", "ksktcctksk", "kskttttksk", "kskkkkkksk", "kssssssssk", "..kkkkkk..", ".kggggggk."],
  floppy: ["kkkkkkkkkk", "knnnnnnnnk", "knkkkkkknk", "knkwwwwknk", "knkwggwknk", "knkwwwwknk", "knnnnnnnnk", "knnkkkknnk", "knnkwwknnk", "kkkkkkkkkk"],
  paint: ["..kkkkkk..", ".kffffffk.", "kfrfyfGffk", "kffffffffk", "kfbfffpffk", "kffcfmffkk", ".kfffffkk.", "..kkkkk..."],
  bin: ["..kkkk..", ".kssssk.", "kssssssk", "ksgssgsk", "ksgssgsk", "ksgssgsk", "kssssssk", ".kkkkkk."],
  note: [".kkkkkk.", ".kwwwwk.", ".kggggk.", ".kwwwwk.", ".kggggk.", ".kwwwwk.", ".kkkkkk."],
  bulb: ["..kkkk..", ".kyyyyk.", "kyywwyyk", "kyywwyyk", "kyyyyyyk", ".kyyyyk.", "..kggk..", "..kkkk.."],
  spiral: ["k.k.k.k.", "kkkkkkkk", "kwwwwwwk", "kwgggwwk", "kwwwwwwk", "kwgggwwk", "kkkkkkkk"],
  heart: [".rr...rr...", "rrrr.rrrrr.", "rrrrrrrrrrr", "rrrrrrrrrrr", "rrrrrrrrrrr", ".rrrrrrrrr.", "..rrrrrrr..", "...rrrrr...", "....rrr....", ".....r....."],
  flag: [".rrrggg.", "rrrrgggg", "rrrrgggg", "bbbbbyyy", "bbbbbyyy", ".bbb.yyy"],
}

function px(name, size) {
  const rows = ICONS[name]
  const h = rows.length
  const w = Math.max(...rows.map((r) => r.length))
  let out = ""
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const col = PAL[row[x]]
      if (!col) continue
      out += `<rect x="${x}" y="${y}" width="1" height="1" fill="${col}"/>`
    }
  })
  return `<svg class="px" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${((size * h) / w).toFixed(2)}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${out}</svg>`
}

/* ---------- syntax highlighter (keeps every character of the source) ---------- */
const PY_KW = new Set("def return if elif else for while in not and or import from as class try except finally with lambda pass break continue is None True False global raise yield del assert".split(" "))
const PY_BI = new Set("print input open int str float len range list dict set tuple append pop split lower upper read write close keys values items get startswith endswith sum max min sorted enumerate zip abs round extend insert remove index count strip".split(" "))
const SQL_KW = new Set("SELECT FROM WHERE INSERT INTO VALUES CREATE DATABASE TABLE USE PRIMARY KEY INT VARCHAR FLOAT UPDATE SET DELETE ORDER BY LIMIT AND OR NOT NULL DROP ALTER JOIN ON AS DESC ASC COUNT SUM AVG MAX MIN GROUP HAVING DISTINCT".split(" "))

function highlight(code, lang) {
  const re = /("[^"]*"|'[^']*'|--.*$|#.*$|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g
  return code
    .split("\n")
    .map((line) => {
      let out = ""
      let last = 0
      let m
      re.lastIndex = 0
      while ((m = re.exec(line))) {
        out += esc(line.slice(last, m.index))
        const tok = m[0]
        const first = tok[0]
        let cls = "i"
        if (first === '"' || first === "'") cls = "s"
        else if (tok.startsWith("--") || first === "#") cls = "c"
        else if (/\d/.test(first)) cls = "n"
        else if (lang === "SQL") cls = SQL_KW.has(tok.toUpperCase()) ? "k" : "i"
        else cls = PY_KW.has(tok) ? "k" : PY_BI.has(tok) ? "b" : "i"
        out += `<span class="${cls}">${esc(tok)}</span>`
        last = m.index + tok.length
      }
      out += esc(line.slice(last))
      return out
    })
    .join("\n")
}

/* ---------- small HTML helpers ---------- */
const wbtns = () => `<span class="tbar-btns"><i class="wbtn min"></i><i class="wbtn max"></i><i class="wbtn close"></i></span>`

const SEC_STYLE = {
  A: { bg: "#ff0000", ink: "#fff" },
  B: { bg: "#0000ff", ink: "#fff" },
  C: { bg: "#008000", ink: "#fff" },
  D: { bg: "#ff8000", ink: "#000" },
  E: { bg: "#800080", ink: "#fff" },
  F: { bg: "#008080", ink: "#fff" },
  G: { bg: "#000080", ink: "#fff" },
  H: { bg: "#ff00ff", ink: "#000" },
}

const PAD2 = (n) => String(n).padStart(2, "0")

/* ---------- CSS ---------- */
const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
html { background: #008080; }
body {
  font-family: Tahoma, "MS Sans Serif", Verdana, sans-serif;
  color: #000;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  -webkit-font-smoothing: antialiased;
}
.page {
  position: relative;
  width: 210mm;
  height: 297mm;
  overflow: hidden;
  page-break-after: always;
  break-after: page;
  background-color: #008080;
  background-image:
    radial-gradient(rgba(255,255,255,.055) 0.8px, transparent 1px),
    radial-gradient(rgba(0,0,0,.10) 0.8px, transparent 1px);
  background-size: 6px 6px, 6px 6px;
  background-position: 0 0, 3px 3px;
}
.page:last-child { page-break-after: auto; break-after: auto; }
.page-content {
  position: absolute;
  top: 7mm; left: 7mm; right: 7mm; bottom: 15mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.page-content > * { flex: none; }
.px { display: inline-block; vertical-align: middle; flex: none; }

/* ---------- bevels & windows ---------- */
.win {
  background: #c0c0c0;
  border: 2px solid;
  border-color: #dfdfdf #000 #000 #dfdfdf;
  box-shadow: inset 1px 1px 0 #fff, inset -1px -1px 0 #808080, 2px 2px 0 rgba(0,0,0,.38);
}
.tbar {
  height: 20px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 3px 0 4px;
  background: linear-gradient(90deg, #000080 0%, #1084d0 100%);
  color: #fff;
  font-weight: bold;
  font-size: 9.4px;
  letter-spacing: .1px;
}
.tbar .tbar-title { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-top: 1px; }
.tbar-btns { display: flex; gap: 2px; flex: none; }
.wbtn {
  width: 13px; height: 12px;
  background: #c0c0c0;
  border: 1px solid;
  border-color: #fff #404040 #404040 #fff;
  box-shadow: inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf;
  position: relative;
  display: inline-block;
  flex: none;
}
.wbtn::after { position: absolute; content: ""; }
.wbtn.min::after { left: 2px; bottom: 2px; width: 5px; height: 2px; background: #000; }
.wbtn.max::after { left: 2px; top: 1.5px; width: 6px; height: 5px; border: 1px solid #000; border-top-width: 2px; }
.wbtn.close::before, .wbtn.close::after { content: ""; position: absolute; left: 5.3px; top: 1.2px; width: 1.5px; height: 8px; background: #000; transform: rotate(45deg); }
.wbtn.close::after { transform: rotate(-45deg); }
.menubar {
  display: flex; align-items: center; gap: 9px;
  height: 14px; padding: 0 5px 1px;
  font-size: 7.6px; color: #000; background: #c0c0c0;
}
.menubar u { text-underline-offset: 1px; }
.btn {
  display: inline-block;
  background: #c0c0c0;
  border: 2px solid;
  border-color: #fff #000 #000 #fff;
  box-shadow: inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf;
  padding: 2px 12px 3px;
  font: bold 8.4px Tahoma, sans-serif;
  color: #000;
}
.btn.def { box-shadow: inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf, 0 0 0 1px #000; }

/* ---------- taskbar footer ---------- */
.taskbar {
  position: absolute; left: 0; right: 0; bottom: 0; height: 12mm;
  background: #c0c0c0;
  border-top: 2px solid #dfdfdf;
  box-shadow: inset 0 1px 0 #fff;
  display: flex; align-items: center; gap: 4px;
  padding: 1.5mm 4px 1.5mm 3px;
  font-size: 8.2px; color: #000; z-index: 30;
}
.start {
  display: flex; align-items: center; gap: 3px;
  height: 9mm; padding: 0 6px 0 4px;
  font-weight: bold; font-size: 9.2px;
  background: #c0c0c0;
  border: 2px solid; border-color: #fff #000 #000 #fff;
  box-shadow: inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf;
  flex: none;
}
.tsep { width: 0; height: 7.5mm; border-left: 1px solid #808080; border-right: 1px solid #fff; flex: none; margin: 0 1px; }
.tquick { display: flex; align-items: center; gap: 4px; flex: none; }
.ttask {
  height: 9mm; display: flex; align-items: center; gap: 4px;
  padding: 0 7px; border: 1.5px solid; flex: none; white-space: nowrap; overflow: hidden;
}
.ttask.normal {
  border-color: #fff #000 #000 #fff;
  box-shadow: inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf;
  background: #c0c0c0;
  font-weight: bold;
}
.ttask.reminder {
  background: #ffffe1;
  border-color: #fff #000 #000 #fff;
  box-shadow: inset -1px -1px 0 #a8a878, inset 1px 1px 0 #fff;
  flex-direction: column; align-items: flex-start; justify-content: center; gap: 0;
  padding: 0 8px 0 6px; line-height: 9.6px;
}
.ttask.reminder .rem1 { font-weight: bold; font-size: 8.1px; display: flex; align-items: center; gap: 3px; }
.ttask.reminder .rem2 { font-size: 6.9px; color: #303030; padding-left: 15px; }
.tray {
  margin-left: auto;
  height: 9mm; display: flex; align-items: center; gap: 5px;
  padding: 0 6px;
  border: 1.5px solid; border-color: #808080 #fff #fff #808080;
  font-size: 8px; font-weight: bold; flex: none; white-space: nowrap;
}

/* ======================= COVER ======================= */
.cover-content {
  display: grid;
  grid-template-columns: 22mm 1fr;
  grid-template-rows: auto auto auto;
  column-gap: 3mm;
  row-gap: 3mm;
  align-content: space-between;
  justify-content: stretch;
}
.desk-icons { grid-column: 1; grid-row: 1 / 4; display: flex; flex-direction: column; gap: 4mm; padding-top: 1mm; }
.dicon { display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; }
.dicon span { color: #fff; font-size: 7.4px; line-height: 9.5px; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000; padding: 0 2px; }
.dicon .px { filter: drop-shadow(1.5px 1.5px 0 rgba(0,0,0,.45)); }
.cover-main { grid-column: 2; grid-row: 1; }
.cover-mid { grid-column: 2; grid-row: 2; display: flex; gap: 3mm; align-items: stretch; }
.cover-bot { grid-column: 2; grid-row: 3; display: flex; gap: 3mm; align-items: stretch; }

.mainwin .tbar { height: 24px; font-size: 10.4px; }
.mainwin .menubar { height: 16px; font-size: 8px; padding: 0 7px 1px; gap: 12px; }
.mainbody { padding: 6mm 5.5mm 5mm; }
.cover-top { display: flex; gap: 5mm; align-items: center; }
.setbadge {
  flex: none; width: 41mm; height: 30mm;
  background: #000080;
  border: 2px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #000, inset -1px -1px 0 #4a4ac8;
  color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center;
  background-image: repeating-linear-gradient(0deg, rgba(255,255,255,.07) 0 1px, transparent 1px 3px);
}
.setbadge .sb1 { font-size: 8.4px; letter-spacing: 1.8px; color: #c8d8ff; font-weight: bold; }
.setbadge .sb2 { font-family: "Lucida Console", "Courier New", monospace; font-weight: bold; font-size: 27px; line-height: 31px; text-shadow: 2px 2px 0 #000040; letter-spacing: 0; white-space: nowrap; }
.setbadge .sb3 { font-size: 7.4px; letter-spacing: 1.6px; color: #ffff80; font-weight: bold; }
.cover-titles { flex: 1; min-width: 0; }
.cov-kicker { font-size: 9px; font-weight: bold; letter-spacing: 1.2px; color: #000080; margin-bottom: 3px; white-space: nowrap; }
.cover-titles h1 { margin: 0; font-size: 33px; line-height: 1.07; color: #000; font-weight: bold; letter-spacing: -.4px; white-space: nowrap; }
.cover-titles h1 span { color: #000080; }
.cov-band {
  margin-top: 6px;
  background: linear-gradient(90deg, #000080 0%, #1084d0 100%);
  color: #fff; font-weight: bold; font-size: 15px; line-height: 25px;
  padding: 1px 9px 2px;
  border: 1.5px solid; border-color: #1084d0 #000 #000 #1084d0;
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
}
.cov-band small { font-size: 7.6px; font-weight: normal; letter-spacing: .6px; opacity: .95; }
.cov-style { margin-top: 6px; font-size: 8.9px; color: #202020; display: flex; align-items: center; gap: 5px; white-space: nowrap; }
.cov-style b { color: #000; }
.specs { margin-top: 5mm; display: grid; grid-template-columns: 1fr 1fr; gap: 5px 9px; }
.spec { display: flex; align-items: stretch; gap: 5px; min-width: 0; }
.spec-k { flex: none; width: 22mm; text-align: right; font-size: 8.8px; font-weight: bold; color: #202020; padding-top: 4px; }
.spec-v {
  flex: 1; min-width: 0; background: #fff; padding: 2.5px 6px 3px;
  border: 1.5px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #000;
  font-size: 8.9px; line-height: 13px; color: #000;
}
.spec-v b { color: #000080; }
.spec-v code { font-family: "Lucida Console", "Courier New", monospace; font-size: 8.4px; font-weight: bold; color: #000; }
.spec-v em { font-style: normal; color: #404040; }
.progrow { margin-top: 5mm; display: flex; align-items: center; gap: 9px; }
.prog-label { font-size: 8.8px; font-weight: bold; flex: none; }
.prog-label b { display: block; font-size: 12px; color: #000080; line-height: 13px; }
.progress { flex: 1; display: flex; gap: 2px; padding: 3px; background: #fff; border: 1.5px solid; border-color: #808080 #fff #fff #808080; box-shadow: inset 1px 1px 0 #000; height: 17px; }
.progress i { flex: 1; background: #008080; box-shadow: inset 1px 1px 0 #40c0c0, inset -1px -1px 0 #004040; }
.prog-note { flex: none; font-size: 8px; color: #000080; font-weight: bold; line-height: 11px; text-align: right; }
.prog-note span { display: block; color: #404040; font-weight: normal; font-size: 7.2px; }

/* Paint window on cover */
.paintwin { width: 98mm; flex: none; display: flex; flex-direction: column; }
.paintwin .tbar { height: 20px; }
.paint-main { display: flex; gap: 3px; padding: 3px 3px 2px; }
.toolbox { flex: none; width: 33px; display: grid; grid-template-columns: 1fr 1fr; gap: 2px; align-content: start; }
.tool {
  width: 15px; height: 15px; display: flex; align-items: center; justify-content: center;
  background: #c0c0c0; border: 1.5px solid; border-color: #fff #404040 #404040 #fff;
  box-shadow: inset -1px -1px 0 #808080;
}
.tool.on { border-color: #404040 #fff #fff #404040; box-shadow: inset 1px 1px 0 #808080; background: #d4d4d4; }
.canvas {
  flex: 1; min-width: 0; height: 300px; position: relative; overflow: hidden;
  background: #fff;
  border: 1.5px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #000;
}
.blob { position: absolute; border-radius: 50%; filter: blur(.2px); }
.blob.b1 { width: 74px; height: 58px; left: -18px; top: -16px; background: #ffe14d; box-shadow: 22px 20px 0 -12px #ffe14d, 40px -4px 0 -16px #ffe14d; }
.blob.b2 { width: 62px; height: 62px; right: -16px; top: 16px; background: #ff7b7b; box-shadow: -20px 30px 0 -14px #ff7b7b, -34px -8px 0 -18px #ff7b7b; }
.blob.b3 { width: 46px; height: 40px; left: 26px; bottom: -12px; background: #6fe0d2; box-shadow: 34px 6px 0 -10px #6fe0d2, -12px -20px 0 -12px #6fe0d2; }
.blob.b4 { width: 34px; height: 30px; right: 40px; bottom: 20px; background: #b9a2ff; box-shadow: -16px 18px 0 -8px #b9a2ff, 24px 8px 0 -10px #b9a2ff; }
.selbox { position: absolute; left: 22px; top: 34px; right: 22px; height: 132px; border: 1px dashed #000080; }
.selbox i { position: absolute; width: 5px; height: 5px; background: #000080; }
.selbox i:nth-child(1) { left: -3px; top: -3px; } .selbox i:nth-child(2) { right: -3px; top: -3px; }
.selbox i:nth-child(3) { left: -3px; bottom: -3px; } .selbox i:nth-child(4) { right: -3px; bottom: -3px; }
.canvas-art { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
.art-row { display: flex; align-items: flex-end; gap: 14px; }
.art-cap { font-family: "Lucida Console", "Courier New", monospace; font-weight: bold; font-size: 17px; color: #000080; letter-spacing: 1px; text-shadow: 2px 2px 0 #ffd400; }
.art-sub { font-size: 7.4px; font-weight: bold; letter-spacing: 1.4px; color: #404040; }
.canvas-sig { position: absolute; right: 7px; bottom: 5px; font-family: "Segoe Print", "Comic Sans MS", cursive; font-size: 9px; color: #000080; transform: rotate(-4deg); }
.palette { display: flex; align-items: center; gap: 4px; padding: 1px 4px 3px; }
.curcol { flex: none; width: 24px; height: 22px; position: relative; margin-right: 2px; }
.curcol .cc1 { position: absolute; left: 7px; top: 6px; width: 15px; height: 14px; background: #000080; border: 1px solid #000; box-shadow: 0 0 0 1px #fff inset; }
.curcol .cc2 { position: absolute; left: 2px; top: 2px; width: 15px; height: 14px; background: #fff; border: 1px solid #000; }
.swatches { display: grid; grid-template-columns: repeat(14, 1fr); grid-auto-rows: 10px; gap: 1px; flex: 1; padding: 1px; background: #808080; border: 1.5px solid; border-color: #808080 #fff #fff #808080; }
.swatches i { display: block; border: 1px solid rgba(0,0,0,.55); }
.paint-status { display: flex; gap: 3px; padding: 0 4px 3px; font-size: 7px; }
.paint-status span { flex: 1; padding: 1px 4px 1.5px; border: 1px solid; border-color: #808080 #fff #fff #808080; white-space: nowrap; overflow: hidden; }

.cover-side { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3mm; }
.dialog { display: flex; flex-direction: column; }
.dialog .tbar { height: 19px; }
.dlg-body { padding: 7px 9px 8px; display: flex; gap: 8px; align-items: flex-start; }
.dlg-body .px { margin-top: 2px; }
.dlg-text { flex: 1; min-width: 0; }
.dlg-text h3 { margin: 0 0 3px; font-size: 11.2px; color: #000080; line-height: 13px; }
.dlg-text p { margin: 0; font-size: 8.3px; line-height: 12px; }
.hl { background: #ffff00; padding: 0 2px; font-weight: bold; border-bottom: 1px solid #808000; }
.dlg-actions { display: flex; justify-content: flex-end; gap: 5px; padding: 0 9px 8px; }

.listwin .winbody { padding: 6px 8px 7px; }
.listwin h3 { margin: 0 0 4px; font-size: 10px; color: #000080; display: flex; align-items: center; gap: 4px; }
.steps { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 4px; }
.steps li { display: flex; gap: 5px; align-items: flex-start; font-size: 8.2px; line-height: 11.6px; }
.steps .num { flex: none; width: 13px; height: 13px; background: #000080; color: #fff; font-size: 7.6px; font-weight: bold; display: flex; align-items: center; justify-content: center; border: 1px solid #000; box-shadow: inset 1px 1px 0 #6a8cff; margin-top: 0px; }

/* datasheet window on cover */
.dsheet { flex: 1; min-width: 0; }
.dsheet .databar { display: flex; align-items: center; gap: 3px; padding: 2px 4px; font-size: 7px; background: #c0c0c0; border-top: 1px solid #fff; }
.dsheet .field { padding: 1px 5px 1.5px; border: 1px solid; border-color: #808080 #fff #fff #808080; font-weight: bold; white-space: nowrap; }
.dsheet .field.cur { background: #000080; color: #fff; border-color: #000080; }
.dgrid { margin: 2px; background: #fff; border: 1.5px solid; border-color: #808080 #fff #fff #808080; box-shadow: inset 1px 1px 0 #000; }
.drow { display: grid; grid-template-columns: 13mm 1fr 11mm 14mm 18mm; font-size: 8.1px; }
.drow > span { padding: 2px 4px 2.6px; border-right: 1px solid #c8c8c8; border-bottom: 1px solid #c8c8c8; white-space: nowrap; overflow: hidden; }
.drow > span:last-child { border-right: 0; }
.drow.head > span { background: #c0c0c0; font-weight: bold; font-size: 7.6px; border-right-color: #808080; border-bottom-color: #808080; box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 #909090; }
.drow.sel > span { background: #000080; color: #fff; }
.dnote { padding: 1px 5px 4px; font-size: 7.2px; color: #303030; display: flex; justify-content: space-between; gap: 5px; }
.dnote b { color: #000080; }

/* ======================= CONTENTS ======================= */
.explorer { position: absolute; inset: 7mm 7mm 15mm; display: flex; flex-direction: column; }
.explorer .tbar { height: 22px; font-size: 10px; }
.explorer .menubar { height: 15px; font-size: 7.8px; gap: 11px; padding: 0 7px 1px; }
.toolbar { display: flex; align-items: center; gap: 3px; padding: 2px 5px 3px; border-top: 1px solid #fff; border-bottom: 1px solid #808080; }
.tb-btn { display: inline-flex; align-items: center; gap: 3px; padding: 1.6px 6px 2.2px; font-size: 7.6px; font-weight: bold; color: #000; border: 1.5px solid transparent; white-space: nowrap; }
.tb-btn.hot { border-color: #fff #404040 #404040 #fff; box-shadow: inset -1px -1px 0 #808080; }
.tb-btn .tri { font-size: 6px; line-height: 8px; }
.tb-sep { width: 0; height: 14px; border-left: 1px solid #808080; border-right: 1px solid #fff; margin: 0 2px; }
.addrbar { display: flex; align-items: center; gap: 4px; padding: 3px 6px 4px; border-bottom: 1px solid #808080; box-shadow: 0 1px 0 #fff; background: #c0c0c0; }
.addrbar label { font-size: 7.8px; color: #000; }
.addr { flex: 1; display: flex; align-items: center; gap: 4px; background: #fff; border: 1.5px solid; border-color: #808080 #fff #fff #808080; box-shadow: inset 1px 1px 0 #000; padding: 1.5px 5px 2px; font-size: 8.2px; font-family: Tahoma, sans-serif; }
.addr .go { border: 1.5px solid; border-color: #fff #404040 #404040 #fff; box-shadow: inset -1px -1px 0 #808080; padding: 0 5px; font-size: 7.4px; font-weight: bold; }
.listwrap { flex: 1; min-height: 0; display: flex; flex-direction: column; margin: 3px; background: #fff; border: 1.5px solid; border-color: #808080 #fff #fff #808080; box-shadow: inset 1px 1px 0 #000; overflow: hidden; }
.lhead { display: grid; grid-template-columns: 20px 36px 1fr 64px 58px; align-items: center; background: #c0c0c0; font-size: 7.8px; font-weight: bold; border-bottom: 1px solid #808080; }
.lhead span { padding: 2px 5px 2.6px; border-right: 1px solid #808080; box-shadow: inset 1px 1px 0 #fff, inset -1px 0 0 #909090; white-space: nowrap; }
.lhead span:last-child { border-right: 0; }
.lrows { flex: 1; }
.grp { display: flex; align-items: center; gap: 5px; padding: 2px 6px 2.4px; background: #dcdcdc; border-top: 1px solid #fff; border-bottom: 1px solid #a0a0a0; font-size: 8.2px; font-weight: bold; color: #000080; }
.grp .grp-range { margin-left: auto; font-weight: normal; font-size: 7.4px; color: #303030; }
.lrow { display: grid; grid-template-columns: 20px 36px 1fr 64px 58px; align-items: center; font-size: 8.3px; line-height: 11.6px; border-bottom: 1px dotted #c4c4c4; }
.lrow > span { padding: 2.6px 5px 3.1px; min-width: 0; }
.lrow .c-ico { display: flex; align-items: center; justify-content: center; padding-left: 2px; padding-right: 0; }
.lrow .c-no { font-weight: bold; color: #000080; white-space: nowrap; }
.lrow .c-prompt { color: #000; }
.lrow .c-sec { white-space: nowrap; }
.secchip { display: inline-block; min-width: 12px; text-align: center; font-size: 7.4px; font-weight: bold; padding: 0.5px 3px 1px; border: 1px solid; border-color: #fff #404040 #404040 #fff; box-shadow: inset -1px -1px 0 #808080; }
.lrow .c-type { font-size: 7.6px; color: #303030; white-space: nowrap; }
.explorer-status { display: flex; gap: 3px; padding: 3px 4px 0; font-size: 7.6px; }
.explorer-status span { padding: 2px 6px 2.5px; border: 1px solid; border-color: #808080 #fff #fff #808080; white-space: nowrap; overflow: hidden; }
.explorer-status span:first-child { flex: 1; }
.cnote { display: flex; align-items: center; gap: 5px; margin: 2px 4px 0; padding: 2px 6px 3px; background: #ffffe1; border: 1px solid #000; font-size: 7.8px; line-height: 10.6px; }

/* ======================= QUESTION CARDS ======================= */
.sechead { flex: none; }
.sechead .tbar { height: 20px; }
.sechead .sectag { flex: none; background: #ffffe1; color: #000; font-family: "Lucida Console", monospace; font-size: 8px; font-weight: bold; padding: 1px 5px 1.5px; border: 1px solid; border-color: #fff #404040 #404040 #fff; margin-right: 2px; }
.sechead .secstrip { display: flex; align-items: center; gap: 6px; padding: 1px 6px 1.6px; font-size: 7.7px; background: #c0c0c0; border-top: 1px solid #fff; }
.sechead .secstrip .dots { margin-left: auto; display: flex; gap: 2px; align-items: center; }
.sechead .secstrip .dots i { width: 7px; height: 7px; display: block; border: 1px solid rgba(0,0,0,.65); }

.qcard { flex: none; break-inside: avoid; page-break-inside: avoid; }
.qbody { padding: 4px 5px 5px; }
.prompt {
  display: flex; align-items: flex-start; gap: 5px;
  background: #fff; padding: 3px 6px 3.4px 4px;
  border: 1.5px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #000;
  font-weight: bold; font-size: 9.3px; line-height: 13.2px; color: #000;
}
.qno {
  flex: none; background: #000080; color: #fff; font-weight: bold; font-size: 8.1px; line-height: 11px;
  padding: 1.5px 4px 1.6px; margin-top: 0.5px; border: 1px solid #000;
  box-shadow: inset 1px 1px 0 #6a8cff, inset -1px -1px 0 #000040;
  min-width: 22px; text-align: center;
}
.prompt .ptxt { flex: 1; min-width: 0; }
.statusbar { display: flex; gap: 3px; margin-top: 4px; font-size: 8.05px; line-height: 11px; color: #000; }
.statusbar .pane {
  background: #c0c0c0; padding: 1.6px 5px 1.9px;
  border: 1px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #6e6e6e;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.statusbar .pane.concept { flex: 1; min-width: 0; }
.statusbar .pane.secp { flex: none; font-weight: bold; }
.swatch { display: inline-block; width: 8px; height: 8px; border: 1px solid #000; margin-right: 4px; vertical-align: -0.5px; }
.cols { display: flex; gap: 9px; margin-top: 4px; align-items: flex-start; }
.col-code { width: 57.2%; flex: none; min-width: 0; }
.col-out { flex: 1; min-width: 0; }
.subwin {
  background: #c0c0c0;
  border: 1.5px solid; border-color: #dfdfdf #000 #000 #dfdfdf;
  box-shadow: inset 1px 1px 0 #fff, inset -1px -1px 0 #808080;
}
.subbar {
  height: 16.5px; display: flex; align-items: center; gap: 3px;
  padding: 0 4px; font-size: 8px; font-weight: bold; color: #fff; white-space: nowrap; overflow: hidden;
}
.subbar .stitle { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; padding-top: 1px; }
.subbar .sfname { flex: none; font-weight: normal; font-size: 7.2px; opacity: .92; }
.subbar.grey { background: linear-gradient(90deg, #6c6c78 0%, #a8a8b8 100%); }
.subbar.navy { background: linear-gradient(90deg, #000080 0%, #1084d0 100%); }
.subbar.teal { background: linear-gradient(90deg, #005c5c 0%, #009c9c 100%); }
.code {
  margin: 2px; padding: 2.5px 5px 3.5px;
  background: #fff; color: #111;
  border: 1.5px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #000;
  font-family: "Lucida Console", "Courier New", monospace;
  font-size: 7.85px; line-height: 12.3px;
  white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 4; margin-bottom: 2px;
}
.code .k { color: #0000b8; font-weight: bold; }
.code .b { color: #7a1fa2; }
.code .s { color: #b00020; }
.code .c { color: #557a00; font-style: italic; }
.code .n { color: #b35c00; }
.idlemenu { display: flex; gap: 6px; padding: 1px 5px 1.2px; font-size: 7.1px; line-height: 10px; color: #000; background: #c0c0c0; border-bottom: 1px solid #909090; }
.idlemenu span { white-space: nowrap; }
.shell {
  margin: 2px; padding: 2.5px 5px 3.5px;
  border: 1.5px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #000;
  font-family: "Lucida Console", "Courier New", monospace;
  font-size: 7.85px; line-height: 12.3px;
  white-space: pre-wrap; overflow-wrap: anywhere;
}
.shell.idle { background: #fff; color: #000; }
.shell.mysql { background: #000; color: #c8c8c8; border-color: #404040 #909090 #909090 #404040; }
.filewin { margin-bottom: 5px; }
.filewin .subbar { height: 15.5px; font-size: 7.8px; }
.ftext {
  margin: 2px; padding: 2px 5px 3px;
  background: #fff; color: #222;
  border: 1.5px solid; border-color: #808080 #fff #fff #808080;
  box-shadow: inset 1px 1px 0 #000;
  font-family: "Lucida Console", "Courier New", monospace;
  font-size: 7.5px; line-height: 11.5px;
  white-space: pre-wrap; overflow-wrap: anywhere;
}
.tip {
  display: flex; align-items: flex-start; gap: 5px;
  margin-top: 4px; padding: 3px 6px 3.6px;
  background: #ffffe1; border: 1px solid #000;
  box-shadow: 1px 1px 0 rgba(0,0,0,.35);
  font-size: 8.25px; line-height: 12px; color: #000;
}
.tip .tipico { flex: none; margin-top: 1px; }
.tip b { color: #000080; }
.solutions-row { display: flex; flex-direction: column; }
.sechead .qrange { flex: none; background: #c0c0c0; color: #000; font-family: "Lucida Console", monospace; font-size: 7.6px; padding: 1px 5px 1.6px; border: 1px solid; border-color: #fff #404040 #404040 #fff; }
.dsnote { flex: 0 0 62mm; display: flex; flex-direction: column; }
.dsnote .winbody { padding: 6px 8px 7px; }
`

/* ---------- footer (Win98 taskbar) ---------- */
function renderFooter(setData, pageNo, total, active) {
  return `<div class="taskbar footer">
    <span class="start">${px("flag", 15)} Start</span>
    <span class="tsep"></span>
    <span class="tquick">${px("paint", 15)}${px("folder", 15)}${px("note", 15)}</span>
    <span class="tsep"></span>
    <span class="ttask normal">${px("win", 14)} Class XII CS (083) - Practical Assignment</span>
    <span class="tray">${px("pc", 12)}<span>Pg ${pageNo}/${total}</span></span>
  </div>`
}

/* ---------- cover ---------- */
const PAINT_COLORS_1 = ["#000000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080", "#808040", "#004040", "#0080ff", "#004080", "#8000ff", "#804000"]
const PAINT_COLORS_2 = ["#ffffff", "#c0c0c0", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff", "#ffff80", "#00ff80", "#80ffff", "#8080ff", "#ff0080", "#ff8040"]

const TOOL_SVGS = [
  `<path d="M2 11 L8.5 4.5 L10.5 6.5 L4 13 Z" fill="#ffff80" stroke="#000" stroke-width=".9"/><path d="M8.5 4.5 L10 2 L13 5 L10.5 6.5 Z" fill="#ff8080" stroke="#000" stroke-width=".9"/>`,
  `<path d="M3 12 C4 8 7 8 8 5 L11 2 L12.5 3.5 L9.5 6.5 C8 8 8 9.5 5 13 Z" fill="#804000" stroke="#000" stroke-width=".9"/>`,
  `<rect x="3" y="5" width="9" height="5.5" transform="rotate(-32 7.5 7.5)" fill="#ffb0c8" stroke="#000" stroke-width=".9"/>`,
  `<path d="M3 8 L8 3 L13 7 L8 12 Z" fill="#ffff00" stroke="#000" stroke-width=".9"/><path d="M12 8 C14 10 13 12.5 12 12.5 C11 12.5 10 10 12 8 Z" fill="#0080ff" stroke="#000" stroke-width=".6"/>`,
  `<path d="M2 12 L8 6 M7 2.5 L11 6.5 L13 4.5 L9 .5 Z" fill="#00ffff" stroke="#000" stroke-width=".9"/>`,
  `<circle cx="6.5" cy="6.5" r="4.2" fill="#bfe8ff" stroke="#000" stroke-width="1"/><path d="M9.5 9.5 L13 13" stroke="#000" stroke-width="2.2"/>`,
  `<path d="M2 12 L12 2" stroke="#000" stroke-width="1.8"/>`,
  `<path d="M1.5 9 C4 2 8 12 12.5 4" fill="none" stroke="#000" stroke-width="1.6"/>`,
  `<rect x="2" y="3.5" width="10" height="7" fill="none" stroke="#000" stroke-width="1.6"/>`,
  `<ellipse cx="7" cy="7" rx="5" ry="3.6" fill="none" stroke="#000" stroke-width="1.6"/>`,
  `<text x="3" y="11" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#000">A</text>`,
  `<circle cx="4" cy="4" r=".9" fill="#000"/><circle cx="7" cy="3" r=".9" fill="#000"/><circle cx="10" cy="4.5" r=".9" fill="#000"/><circle cx="5" cy="7" r=".9" fill="#000"/><circle cx="8" cy="7" r=".9" fill="#000"/><circle cx="11" cy="8" r=".9" fill="#000"/><circle cx="4.5" cy="10" r=".9" fill="#000"/><circle cx="8" cy="10.5" r=".9" fill="#000"/><circle cx="10.5" cy="11.5" r=".9" fill="#000"/>`,
]

function renderCover(setData, pageNo, total) {
  const ctx = setData.context
  const students = ctx.students || []
  const dsRows = students
    .map(
      (s, i) => `<div class="drow${i === 0 ? " sel" : ""}"><span>${esc(s.roll)}</span><span>${esc(s.name)}</span><span>${esc(s.cls)}</span><span>${esc(s.marks)}</span><span>${esc(s.fee)}</span></div>`,
    )
    .join("")
  const prog = Array.from({ length: 30 }, () => "<i></i>").join("")
  const swatches = [...PAINT_COLORS_1, ...PAINT_COLORS_2].map((c) => `<i style="background:${c}"></i>`).join("")
  const tools = TOOL_SVGS.map((svg, i) => `<span class="tool${i === 0 ? " on" : ""}"><svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">${svg}</svg></span>`).join("")

  return `<section class="page cover">
  <div class="page-content cover-content" data-limit>
    <div class="desk-icons">
      <div class="dicon">${px("pc", 36)}<span>My Computer</span></div>
      <div class="dicon">${px("folder", 36)}<span>My Documents</span></div>
      <div class="dicon">${px("paint", 36)}<span>Paint</span></div>
      <div class="dicon">${px("floppy", 36)}<span>Set09_File</span></div>
      <div class="dicon">${px("bin", 36)}<span>Recycle Bin</span></div>
    </div>

    <div class="cover-main">
      <div class="win mainwin">
        <div class="tbar">${px("win", 15)}<span class="tbar-title">${esc(setData.label)} - CS Practical File - Assignment &amp; Solution Reference</span>${wbtns()}</div>
        <div class="menubar"><span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>H</u>elp</span></div>
        <div class="mainbody">
          <div class="cover-top">
            <div class="setbadge">
              <div class="sb1">PRACTICAL FILE</div>
              <div class="sb2">SET ${PAD2(setData.id)}</div>
              <div class="sb3">30 QUESTIONS</div>
            </div>
            <div class="cover-titles">
              <div class="cov-kicker">CLASS XII &middot; COMPUTER SCIENCE (083) &middot; SESSION 2026&ndash;27</div>
              <h1>Class XII Computer Science <span>(083)</span></h1>
              <div class="cov-band"><span>Assignment &amp; Solution Reference</span><small>${esc(setData.label)} / 10 &middot; WIN98 EDITION</small></div>
              <div class="cov-style">${px("paint", 14)} <span>Style: <b>${esc(setData.theme?.name || theme.name)}</b> &mdash; a retro computer-lab practical file.</span></div>
            </div>
          </div>
          <div class="specs">
            <div class="spec"><span class="spec-k">Database</span><span class="spec-v"><code>${esc(ctx.db)}</code> <em>(${esc(ctx.dbCap)}) &middot; MySQL + Python</em></span></div>
            <div class="spec"><span class="spec-k">Tables</span><span class="spec-v"><code>${esc(ctx.table)}</code> <em>(student records)</em> &middot; <code>${esc(ctx.feeTable)}</code> <em>(fees)</em></span></div>
            <div class="spec"><span class="spec-k">Questions</span><span class="spec-v"><b>${setData.totalQuestions} solved questions</b> <em>in Sections A&ndash;H, with code, output &amp; explanation</em></span></div>
            <div class="spec"><span class="spec-k">Sections</span><span class="spec-v"><b>A</b> Strings &middot; <b>B</b> Functions &middot; <b>C</b> Files &middot; <b>D</b> Stack/Queue &middot; <b>E</b> Search/Sort &middot; <b>F</b> MySQL+Py &middot; <b>G</b> SQL &middot; <b>H</b> Exceptions</span></div>
            <div class="spec"><span class="spec-k">Outputs</span><span class="spec-v">IDLE Shell 3.12 <em>(Python)</em> &amp; MySQL Command Line Client <em>(SQL)</em></span></div>
            <div class="spec"><span class="spec-k">Lab Machine</span><span class="spec-v"><code>PC-09</code> <em>&middot; 64 MB RAM &middot; 800&times;600 &middot; Tahoma / Lucida Console</em></span></div>
          </div>
          <div class="progrow">
            <div class="prog-label"><b>${setData.totalQuestions} / ${setData.totalQuestions}</b>QUESTIONS SOLVED</div>
            <div class="progress">${prog}</div>
            <div class="prog-note">100% complete<span>code + output + explain</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="cover-mid">
      <div class="win paintwin">
        <div class="tbar">${px("paint", 14)}<span class="tbar-title">pixel_lab.bmp - Paint</span>${wbtns()}</div>
        <div class="menubar"><span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>I</u>mage</span><span><u>C</u>olors</span><span><u>H</u>elp</span></div>
        <div class="paint-main">
          <div class="toolbox">${tools}</div>
          <div class="canvas">
            <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="blob b4"></div>
            <div class="selbox"><i></i><i></i><i></i><i></i></div>
            <div class="canvas-art">
              <div class="art-row">${px("pc", 46)}${px("heart", 38)}${px("floppy", 46)}</div>
              <div class="art-cap">CS &middot; 083 &middot; SET ${PAD2(setData.id)}</div>
              <div class="art-sub">PAINTED IN THE RETRO COMPUTER LAB</div>
            </div>
            <div class="canvas-sig">paint it, don't print it!</div>
          </div>
        </div>
        <div class="palette">
          <div class="curcol"><span class="cc2"></span><span class="cc1"></span></div>
          <div class="swatches">${swatches}</div>
        </div>
        <div class="paint-status"><span>For Help, click Help Topics on the Help Menu.</span><span>640 &times; 480</span><span>Free-form Select</span></div>
      </div>

      <div class="cover-side">
        <div class="win dialog">
          <div class="tbar">${px("spiral", 13)}<span class="tbar-title">Spiral Binding Reminder</span>${wbtns()}</div>
          <div class="dlg-body">
            ${px("bulb", 26)}
            <div class="dlg-text">
              <h3>Bind this file before you submit!</h3>
              <p>Print on A4 at 100% scale, keep pages in order, then <span class="hl">bind this practical file with a spiral binding</span> before submission. No staples, no loose sheets!</p>
            </div>
          </div>
          <div class="dlg-actions"><span class="btn def">OK</span><span class="btn">Cancel</span></div>
        </div>
        <div class="win listwin">
          <div class="tbar">${px("note", 13)}<span class="tbar-title">readme.txt - Notepad</span>${wbtns()}</div>
          <div class="winbody">
            <h3>${px("folder", 14)} How to use this practical file</h3>
            <ul class="steps">
              <li><span class="num">1</span><span><b>Contents</b> (page 2) lists all ${setData.totalQuestions} questions in order with section letters.</span></li>
              <li><span class="num">2</span><span>Every question opens as a dialog window: prompt, concept, code, output and explanation.</span></li>
              <li><span class="num">3</span><span>Python answers end in <b>IDLE Shell</b>; SQL answers end in the <b>MySQL Command Line Client</b>.</span></li>
              <li><span class="num">4</span><span>File samples appear as tiny Notepad windows beside the output.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="cover-bot">
      <div class="win dsheet">
        <div class="tbar">${px("sql", 14)}<span class="tbar-title">${esc(ctx.db)}.mdb - ${esc(ctx.table)} : Table</span>${wbtns()}</div>
        <div class="databar"><span class="field cur">RollNo</span><span class="field">Name</span><span class="field">Class</span><span class="field">Marks</span><span class="field">Fee (${esc(ctx.feeTable)})</span></div>
        <div class="dgrid">
          <div class="drow head"><span>RollNo</span><span>Name</span><span>Class</span><span>Marks</span><span>Fee</span></div>
          ${dsRows}
        </div>
        <div class="dnote"><span><b>Record 1 of ${students.length}</b> &middot; ${esc(ctx.table)} joined with ${esc(ctx.feeTable)} on RollNo</span><span>Datasheet View</span></div>
      </div>
      <div class="win dsnote">
        <div class="tbar">${px("win", 14)}<span class="tbar-title">Lab diary - quick facts</span>${wbtns()}</div>
        <div class="winbody">
          <ul class="steps">
            <li><span class="num">A</span><span><b>${setData.totalQuestions} questions, 8 sections</b> &mdash; order in this set starts with Section ${esc(setData.groups[0].section)}: ${esc(setData.groups[0].title)}.</span></li>
            <li><span class="num">B</span><span><b>Python + MySQL</b> &mdash; database <b>${esc(ctx.db)}</b>, tables <b>${esc(ctx.table)}</b> and <b>${esc(ctx.feeTable)}</b>.</span></li>
            <li><span class="num">C</span><span><b>Hand-made with care</b> &mdash; beveled windows, teal desktop, pixel icons and a Paint palette on every page.</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  ${renderFooter(setData, pageNo, total, "Cover")}
</section>`
}

/* ---------- contents (Explorer file listing) ---------- */
function renderContents(setData, pageNo, total) {
  let rows = ""
  for (const g of setData.groups) {
    const first = g.questions[0].number
    const last = g.questions[g.questions.length - 1].number
    rows += `<div class="grp">${px("folder", 15)}<span>Section ${esc(g.section)} &mdash; ${esc(g.title)}</span><span class="grp-range">Q${first}&ndash;Q${last} &middot; ${g.questions.length} question${g.questions.length === 1 ? "" : "s"}</span></div>`
    for (const q of g.questions) {
      rows += `<div class="lrow">
        <span class="c-ico">${px(q.language === "SQL" ? "sql" : "py", 15)}</span>
        <span class="c-no">Q${PAD2(q.number)}</span>
        <span class="c-prompt">${esc(q.prompt)}</span>
        <span class="c-sec"><span class="secchip">${esc(q.section)}</span></span>
        <span class="c-type">${q.language === "SQL" ? "MySQL (SQL)" : "Python 3"}</span>
      </div>`
    }
  }
  const ctx = setData.context
  return `<section class="page contents">
  <div class="win explorer" data-limit>
    <div class="tbar">${px("win", 15)}<span class="tbar-title">Contents - ${esc(setData.label)} - CS Practical File</span>${wbtns()}</div>
    <div class="menubar"><span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>G</u>o</span><span><u>F</u>avorites</span><span><u>H</u>elp</span></div>
    <div class="toolbar">
      <span class="tb-btn hot"><span class="tri">&#9664;</span>Back</span>
      <span class="tb-btn"><span class="tri">&#9654;</span>Forward</span>
      <span class="tb-btn">${px("folder", 13)}Up</span>
      <span class="tb-sep"></span>
      <span class="tb-btn">Cut</span>
      <span class="tb-btn">Copy</span>
      <span class="tb-btn">Paste</span>
      <span class="tb-sep"></span>
      <span class="tb-btn">Undo</span>
      <span class="tb-btn">Delete</span>
      <span class="tb-btn">Properties</span>
      <span class="tb-btn">Views</span>
    </div>
    <div class="addrbar">
      <label>Address</label>
      <div class="addr">${px("folder", 14)}<span>C:\\CS_Assignment_XII\\${esc(setData.label)}\\contents\\all-${setData.totalQuestions}-questions</span><span class="go">Go</span></div>
    </div>
    <div class="listwrap">
      <div class="lhead"><span></span><span>Q.No</span><span>Name (question prompt)</span><span>Section</span><span>Type</span></div>
      <div class="lrows">${rows}</div>
      <div class="cnote">${px("bulb", 14)}<span><b>Tip:</b> all ${setData.totalQuestions} questions are listed in solving order &mdash; solutions begin on page 3. Section letters match the solution banners.</span></div>
    </div>
    <div class="explorer-status"><span>${setData.totalQuestions} object(s) &middot; ${setData.groups.length} section folders &middot; database &ldquo;${esc(ctx.db)}&rdquo; (${esc(ctx.dbCap)})</span><span>${esc(setData.label)}</span><span>My Computer</span></div>
  </div>
  ${renderFooter(setData, pageNo, total, "Contents")}
</section>`
}

/* ---------- section banner ---------- */
function renderSectionHead(g) {
  const first = g.questions[0].number
  const last = g.questions[g.questions.length - 1].number
  const langs = new Set(g.questions.map((q) => q.language))
  const langLabel = langs.size === 1 ? (langs.has("SQL") ? "MySQL queries" : "Python 3 programs") : "Python 3 + MySQL"
  const dots = ["#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff"].map((c) => `<i style="background:${c}"></i>`).join("")
  return `<div class="sechead win" data-mb="sec-${g.section}">
    <div class="tbar">${px("folder", 15)}<span class="sectag">SECTION ${esc(g.section)}</span><span class="tbar-title">${esc(g.title)}</span><span class="qrange">Q${first}&ndash;Q${last}</span>${wbtns()}</div>
    <div class="secstrip"><span>${px("win", 12)} ${g.questions.length} question${g.questions.length === 1 ? "" : "s"} in this folder</span><span>&middot;</span><span>${langLabel}</span><span>&middot;</span><span>Q${PAD2(first)} to Q${PAD2(last)}</span><span class="dots">${dots}</span></div>
  </div>`
}

/* ---------- question card (Win98 dialog window) ---------- */
function renderCard(q) {
  const isSql = q.language === "SQL"
  const fname = `${q.key}.${isSql ? "sql" : "py"}`
  const sec = SEC_STYLE[q.section] || { bg: "#000080", ink: "#fff" }
  const outTitle = q.outputKind === "mysql" ? `MySQL Command Line Client - Q${q.number} Output` : `IDLE Shell 3.12.4 - Q${q.number} Output`

  const fileWin = q.fileSample
    ? `<div class="subwin filewin">
        <div class="subbar grey">${px("note", 12)}<span class="stitle">${esc(q.fileSample.name)} - Notepad</span><span class="sfname">file sample</span></div>
        <pre class="ftext">${esc(q.fileSample.text)}</pre>
      </div>`
    : ""

  const idleMenu = `<div class="idlemenu"><span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>S</u>hell</span><span><u>D</u>ebug</span><span><u>O</u>ptions</span><span><u>W</u>indow</span><span><u>H</u>elp</span></div>`

  const outWin =
    q.outputKind === "mysql"
      ? `<div class="subwin">
          <div class="subbar teal">${px("sql", 12)}<span class="stitle">${esc(outTitle)}</span></div>
          <pre class="shell mysql">${esc(q.output)}</pre>
        </div>`
      : `<div class="subwin">
          <div class="subbar navy">${px("py", 12)}<span class="stitle">${esc(outTitle)}</span></div>
          ${idleMenu}
          <pre class="shell idle">${esc(q.output)}</pre>
        </div>`

  return `<div class="qcard win" data-mb="q-${q.number}">
    <div class="tbar">${px(isSql ? "sql" : "py", 14)}<span class="tbar-title">Q${PAD2(q.number)} - ${esc(fname)} - CS Practical File</span>${wbtns()}</div>
    <div class="menubar"><span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>S</u>earch</span><span><u>H</u>elp</span></div>
    <div class="qbody">
      <div class="prompt"><span class="qno">Q${q.number}</span><span class="ptxt">${esc(q.prompt)}</span></div>
      <div class="statusbar">
        <span class="pane secp"><i class="swatch" style="background:${sec.bg}"></i>Section ${esc(q.section)}</span>
        <span class="pane">${isSql ? "MySQL" : "Python 3"}</span>
      </div>
      <div class="cols">
        <div class="col-code">
          <div class="subwin">
            <div class="subbar grey">${px(isSql ? "sql" : "py", 12)}<span class="stitle">${esc(q.codeLabel)} ${esc(fname)}</span><span class="sfname">${isSql ? "notepad" : "IDLE editor"}</span></div>
            <pre class="code">${highlight(q.code, q.language)}</pre>
          </div>
        </div>
        <div class="col-out">
          ${fileWin}
          ${outWin}
        </div>
      </div>
    </div>
  </div>`
}

/* ---------- pagination ---------- */
const CODE_WRAP = 76
const OUT_WRAP_IDLE = 53
const OUT_WRAP_MYSQL = 52

function wrappedLines(text, width) {
  return String(text)
    .split("\n")
    .reduce((n, line) => n + Math.max(1, Math.ceil(line.length / width)), 0)
}

function estBlock(b) {
  if (b.kind === "sec") return 9.6
  const q = b.q
  const cl = wrappedLines(q.code, CODE_WRAP)
  const ol = wrappedLines(q.output, q.outputKind === "mysql" ? OUT_WRAP_MYSQL : OUT_WRAP_IDLE)
  const codeH = 28 + cl * 12.3
  let rightH = 28 + (q.outputKind === "idle" ? 12 : 0) + ol * 12.3
  if (q.fileSample) rightH += 5 + 22 + wrappedLines(q.fileSample.text, 52) * 11.5
  const rowH = Math.max(codeH, rightH)
  const promptH = 12 + Math.ceil(q.prompt.length / 128) * 13.4
  const cardH = 45 + promptH + 4 + 17 + 4 + rowH
  return cardH / 3.7795
}

// Pack automatically since Concept and Explanation blocks were removed.
const PAGE_PLAN = null

function packBlocks(blocks) {
  const byId = new Map(blocks.map((b) => [b.id, b]))
  if (PAGE_PLAN) return PAGE_PLAN.map((ids) => ids.map((id) => byId.get(id)))
  const CAP = 266
  const pages = []
  let cur = []
  let used = 0
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i]
    const h = estBlock(b)
    // Keep section header with its first question card (no orphan section headers).
    const need = b.kind === "sec" && blocks[i + 1] ? h + estBlock(blocks[i + 1]) : h
    if (cur.length && used + need > CAP) {
      pages.push(cur)
      cur = []
      used = 0
    }
    cur.push(b)
    used += h
  }
  if (cur.length) pages.push(cur)
  return pages
}

function renderSolutionPage(blocks, setData, pageNo, total) {
  const inner = blocks.map((b) => (b.kind === "sec" ? renderSectionHead(b.g) : renderCard(b.q))).join("\n")
  return `<section class="page solpage">
  <div class="page-content" data-limit>${inner}</div>
  ${renderFooter(setData, pageNo, total, "Solutions")}
</section>`
}

/* ---------- entry point ---------- */
export function render(setData) {
  const blocks = []
  for (const g of setData.groups) {
    blocks.push({ id: `sec-${g.section}`, kind: "sec", g })
    for (const q of g.questions) blocks.push({ id: `q-${q.number}`, kind: "q", q })
  }
  const pages = packBlocks(blocks)
  const total = pages.length
  const parts = pages.map((pg, i) => renderSolutionPage(pg, setData, i + 1, total))

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Class XII Computer Science (083) - Practical Assignment</title>
<style>${CSS}</style>
</head>
<body>
${parts.join("\n")}
</body>
</html>`
}
