"use client"

import React, { useState } from "react"
import { Trophy, Sparkles, Award, Flame, ChevronLeft, ChevronRight } from "lucide-react"

interface Achievement {
  title: string
  subtitle: string
  year: string
  metric: string
  description: string
  quote: string
  icon: React.ReactNode
  gradient: string
  metricColor: string
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Meta Hackathon",
    subtitle: "Global Top 0.5% · Shortlisted",
    year: "2025",
    metric: "India #2",
    description:
      "Achieved India Rank 2nd (Global Rank 990) where over 4 lakh (400,000+) people applied and only the top 2,000 worldwide were shortlisted.",
    quote: "Recognized by judges for idea originality among 400,000+ global applicants.",
    icon: <Sparkles className="w-5 h-5 text-[#00B4D8]" />,
    gradient: "from-[#00B4D8]/25 via-[#38A8FF]/15 to-[#A855F7]/20",
    metricColor: "text-[#00B4D8]",
  },
  {
    title: "Codeforces Expert",
    subtitle: "Competitive Programming",
    year: "Peak 1650+",
    metric: "1650+",
    description:
      "Ranked in the top competitive programming tier globally. Contest problem-solving focused on graphs, dynamic programming, and combinatorics.",
    quote: "Timed algorithmic rigor that translates directly into low-latency backend design.",
    icon: <Trophy className="w-5 h-5 text-[#38A8FF]" />,
    gradient: "from-[#38A8FF]/25 via-[#A855F7]/15 to-[#141026]",
    metricColor: "text-[#38A8FF]",
  },
  {
    title: "Build & Grow AI 2.0",
    subtitle: "National Hackathon (Team)",
    year: "Rank 11",
    metric: "Rank 11",
    description:
      "Our team finished 11th out of 800+ builder teams nationwide with Hive Mind AI, where I designed the media pipeline.",
    quote: "Built and shipped under pressure with real-time serverless orchestration.",
    icon: <Award className="w-5 h-5 text-[#A855F7]" />,
    gradient: "from-[#A855F7]/25 via-[#FF4D6D]/15 to-[#141026]",
    metricColor: "text-[#C084FC]",
  },
  {
    title: "AI for Bharat Hackathon",
    subtitle: "Semifinalist & Builder",
    year: "2026",
    metric: "Semifinalist",
    description:
      "Selected as a national semifinalist for building multi-agent workflows and vernacular voice interfaces combining Whisper STT with Indic embeddings.",
    quote: "Designed for real-world accessibility across regional Indian languages.",
    icon: <Flame className="w-5 h-5 text-[#FF4D6D]" />,
    gradient: "from-[#FF4D6D]/25 via-[#A855F7]/15 to-[#141026]",
    metricColor: "text-[#FF6B85]",
  },
]

export default function Achievements() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [viewAll, setViewAll] = useState(false)

  const prev = () => setActiveIdx((i) => (i - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length)
  const next = () => setActiveIdx((i) => (i + 1) % ACHIEVEMENTS.length)

  return (
    <section id="honors" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#2E2650] gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[#38A8FF] font-mono text-xs uppercase tracking-wider mb-2">
            <Trophy className="w-4 h-4" />
            <span>Competitive Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight jjk-gradient-text">
            Honors &amp; Problem Solving
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className="px-3.5 py-2 rounded-xl bg-[#141026] border border-[#2E2650] hover:border-[#38A8FF] text-xs font-mono text-[#F1EEFF] transition-colors cursor-pointer"
          >
            {viewAll ? "Spotlight Deck" : "View All 4"}
          </button>
        </div>
      </div>

      {viewAll ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.title}
              className="card-joy group flex flex-col justify-between p-6 rounded-3xl bg-[#141026] border border-[#2E2650] hover:border-[#38A8FF]/70"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-2xl bg-[#0A0714] border border-[#2E2650] group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <span className={`font-mono text-2xl font-black ${item.metricColor}`}>
                    {item.metric}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-[#F1EEFF] mb-1">{item.title}</h3>
                <p className="text-xs font-mono text-[#A9A1C9] mb-3">{item.subtitle}</p>
                <p className="text-xs text-[#F1EEFF]/85 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center">
          {/* 3D Perspective Spotlight Deck */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Flank Card (desktop) */}
            <button
              type="button"
              onClick={prev}
              className="hidden lg:flex lg:col-span-3 flex-col justify-center items-center text-center p-6 h-64 rounded-3xl bg-[#141026]/80 border border-[#2E2650] hover:border-[#A855F7]/60 opacity-75 hover:opacity-100 transition-all duration-300 cursor-pointer"
              style={{ transform: "perspective(900px) rotateY(10deg) scale(0.94)" }}
            >
              {(() => {
                const leftItem = ACHIEVEMENTS[(activeIdx - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length]
                return (
                  <>
                    <span className="px-2.5 py-1 rounded-full bg-[#1E1838] border border-[#2E2650] text-[10px] font-mono text-[#A9A1C9] mb-3">
                      {leftItem.year}
                    </span>
                    <div className="text-lg font-bold text-[#F1EEFF] mb-1">{leftItem.title}</div>
                    <div className={`text-sm font-mono font-bold ${leftItem.metricColor}`}>{leftItem.metric}</div>
                  </>
                )
              })()}
            </button>

            {/* Center Spotlight Card */}
            <div className="lg:col-span-6">
              {(() => {
                const current = ACHIEVEMENTS[activeIdx]
                return (
                  <div
                    className={`relative p-7 sm:p-9 rounded-3xl bg-gradient-to-br ${current.gradient} bg-[#141026] border border-[#38A8FF]/50 shadow-[0_18px_50px_rgba(56,168,255,0.16)] transition-all duration-300`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="px-3 py-1 rounded-full bg-[#0A0714] border border-[#2E2650] text-xs font-mono text-[#38A8FF] font-semibold">
                        {current.year}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-xl bg-[#0A0714] border border-[#2E2650]">
                          {current.icon}
                        </div>
                        <span className={`font-mono text-2xl sm:text-3xl font-black ${current.metricColor}`}>
                          {current.metric}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black text-[#F1EEFF] mb-1">
                      {current.title}
                    </h3>
                    <p className="text-xs font-mono text-[#A9A1C9] mb-4">{current.subtitle}</p>

                    <p className="text-sm text-[#F1EEFF]/90 leading-relaxed mb-5">
                      {current.description}
                    </p>

                    <blockquote className="pl-3.5 border-l-2 border-[#00B4D8] text-xs sm:text-sm italic text-[#C9C2E6]">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>
                  </div>
                )
              })()}
            </div>

            {/* Right Flank Card (desktop) */}
            <button
              type="button"
              onClick={next}
              className="hidden lg:flex lg:col-span-3 flex-col justify-center items-center text-center p-6 h-64 rounded-3xl bg-[#141026]/80 border border-[#2E2650] hover:border-[#00B4D8]/60 opacity-75 hover:opacity-100 transition-all duration-300 cursor-pointer"
              style={{ transform: "perspective(900px) rotateY(-10deg) scale(0.94)" }}
            >
              {(() => {
                const rightItem = ACHIEVEMENTS[(activeIdx + 1) % ACHIEVEMENTS.length]
                return (
                  <>
                    <span className="px-2.5 py-1 rounded-full bg-[#1E1838] border border-[#2E2650] text-[10px] font-mono text-[#A9A1C9] mb-3">
                      {rightItem.year}
                    </span>
                    <div className="text-lg font-bold text-[#F1EEFF] mb-1">{rightItem.title}</div>
                    <div className={`text-sm font-mono font-bold ${rightItem.metricColor}`}>{rightItem.metric}</div>
                  </>
                )
              })()}
            </button>
          </div>

          {/* Controls & Dot Indicators */}
          <div className="mt-7 flex items-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous honor"
              className="p-2 rounded-full bg-[#141026] border border-[#2E2650] text-[#F1EEFF] hover:border-[#38A8FF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {ACHIEVEMENTS.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Show ${item.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIdx === idx ? "w-7 bg-[#00B4D8]" : "w-2 bg-[#2E2650] hover:bg-[#A9A1C9]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next honor"
              className="p-2 rounded-full bg-[#141026] border border-[#2E2650] text-[#F1EEFF] hover:border-[#38A8FF] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
