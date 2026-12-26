import { getMappingForStudent, SECTIONS, type Section } from "@/lib/assignments"

export interface DownloadStat {
  section: Section
  rollNumber: number
  mappingCode: string
  count: number
  file: string
}

const globalForStats = globalThis as typeof globalThis & {
  __csAssignmentDownloadStats?: Map<string, DownloadStat>
}

const statsStore = globalForStats.__csAssignmentDownloadStats ?? new Map<string, DownloadStat>()
globalForStats.__csAssignmentDownloadStats = statsStore

export function recordDownload(section: Section, rollNumber: number): DownloadStat {
  const key = `${section}-${rollNumber}`
  const existing = statsStore.get(key)
  if (existing) {
    existing.count += 1
    return existing
  }

  const mapping = getMappingForStudent(section, rollNumber)
  const entry: DownloadStat = {
    section,
    rollNumber,
    mappingCode: mapping.mappingCode,
    count: 1,
    file: mapping.assignment.file,
  }
  statsStore.set(key, entry)
  return entry
}

export function getAllDownloadStats(): DownloadStat[] {
  const sectionOrder = new Map(SECTIONS.map((section, index) => [section, index]))
  return Array.from(statsStore.values()).sort((a, b) => {
    const sectionDiff = (sectionOrder.get(a.section) ?? 0) - (sectionOrder.get(b.section) ?? 0)
    return sectionDiff !== 0 ? sectionDiff : a.rollNumber - b.rollNumber
  })
}
