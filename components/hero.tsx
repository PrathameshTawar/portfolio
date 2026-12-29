"use client"

import React, { useState, useEffect } from "react"
import { ArrowRight, ArrowDown, Sparkles, Download, Maximize2, X, ChevronRight } from "lucide-react"
import GmlMemoryGraph from "@/components/gml-memory-graph"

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
    detail: "GML — Cross-Vendor LLM Memory Sync Protocol (99.4% context recall parity across GPT-4o, Claude 3.5 & Llama 3)",
    top: "86%",
    left: "26%",
  },
  {
    id: "achievements",
    label: "Achievements",
    badge: "Honors & CP",
    detail: "Meta Hackathon Top 0.5% (India Rank 2) · Codeforces Expert (1650+) · Build & Grow AI Rank 11 / 800+",
    top: "11.5%",
    left: "53%",
  },
]

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const [activeSpotIdx, setActiveSpotIdx] = useState(0)

  useEffect(() => {
    if (!resumeOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [resumeOpen])

  useEffect(() => {
    if (!resumeOpen) return
    const timer = setInterval(() => {
      setActiveSpotIdx((prev) => (prev + 1) % RESUME_HOTSPOTS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [resumeOpen])

  const activeSpot = RESUME_HOTSPOTS[activeSpotIdx]

  return (
    <section id="hero" className="relative min-h-[96vh] flex flex-col justify-between pt-24 pb-8 px-3 sm:px-6 lg:px-8 overflow-hidden bg-[#07110F]">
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#07110F]/70 via-transparent to-[#07110F]" />
      </div>

      {/* Subtle ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[650px] h-[400px] bg-[#2DD4BF]/10 rounded-full blur-[140px] opacity-70"
      />

      {/* Main hero card container with subtle frosted borders */}
      <div className="relative max-w-6xl mx-auto w-full rounded-3xl bg-[#0E1F1C]/90 backdrop-blur-md border border-[#1E3531] shadow-2xl shadow-black/80 overflow-hidden mt-4">
        {/* Top Header Ribbon */}
        <div className="w-full bg-[#142926] text-[#E6F4F1] font-mono text-[11px] sm:text-xs font-medium px-4 sm:px-8 py-2.5 flex items-center justify-between tracking-wider border-b border-[#1E3531] uppercase">
          <span className="text-[#8FB0AA]">PORTFOLIO / 2026</span>
          <span className="hidden sm:inline text-[#8FB0AA]">AI & FULL-STACK</span>
          <span className="hidden md:inline text-[#8FB0AA]">PATENT INVENTOR</span>
          <span className="hidden lg:inline text-[#8FB0AA]">CODEFORCES EXPERT</span>
          <span className="flex items-center gap-1.5 text-[#2DD4BF] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
            AVAILABLE FOR WORK
          </span>
          <span className="text-[#8FB0AA]">01 / 07</span>
        </div>

        {/* Main Canvas Area */}
        <div className="p-6 sm:p-10 lg:p-14 relative">
          <div className="absolute top-6 left-6 text-xs font-mono text-[#8FB0AA] select-none">+ 2026</div>
          <div className="absolute top-6 right-6 text-xs font-mono text-[#8FB0AA] select-none">+</div>

          {/* Wireframe Outline PORTFOLIO text with Signal Teal stroke */}
          <div className="select-none pointer-events-none my-2">
            <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-stroke-blue opacity-40 leading-none uppercase">
              PORTFOLIO
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-4">
            {/* Left title and bio */}
            <div className="lg:col-span-7">
              <div className="relative inline-block">
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#E6F4F1] flex items-baseline gap-2">
                  <span>PRATHAMESH</span>
                  <span className="text-white">TAWARE</span>
                </h1>
                {/* Subtle minimalist squiggle SVG */}
                <svg
                  className="absolute -bottom-4 right-10 w-24 h-10 text-[#2DD4BF] pointer-events-none hidden sm:block opacity-80"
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
                <span className="px-3.5 py-1.5 rounded-xl bg-white text-[#07110F] font-semibold text-xs inline-flex items-center gap-1.5 shadow-sm hover:bg-[#E6F4F1] transition-all">
                  <span>AI Engineer @ Gigze</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-mono text-[#8FB0AA]">IIT Madras &amp; MIT AOE</span>
                <span className="text-xs font-mono text-[#8FB0AA]">LangGraph</span>
                <span className="text-xs font-mono text-[#2DD4BF]">Codeforces 1650+</span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#A3A3A3] max-w-xl leading-relaxed">
                AI Engineer building low-latency multi-agent systems, scalable full-stack web applications, and vector search pipelines. Patent-filed for cross-vendor LLM memory synchronization.
              </p>
            </div>

            {/* Right 3D GML Memory Graph + credentials summary */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <GmlMemoryGraph />

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                <div className="p-3 rounded-2xl bg-[#07110F] border border-[#1E3531] hover:border-[#2DD4BF]/40 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                    <span className="text-xs font-mono text-[#E6F4F1] font-semibold">Patent Protocol</span>
                  </div>
                  <span className="text-xs font-mono text-[#2DD4BF] font-bold">99.4% Recall</span>
                </div>

                <div className="p-3 rounded-2xl bg-[#07110F] border border-[#1E3531] hover:border-white/40 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white" />
                    <span className="text-xs font-mono text-[#E6F4F1] font-semibold">Codeforces Expert</span>
                  </div>
                  <span className="text-xs font-mono text-white font-bold">Rating 1650+</span>
                </div>

                <div className="p-3 rounded-2xl bg-[#07110F] border border-[#1E3531] hover:border-[#2DD4BF]/40 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                    <span className="text-xs font-mono text-[#E6F4F1] font-semibold">Meta Hackathon</span>
                  </div>
                  <span className="text-xs font-mono text-[#2DD4BF] font-bold">India Rank 2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs + Download Resume + Rectangular Resume Preview Div */}
          <div className="mt-8 pt-6 border-t border-[#1E3531] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#07110F] font-semibold text-xs sm:text-sm hover:bg-[#E6F4F1] shadow-sm transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/Prathamesh_Taware_Resume.pdf"
                download="Prathamesh_Taware_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#142926] hover:bg-[#1E3531] text-[#E6F4F1] font-semibold text-xs sm:text-sm border border-[#2DD4BF]/40 transition-all"
              >
                <Download className="w-4 h-4 text-[#2DD4BF]" />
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
                className="group relative w-36 h-16 sm:w-44 sm:h-20 rounded-xl overflow-hidden border border-[#1E3531] hover:border-[#2DD4BF] bg-[#07110F] cursor-pointer shadow-md transition-all hover:scale-[1.03]"
              >
                <img
                  src="/resume-page-1.png"
                  alt="Prathamesh Taware Resume Preview"
                  className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07110F]/85 via-transparent to-transparent flex items-end justify-between px-2 py-1">
                  <span className="text-[10px] font-mono text-[#E6F4F1] font-semibold">RESUME.PDF</span>
                  <Maximize2 className="w-3 h-3 text-[#2DD4BF]" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#8FB0AA]">
              <Sparkles className="w-3.5 h-3.5 text-[#2DD4BF]" />
              <span>tawareprathamesh1010@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Bottom Hyper-Minimalist Folder Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-[#1E3531]">
          <a
            href="#projects"
            className="group px-6 py-4 bg-[#0E1F1C] hover:bg-[#142926] text-[#E6F4F1] font-mono text-xs font-semibold flex items-center justify-between transition-all border-b sm:border-b-0 sm:border-r border-[#1E3531]"
          >
            <div className="flex items-center gap-2">
              <span className="tracking-wider text-[#E6F4F1] group-hover:text-white transition-colors">FEATURED BUILDS</span>
              <span className="px-1.5 py-0.5 rounded-full border border-[#1E3531] text-[#2DD4BF] text-[10px]">01</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8FB0AA] group-hover:text-[#2DD4BF] group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#proof-of-work"
            className="group px-6 py-4 bg-[#0E1F1C] hover:bg-[#142926] text-[#E6F4F1] font-mono text-xs font-semibold flex items-center justify-between transition-all border-b sm:border-b-0 sm:border-r border-[#1E3531]"
          >
            <div className="flex items-center gap-2">
              <span className="tracking-wider text-[#E6F4F1] group-hover:text-white transition-colors">PATENTS &amp; RAG</span>
              <span className="px-1.5 py-0.5 rounded-full border border-[#1E3531] text-[#2DD4BF] text-[10px]">02</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8FB0AA] group-hover:text-[#2DD4BF] group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href="#skills"
            className="group px-6 py-4 bg-[#0E1F1C] hover:bg-[#142926] text-[#E6F4F1] font-mono text-xs font-semibold flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="tracking-wider text-[#E6F4F1] group-hover:text-white transition-colors">TECH STACK</span>
              <span className="px-1.5 py-0.5 rounded-full border border-[#1E3531] text-[#2DD4BF] text-[10px]">03</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8FB0AA] group-hover:text-[#2DD4BF] group-hover:translate-x-1 transition-all" />
          </a>
        </div>
      </div>

      {/* Full-Screen Resume Lightbox with Cute Guided Arrow Pointer */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#07110F]/95 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen Resume Viewer"
        >
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-3 bg-[#0E1F1C] border-b border-[#1E3531]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2DD4BF] animate-pulse" />
              <span className="font-mono text-xs sm:text-sm font-bold text-[#E6F4F1]">
                PRATHAMESH TAWARE — RESUME
              </span>
            </div>

            {/* Guided Pointer Step Pills */}
            <div className="flex items-center gap-2">
              <span className="hidden md:inline text-[11px] font-mono text-[#8FB0AA] mr-1">
                Follow guide:
              </span>
              {RESUME_HOTSPOTS.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveSpotIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                    activeSpotIdx === idx
                      ? "bg-[#2DD4BF] text-[#07110F] shadow-sm"
                      : "bg-[#142926] text-[#E6F4F1] border border-[#1E3531] hover:border-[#2DD4BF]/50"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-[#07110F] text-xs font-semibold hover:bg-[#E6F4F1] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume viewer"
                className="p-2 rounded-xl bg-[#142926] text-[#E6F4F1] border border-[#1E3531] hover:border-[#2DD4BF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Full-screen scrollable resume canvas with cute animated pointer */}
          <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start">
            <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-[#1E3531] shadow-2xl bg-white">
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
                    <span className="absolute inset-0 rounded-full bg-[#2DD4BF]/50 animate-ping" />
                    <span className="relative w-3.5 h-3.5 rounded-full bg-[#0F766E] ring-4 ring-white shadow-lg" />
                  </div>

                  {/* Cute bouncy pointer arrow + callout bubble */}
                  <div className="flex items-start gap-1.5 animate-bounce [animation-duration:2.2s]">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-[#0F766E] drop-shadow-md flex-shrink-0 -ml-2 -mt-1"
                    >
                      <path
                        d="M4 4L11 20L14 13L21 10L4 4Z"
                        fill="#2DD4BF"
                        stroke="#07110F"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="w-60 sm:w-72 rounded-2xl bg-[#07110F]/95 text-[#E6F4F1] border border-[#2DD4BF]/60 p-3 shadow-2xl backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2DD4BF]">
                          {activeSpot.badge}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveSpotIdx((prev) => (prev + 1) % RESUME_HOTSPOTS.length)}
                          className="inline-flex items-center gap-0.5 text-[10px] font-mono text-[#E6F4F1] hover:text-[#2DD4BF] cursor-pointer"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs leading-snug text-[#E6F4F1]">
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
