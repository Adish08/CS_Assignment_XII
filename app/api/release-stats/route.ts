import { NextResponse } from "next/server"
import { ASSIGNMENT_SETS } from "@/lib/assignments"

const GITHUB_RELEASE_API = "https://api.github.com/repos/Adish08/CS_Assignment_XII/releases/tags/v2026"

interface GitHubAsset {
  name?: string
  download_count?: number
}

export async function GET() {
  try {
    const response = await fetch(GITHUB_RELEASE_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "cs-assignment-xii-portal",
      },
      next: { revalidate: 60 },
    })

    if (!response.ok) {
      return NextResponse.json({ error: "Failed to fetch GitHub release stats" }, { status: 502 })
    }

    const data = (await response.json()) as { tag_name?: string; assets?: GitHubAsset[] }
    const countsByFile = new Map(
      (data.assets ?? [])
        .filter((asset): asset is { name: string; download_count?: number } => typeof asset.name === "string")
        .map((asset) => [asset.name, typeof asset.download_count === "number" ? asset.download_count : 0]),
    )

    const assets = ASSIGNMENT_SETS.map((set) => ({
      id: set.id,
      label: set.label,
      style: set.style,
      file: set.file,
      downloadCount: countsByFile.get(set.file) ?? 0,
    }))

    const totalDownloads = assets.reduce((sum, asset) => sum + asset.downloadCount, 0)

    return NextResponse.json(
      {
        tag: data.tag_name ?? "v2026",
        totalDownloads,
        assets,
        fetchedAt: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" } },
    )
  } catch {
    return NextResponse.json({ error: "Failed to fetch GitHub release stats" }, { status: 502 })
  }
}
