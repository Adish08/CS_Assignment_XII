import { type NextRequest, NextResponse } from "next/server"
import {
  ASSIGNMENT_SETS,
  getAllMappings,
  getMappingForStudent,
  normalizeSection,
  parseRollNumber,
  SECTIONS,
  TOTAL_ROLLS,
} from "@/lib/assignments"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const sectionParam = request.nextUrl.searchParams.get("section")
  const rollParam = request.nextUrl.searchParams.get("roll")

  if (sectionParam !== null || rollParam !== null) {
    const section = normalizeSection(sectionParam)
    const rollNumber = parseRollNumber(rollParam)
    if (!section || !rollNumber) {
      return NextResponse.json(
        { error: "Provide a valid section (A-G) and roll number (01-80)." },
        { status: 400 },
      )
    }
    return NextResponse.json(getMappingForStudent(section, rollNumber), {
      headers: { "Cache-Control": "no-store" },
    })
  }

  return NextResponse.json(
    {
      sections: SECTIONS,
      totalRolls: TOTAL_ROLLS,
      sets: ASSIGNMENT_SETS,
      mappings: getAllMappings(),
    },
    { headers: { "Cache-Control": "no-store" } },
  )
}
