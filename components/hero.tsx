"use client"

import React, { useState, useEffect } from "react"
import { ArrowRight, ArrowDown, Sparkles, Download, Maximize2, X, ChevronRight } from "lucide-react"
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
    <section id="hero" className="relative min-h-[96vh] flex flex-col justify-between pt-24 pb-8 px-3 sm:px-6 lg:px-8 overflow-hidden bg-[#0A0714]">
      {/* Resume image layered behind the portfolio hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.12]"
      >
        <img
          src="/resume-page-1.png"
          alt=""
          className="w-full max-w-4xl object-cover object-top scale-105 blur-[0.4px] select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0714]/70 via-transparent to-[#0A0714]" />
      </div>

      {/* Vibrant floating ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/3 -translate-x-1/2 w-[520px] h-[360px] bg-[#38A8FF]/15 rounded-full blur-[130px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 w-[420px] h-[320px] bg-[#A855F7]/12 rounded-full blur-[140px] animate-float-slow [animation-delay:2s]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 w-[380px] h-[260px] bg-[#F59E0B]/10 rounded-full blur-[130px] animate-float-slow [animation-delay:4s]"
      />

      {/* Main hero card container with subtle frosted borders */}
      <div className="relative max-w-6xl mx-auto w-full rounded-3xl bg-[#141026]/90 backdrop-blur-md border border-[#2E2650] shadow-2xl shadow-black/80 overflow-hidden mt-4">
        {/* Top Header Ribbon */}
        <div className="w-full bg-[#1E1838] text-[#F1EEFF] font-mono text-[11px] sm:text-xs font-medium px-4 sm:px-8 py-2.5 flex items-center justify-between tracking-wider border-b border-[#2E2650] uppercase">
          <span className="text-[#A9A1C9]">PORTFOLIO / 2026</span>
          <span className="hidden sm:inline text-[#A9A1C9]">AI & FULL-STACK</span>
          <span className="hidden md:inline text-[#A9A1C9]">PATENT INVENTOR</span>
          <span className="hidden lg:inline text-[#A9A1C9]">CODEFORCES EXPERT</span>
          <span className="flex items-center gap-1.5 text-[#38A8FF] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38A8FF] animate-pulse" />
            AVAILABLE FOR WORK
          </span>
          <span className="text-[#A9A1C9]">01 / 07</span>
        </div>

        {/* Main Canvas Area */}
        <div className="p-6 sm:p-10 lg:p-14 relative">
          <div className="absolute top-6 left-6 text-xs font-mono text-[#A9A1C9] select-none">+ 2026</div>
          <div className="absolute top-6 right-6 text-xs font-mono text-[#A9A1C9] select-none">+</div>

          {/* JJK Blue -> Purple -> Red PORTFOLIO text + 3D Memory Graph */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="select-none pointer-events-none my-2">
              <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter jjk-text opacity-85 leading-none uppercase">
                PORTFOLIO
              </h2>
            </div>
            <div className="w-full max-w-md mx-auto lg:mx-0 lg:w-[360px]">
              <MemoryGraph />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-4">
            {/* Left title and bio */}
            <div className="lg:col-span-7 min-w-0">
              <div className="relative inline-block max-w-full">
                <h1 className="text-3xl sm:text-5xl xl:text-[3.35rem] font-black tracking-tight flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-[1.05]">
                  <span className="text-[#F1EEFF]">PRATHAMESH</span>
                  <span className="jjk-gradient-text">TAWARE</span>
                </h1>
                {/* Subtle minimalist squiggle SVG */}
                <svg
                  className="absolute -bottom-4 right-10 w-24 h-10 text-[#38A8FF] pointer-events-none hidden sm:block opacity-80"
                  viewBox="0 0 100 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                >
                  <path d="M 5,28 Q 20,5 35,25 T 65,20 Q 80,35 95,12" />
                </svg>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#38A8FF] via-[#38BDF8] to-[#A855F7] animate-gradient-x text-[#0A0714] font-bold text-xs inline-flex items-center gap-1.5 shadow-md transition-all">
                  <span>AI Engineer @ Gigze</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#1E1838] border border-[#2E2650] text-xs font-mono text-[#F1EEFF]">IIT Madras &amp; MIT AOE</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#A855F7]/15 border border-[#A855F7]/30 text-xs font-mono text-[#C084FC]">LangGraph</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-mono text-[#38A8FF]">Codeforces 1650+</span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#C9C2E6] max-w-xl leading-relaxed">
                AI Engineer building low-latency multi-agent systems, scalable full-stack web applications, and vector search pipelines. Patent-filed for cross-vendor LLM memory synchronization.
              </p>
            </div>

            {/* Right credentials summary */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                <div className="card-joy p-3 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#38A8FF]/60 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#38A8FF]" />
                    <span className="text-xs font-mono text-[#F1EEFF] font-semibold">Patent Protocol</span>
                  </div>
                  <span className="text-xs font-mono text-[#38A8FF] font-bold">99.4% Recall</span>
                </div>

                <div className="card-joy p-3 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#A855F7]/60 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#A855F7]" />
                    <span className="text-xs font-mono text-[#F1EEFF] font-semibold">Codeforces Expert</span>
                  </div>
                  <span className="text-xs font-mono text-[#C084FC] font-bold">Rating 1650+</span>
                </div>

                <div className="card-joy p-3 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#F59E0B]/60 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    <span className="text-xs font-mono text-[#F1EEFF] font-semibold">Meta Hackathon</span>
                  </div>
                  <span className="text-xs font-mono text-[#FBBF24] font-bold">India Rank 2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs + Download Resume + Rectangular Resume Preview Div */}
          <div className="mt-8 pt-6 border-t border-[#2E2650] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0A0714] font-semibold text-xs sm:text-sm hover:bg-[#F1EEFF] shadow-sm transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/Prathamesh_Taware_Resume.pdf"
                download="Prathamesh_Taware_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E1838] hover:bg-[#2E2650] text-[#F1EEFF] font-semibold text-xs sm:text-sm border border-[#38A8FF]/40 transition-all"
              >
                <Download className="w-4 h-4 text-[#38A8FF]" />
                <span>Download Resume</span>
              </a>

              {/* Rectangular div with resume image beside the Download Resume button */}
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
                className="group relative w-36 h-16 sm:w-44 sm:h-20 rounded-xl overflow-hidden border border-[#2E2650] hover:border-[#38A8FF] bg-[#0A0714] cursor-pointer shadow-md transition-all hover:scale-[1.03]"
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

            <div className="flex items-center gap-2 text-xs font-mono text-[#A9A1C9]">
              <Sparkles className="w-3.5 h-3.5 text-[#38A8FF]" />
              <span>tawareprathamesh1010@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Bottom Hyper-Minimalist Folder Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-[#2E2650]">
          <a
            href="#projects"
            className="group px-6 py-4 bg-[#141026] hover:bg-[#1E1838] text-[#F1EEFF] font-mono text-xs font-semibold flex items-center justify-between transition-all border-b sm:border-b-0 sm:border-r border-[#2E2650]"
          >
            <div className="flex items-center gap-2">
              <span className="tracking-wider text-[#F1EEFF] group-hover:text-white transition-colors">FEATURED BUILDS</span>
              <span className="px-1.5 py-0.5 rounded-full border border-[#2E2650] text-[#38A8FF] text-[10px]">01</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#A9A1C9] group-hover:text-[#38A8FF] group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#proof-of-work"
            className="group px-6 py-4 bg-[#141026] hover:bg-[#1E1838] text-[#F1EEFF] font-mono text-xs font-semibold flex items-center justify-between transition-all border-b sm:border-b-0 sm:border-r border-[#2E2650]"
          >
            <div className="flex items-center gap-2">
              <span className="tracking-wider text-[#F1EEFF] group-hover:text-white transition-colors">PATENTS &amp; RAG</span>
              <span className="px-1.5 py-0.5 rounded-full border border-[#2E2650] text-[#38A8FF] text-[10px]">02</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#A9A1C9] group-hover:text-[#38A8FF] group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#skills"
            className="group px-6 py-4 bg-[#141026] hover:bg-[#1E1838] text-[#F1EEFF] font-mono text-xs font-semibold flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="tracking-wider text-[#F1EEFF] group-hover:text-white transition-colors">TECH STACK</span>
              <span className="px-1.5 py-0.5 rounded-full border border-[#2E2650] text-[#38A8FF] text-[10px]">03</span>
            </div>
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

            <div className="flex items-center gap-2">
              <a
                href="/Prathamesh_Taware_Resume.pdf"
                download="Prathamesh_Taware_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-[#0A0714] text-xs font-semibold hover:bg-[#F1EEFF] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume viewer"
                className="p-2 rounded-xl bg-[#1E1838] text-[#F1EEFF] border border-[#2E2650] hover:border-[#38A8FF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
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
                  {/* Pulsing glowing dot + ring */}
                  <div className="relative flex items-center justify-center w-7 h-7">
                    <span className="absolute inset-0 rounded-full bg-[#38A8FF]/50 animate-ping" />
                    <span className="relative w-3.5 h-3.5 rounded-full bg-[#2563EB] ring-4 ring-white shadow-lg" />
                  </div>

                  {/* Cute bouncy pointer arrow + callout bubble */}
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
