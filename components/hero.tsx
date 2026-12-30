"use client"

import React, { useState, useEffect } from "react"
import { ArrowRight, Download, Maximize2, X, ChevronRight, Mail, Phone } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import MemoryGraph from "@/components/memory-graph"

interface ResumeHotspot {
  id: "patent" | "achievements"
  label: string
  badge: string
  detail: string
  top: string
  left: string
}

const RESUME_HOTSPOTS: ResumeHotspot[] = [
  {
    id: "patent",
    label: "Patent Filing",
    badge: "IP · Patent Filed",
    detail: "GML — Cross-Vendor LLM Memory Synchronization Protocol (OpenAI, Anthropic & Gemini)",
    top: "49%",
    left: "42%",
  },
  {
    id: "achievements",
    label: "Achievements",
    badge: "Honors & CP",
    detail: "Meta Hackathon Top 0.5% (India Rank 2) · Codeforces Expert (1650+) · Build & Grow AI Rank 11",
    top: "63.5%",
    left: "38%",
  },
]

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const [activeSpotIdx, setActiveSpotIdx] = useState(0)

  useEffect(() => {
    if (!resumeOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [resumeOpen])

  useEffect(() => {
    if (!resumeOpen) return
    const timer = setInterval(() => {
      setActiveSpotIdx((prev) => (prev + 1) % RESUME_HOTSPOTS.length)
    }, 14500)
    return () => clearInterval(timer)
  }, [resumeOpen])

  const activeSpot = RESUME_HOTSPOTS[activeSpotIdx]

  return (
    <section id="hero" className="relative min-h-[88vh] flex flex-col justify-center pt-24 pb-10 px-3 sm:px-6 lg:px-8 overflow-x-clip bg-[#0A0714]">
      {/* Vibrant floating ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/3 -translate-x-1/2 w-[520px] h-[360px] bg-[#38A8FF]/15 rounded-full blur-[130px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 w-[420px] h-[320px] bg-[#00B4D8]/16 rounded-full blur-[140px] animate-float-slow [animation-delay:1.5s]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/3 w-[360px] h-[280px] bg-[#A855F7]/12 rounded-full blur-[140px] animate-float-slow [animation-delay:2.5s]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 w-[380px] h-[260px] bg-[#F59E0B]/10 rounded-full blur-[130px] animate-float-slow [animation-delay:4s]"
      />

      {/* Main hero card container */}
      <div className="relative max-w-6xl mx-auto w-full rounded-3xl bg-[#141026]/90 backdrop-blur-md border border-[#2E2650] shadow-2xl shadow-black/80 overflow-hidden">
        <div className="p-6 sm:p-10 lg:p-14 relative flex flex-col md:flex-row gap-6 lg:gap-10 items-stretch">
          {/* Left Vertical Quick-Connect Rail (inspired by friend's CV) */}
          <div className="flex md:flex-col items-center justify-center gap-3 md:pr-6 md:border-r border-[#2E2650]">
            <a
              href="https://www.linkedin.com/in/prathamesh-taware-39bab8288"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="p-2.5 rounded-xl bg-[#0A0714] border border-[#2E2650] text-[#A9A1C9] hover:text-[#38A8FF] hover:border-[#38A8FF] hover:scale-110 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="mailto:tawareprathamesh1010@gmail.com"
              aria-label="Email"
              title="tawareprathamesh1010@gmail.com"
              className="p-2.5 rounded-xl bg-[#0A0714] border border-[#2E2650] text-[#A9A1C9] hover:text-[#00B4D8] hover:border-[#00B4D8] hover:scale-110 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/PrathameshTawar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="p-2.5 rounded-xl bg-[#0A0714] border border-[#2E2650] text-[#A9A1C9] hover:text-[#A855F7] hover:border-[#A855F7] hover:scale-110 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="tel:+918208199820"
              aria-label="Phone"
              title="+91 8208199820"
              className="p-2.5 rounded-xl bg-[#0A0714] border border-[#2E2650] text-[#A9A1C9] hover:text-[#FF4D6D] hover:border-[#FF4D6D] hover:scale-110 transition-all"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Greeting, Name (largest text), clear 1-line pitch, and primary CTAs */}
            <div className="lg:col-span-7 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-[#00B4D8] mb-2">
                <span>Hello 👋</span>
                <span className="text-[#A9A1C9]">· Let&apos;s build something extraordinary</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-[1.05]">
                <span className="text-[#F1EEFF]">Prathamesh</span>
                <span className="jjk-text">Taware</span>
              </h1>

              <p className="mt-4 text-base sm:text-xl text-[#C9C2E6] max-w-xl leading-relaxed font-medium">
                AI Engineer at <span className="text-[#F1EEFF] font-semibold">Gigze</span>. I build multi-agent systems and LLM memory tools.
              </p>

              {/* Compact proof pills */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-mono text-[#38A8FF]">
                  Patent Filed · 99.4% Recall
                </span>
                <span className="px-3 py-1 rounded-full bg-[#A855F7]/15 border border-[#A855F7]/30 text-xs font-mono text-[#C084FC]">
                  Codeforces Expert (1650+)
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-xs font-mono text-[#FBBF24]">
                  Meta Hackathon India #2
                </span>
              </div>

              {/* Action CTAs + Single Download Resume + Rectangular Preview */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0A0714] font-semibold text-xs sm:text-sm hover:bg-[#F1EEFF] shadow-sm transition-all"
                >
                  <span>View projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="/Prathamesh_Taware_Resume.pdf"
                  download="Prathamesh_Taware_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E1838] hover:bg-[#2E2650] text-[#F1EEFF] font-semibold text-xs sm:text-sm border border-[#00B4D8]/50 hover:border-[#00B4D8] shadow-[0_0_20px_rgba(0,180,216,0.16)] transition-all"
                >
                  <Download className="w-4 h-4 text-[#00B4D8]" />
                  <span>Download resume</span>
                </a>

                {/* Rectangular div with resume image beside the Download resume button */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setActiveSpotIdx(0)
                    setResumeOpen(true)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setActiveSpotIdx(0)
                      setResumeOpen(true)
                    }
                  }}
                  aria-label="Click to expand full-screen resume"
                  title="Click to inspect full-screen resume"
                  className="group relative w-32 h-14 sm:w-40 sm:h-16 rounded-xl overflow-hidden border border-[#2E2650] hover:border-[#38A8FF] bg-[#0A0714] cursor-pointer shadow-md transition-all hover:scale-[1.03]"
                >
                  <img
                    src="/resume-page-1.png"
                    alt="Prathamesh Taware Resume Preview"
                    className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0714]/85 via-transparent to-transparent flex items-end justify-between px-2 py-1">
                    <span className="text-[10px] font-mono text-[#F1EEFF] font-semibold">RESUME.PDF</span>
                    <Maximize2 className="w-3 h-3 text-[#38A8FF]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 3D Memory Graph beside the intro */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full max-w-md">
                <MemoryGraph />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-[#2E2650]">
          <a
            href="#projects"
            className="group px-6 py-4 bg-[#141026] hover:bg-[#1E1838] text-[#F1EEFF] font-mono text-xs font-semibold flex items-center justify-between transition-all border-b sm:border-b-0 sm:border-r border-[#2E2650]"
          >
            <span className="tracking-wider text-[#F1EEFF] group-hover:text-white transition-colors">CASE STUDIES</span>
            <ArrowRight className="w-4 h-4 text-[#A9A1C9] group-hover:text-[#38A8FF] group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#proof-of-work"
            className="group px-6 py-4 bg-[#141026] hover:bg-[#1E1838] text-[#F1EEFF] font-mono text-xs font-semibold flex items-center justify-between transition-all border-b sm:border-b-0 sm:border-r border-[#2E2650]"
          >
            <span className="tracking-wider text-[#F1EEFF] group-hover:text-white transition-colors">VAULT &amp; ALL REPOS</span>
            <ArrowRight className="w-4 h-4 text-[#A9A1C9] group-hover:text-[#38A8FF] group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#honors"
            className="group px-6 py-4 bg-[#141026] hover:bg-[#1E1838] text-[#F1EEFF] font-mono text-xs font-semibold flex items-center justify-between transition-all"
          >
            <span className="tracking-wider text-[#F1EEFF] group-hover:text-white transition-colors">HONORS &amp; EVIDENCE</span>
            <ArrowRight className="w-4 h-4 text-[#A9A1C9] group-hover:text-[#38A8FF] group-hover:translate-x-1 transition-all" />
          </a>
        </div>
      </div>

      {/* Full-Screen Resume Lightbox with Cute Guided Arrow Pointer */}
      {resumeOpen && (
        <div
          className="fixed inset-0 h-[100dvh] w-screen z-[100] bg-[#0A0714]/95 backdrop-blur-md flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen Resume Viewer"
        >
          {/* Top Control Bar */}
          <div className="flex-shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-3 bg-[#141026] border-b border-[#2E2650]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#38A8FF] animate-pulse" />
              <span className="font-mono text-xs sm:text-sm font-bold text-[#F1EEFF]">
                PRATHAMESH TAWARE — RESUME
              </span>
            </div>

            {/* Guided Pointer Step Pills */}
            <div className="flex items-center gap-2">
              <span className="hidden md:inline text-[11px] font-mono text-[#A9A1C9] mr-1">
                Follow guide:
              </span>
              {RESUME_HOTSPOTS.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveSpotIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                    activeSpotIdx === idx
                      ? "bg-[#38A8FF] text-[#0A0714] shadow-sm"
                      : "bg-[#1E1838] text-[#F1EEFF] border border-[#2E2650] hover:border-[#38A8FF]/50"
                  }`}
                >
                  {idx + 1}. {spot.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setResumeOpen(false)}
              aria-label="Close resume viewer"
              className="p-2 rounded-xl bg-[#1E1838] text-[#F1EEFF] border border-[#2E2650] hover:border-[#38A8FF] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Full-screen scrollable resume canvas with cute animated pointer */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-8 pb-16 flex justify-center items-start">
            <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-[#2E2650] shadow-2xl bg-white my-auto">
              <img
                src="/resume-page-1.png"
                alt="Prathamesh Taware Full Resume"
                className="w-full h-auto block select-none"
              />

              {/* Cute Muse / ChatGPT-dot animated pointer */}
              <div
                style={{ top: activeSpot.top, left: activeSpot.left }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out pointer-events-auto"
              >
                <div className="relative flex items-start gap-2">
                  <div className="relative flex items-center justify-center w-7 h-7">
                    <span className="absolute inset-0 rounded-full bg-[#38A8FF]/50 animate-ping" />
                    <span className="relative w-3.5 h-3.5 rounded-full bg-[#2563EB] ring-4 ring-white shadow-lg" />
                  </div>

                  <div className="flex items-start gap-1.5 animate-bounce [animation-duration:2.2s]">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-[#2563EB] drop-shadow-md flex-shrink-0 -ml-2 -mt-1"
                    >
                      <path
                        d="M4 4L11 20L14 13L21 10L4 4Z"
                        fill="#38A8FF"
                        stroke="#0A0714"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="w-60 sm:w-72 rounded-2xl bg-[#0A0714]/95 text-[#F1EEFF] border border-[#38A8FF]/60 p-3 shadow-2xl backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38A8FF]">
                          {activeSpot.badge}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveSpotIdx((prev) => (prev + 1) % RESUME_HOTSPOTS.length)}
                          className="inline-flex items-center gap-0.5 text-[10px] font-mono text-[#F1EEFF] hover:text-[#38A8FF] cursor-pointer"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs leading-snug text-[#F1EEFF]">
                        {activeSpot.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
