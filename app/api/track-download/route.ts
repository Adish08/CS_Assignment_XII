import { type NextRequest, NextResponse } from "next/server"
import { getMappingForStudent, normalizeSection, parseRollNumber } from "@/lib/assignments"
import { recordDownload } from "@/lib/download-stats"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const section = normalizeSection(body?.section)
    const rollNumber = parseRollNumber(body?.rollNumber)

    if (!section) {
      return NextResponse.json({ error: "Invalid section. Expected A-G." }, { status: 400 })
    }
    if (!rollNumber) {
      return NextResponse.json({ error: "Invalid roll number. Expected 01-80." }, { status: 400 })
    }

    const stat = recordDownload(section, rollNumber)
    const mapping = getMappingForStudent(section, rollNumber)

    return NextResponse.json({
      success: true,
      section: stat.section,
      rollNumber: stat.rollNumber,
      rollLabel: mapping.rollLabel,
      mappingCode: mapping.mappingCode,
      file: stat.file,
      totalDownloads: stat.count,
    })
  } catch {
    return NextResponse.json({ error: "Failed to track download" }, { status: 500 })
  }
}
