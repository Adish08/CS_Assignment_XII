import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { buildSetContent } from "./content.mjs"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, "..", "..")
const outputDir = path.join(projectRoot, "assignments")
const htmlDir = path.join(__dirname, "html")

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean)

const chromePath = chromeCandidates.find((candidate) => existsSync(candidate))
if (!chromePath) {
  console.error("Chrome or Edge was not found. Set CHROME_PATH and try again.")
  process.exit(1)
}

const args = process.argv.slice(2)
const requested = args.length
  ? args.map((value) => Number.parseInt(value, 10)).filter((value) => value >= 1 && value <= 10)
  : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

mkdirSync(outputDir, { recursive: true })
mkdirSync(htmlDir, { recursive: true })

for (const setId of requested) {
  const themePath = path.join(__dirname, "themes", `set-${String(setId).padStart(2, "0")}.mjs`)
  if (!existsSync(themePath)) {
    console.error(`Set ${setId}: missing theme file ${themePath}`)
    process.exitCode = 1
    continue
  }

  const { render, theme } = await import(pathToFileURL(themePath).href)
  if (typeof render !== "function") {
    console.error(`Set ${setId}: theme must export a render(setData) function`)
    process.exitCode = 1
    continue
  }

  const setData = buildSetContent(setId)
  setData.theme = theme || { name: `Style ${setId}` }
  const html = render(setData)
  const htmlPath = path.join(htmlDir, `set-${String(setId).padStart(2, "0")}.html`)
  const pdfPath = path.join(outputDir, `CS_Assignment_Set${String(setId).padStart(2, "0")}.pdf`)
  writeFileSync(htmlPath, html, "utf8")

  const result = spawnSync(
    chromePath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--allow-file-access-from-files",
      "--no-pdf-header-footer",
      `--print-to-pdf=${pdfPath}`,
      "--virtual-time-budget=4000",
      pathToFileURL(htmlPath).href,
    ],
    { encoding: "utf8" },
  )

  if (result.status !== 0 || !existsSync(pdfPath)) {
    console.error(`Set ${setId}: PDF generation failed`)
    console.error(result.stderr || result.stdout)
    process.exitCode = 1
    continue
  }
  console.log(`Set ${String(setId).padStart(2, "0")} -> ${path.relative(projectRoot, pdfPath)} (${theme?.name || "theme"})`)
}
