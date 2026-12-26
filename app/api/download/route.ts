import { readFile } from "node:fs/promises"
import path from "node:path"
import { type NextRequest, NextResponse } from "next/server"
import { getMappingForStudent, normalizeSection, parseRollNumber } from "@/lib/assignments"
import { recordDownload } from "@/lib/download-stats"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const section = normalizeSection(request.nextUrl.searchParams.get("section"))
  const rollNumber = parseRollNumber(request.nextUrl.searchParams.get("roll"))

  if (!section) {
    return NextResponse.json({ error: "Invalid section. Expected A-G." }, { status: 400 })
  }
  if (!rollNumber) {
    return NextResponse.json({ error: "Invalid roll number. Expected 01-80." }, { status: 400 })
  }

  const mapping = getMappingForStudent(section, rollNumber)

  try {
    const filePath = path.join(process.cwd(), "assignments", mapping.assignment.file)
    const file = await readFile(filePath)

    // Student downloads are counted here, in the same request that serves the PDF.
    // The fallback link and admin downloads pass track=0 so retries do not inflate stats.
    if (request.nextUrl.searchParams.get("track") !== "0") {
      recordDownload(section, rollNumber)
    }

    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${mapping.assignment.file}"`,
        "Content-Length": String(file.byteLength),
        "Cache-Control": "private, no-store",
        "X-Assignment-Set": mapping.assignment.label,
        "X-Mapping-Code": mapping.mappingCode,
      },
    })
  } catch {
    return NextResponse.json({ error: "Assignment PDF not found." }, { status: 404 })
  }
}
