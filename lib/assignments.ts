export const SECTIONS = ["A", "B", "C", "D", "E", "F", "G"] as const
export type Section = (typeof SECTIONS)[number]

export const MIN_ROLL = 1
export const MAX_ROLL = 80
export const TOTAL_ROLLS = MAX_ROLL - MIN_ROLL + 1

export interface AssignmentSet {
  id: number
  label: string
  style: string
  file: string
}

export const ASSIGNMENT_SETS: readonly AssignmentSet[] = [
  { id: 1, label: "Set 01", style: "Blue Ruled Notebook", file: "CS_Assignment_Set01.pdf" },
  { id: 2, label: "Set 02", style: "MS Word 2003 Beginner", file: "CS_Assignment_Set02.pdf" },
  { id: 3, label: "Set 03", style: "Graph Paper Pencil Doodles", file: "CS_Assignment_Set03.pdf" },
  { id: 4, label: "Set 04", style: "Windows XP Notepad + CMD", file: "CS_Assignment_Set04.pdf" },
  { id: 5, label: "Set 05", style: "Comic Sans Scrapbook", file: "CS_Assignment_Set05.pdf" },
  { id: 6, label: "Set 06", style: "Original Set A", file: "CS_Assignment_Set06.pdf" },
  { id: 7, label: "Set 07", style: "Sticky Notes & Index Cards", file: "CS_Assignment_Set07.pdf" },
  { id: 8, label: "Set 08", style: "Original Set B", file: "CS_Assignment_Set08.pdf" },
  { id: 9, label: "Set 09", style: "Windows 98 Retro Lab", file: "CS_Assignment_Set09.pdf" },
  { id: 10, label: "Set 10", style: "Pastel Marker Zine", file: "CS_Assignment_Set10.pdf" },
  { id: 11, label: "Set 11", style: "Original Set C", file: "CS_Assignment_Set11.pdf" },
] as const

export interface StudentMapping {
  section: Section
  rollNumber: number
  rollLabel: string
  mappingCode: string
  assignment: AssignmentSet
}

const ASSIGNMENT_SEED = 20261226

function mulberry32(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildSectionMap(sectionIndex: number): number[] {
  // Each section gets a balanced share of all 11 sets (7 or 8 rolls per set out of 80).
  const assignments = Array.from({ length: TOTAL_ROLLS }, (_, i) => i % ASSIGNMENT_SETS.length)
  const rand = mulberry32(ASSIGNMENT_SEED ^ Math.imul(sectionIndex + 1, 0x9e3779b1))
  for (let i = assignments.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = assignments[i]
    assignments[i] = assignments[j]
    assignments[j] = tmp
  }
  return assignments
}

// Deterministic, balanced random table keyed by section -> roll index (0..79).
// The same inputs always produce the same set in the browser, API and admin panel.
const ASSIGNMENT_MAP: Record<Section, number[]> = SECTIONS.reduce(
  (acc, section, idx) => {
    acc[section] = buildSectionMap(idx)
    return acc
  },
  {} as Record<Section, number[]>,
)

export function isValidSection(value: unknown): value is Section {
  return typeof value === "string" && (SECTIONS as readonly string[]).includes(value)
}

export function isValidRollNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= MIN_ROLL && value <= MAX_ROLL
}

export function formatRollNumber(rollNumber: number): string {
  return String(rollNumber).padStart(2, "0")
}

export function parseRollNumber(value: unknown): number | null {
  if (typeof value === "number") {
    return isValidRollNumber(value) ? value : null
  }
  if (typeof value === "string" && /^\d{1,2}$/.test(value.trim())) {
    const parsed = Number.parseInt(value, 10)
    return isValidRollNumber(parsed) ? parsed : null
  }
  return null
}

export function normalizeSection(value: unknown): Section | null {
  if (typeof value !== "string") return null
  const upper = value.trim().toUpperCase()
  return isValidSection(upper) ? upper : null
}

export function getAssignmentForStudent(section: Section, rollNumber: number): AssignmentSet {
  const setIndex = ASSIGNMENT_MAP[section][rollNumber - MIN_ROLL]
  return ASSIGNMENT_SETS[setIndex]
}

export function getMappingForStudent(section: Section, rollNumber: number): StudentMapping {
  if (!isValidSection(section)) {
    throw new RangeError(`Invalid section: ${String(section)}`)
  }
  if (!isValidRollNumber(rollNumber)) {
    throw new RangeError(`Invalid roll number: ${String(rollNumber)}`)
  }
  const assignment = getAssignmentForStudent(section, rollNumber)
  const rollLabel = formatRollNumber(rollNumber)
  return {
    section,
    rollNumber,
    rollLabel,
    mappingCode: `${section}-${rollLabel}-S${String(assignment.id).padStart(2, "0")}`,
    assignment,
  }
}

export function getAllMappings(): StudentMapping[] {
  return SECTIONS.flatMap((section) =>
    Array.from({ length: TOTAL_ROLLS }, (_, index) => getMappingForStudent(section, index + MIN_ROLL)),
  )
}

export const RELEASE_BASE_URL = "https://github.com/Adish08/CS_Assignment_XII/releases/download/v2026"

export function getAssetUrl(file: string): string {
  return `${RELEASE_BASE_URL}/${encodeURIComponent(file)}`
}

export function getDownloadUrl(section: Section, rollNumber: number, options: { track?: boolean } = {}): string {
  const params = new URLSearchParams({
    section,
    roll: formatRollNumber(rollNumber),
  })
  if (options.track === false) params.set("track", "0")
  return `/api/download?${params.toString()}`
}
