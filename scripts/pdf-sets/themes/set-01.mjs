// Set 01 — "Blue Ruled Notebook"
// A spiral-bound, blue-ruled school notebook with red margin line, punched holes,
// ballpoint ink, pencil headings, highlighter swipes, masking tape and sticky notes.

import { esc } from "../utils.mjs"
import { existsSync, readFileSync, writeFileSync, openSync, closeSync, rmSync, mkdtempSync } from "node:fs"
import { spawnSync } from "node:child_process"
import os from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"

export const theme = { name: "Blue Ruled Notebook" }

const MM = 96 / 25.4
const PAGE_W = 210 * MM
const PAGE_H = 297 * MM
const PAD_L = 84
const PAD_R = 34
const PAD_T = 60
const PAD_B = 80
const INNER_W = PAGE_W - PAD_L - PAD_R
const AVAIL_H = PAGE_H - PAD_T - PAD_B
const GAP = 10
const SAFE = 4

const SEC_COLORS = {
  A: "#ffd166",
  B: "#8ecae6",
  C: "#b7e4a0",
  D: "#f8b4c6",
  E: "#d5c2f2",
  F: "#ffc48a",
  G: "#a5e3d6",
  H: "#f4e285",
}

/* ------------------------------------------------------------------ */
/* Small SVG helpers                                                   */
/* ------------------------------------------------------------------ */

function starSvg(size, fill, stroke, rot = 0) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="transform:rotate(${rot}deg)"><path d="M12 1.9l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8 5.7 21.3 7 14.2 1.8 9.3l7.1-.9z" fill="${fill}" stroke="${stroke}" stroke-width="1.3" stroke-linejoin="round"/></svg>`
}

function sparkSvg(size, color) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 20 20"><path d="M10 1.5v17M1.5 10h17M4 4l12 12M16 4L4 16" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/></svg>`
}

/* ------------------------------------------------------------------ */
/* Chrome measuring (paginate real cards without clipping)             */
/* ------------------------------------------------------------------ */

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean)

function measureInChrome(html) {
  const chrome = CHROME_CANDIDATES.find((candidate) => existsSync(candidate))
  if (!chrome) return null
  let tmpDir = null
  try {
    tmpDir = mkdtempSync(path.join(os.tmpdir(), "cs-pdf-m01-"))
    const inFile = path.join(tmpDir, "measure.html")
    const outFile = path.join(tmpDir, "dom.html")
    writeFileSync(inFile, html, "utf8")
    const fd = openSync(outFile, "w")
    try {
      spawnSync(
        chrome,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-sandbox",
          "--allow-file-access-from-files",
          `--user-data-dir=${path.join(tmpDir, "profile")}`,
          "--virtual-time-budget=2500",
          "--dump-dom",
          pathToFileURL(inFile).href,
        ],
        { stdio: ["ignore", fd, "ignore"], timeout: 45000, windowsHide: true },
      )
    } finally {
      closeSync(fd)
    }
    const dom = readFileSync(outFile, "utf8")
    const match = dom.match(/<pre id="__MEASURE__">([^<]*)<\/pre>/)
    if (!match) return null
    return JSON.parse(Buffer.from(match[1], "base64").toString("utf8"))
  } catch {
    return null
  } finally {
    if (tmpDir) {
      try {
        rmSync(tmpDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 150 })
      } catch {
        /* ignore cleanup issues */
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* CSS                                                                 */
/* ------------------------------------------------------------------ */

const css = `
@page { size: 210mm 297mm; margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; background: #fff; font-family: 'Calibri', 'Comic Sans MS', sans-serif; color: #222; }

.sheet {
  position: relative;
  width: 210mm;
  height: 297mm;
  overflow: hidden;
  background: #fdfbf3;
  break-after: page;
  page-break-after: always;
}
.sheet:last-child { break-after: auto; page-break-after: auto; }

/* ruled paper + red margin + punched holes */
.paper {
  position: absolute; inset: 0;
  background-color: #fdfbf3;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><path d='M0 23.5 H24' stroke='%23b9cde9' stroke-width='1.05'/></svg>");
  background-repeat: repeat;
  background-position: 0 30px;
}
.edge { position: absolute; inset: 0; width: 210mm; height: 297mm; }
.note-line { position: absolute; left: 0; right: 0; top: 0; bottom: 0; pointer-events: none; }

.run-head {
  position: absolute; left: ${PAD_L}px; right: ${PAD_R}px; top: 20px; height: 22px;
  display: flex; justify-content: space-between; align-items: center;
  font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 9.1px; color: #39609f;
  letter-spacing: .2px;
}
.run-head .rh-r { display: inline-flex; align-items: center; gap: 5px; }
.run-head .rh-dot { color: #e08a2e; font-weight: 700; }

.page-inner { position: absolute; left: ${PAD_L}px; top: ${PAD_T}px; width: ${INNER_W}px; height: ${AVAIL_H}px; }
.flow { display: flex; flex-direction: column; gap: ${GAP}px; }
.flow > * { flex: 0 0 auto; }

/* clean page footer: page number only */
.page-footer {
  position: absolute; left: ${PAD_L}px; right: ${PAD_R}px; bottom: 18px; height: 34px;
  display: flex; align-items: center; justify-content: flex-end; gap: 9px; padding: 0 4px;
  font-family: 'Segoe Print', 'Comic Sans MS', cursive;
}
.page-footer .ft-text { flex: 1; }
.page-footer .ft-page {
  flex: 0 0 auto; font-size: 8.8px; font-weight: 700; color: #1f4c9a; white-space: nowrap;
  background: #fffdf6; border: 1.4px solid #b7c5dd; border-radius: 9px; padding: 3px 10px;
}

/* masking tape */
.tape {
  position: absolute; display: block; width: 58px; height: 15px;
  background: rgba(233, 214, 160, .88);
  box-shadow: 0 1px 1px rgba(80, 60, 20, .14);
  clip-path: polygon(0 12%, 5% 0, 12% 14%, 88% 0, 95% 12%, 100% 4%, 100% 88%, 96% 100%, 88% 86%, 12% 100%, 5% 88%, 0 96%);
  z-index: 6;
}
.tape-l { left: 18px; top: -8px; transform: rotate(-4deg); }
.tape-r { right: 18px; top: -8px; transform: rotate(3.5deg); }

/* highlighter */
.hl {
  background: rgba(255, 224, 84, .74);
  box-shadow: 2px 0 0 rgba(255, 224, 84, .74), -2px 0 0 rgba(255, 224, 84, .74);
  border-radius: 2px; padding: 1px 0;
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}
.hl-o {
  background: rgba(255, 173, 66, .72);
  box-shadow: 2px 0 0 rgba(255, 173, 66, .72), -2px 0 0 rgba(255, 173, 66, .72);
  border-radius: 2px; padding: 1px 0;
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}

/* ------------------------------------------------------------------ */
/* Question card                                                       */
/* ------------------------------------------------------------------ */
.q-card {
  position: relative;
  background: #fffefb;
  border: 1.5px solid #b7c5dd;
  border-radius: 4px 6px 4px 7px;
  padding: 8px 14px 8px 22px;
  box-shadow: 2px 3px 0 rgba(60, 84, 130, .13);
}
.q-card::before {
  content: ''; position: absolute; left: 12px; top: 6px; bottom: 6px; width: 1px;
  background: rgba(238, 150, 150, .55);
}
.rot-a { transform: rotate(-0.26deg); }
.rot-b { transform: rotate(0.22deg); }

.q-head { display: flex; align-items: flex-start; gap: 10px; }
.qnum {
  flex: 0 0 auto; min-width: 43px; height: 34px; padding: 0 7px 2px;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 14.5px;
  color: #123a86; background: #fff3b0;
  border: 2px solid #1f4c9a;
  border-radius: 12px 9px 13px 8px / 9px 13px 8px 12px;
  transform: rotate(-2.6deg);
  box-shadow: 1.5px 1.5px 0 rgba(31, 76, 154, .22);
}
.q-prompt {
  flex: 1; padding-top: 1px;
  font-family: 'Comic Sans MS', 'Segoe Print', cursive; font-weight: 700; font-size: 11px;
  line-height: 1.38; color: #142a5c;
}

.q-concept { margin-top: 4px; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 9px; line-height: 1.34; }
.c-lab { color: #5c6676; font-weight: 700; border-bottom: 1.5px solid #b8c3d6; padding-bottom: .5px; margin-right: 2px; }
.c-text { color: #1b449b; }

/* input file note */
.file-note {
  position: relative; margin-top: 7px; margin-left: 2px; margin-right: 14px;
  background: #fffbe8; border: 1px dashed #d6b457; padding: 5px 10px 5px 11px;
  transform: rotate(-0.3deg);
}
.file-note .tape-s { width: 44px; height: 12px; left: -12px; top: -7px; transform: rotate(-34deg); }
.file-head { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 8.9px; color: #7a5510; margin-bottom: 2px; }
.file-head b { color: #1b449b; }
.file-body {
  margin: 0; font-family: Consolas, 'Lucida Console', monospace; font-size: 9px; line-height: 1.36;
  color: #333; white-space: pre-wrap; overflow-wrap: anywhere;
}

/* code */
.code-block { margin-top: 5px; }
.code-lab-row { margin-bottom: 2px; }
.code-lab {
  display: inline-block; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700;
  font-size: 9.6px; color: #6b3700; background: rgba(255, 176, 64, .72);
  padding: 1px 9px 1px 8px; border-radius: 3px 8px 4px 9px;
  transform: rotate(-0.9deg); box-shadow: 1.5px 1px 0 rgba(255, 176, 64, .32);
}
.code {
  margin: 0; background: #f5f8fe; border: 1px solid #c2d1ea; border-left: 3px solid #6f95d3;
  border-radius: 0 4px 4px 0; padding: 4px 9px 5px 10px;
  font-family: Consolas, 'Lucida Console', monospace; font-size: 9px; line-height: 1.27;
  color: #12336f; white-space: pre-wrap; overflow-wrap: anywhere;
}

/* output label + windows */
.out-lab-row { margin: 4px 0 2px; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 8.8px; color: #4b5462; }
.out-kind { font-weight: 400; color: #7c8595; font-size: 8.1px; }

.win { position: relative; border: 1px solid #6e7d96; border-radius: 4px 4px 2px 2px; overflow: hidden; box-shadow: 1.5px 2px 0 rgba(40, 60, 100, .15); }
.win-bar {
  display: flex; align-items: center; height: 18px; padding: 0 3px 0 5px;
  background: #2c63bd; color: #fff; font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 8.9px; font-weight: 600;
  border-top: 1px solid #6f9fe8; border-bottom: 1px solid #1d4a95;
}
.win-ico { width: 13px; height: 13px; margin-right: 4px; display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; }
.win-title { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: .1px; }
.win-btns { display: flex; gap: 2px; flex: 0 0 auto; }
.win-btns i { position: relative; display: block; width: 16px; height: 13px; background: #e1e8f4; border: 1px solid #45608c; border-radius: 2px; }
.win-btns i.b-min::after { content: ''; position: absolute; left: 3px; right: 3px; bottom: 3px; height: 2px; background: #1c2c48; }
.win-btns i.b-max::after { content: ''; position: absolute; left: 3px; top: 3px; width: 8px; height: 7px; border: 1.4px solid #1c2c48; border-top-width: 2.6px; }
.win-btns i.b-close { background: #d9534f; border-color: #8e2f2b; }
.win-btns i.b-close::before, .win-btns i.b-close::after { content: ''; position: absolute; left: 6.5px; top: 1.5px; width: 1.8px; height: 8.5px; background: #fff; transform: rotate(45deg); }
.win-btns i.b-close::after { transform: rotate(-45deg); }

.win-menu {
  display: flex; gap: 9px; align-items: center; height: 13px; padding: 0 7px;
  background: #f1f1ec; border-bottom: 1px solid #c9ced8;
  font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 8px; color: #1f2430;
}
.win-body {
  margin: 0; padding: 5px 9px 6px; font-family: Consolas, 'Lucida Console', monospace;
  font-size: 9px; line-height: 1.28; white-space: pre-wrap; overflow-wrap: anywhere;
}
.win-idle .win-body { background: #fff; color: #0f38b5; }
.o-prompt { color: #0f38b5; }
.o-in { color: #151515; }

/* MySQL command line console */
.win-console { background: #0b0d10; border-color: #59677c; }
.win-console .win-bar { background: #1f3a68; border-top-color: #4d71ac; border-bottom-color: #142a4e; }
.win-console .win-menu { display: none; }
.win-console .win-body { background: #0b0d10; color: #e8eaed; padding: 6px 22px 7px 10px; }
.win-console::after { content: ''; position: absolute; right: 3px; top: 21px; bottom: 3px; width: 8px; background: #20252d; border-radius: 1px; }
.win-console::before { content: ''; position: absolute; right: 3px; top: 23px; width: 8px; height: 36%; background: #4c5767; border-radius: 1px; z-index: 2; }
.my-head { color: #ffd166; }
.my-grid { color: #cfd8e3; }
.my-info { color: #8ee29a; }
.my-plain { color: #f0f0f0; }

.q-expl { margin-top: 4px; font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-size: 9.4px; line-height: 1.38; color: #252f43; }
.e-lab { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 8.9px; color: #1d4a9e; border-bottom: 1.6px solid #f0c44a; padding-bottom: .5px; margin-right: 2px; }

/* rough-work filler for pages with spare room */
.page-fill { position: absolute; left: 0; right: 0; bottom: 0; display: flex; gap: 16px; align-items: stretch; }
.rough-box {
  position: relative; flex: 1.35; height: 100%; overflow: hidden;
  border: 1.6px dashed #9db1d1; border-radius: 5px; background: rgba(255, 255, 255, .58);
  transform: rotate(-0.2deg);
}
.rough-lines {
  position: absolute; left: 0; right: 0; top: 27px; bottom: 0;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='22' height='22'><path d='M0 21.5 H22' stroke='%23c7d5ea' stroke-width='1'/></svg>");
  background-repeat: repeat; background-position: 0 2px;
}
.rough-head { position: relative; z-index: 1; padding: 7px 0 0 10px; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 10px; color: #173a7c; }
.rough-head .rh-mark { background: rgba(255, 176, 64, .72); padding: 1px 7px; border-radius: 2px; }
.rough-sub { font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-weight: 400; font-size: 8.6px; color: #6c7688; margin-left: 6px; }
.rough-doodle { position: absolute; right: 10px; bottom: 6px; opacity: .7; }
.fill-note { flex: 1; align-self: center; padding: 12px 14px 13px 15px; font-size: 9.4px; }
.fill-note .fn-tape { left: 50%; top: -10px; width: 66px; margin-left: -33px; transform: rotate(-4deg); }

/* ------------------------------------------------------------------ */
/* Section header                                                      */
/* ------------------------------------------------------------------ */
.sec-head {
  position: relative; display: flex; align-items: center; gap: 11px;
  padding: 6px 14px 6px 11px; margin-top: 2px;
  background: #ffec9c; border: 1.5px solid #e0b03a;
  border-radius: 4px 7px 4px 6px; transform: rotate(-0.3deg);
  box-shadow: 2px 2px 0 rgba(160, 120, 30, .16);
}
.sec-tape { left: 50%; top: -10px; width: 76px; margin-left: -38px; transform: rotate(-2.2deg); }
.sec-badge {
  flex: 0 0 auto; width: 35px; height: 35px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50% 46% 52% 48% / 48% 52% 47% 53%;
  background: #fffdf6; border: 2.2px solid #1f4c9a;
  font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 16px; color: #1f4c9a;
  transform: rotate(-4deg);
}
.sec-text { flex: 1; }
.sec-title { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 13px; color: #173a7c; line-height: 1.16; }
.sec-meta { font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-size: 8.5px; color: #7a5a12; margin-top: 1px; }
.sec-qs {
  flex: 0 0 auto; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 8.8px; color: #1f4c9a;
  background: #fffdf6; border: 1.4px dashed #1f4c9a; border-radius: 9px; padding: 1px 8px; transform: rotate(2deg);
  white-space: nowrap;
}

/* ------------------------------------------------------------------ */
/* Sticky notes                                                        */
/* ------------------------------------------------------------------ */
.sticky {
  position: relative; padding: 13px 15px 13px 16px;
  font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 9.6px; line-height: 1.5; color: #3a3320;
  box-shadow: 2px 3px 0 rgba(60, 50, 20, .14);
}
.sticky b { color: #173a7c; }
.sticky-y { background: #fff3a3; }
.sticky-y::after { content: ''; position: absolute; right: 0; bottom: 0; border-width: 0 0 16px 16px; border-style: solid; border-color: transparent transparent #e6d36a transparent; }
.sticky-b { background: #d9eaff; }
.sticky-b::after { content: ''; position: absolute; right: 0; bottom: 0; border-width: 0 0 16px 16px; border-style: solid; border-color: transparent transparent #a9c9ef transparent; }
.sticky-p { background: #ffdbe4; }
.sticky-p::after { content: ''; position: absolute; right: 0; bottom: 0; border-width: 0 0 16px 16px; border-style: solid; border-color: transparent transparent #f0afc0 transparent; }
.sticky-g { background: #e0f4d0; }
.sticky-g::after { content: ''; position: absolute; right: 0; bottom: 0; border-width: 0 0 16px 16px; border-style: solid; border-color: transparent transparent #b6dba0 transparent; }

/* ------------------------------------------------------------------ */
/* Cover                                                               */
/* ------------------------------------------------------------------ */
.cover-inner { top: 44px; }
.cover { display: flex; flex-direction: column; justify-content: space-between; height: ${PAGE_H - 44 - 82}px; position: relative; }
.cover-top { position: relative; display: flex; align-items: center; justify-content: center; gap: 16px; padding: 5px 0 2px; }
.cover-tape1 { left: 26px; top: 6px; width: 82px; height: 19px; transform: rotate(-5deg); }
.cover-tape2 { right: 20px; top: 8px; width: 82px; height: 19px; transform: rotate(4deg); }
.cover-set { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 36px; line-height: 1; color: #14357c; letter-spacing: 1px; }
.cover-set span { padding: 2px 12px 3px; }
.cover-kicker {
  font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-size: 10.2px; line-height: 1.32; color: #6b5a2c;
  border-left: 2.2px solid #d8b45a; padding-left: 12px; max-width: 148px;
}
.cover-title { position: relative; text-align: center; padding: 2px 0 0; }
.ct-l1, .ct-l2 { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 68px; line-height: 1.16; color: #14357c; letter-spacing: -0.5px; }
.ct-l1 span, .ct-l2 span.mark { display: inline-block; padding: 1px 16px 3px; }
.ct-l1 .mark-y { background: rgba(255, 224, 84, .8); border-radius: 4px 14px 5px 12px; transform: rotate(-1.2deg); box-shadow: 3px 3px 0 rgba(255, 224, 84, .35); }
.ct-l2 .mark-o { background: rgba(255, 173, 66, .74); border-radius: 12px 4px 14px 5px; transform: rotate(0.9deg); box-shadow: 3px 3px 0 rgba(255, 173, 66, .32); }
.ct-083 {
  display: inline-block; font-family: 'Comic Sans MS', 'Segoe Print', cursive; font-weight: 700; font-size: 38px;
  color: #b23c17; transform: rotate(-3.5deg) translateY(-8px); margin-left: 6px;
  border-bottom: 3px solid #b23c17; padding: 0 2px; line-height: 1.1;
}
.ct-sub { margin-top: 12px; font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-weight: 700; font-size: 17.5px; color: #26324a; letter-spacing: .2px; }
.ct-squiggle {
  height: 10px; width: 74%; margin: 7px auto 0;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='34' height='10'><path d='M1 6 Q 5 1 9.5 6 T 18 6 T 26.5 6 T 34 6' fill='none' stroke='%23e08a2e' stroke-width='2.2' stroke-linecap='round'/></svg>");
  background-repeat: repeat-x;
}
.cover-doodle { position: absolute; display: block; }
.cover-doodle.d1 { left: 30px; top: 2px; transform: rotate(-14deg); }
.cover-doodle.d2 { right: 46px; top: 34px; transform: rotate(12deg); }
.cover-doodle.d3 { left: 86px; bottom: 4px; }
.cover-doodle.d4 { right: 92px; bottom: 2px; }

.cover-cols { display: flex; gap: 22px; align-items: flex-start; }
.idx-card {
  position: relative; flex: 1 1 auto; margin-left: 6px; margin-top: 8px;
  background: #fffefb; border: 1.5px solid #b7c5dd; border-radius: 4px 6px 4px 6px;
  padding: 17px 18px 12px 24px; transform: rotate(-0.9deg);
  box-shadow: 3px 4px 0 rgba(60, 84, 130, .14);
}
.idx-card::before { content: ''; position: absolute; left: 14px; top: 9px; bottom: 9px; width: 1.5px; background: rgba(238, 150, 150, .65); }
.idx-tape-l { left: 26px; top: -11px; width: 66px; transform: rotate(-6deg); }
.idx-tape-r { right: 24px; top: -11px; width: 66px; transform: rotate(4deg); }
.idx-head {
  display: inline-block; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 13.5px;
  color: #14357c; border-bottom: 2.2px solid #ffd166; padding-bottom: 2px; margin-bottom: 10px; transform: rotate(-0.6deg);
}
.idx-grid { display: grid; grid-template-columns: 78px 1fr; row-gap: 7px; column-gap: 12px; align-items: baseline; }
.idx-k { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 9.7px; color: #6a7280; }
.idx-v { font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-size: 11.2px; color: #1d2c49; border-bottom: 1px dashed #c7d3e6; padding-bottom: 2px; min-height: 18px; }
.idx-v b { color: #14357c; }
.idx-line { border-bottom: 1.5px solid #9fb2d0; height: 18px; }
.idx-foot { margin-top: 10px; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 8.5px; color: #85744c; }

.cover-side { flex: 0 0 232px; position: relative; min-height: 286px; padding-top: 4px; }
.side-s1 { transform: rotate(2.2deg); font-size: 9.8px; }
.side-s1 .st-tape { left: 50%; top: -10px; width: 70px; margin-left: -35px; transform: rotate(-3deg); }
.side-s2 { transform: rotate(-1.8deg); margin-top: 22px; margin-left: 10px; font-size: 10.2px; }
.side-s2 .st-tape2 { right: 14px; top: -10px; width: 56px; transform: rotate(8deg); }
.side-stamp {
  position: absolute; right: 2px; bottom: -14px; width: 78px; height: 78px;
  display: flex; align-items: center; justify-content: center; text-align: center;
  border: 2.6px solid rgba(192, 56, 56, .72); border-radius: 50%;
  color: rgba(186, 50, 50, .84); font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 9.6px; line-height: 1.16;
  transform: rotate(-14deg);
  box-shadow: inset 0 0 0 3px #fdfbf3, inset 0 0 0 4.4px rgba(192, 56, 56, .5);
}
.cover-foot { display: flex; justify-content: space-between; align-items: center; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 9.2px; color: #4a5a7c; padding: 0 2px; }
.cover-foot .cf-right { display: inline-flex; align-items: center; gap: 6px; color: #173a7c; }

/* ------------------------------------------------------------------ */
/* Contents pages                                                      */
/* ------------------------------------------------------------------ */
.toc-wrap { position: relative; }
.toc-top { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 6px; position: relative; }
.toc-title { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 37px; line-height: 1.1; color: #14357c; }
.toc-title .tt-mark { display: inline-block; background: rgba(255, 224, 84, .8); padding: 1px 14px 3px; border-radius: 5px 14px 5px 12px; transform: rotate(-1.2deg); box-shadow: 3px 3px 0 rgba(255, 224, 84, .35); }
.toc-sub { font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 15px; color: #5a6a88; margin-left: 8px; }
.toc-part { padding: 8px 14px; font-size: 9.4px; transform: rotate(2deg); margin-right: 6px; margin-bottom: 6px; border: 1.2px solid #e3d47c; }
.toc-part::after { display: none; }
.toc-part .tape { left: 50%; top: -11px; width: 60px; margin-left: -30px; transform: rotate(-4deg); }
.toc-rule {
  height: 9px; margin: 0 0 4px;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='26' height='9'><path d='M0 5 Q 4 1 8 5 T 16 5 T 24 5 T 32 5' fill='none' stroke='%237fa2d8' stroke-width='1.8' stroke-linecap='round'/></svg>");
  background-repeat: repeat-x;
}
.toc-sec {
  display: flex; align-items: center; gap: 9px; margin-top: 11px; padding: 4px 12px 5px 8px;
  background: #ffed9f; border-left: 4px solid #1f4c9a; transform: rotate(-0.22deg);
  font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 11.2px; color: #173a7c;
  box-shadow: 1.5px 1.5px 0 rgba(160, 120, 30, .12);
}
.toc-sec-letter {
  width: 25px; height: 25px; flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center;
  background: #fffdf6; border: 1.8px solid #1f4c9a; border-radius: 50% 46% 52% 48% / 48% 52% 47% 53%;
  font-size: 11.5px; color: #1f4c9a; transform: rotate(-4deg);
}
.toc-sec-range { margin-left: auto; font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-weight: 700; font-size: 9.2px; color: #7a5a12; white-space: nowrap; }
.toc-row { display: flex; align-items: flex-start; gap: 10px; padding: 6px 6px 7px 6px; border-bottom: 1.2px dashed #c3d2ea; }
.toc-q { flex: 0 0 38px; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 10.6px; color: #123a86; padding-top: 1px; }
.toc-txt { flex: 1; font-family: 'Comic Sans MS', 'Calibri', sans-serif; font-size: 10.1px; line-height: 1.4; color: #1c2a45; }
.toc-tag {
  flex: 0 0 auto; width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center;
  border: 1.5px solid #2a4a80; border-radius: 4px 6px 4px 5px;
  font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-weight: 700; font-size: 10.4px; color: #172c52;
  transform: rotate(2deg); margin-top: 1px;
}
.tag-A { background: ${SEC_COLORS.A}; } .tag-B { background: ${SEC_COLORS.B}; } .tag-C { background: ${SEC_COLORS.C}; } .tag-D { background: ${SEC_COLORS.D}; }
.tag-E { background: ${SEC_COLORS.E}; } .tag-F { background: ${SEC_COLORS.F}; } .tag-G { background: ${SEC_COLORS.G}; } .tag-H { background: ${SEC_COLORS.H}; }

.toc-legend { display: flex; align-items: center; gap: 8px; margin-top: 13px; font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 9px; color: #5d6675; }
.toc-legend .toc-tag { transform: none; }
.tip-row { display: flex; gap: 18px; margin-top: 20px; align-items: flex-start; }
.tip-row .sticky { flex: 1; }
.tip-row .sticky .tp-tape { left: 50%; top: -10px; width: 68px; margin-left: -34px; transform: rotate(-3deg); }
.sticky-p { transform: rotate(1.6deg); }
.sticky-g { transform: rotate(-1.4deg); }
.toc-next {
  display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 26px;
  font-family: 'Segoe Print', 'Comic Sans MS', cursive; font-size: 10.6px; color: #39609f;
  transform: rotate(-0.4deg);
}
.toc-next .tn-box { background: #fff3b0; border: 1.5px solid #1f4c9a; border-radius: 10px 7px 11px 8px; padding: 2px 12px 3px; color: #14357c; font-weight: 700; }
.toc-doodle { position: absolute; right: 8px; bottom: -46px; }
`

/* ------------------------------------------------------------------ */
/* Block markup                                                       */
/* ------------------------------------------------------------------ */

function idleIcon() {
  return `<svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="1" width="7" height="5" rx="2" fill="#3776ab"/><rect x="4" y="6" width="7" height="5" rx="2" fill="#ffd43b"/><circle cx="3.6" cy="3" r="0.85" fill="#fff"/><circle cx="8.4" cy="9" r="0.85" fill="#1f2937"/></svg>`
}

function cmdIcon() {
  return `<svg width="12" height="12" viewBox="0 0 12 12"><rect x="0.8" y="1.8" width="10.4" height="8.4" rx="1" fill="#0e131b" stroke="#9fb3cf" stroke-width="1"/><path d="M3 4.8l2 1.7-2 1.7" stroke="#f2f2f2" fill="none" stroke-width="1.1"/><path d="M6.2 8.4h2.6" stroke="#f2f2f2" stroke-width="1.1"/></svg>`
}

function idleWindow(output) {
  const body = output
    .split("\n")
    .map((line) => {
      const m = line.match(/^(Enter [^:]*: )(.*)$/)
      if (m) return `<span class="o-prompt">${esc(m[1])}</span><span class="o-in">${esc(m[2])}</span>`
      return `<span class="o-prompt">${esc(line)}</span>`
    })
    .join("\n")
  return `<div class="win win-idle">
  <div class="win-bar"><span class="win-ico">${idleIcon()}</span><span class="win-title">IDLE Shell 3.12.4</span><span class="win-btns"><i class="b-min"></i><i class="b-max"></i><i class="b-close"></i></span></div>
  <div class="win-menu"><span>File</span><span>Edit</span><span>Shell</span><span>Debug</span><span>Options</span><span>Window</span><span>Help</span></div>
  <pre class="win-body">${body}</pre>
</div>`
}

function mysqlWindow(output) {
  const body = output
    .split("\n")
    .map((line) => {
      if (/^---/.test(line)) return `<span class="my-head">${esc(line)}</span>`
      if (/rows? in set|Query OK/.test(line)) return `<span class="my-info">${esc(line)}</span>`
      if (/^[+|]/.test(line)) return `<span class="my-grid">${esc(line)}</span>`
      return `<span class="my-plain">${esc(line)}</span>`
    })
    .join("\n")
  return `<div class="win win-console">
  <div class="win-bar"><span class="win-ico">${cmdIcon()}</span><span class="win-title">MySQL 8.0 Command Line Client - Unicode</span><span class="win-btns"><i class="b-min"></i><i class="b-max"></i><i class="b-close"></i></span></div>
  <pre class="win-body">${body}</pre>
</div>`
}

function fileSampleHtml(fileSample) {
  return `<div class="file-note"><i class="tape tape-s"></i>
  <div class="file-head">Input file: <b>${esc(fileSample.name)}</b></div>
  <pre class="file-body">${esc(fileSample.text)}</pre>
</div>`
}

function cardHtml(q) {
  return `<article class="q-card ${q.number % 2 ? "rot-a" : "rot-b"}" data-m="q${q.number}">
  <i class="tape tape-l"></i><i class="tape tape-r"></i>
  <div class="q-head">
    <div class="qnum">Q${q.number}</div>
    <div class="q-prompt"><span class="hl">${esc(q.prompt)}</span></div>
  </div>
  ${q.fileSample ? fileSampleHtml(q.fileSample) : ""}
  <div class="code-block">
    <div class="code-lab-row"><span class="code-lab">${esc(q.codeLabel)}</span></div>
    <pre class="code">${esc(q.code)}</pre>
  </div>
  <div class="out-lab-row">Output: <span class="out-kind">· ${q.outputKind === "mysql" ? "MySQL Command Line Client" : "IDLE Shell"}</span></div>
  ${q.outputKind === "mysql" ? mysqlWindow(q.output) : idleWindow(q.output)}
</article>`
}

function secHtml(group) {
  const qs = group.questions
  const range = qs.length === 1 ? `Q${qs[0].number}` : `Q${qs[0].number}–Q${qs[qs.length - 1].number}`
  return `<div class="sec-head" data-m="sec${group.section}">
  <i class="tape sec-tape"></i>
  <div class="sec-badge">${group.section}</div>
  <div class="sec-text">
    <div class="sec-title">${esc(group.title)}</div>
    <div class="sec-meta">Section ${group.section} &nbsp;·&nbsp; ${range}</div>
  </div>
  <div class="sec-qs">${qs.length} ${qs.length === 1 ? "question" : "questions"}</div>
</div>`
}

/* ------------------------------------------------------------------ */
/* Fixed page chrome                                                   */
/* ------------------------------------------------------------------ */

function holesSvg() {
  const hole = (cy) => `<g><circle cx="29" cy="${cy}" r="13.2" fill="#fffefa" stroke="#cbc3b2" stroke-width="1.8"/><path d="M 21.5 ${cy + 8.5} A 11.5 11.5 0 0 0 38.5 ${cy - 5.5}" fill="none" stroke="#e6dfd0" stroke-width="3.4" stroke-linecap="round"/></g>`
  return `<svg class="edge" viewBox="0 0 ${PAGE_W} ${PAGE_H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="61" y1="0" x2="61" y2="${PAGE_H}" stroke="#ee9a9a" stroke-width="1.6"/>
  <line x1="65.5" y1="0" x2="65.5" y2="${PAGE_H}" stroke="#f3bcbc" stroke-width="0.9"/>
  ${hole(186)}${hole(561)}${hole(936)}
</svg>`
}

function footerSvg() {
  return `<svg width="21" height="21" viewBox="0 0 22 22"><circle cx="11" cy="11" r="7.2" fill="none" stroke="#b97a1c" stroke-width="1.9" stroke-dasharray="3.2 2.2"/><circle cx="11" cy="11" r="2.4" fill="#b97a1c"/><path d="M11 1.4v4M11 16.6v4M1.4 11h4M16.6 11h4" stroke="#b97a1c" stroke-width="1.6" stroke-linecap="round"/></svg>`
}

function runHead() {
  return `<div class="run-head"><span>Class XII Computer Science (083)</span><span class="rh-r">Practical Assignment</span></div>`
}

function footerHtml(pageNo, total) {
  return `<div class="page-footer">
  <span class="ft-text"></span>
  <span class="ft-page">Page ${pageNo} of ${total}</span>
</div>`
}

function sheetHtml({ body, pageNo, total, extraClass = "", withRunHead = true }) {
  return `<section class="sheet ${extraClass}">
<div class="paper"></div>
${holesSvg()}
${withRunHead ? runHead() : ""}
${body}
${footerHtml(pageNo, total)}
</section>`
}

/* ------------------------------------------------------------------ */
/* Cover                                                               */
/* ------------------------------------------------------------------ */

function coverHtml(setData) {
  const ctx = setData.context
  const total = setData.totalQuestions
  return `<div class="page-inner cover-inner"><div class="cover">
  <div class="cover-top">
    <i class="tape cover-tape1"></i>
    <div class="cover-set"><span class="hl-o">SET 01</span></div>
    <div class="cover-kicker">CS Practical Notebook · Part 1</div>
    <i class="tape cover-tape2"></i>
  </div>
  <div class="cover-title">
    <span class="cover-doodle d1">${starSvg(36, "#ffd23f", "#c98a00", -12)}</span>
    <span class="cover-doodle d2">${starSvg(26, "#8ecae6", "#2b5d8a", 14)}</span>
    <span class="cover-doodle d3">${sparkSvg(22, "#e08a2e")}</span>
    <span class="cover-doodle d4">${starSvg(20, "#f8b4c6", "#a14a63", 8)}</span>
    <div class="ct-l1"><span class="mark-y">Computer</span></div>
    <div class="ct-l2"><span class="mark mark-o">Science</span> <span class="ct-083">(083)</span></div>
    <div class="ct-sub">Class XII &nbsp;·&nbsp; Assignment &amp; Solution Reference</div>
    <div class="ct-squiggle"></div>
  </div>
  <div class="cover-cols">
    <div class="idx-card">
      <i class="tape idx-tape-l"></i><i class="tape idx-tape-r"></i>
      <div class="idx-head">Practical File · Index Card</div>
      <div class="idx-grid">
        <div class="idx-k">Database</div><div class="idx-v"><b>${esc(ctx.db)}</b> &nbsp;(${esc(ctx.dbCap)})</div>
        <div class="idx-k">Tables</div><div class="idx-v"><b>${esc(ctx.table)}</b> &nbsp;·&nbsp; <b>${esc(ctx.feeTable)}</b></div>
        <div class="idx-k">Questions</div><div class="idx-v"><b>${total} questions</b> &nbsp;·&nbsp; Sections A–H</div>
        <div class="idx-k">Stack</div><div class="idx-v">Python 3 + MySQL 8.0</div>
        <div class="idx-k">Name</div><div class="idx-v idx-line"></div>
        <div class="idx-k">Roll / Sec</div><div class="idx-v idx-line"></div>
      </div>
      <div class="idx-foot">Keep this notebook in your CS practical file.</div>
    </div>
    <div class="cover-side">
      <div class="sticky sticky-y side-s1"><i class="tape st-tape"></i><b>${total} questions!</b><br>8 sections · every code, output &amp; explanation</div>
      <div class="sticky sticky-b side-s2"><i class="tape st-tape2"></i><b>Name:</b> ______________<br><b>Roll No:</b> ___________</div>
      <div class="side-stamp">CS<br>PRACTICAL<br>✓</div>
    </div>
  </div>
  <div class="cover-foot">
    <div class="cf-note">Blue ruled notebook &nbsp;·&nbsp; Set 01 of 10</div>
    <div class="cf-right">${starSvg(15, "#ffd23f", "#c98a00", 0)} <span>Code · Practice · Repeat</span> ${starSvg(15, "#ffd23f", "#c98a00", 20)}</div>
  </div>
</div></div>`
}

/* ------------------------------------------------------------------ */
/* Contents pages                                                      */
/* ------------------------------------------------------------------ */

function tocPageHtml(setData, part, cut) {
  const list = part === 1 ? setData.questions.slice(0, cut) : setData.questions.slice(cut)
  const firstNo = list[0].number
  const lastNo = list[list.length - 1].number
  let rows = ""
  let lastSection = ""
  for (const q of list) {
    if (q.section !== lastSection) {
      const group = setData.groups.find((g) => g.section === q.section)
      const first = group.questions[0].number
      const last = group.questions[group.questions.length - 1].number
      rows += `<div class="toc-sec"><span class="toc-sec-letter">${group.section}</span><span>Section ${group.section} · ${esc(group.title)}</span><span class="toc-sec-range">Q${first}${last !== first ? `–Q${last}` : ""}</span></div>\n`
      lastSection = q.section
    }
    rows += `<div class="toc-row"><span class="toc-q">Q${q.number}</span><span class="toc-txt">${esc(q.prompt)}</span><span class="toc-tag tag-${q.section}">${q.section}</span></div>\n`
  }
  const extras =
    part === 1
      ? `<div class="toc-legend"><span>How to read this index:</span> <span class="toc-tag tag-A" style="transform:none">A</span> <span>= section letter</span> <span style="color:#b9c6dd">|</span> <span>Q numbers run 1 → 30 in order.</span></div>
  <div class="toc-next"><span>Part 1 ends at Q${lastNo}</span><span class="tn-box">turn over for Q${lastNo + 1}–Q30 →</span></div>`
      : `<div class="tip-row">
  <div class="sticky sticky-p"><i class="tape tp-tape"></i><b>How to use this set</b><br>1. Read the question &amp; try it yourself.<br>2. Compare with the code and output window.<br>3. Write the explanation in your own words.</div>
  <div class="sticky sticky-g"><i class="tape tp-tape"></i><b>Tip!</b><br>Keep a pencil handy: tick each question in your index after you practise it. Use the ruled space for rough work.</div>
  <span class="toc-doodle">${starSvg(26, "#ffd23f", "#c98a00", 10)}</span>
</div>`
  return `<div class="page-inner"><div class="toc-wrap">
  <div class="toc-top">
    <div class="toc-title"><span class="tt-mark">Contents</span> <span class="toc-sub">· my index</span></div>
    <div class="sticky toc-part sticky-y"><i class="tape"></i><b>Part ${part} / 2</b> &nbsp;·&nbsp; Q${firstNo}–Q${lastNo}</div>
  </div>
  <div class="toc-rule"></div>
  ${rows}
  ${extras}
</div></div>`
}

/* ------------------------------------------------------------------ */
/* Filler (rough work box + sticky tip) for pages with spare room       */
/* ------------------------------------------------------------------ */

const STUDY_TIPS = [
  "Dry run every loop on paper before you type it into the computer.",
  "Always close a file with f.close() when you finish reading or writing.",
  "In SQL, text values and dates go inside single quotes.",
  "commit() saves your changes to the table permanently.",
  "Read the output window line by line — it is the proof of your program.",
  "Check index positions: Python lists start counting from 0.",
  "Test edge cases too: an empty list, zero, or a single item.",
  "Join two tables on a common column to fetch matching rows.",
  "Use descriptive variable names so the logic reads like a sentence.",
]

function fillerHtml(height, index) {
  const tip = STUDY_TIPS[index % STUDY_TIPS.length]
  const noteClass = index % 2 ? "sticky-y" : "sticky-b"
  return `<div class="page-fill" style="height:${height}px">
  <div class="rough-box">
    <div class="rough-head"><span class="rh-mark">Rough work / Notes</span><span class="rough-sub">trace the code by hand here</span></div>
    <div class="rough-lines"></div>
    <span class="rough-doodle"><svg width="54" height="40" viewBox="0 0 54 40"><path d="M4 32 C 14 22, 24 31, 34 15" fill="none" stroke="#8fa2c4" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="4 3"/><path d="M33 11 l11 3 l-7 8 z" fill="#9bafd1"/><path d="M44 27 l1.6 4.2 l4.2 1.6 l-4.2 1.6 l-1.6 4.2 l-1.6 -4.2 l-4.2 -1.6 l4.2 -1.6 z" fill="#ffd23f" stroke="#c98a00" stroke-width="0.8"/></svg></span>
  </div>
  <div class="sticky ${noteClass} fill-note"><i class="tape fn-tape"></i><b>Tip:</b> ${esc(tip)}</div>
</div>`
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

function buildSolutionPages(setData, heights) {
  const pages = []
  let cur = null
  const used = (items) => items.reduce((sum, item) => sum + heights[item.id], 0) + GAP * Math.max(0, items.length - 1)
  const fits = (items, addH) => used(items) + (items.length ? GAP : 0) + addH + SAFE <= AVAIL_H
  const start = () => {
    cur = { items: [] }
    pages.push(cur)
  }
  for (const group of setData.groups) {
    const sec = { id: `sec${group.section}`, html: secHtml(group) }
    const cards = group.questions.map((q) => ({ id: `q${q.number}`, html: cardHtml(q) }))
    const firstCard = cards[0]
    if (!cur || !fits(cur.items, heights[sec.id] + GAP + heights[firstCard.id])) start()
    cur.items.push(sec, firstCard)
    for (const card of cards.slice(1)) {
      if (fits(cur.items, heights[card.id])) cur.items.push(card)
      else {
        start()
        cur.items.push(card)
      }
    }
  }
  return pages
}

function fallbackHeights(setData) {
  const heights = {}
  for (const group of setData.groups) {
    heights[`sec${group.section}`] = 46
    for (const q of group.questions) {
      const codeLines = q.code.split("\n").length
      const outLines = q.output.split("\n").length
      heights[`q${q.number}`] =
        118 +
        codeLines * 12.6 +
        outLines * 12.6 +
        (q.fileSample ? 42 : 0) +
        Math.ceil(q.prompt.length / 66) * 16.2
    }
  }
  return heights
}

export function render(setData) {
  const totalQuestions = setData.totalQuestions

  // 1. Measure every solution block in real Chrome so pages never clip or overflow.
  const allBlocks = []
  for (const group of setData.groups) {
    allBlocks.push(secHtml(group))
    for (const q of group.questions) allBlocks.push(cardHtml(q))
  }
  const measureHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${css}
html, body { background: #fff !important; }
body { margin: 0 !important; }
.sheet { width: ${INNER_W}px !important; height: auto !important; min-height: 0 !important; overflow: visible !important; background: #fff !important; }
.page-inner { position: static !important; left: auto !important; top: auto !important; width: ${INNER_W}px !important; height: auto !important; }
.flow { display: block !important; }
</style></head><body><div class="sheet"><div class="page-inner"><div class="flow">
${allBlocks.join("\n")}
</div></div></div><pre id="__MEASURE__"></pre>
<script>
var out = {};
var nodes = document.querySelectorAll('[data-m]');
for (var i = 0; i < nodes.length; i++) {
  var r = nodes[i].getBoundingClientRect();
  out[nodes[i].getAttribute('data-m')] = Math.round(r.height * 100) / 100;
}
document.getElementById('__MEASURE__').textContent = btoa(unescape(encodeURIComponent(JSON.stringify(out))));
</script></body></html>`

  const heights = measureInChrome(measureHtml) || fallbackHeights(setData)

  // 2. Paginate solutions (no cover page, no contents pages, no filler).
  const solutionPages = buildSolutionPages(setData, heights)
  const totalPages = solutionPages.length

  if (process.env.PDF_DEBUG) {
    const rows = solutionPages
      .map((page, i) => {
        const used = page.items.reduce((sum, item) => sum + heights[item.id], 0) + GAP * Math.max(0, page.items.length - 1)
        return `p${i + 1}: ${page.items.map((it) => `${it.id}=${heights[it.id]}`).join(" ")} | used=${used.toFixed(1)} free=${(AVAIL_H - used).toFixed(1)}`
      })
      .join("\n")
    console.error(`[set01] solution pages=${solutionPages.length}\n${rows}`)
  }

  // 3. Assemble sheets.
  const sheets = solutionPages.map((page, index) => {
    const body = `<div class="page-inner"><div class="flow">${page.items.map((item) => item.html).join("\n")}</div></div>`
    return sheetHtml({ body, pageNo: index + 1, total: totalPages })
  })

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Class XII Computer Science (083) · Practical Assignment</title>
<style>${css}</style>
</head>
<body>
${sheets.join("\n")}
</body>
</html>`
}
