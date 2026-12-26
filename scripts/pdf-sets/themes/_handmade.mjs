import { esc } from "../utils.mjs"

export const FLOW_H = 1008
export const GAP = 11
export const HEAD_H = 32

export const wrapLines = (text, max) =>
  String(text)
    .split("\n")
    .reduce((n, line) => n + Math.max(1, Math.ceil((line.length || 1) / max)), 0)

// Shared size estimate calibrated to 11.2px body / 10.8px code / 10.8px output.
// Concept and Explanation/Notes blocks are omitted for clean student submissions.
export function estimateCard(q) {
  const promptLines = wrapLines(q.prompt, 86)
  const codeLines = wrapLines(q.code, 96)
  const outLines = wrapLines(q.output, 96)
  const fileLines = q.fileSample ? wrapLines(q.fileSample.text, 98) : 0
  const menu = q.outputKind === "mysql" ? 0 : 17
  return (
    112 -
    (17 - menu) +
    promptLines * 16.2 +
    codeLines * 14.95 +
    (q.fileSample ? 32 + fileLines * 14.8 : 0) +
    outLines * 15.1
  )
}

export function paginate(groups) {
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

export function chunkGroups(groups, from, to) {
  const out = []
  for (const g of groups) {
    const qs = g.questions.filter((q) => q.number > from && q.number <= to)
    if (qs.length) out.push({ ...g, questions: qs, partial: qs.length < g.questions.length })
  }
  return out
}

/**
 * Shared page skeleton for clean individual student submissions:
 * no cover page, no contents pages, no filler tips/notes.
 */
export function renderTheme(setData, theme, kit) {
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
          return kit.renderSectionHead(b.group, secIdx + i)
        }
        return kit.renderCard(b.q)
      })
      .join("\n")
    return `<section class="sheet solution">
      ${kit.renderTopbar(data, page, total, "solutions")}
      <div class="flow">
        ${body}
      </div>
      ${kit.renderFooter(data, page, total)}
    </section>`
  })

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Class XII Computer Science (083) &mdash; Practical Assignment</title>
<style>${kit.css}</style>
</head>
<body>
${solutionPages.join("\n")}
</body>
</html>`
}
