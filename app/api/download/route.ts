import { type NextRequest, NextResponse } from "next/server"
import { getAssetUrl, getMappingForStudent, normalizeSection, parseRollNumber } from "@/lib/assignments"
import { recordDownload } from "@/lib/download-stats"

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

  // Student downloads are counted here, then redirected directly to the GitHub Release asset
  // (served with Content-Disposition: attachment so pop-up blockers do not trigger and Vercel serves 0 PDF bytes).
  // The fallback link and admin downloads pass track=0 so retries do not inflate stats.
  if (request.nextUrl.searchParams.get("track") !== "0") {
    recordDownload(section, rollNumber)
  }

  return NextResponse.redirect(getAssetUrl(mapping.assignment.file), {
    status: 302,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Assignment-Set": mapping.assignment.label,
      "X-Mapping-Code": mapping.mappingCode,
    },
  })
}
