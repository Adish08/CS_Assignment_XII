import { NextResponse } from "next/server"
import { getAllDownloadStats } from "@/lib/download-stats"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    return NextResponse.json(getAllDownloadStats(), {
      headers: { "Cache-Control": "no-store" },
    })
  } catch {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
