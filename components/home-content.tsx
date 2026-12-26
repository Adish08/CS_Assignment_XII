"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AlertCircle, AlertTriangle, CheckCircle2, Code2, Download } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import GuidesModal from "@/components/guides-modal"
import AdminPanel from "@/components/admin-panel"
import {
  formatRollNumber,
  getDownloadUrl,
  getMappingForStudent,
  isValidRollNumber,
  isValidSection,
  normalizeSection,
  parseRollNumber,
  SECTIONS,
  TOTAL_ROLLS,
  type Section,
  type StudentMapping,
} from "@/lib/assignments"

const COOKIE_MAX_AGE = 365 * 24 * 60 * 60

function readCookie(name: string): string | null {
  const match = document.cookie.split("; ").find((entry) => entry.startsWith(`${name}=`))
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null
}

function writeCookie(name: string, value: string, maxAge = COOKIE_MAX_AGE) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`
}

function clearCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`
}

function triggerDirectDownload(url: string, filename: string) {
  // A same-tab anchor click is a user-gesture download, so pop-up blockers do not touch it.
  // The server also sends Content-Disposition: attachment, so no new tab is ever needed.
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.rel = "noopener"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export default function HomeContent() {
  const searchParams = useSearchParams()
  const isAdminMode = searchParams.get("admin") === "true"
  const isReset = searchParams.get("reset") === "true"

  const [selectedSection, setSelectedSection] = useState<string>("")
  const [selectedRoll, setSelectedRoll] = useState<string>("")
  const [downloadedFor, setDownloadedFor] = useState<{ section: Section; roll: string } | null>(null)
  const [pendingChange, setPendingChange] = useState<{ field: "section" | "roll"; value: string } | null>(null)
  const [switchConfirmed, setSwitchConfirmed] = useState(false)
  const [downloadMessage, setDownloadMessage] = useState<{
    type: "success"
    text: string
    mapping: StudentMapping
  } | null>(null)
  const [error, setError] = useState<string>("")
  const [showModal, setShowModal] = useState(true)
  const [showMainContent, setShowMainContent] = useState(false)

  useEffect(() => {
    if (isReset) {
      clearCookie("lockedSection")
      clearCookie("lockedRoll")
      setDownloadedFor(null)
      setPendingChange(null)
      setSwitchConfirmed(false)
      setSelectedSection("")
      setSelectedRoll("")
      setDownloadMessage(null)
      setError("")
      setShowMainContent(true)
      window.history.replaceState({}, document.title, window.location.pathname)
      return
    }

    const savedSection = normalizeSection(readCookie("lockedSection"))
    const parsedRoll = parseRollNumber(readCookie("lockedRoll"))

    if (savedSection && parsedRoll) {
      const normalizedRoll = formatRollNumber(parsedRoll)
      setDownloadedFor({ section: savedSection, roll: normalizedRoll })
      setSelectedSection(savedSection)
      setSelectedRoll(normalizedRoll)
      setShowModal(false)
      setShowMainContent(true)
    } else if (readCookie("lockedSection") || readCookie("lockedRoll")) {
      // Clear stale cookies from last year (roll-only without section) or invalid values.
      clearCookie("lockedSection")
      clearCookie("lockedRoll")
    }
  }, [isReset])

  const parsedSelectedRoll = parseRollNumber(selectedRoll)
  const currentMapping =
    isValidSection(selectedSection) && parsedSelectedRoll
      ? getMappingForStudent(selectedSection, parsedSelectedRoll)
      : null

  const applyChange = (field: "section" | "roll", value: string) => {
    if (field === "section") setSelectedSection(value)
    else setSelectedRoll(value)
    setError("")
    setDownloadMessage(null)
  }

  const handleSectionSelect = (value: string) => {
    if (downloadedFor && !switchConfirmed && value !== selectedSection) {
      setPendingChange({ field: "section", value })
      return
    }
    applyChange("section", value)
  }

  const handleRollSelect = (value: string) => {
    if (downloadedFor && !switchConfirmed && value !== selectedRoll) {
      setPendingChange({ field: "roll", value })
      return
    }
    applyChange("roll", value)
  }

  const handleConfirmSwitch = () => {
    if (!pendingChange) return
    setSwitchConfirmed(true)
    applyChange(pendingChange.field, pendingChange.value)
    setPendingChange(null)
  }

  const handleDownload = () => {
    const section = normalizeSection(selectedSection)
    if (!section) {
      setError("Please select your section (A-G)")
      return
    }

    const rollNumber = parseRollNumber(selectedRoll)
    if (!rollNumber) {
      setError("Please select your roll number (01-80)")
      return
    }

    const formattedRoll = formatRollNumber(rollNumber)
    const mapping = getMappingForStudent(section, rollNumber)

    setError("")

    // Start the download right here, synchronously inside the click gesture.
    triggerDirectDownload(getDownloadUrl(section, rollNumber), mapping.assignment.file)

    writeCookie("lockedSection", section)
    writeCookie("lockedRoll", formattedRoll)
    setDownloadedFor({ section, roll: formattedRoll })
    setSwitchConfirmed(false)

    setDownloadMessage({
      type: "success",
      text: `Download started for ${mapping.assignment.label} (Section ${section}, Roll ${formattedRoll}).`,
      mapping,
    })
  }

  if (isAdminMode) {
    return <AdminPanel />
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showModal && (
        <GuidesModal
          onClose={() => {
            setShowModal(false)
            setShowMainContent(true)
          }}
        />
      )}

      {pendingChange && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="switch-warning-title"
            className="w-full max-w-md bg-card border border-border/50 shadow-2xl rounded-lg p-6 space-y-5"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h2 id="switch-warning-title" className="text-xl font-bold text-foreground">
                  Only Print Your Own Assignment
                </h2>
                <p className="text-sm text-muted-foreground">
                  If you download or print someone else&apos;s assignment, no one will be responsible for it. Please
                  make sure you only print the assignment mapped to your own section and roll number.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setPendingChange(null)}>
                Cancel
              </Button>
              <Button
                className="bg-black hover:bg-black/90 text-white"
                onClick={handleConfirmSwitch}
              >
                Okay, Confirmed
              </Button>
            </div>
          </div>
        </div>
      )}

      <main
        className={`flex-1 max-w-2xl mx-auto w-full px-4 lg:px-6 py-12 transition-opacity duration-500 ${
          showMainContent ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <Card
          className="p-8 border border-border/50 shadow-lg mb-8 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
        >
          <div className="space-y-8">
            <div
              className="space-y-2 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
            >
              <h1 className="text-4xl font-bold text-foreground">Assignment File Distribution</h1>
              <p className="text-lg text-muted-foreground">
                Select your section and roll number to download your assigned assignment file
              </p>
            </div>

            <div
              className="space-y-4 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-semibold text-foreground mb-2 block">Select Section</span>
                  <Select value={selectedSection} onValueChange={handleSectionSelect}>
                    <SelectTrigger className="w-full h-12 text-base border border-border/50 hover:border-foreground/20 transition-colors">
                      <SelectValue placeholder="Select section (A-G)" />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {SECTIONS.map((section) => (
                        <SelectItem key={section} value={section}>
                          Section {section}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-foreground mb-2 block">Select Roll Number</span>
                  <Select value={selectedRoll} onValueChange={handleRollSelect}>
                    <SelectTrigger className="w-full h-12 text-base border border-border/50 hover:border-foreground/20 transition-colors">
                      <SelectValue placeholder="Select roll number (01-80)" />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {Array.from({ length: TOTAL_ROLLS }, (_, i) => {
                        const rollNum = formatRollNumber(i + 1)
                        return (
                          <SelectItem key={rollNum} value={rollNum}>
                            {rollNum}
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </label>
              </div>

              {currentMapping && (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between p-3 bg-foreground/5 rounded-lg border border-border/50">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-foreground/70 flex-shrink-0" />
                    <span>
                      Section <strong>{selectedSection}</strong>, Roll <strong>{selectedRoll}</strong> is linked to{" "}
                      <strong>{currentMapping.assignment.label}</strong>
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-foreground px-2.5 py-1 rounded bg-background border border-border/50 w-fit">
                    {currentMapping.mappingCode}
                  </span>
                </div>
              )}
            </div>

            {error && (
              <Alert variant="destructive" className="border">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {downloadMessage && (
              <Alert className="border border-green-300 bg-green-50 text-green-900">
                <AlertDescription className="text-green-800">
                  <p>
                    {downloadMessage.text} Mapping: <span className="font-mono">{downloadMessage.mapping.mappingCode}</span>
                  </p>
                  <a
                    href={getDownloadUrl(downloadMessage.mapping.section, downloadMessage.mapping.rollNumber, {
                      track: false,
                    })}
                    download={downloadMessage.mapping.assignment.file}
                    rel="noopener"
                    className="underline font-medium inline-block mt-1"
                  >
                    Download didn&apos;t start? Click here to download {downloadMessage.mapping.assignment.label} directly.
                  </a>
                </AlertDescription>
              </Alert>
            )}

            <div
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
            >
              <Button
                onClick={handleDownload}
                disabled={!selectedSection || !selectedRoll}
                size="lg"
                className="w-full h-12 text-base font-semibold bg-black hover:bg-black/90 text-white transition-all duration-300 active:scale-95"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Assignment File
              </Button>
            </div>
          </div>
        </Card>

        <Card
          className="p-8 border border-border/50 shadow-lg opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          <div className="space-y-6">
            <div
              className="space-y-2 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
            >
              <h2 className="text-2xl font-bold text-foreground">Submission Format & Required Attachments</h2>
              <p className="text-muted-foreground">Please follow these guidelines for your submission</p>
            </div>

            <div
              className="space-y-4 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}
            >
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Printing & Binding</h3>
                <p className="text-sm text-muted-foreground">
                  Once downloaded, print the assignment file and submit it in a spiral-bound format to your teacher.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Required Attachments</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Your submission must include the following components attached to the top of your bound assignment,
                  exactly as provided by your class teacher:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                  <li>Cover Page</li>
                  <li>Certificate</li>
                  <li>Acknowledgment Page</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </main>

      <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <Code2 className="w-4 h-4 text-foreground/60" />
            Made with passion by <span className="font-semibold text-foreground">Adish Sagarawat</span>.
          </p>
        </div>
      </footer>
    </div>
  )
}
