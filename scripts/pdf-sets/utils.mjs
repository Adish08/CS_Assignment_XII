// Small helpers shared by the content and theme files.

export function dedent(strings, ...values) {
  const raw = String.raw({ raw: strings }, ...values)
  const lines = raw.replace(/^\r?\n/, "").replace(/\s+$/, "").split(/\r?\n/)
  const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length)
  const indent = indents.length ? Math.min(...indents) : 0
  return lines.map((line) => line.slice(indent)).join("\n")
}

export function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

export const pyList = (items) => "[" + items.join(", ") + "]"
export const quote = (text) => "'" + text + "'"
export const markText = (value) => Number(value).toFixed(1)
export const meanText = (value) => (Number.isInteger(value) ? value.toFixed(1) : String(value))

export function pyDictFromList(items) {
  const map = new Map()
  for (const item of items) map.set(item, (map.get(item) || 0) + 1)
  const body = Array.from(map.entries())
    .map(([key, count]) => `${typeof key === "string" ? quote(key) : key}: ${count}`)
    .join(", ")
  return `{${body}}`
}

export function pyDictFromObject(object) {
  return (
    "{" +
    Object.entries(object)
      .map(([key, value]) => `${quote(key)}: ${typeof value === "string" ? quote(value) : value}`)
      .join(", ") +
    "}"
  )
}

export function mysqlTable(headers, rows) {
  const widths = headers.map((header, i) =>
    Math.max(String(header).length, ...rows.map((row) => String(row[i]).length)),
  )
  const border = "+" + widths.map((width) => "-".repeat(width + 2)).join("+") + "+"
  const formatRow = (row) => "| " + row.map((cell, i) => String(cell).padEnd(widths[i])).join(" | ") + " |"
  return [border, formatRow(headers), border, ...rows.map(formatRow), border].join("\n")
}

export function fibSeries(n) {
  const series = []
  let a = 0
  let b = 1
  for (let i = 0; i < n; i++) {
    series.push(a)
    const c = a + b
    a = b
    b = c
  }
  return series.join(" ")
}

export function factorial(n) {
  let result = 1
  for (let i = 2; i <= n; i++) result *= i
  return result
}

export function countMatches(text, target) {
  return text
    .split(/\s+/)
    .filter((word) => word.toLowerCase().replace(/[^a-z0-9]/g, "") === target.toLowerCase()).length
}

export function countVowelsConsonants(text) {
  let vowels = 0
  let consonants = 0
  for (const ch of text) {
    if (/[a-zA-Z]/.test(ch)) {
      if ("aeiouAEIOU".includes(ch)) vowels++
      else consonants++
    }
  }
  return { vowels, consonants }
}
