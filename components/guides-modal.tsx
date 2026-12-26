"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

interface GuidesModalProps {
  onClose: () => void
}

export default function GuidesModal({ onClose }: GuidesModalProps) {
  const [isVisible, setIsVisible] = useState(true)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleOkay = () => {
    setIsVisible(false)
    timeoutRef.current = window.setTimeout(() => {
      onClose()
    }, 300)
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm overflow-y-auto overscroll-contain animate-fade-in">
      <div className="min-h-[100dvh] w-full flex items-start sm:items-center justify-center px-4 pt-6 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:py-12">
        <div
          className="w-full max-w-2xl opacity-0 animate-slide-down transition-all duration-300"
          style={{ animationFillMode: "forwards" }}
        >
          <div className="bg-card border border-border/50 shadow-2xl rounded-lg p-6 sm:p-8 space-y-6">
            <div
              className="space-y-2 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Assignment Download Guidelines</h1>
              <p className="text-muted-foreground">Please read these important instructions before proceeding</p>
            </div>

          <div
            className="space-y-4 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            <div className="space-y-3">
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-foreground/60 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">How It Works</h3>
                  <p className="text-sm text-muted-foreground">
                    Select your section (A-G) and unique roll number (01-80) to download your assigned assignment file.
                    Each section and roll number is mapped to one fixed set out of 11 sets. Please make sure you only
                    download and print your own assigned file.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-foreground/60 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Submission Format</h3>
                  <p className="text-sm text-muted-foreground">
                    Once downloaded, you must print the assignment file and submit it in a spiral-bound format to your
                    teacher.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-foreground/60 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Required Attachments</h3>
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
          </div>

            <div
              className="pt-4 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
            >
              <Button
                onClick={handleOkay}
                size="lg"
                className="w-full h-12 text-base font-semibold bg-black hover:bg-black/90 text-white transition-all duration-300 active:scale-95"
              >
                Okay, I Understand
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
