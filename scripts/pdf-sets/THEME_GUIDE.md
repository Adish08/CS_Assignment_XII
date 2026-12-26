# PDF Set Theme Guide

Each set has one theme module at `scripts/pdf-sets/themes/set-XX.mjs`.

```js
export const theme = { name: "Short style name" }

export function render(setData) {
  // return a complete HTML document as a string
}
```

## Data shape (`setData`)

- `setData.id`: 1..10
- `setData.label`: `"Set 01"` ... `"Set 10"`
- `setData.totalQuestions`: 30
- `setData.theme`: `{ name }`
- `setData.context`: `{ db, dbCap, table, feeTable, students, ... }`
- `setData.groups`: array in presentation order, each `{ section: "A".."H", title, questions: [...] }`
- `setData.questions`: flat list of all 30 questions in final order
- Question fields:
  - `number` (1..30), `key`, `section`, `sectionTitle`
  - `prompt`, `concept`
  - `language` (`"Python"` or `"SQL"`), `codeLabel` (`"Code (Python):"` or `"SQL Commands:"`), `code`
  - optional `fileSample: { name, text }`
  - `outputKind` (`"idle"` or `"mysql"`), `output`
  - `explanation`

All code/output text is plain text: always escape HTML with `esc()` from `../utils.mjs` before putting it in `<pre>` or headings.

## Build

From the repo root:

```powershell
node scripts/pdf-sets/build.mjs 1
node scripts/pdf-sets/build.mjs 1 2 3
```

Output goes to `assignments/CS_Assignment_Set01.pdf` etc. Intermediate HTML goes to `scripts/pdf-sets/html/` (safe to ignore).

## Preview

```powershell
$cli = "C:\Users\Adish\AppData\Local\Temp\opencode\pdfcheck\node_modules\pdf-parse\bin\cli.mjs"
node $cli screenshot assignments\CS_Assignment_Set01.pdf --pages 1-3 --output "C:\Users\Adish\AppData\Local\Temp\opencode\preview\set01" --scale 1.1
```

Then read the PNG files to inspect layout.

## Non-negotiables

- A4, print-friendly, `print-color-adjust: exact` so paper/notebook/dark backgrounds print.
- Keep all text readable on screen and in print. Do not let code/output lines clip; use `white-space: pre-wrap; overflow-wrap: anywhere` where needed.
- No external network requests, remote fonts, or remote images. Use local Windows fonts (`Comic Sans MS`, `Segoe Print`, `Ink Free`, `Courier New`, `Consolas`, `Lucida Console`, `Tahoma`, `Times New Roman`, `Georgia`, `Trebuchet MS`, `Verdana`, `Arial`, `Calibri`, etc.).
- The cover must show: set label, "Class XII Computer Science (083)", "Assignment & Solution Reference", database/table info, total 30 questions, and the spiral-binding reminder.
- Contents must list all 30 questions in `setData.questions` order with Q numbers, prompt, and section letter.
- Solution pages must render every group and every question: prompt, concept, code label, code, optional fileSample, output, explanation.
- Style outputs according to `outputKind`: `idle` looks like a Python IDLE Shell / Command Prompt output; `mysql` looks like the MySQL Command Line Client. Make them recognisably native Windows-style windows (title bar, menus/buttons as appropriate for the theme) while fitting the handmade aesthetic.
- Add page-break rules so headings stay with content and question cards do not split in half. Avoid huge blank areas at the bottom of pages.
- Every set must feel hand-made and a little imperfect — not a clean corporate template. Use the assigned style direction, playful details, slightly uneven cards, tape, doodles, marker highlights, ruled/graph paper, etc. Do not use generic blue-gradient SaaS/corporate cards.
- Do not edit shared files (`content.mjs`, `contexts.mjs`, `questions-*.mjs`, `build.mjs`, `utils.mjs`) or other sets' theme files. Report any content bug you notice instead.
