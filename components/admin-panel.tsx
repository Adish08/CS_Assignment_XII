"use client"

import { useEffect, useMemo, useState } from "react"
import { Download, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import {
  ASSIGNMENT_SETS,
  formatRollNumber,
  getDownloadUrl,
  getMappingForStudent,
  SECTIONS,
  TOTAL_ROLLS,
  type Section,
} from "@/lib/assignments"

interface DownloadStat {
  section: Section
  rollNumber: number
  mappingCode: string
  count: number
  file: string
}

interface ReleaseAssetStat {
  id: number
  label: string
  style: string
  file: string
  downloadCount: number
}

interface ReleaseStats {
  tag: string
  totalDownloads: number
  assets: ReleaseAssetStat[]
  fetchedAt: string
}

function triggerDirectDownload(url: string, filename: string) {
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.rel = "noopener"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export default function AdminPanel() {
  const [stats, setStats] = useState<DownloadStat[]>([])
  const [releaseStats, setReleaseStats] = useState<ReleaseStats | null>(null)
  const [releaseError, setReleaseError] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState("")
  const [selectedSection, setSelectedSection] = useState<Section>("A")
  const [selectedRoll, setSelectedRoll] = useState<string>("01")
  const [filterSection, setFilterSection] = useState<"ALL" | Section>("A")
  const [mappingSection, setMappingSection] = useState<Section>("A")
  const [rollQuery, setRollQuery] = useState("")

  const fetchStats = async () => {
    try {
      const [localRes, releaseRes] = await Promise.allSettled([
        fetch("/api/download-stats", { cache: "no-store" }),
        fetch("/api/release-stats", { cache: "no-store" }),
      ])

      if (localRes.status === "fulfilled" && localRes.value.ok) {
        const data = await localRes.value.json()
        if (Array.isArray(data)) {
          setStats(data)
          setLoadError("")
        }
      } else {
        setLoadError("Could not load in-memory section stats. Retrying automatically...")
      }

      if (releaseRes.status === "fulfilled" && releaseRes.value.ok) {
        const data = (await releaseRes.value.json()) as ReleaseStats
        if (data && Array.isArray(data.assets)) {
          setReleaseStats(data)
          setReleaseError("")
        }
      } else {
        setReleaseError("Could not load GitHub Release download counts.")
      }
    } catch (error) {
      console.error("Failed to fetch download stats:", error)
      setLoadError("Could not load download statistics. Retrying automatically...")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void fetchStats()
    const interval = setInterval(() => {
      void fetchStats()
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const statsByKey = useMemo(
    () => new Map(stats.map((stat) => [`${stat.section}-${stat.rollNumber}`, stat])),
    [stats],
  )

  const selectedRollNumber = Number.parseInt(selectedRoll, 10)
  const selectedMapping = getMappingForStudent(selectedSection, selectedRollNumber)

  const handleAdminDownload = () => {
    triggerDirectDownload(
      getDownloadUrl(selectedSection, selectedRollNumber, { track: false }),
      selectedMapping.assignment.file,
    )
  }

  const filteredStats =
    filterSection === "ALL" ? stats : stats.filter((stat) => stat.section === filterSection)

  const chartData = Array.from({ length: TOTAL_ROLLS }, (_, i) => {
    const rollNum = i + 1
    const count =
      filterSection === "ALL"
        ? SECTIONS.reduce((sum, section) => sum + (statsByKey.get(`${section}-${rollNum}`)?.count || 0), 0)
        : statsByKey.get(`${filterSection}-${rollNum}`)?.count || 0
    return {
      rollNumber: formatRollNumber(rollNum),
      count,
    }
  })

  const totalDownloads = filteredStats.reduce((sum, stat) => sum + stat.count, 0)
  const setDistribution = ASSIGNMENT_SETS.map((set) => ({
    ...set,
    count: filteredStats.filter((s) => s.file === set.file).reduce((sum, s) => sum + s.count, 0),
  }))

  const mappingRows = Array.from({ length: TOTAL_ROLLS }, (_, i) => {
    const rollNum = i + 1
    const mapping = getMappingForStudent(mappingSection, rollNum)
    const count = statsByKey.get(`${mappingSection}-${rollNum}`)?.count || 0
    return { ...mapping, count }
  }).filter((row) => {
    const query = rollQuery.trim()
    if (!query) return true
    return row.rollLabel.includes(query) || row.mappingCode.toLowerCase().includes(query.toLowerCase())
  })

  const handleExportCsv = () => {
    const rows = [
      ["MappingCode", "Section", "RollNumber", "Set", "Style", "File", "Downloads"],
      ...mappingRows.map((row) => [
        row.mappingCode,
        row.section,
        row.rollLabel,
        row.assignment.label,
        row.assignment.style,
        row.assignment.file,
        String(row.count),
      ]),
    ]
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\r\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `CS_Assignment_Mapping_Section-${mappingSection}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Panel</h1>
            <p className="text-muted-foreground">
              Download statistics, mapping verification, and unrestricted file access
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="rounded-full border border-border/50 px-3 py-1">Sections A-G</span>
            <span className="rounded-full border border-border/50 px-3 py-1">Rolls 01-80</span>
            <span className="rounded-full border border-border/50 px-3 py-1">{ASSIGNMENT_SETS.length} sets</span>
          </div>
        </div>

        <Card className="p-6 sm:p-8 border border-border/50 shadow-lg mb-8">
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Unrestricted Download</h2>
              <p className="text-muted-foreground">
                Pick any section and roll number. The mapping code below matches the student portal and mapping API.
              </p>
            </div>

            <div className="flex gap-3 flex-col sm:flex-row sm:items-end">
              <label className="block w-full sm:w-40">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 block">
                  Section
                </span>
                <Select value={selectedSection} onValueChange={(value) => setSelectedSection(value as Section)}>
                  <SelectTrigger className="w-full h-10 text-base border border-border/50">
                    <SelectValue placeholder="Section" />
                  </SelectTrigger>
                  <SelectContent>
                    {SECTIONS.map((section) => (
                      <SelectItem key={section} value={section}>
                        Section {section}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>

              <label className="block w-full sm:w-44">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 block">
                  Roll Number
                </span>
                <Select value={selectedRoll} onValueChange={setSelectedRoll}>
                  <SelectTrigger className="w-full h-10 text-base border border-border/50">
                    <SelectValue placeholder="Roll number" />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {Array.from({ length: TOTAL_ROLLS }, (_, i) => {
                      const rollNum = formatRollNumber(i + 1)
                      return (
                        <SelectItem key={rollNum} value={rollNum}>
                          Roll {rollNum}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </label>

              <Button
                onClick={handleAdminDownload}
                className="h-10 bg-black hover:bg-black/90 text-white sm:w-auto w-full"
              >
                <Download className="mr-2 h-4 w-4" />
                Download {selectedMapping.assignment.label}
              </Button>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-border/50 bg-foreground/5 px-4 py-3 text-sm">
              <span className="text-foreground">
                Section <strong>{selectedSection}</strong>, Roll <strong>{selectedMapping.rollLabel}</strong> →{" "}
                <strong>{selectedMapping.assignment.label}</strong> ({selectedMapping.assignment.style})
              </span>
              <span className="font-mono text-xs font-semibold rounded bg-background border border-border/50 px-2.5 py-1 w-fit">
                {selectedMapping.mappingCode}
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-6 sm:p-8 border border-border/50 shadow-lg mb-8">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Persistent PDF Downloads (GitHub Release {releaseStats?.tag ?? "v2026"})
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Live per-PDF totals tracked by GitHub Releases (survives Vercel restarts).
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-medium">All PDFs</p>
                  <p className="text-2xl font-bold text-foreground">{releaseStats?.totalDownloads ?? "—"}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => void fetchStats()}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </Button>
              </div>
            </div>

            {releaseError && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                {releaseError}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {(releaseStats?.assets ?? ASSIGNMENT_SETS.map((s) => ({ ...s, downloadCount: 0 }))).map((asset) => (
                <div key={asset.id} className="bg-background border border-border/50 rounded-lg p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">{asset.label}</p>
                    <p className="text-xl font-bold text-foreground">
                      {releaseStats ? asset.downloadCount : "—"}
                    </p>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1" title={asset.file}>
                    {asset.file}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Statistics {filterSection === "ALL" ? "(All Sections)" : `(Section ${filterSection})`}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              In-memory section/roll counts (reset on serverless cold starts).
            </p>
          </div>
          <Select value={filterSection} onValueChange={(value) => setFilterSection(value as "ALL" | Section)}>
            <SelectTrigger className="w-full sm:w-48 h-10 border border-border/50">
              <SelectValue placeholder="Filter section" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Sections (A-G)</SelectItem>
              {SECTIONS.map((section) => (
                <SelectItem key={section} value={section}>
                  Section {section}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">Loading statistics...</p>
          </Card>
        ) : (
          <div className="space-y-8">
            {loadError && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                {loadError}
              </div>
            )}

            <div className="space-y-4">
              <div className="bg-card border border-border/50 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Total Downloads</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{totalDownloads}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => void fetchStats()}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {setDistribution.map((entry) => (
                  <div key={entry.id} className="bg-card border border-border/50 rounded-lg p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">{entry.label}</p>
                      <p className="text-2xl font-bold text-foreground">{entry.count}</p>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1" title={entry.style}>
                      {entry.style}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Card className="p-6 sm:p-8 border border-border/50 shadow-lg">
              <h3 className="font-bold text-foreground mb-4 text-lg">
                Downloads by Roll Number {filterSection === "ALL" ? "(Combined A-G)" : `(Section ${filterSection})`}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis
                    dataKey="rollNumber"
                    tick={{ fontSize: 11 }}
                    interval={4}
                    stroke="var(--color-muted-foreground)"
                  />
                  <YAxis allowDecimals={false} stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "var(--color-foreground)" }}
                    labelFormatter={(label) => `Roll ${label}`}
                  />
                  <Bar dataKey="count" fill="var(--color-foreground)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6 sm:p-8 border border-border/50 shadow-lg">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-4">
                <div>
                  <h3 className="font-bold text-foreground mb-1 text-lg">
                    Mapping & Statistics (Section {mappingSection})
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Same deterministic mapping used by the student portal and <code>/api/mapping</code>. Each set
                    appears exactly 8 times in every section.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Select value={mappingSection} onValueChange={(value) => setMappingSection(value as Section)}>
                    <SelectTrigger className="w-full sm:w-36 h-10 border border-border/50">
                      <SelectValue placeholder="Section" />
                    </SelectTrigger>
                    <SelectContent>
                      {SECTIONS.map((section) => (
                        <SelectItem key={section} value={section}>
                          Section {section}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <input
                    value={rollQuery}
                    onChange={(event) => setRollQuery(event.target.value)}
                    placeholder="Search roll or code"
                    aria-label="Search mapping by roll number or code"
                    className="h-10 w-full sm:w-48 rounded-md border border-border/50 bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  />
                  <Button variant="outline" onClick={handleExportCsv} className="h-10">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Mapping Code</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Roll Number</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Assigned Set</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Style</th>
                      <th className="text-right py-3 px-4 font-semibold text-foreground">Downloads</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mappingRows.map((row) => (
                      <tr
                        key={row.mappingCode}
                        className="border-b border-border/30 hover:bg-card/50 transition-colors"
                      >
                        <td className="py-2.5 px-4 font-mono text-xs text-foreground">{row.mappingCode}</td>
                        <td className="py-2.5 px-4 text-foreground font-medium">{row.rollLabel}</td>
                        <td className="py-2.5 px-4 text-muted-foreground">
                          {row.assignment.label} — {row.assignment.file}
                        </td>
                        <td className="py-2.5 px-4 text-muted-foreground">{row.assignment.style}</td>
                        <td className="py-2.5 px-4 text-right">
                          <span className="inline-flex items-center justify-center min-w-8 h-8 px-2 rounded-full bg-foreground/10 text-foreground font-semibold">
                            {row.count}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {mappingRows.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-muted-foreground">
                          No roll number or mapping code matches &quot;{rollQuery}&quot;.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </main>

      <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <p className="text-sm text-muted-foreground">
            Made with passion by <span className="font-semibold text-foreground">Adish Sagarawat</span>.
          </p>
        </div>
      </footer>
    </div>
  )
}
