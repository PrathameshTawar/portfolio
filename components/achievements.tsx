"use client"

import React from "react"
import { Trophy, Sparkles, Award, Flame, ArrowUpRight } from "lucide-react"

interface Achievement {
  title: string
  subtitle: string
  metric: string
  description: string
  icon: React.ReactNode
  accentBorder: string
  metricColor: string
  proofLabel: string
  proofUrl: string
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Codeforces Expert",
    subtitle: "Competitive Programming",
    metric: "1650+",
    description: "Ranked in the top competitive programming tier globally. Contest problem-solving focused on graphs, dynamic programming, and combinatorics.",
    icon: <Trophy className="w-5 h-5 text-[#38BDF8]" />,
    accentBorder: "hover:border-[#38BDF8]/70 hover:shadow-[0_12px_35px_rgba(56,189,248,0.16)]",
    metricColor: "text-[#38BDF8]",
    proofLabel: "Verify on Codeforces",
    proofUrl: "https://codeforces.com",
  },
  {
    title: "Build & Grow AI 2.0",
    subtitle: "National Hackathon",
    metric: "Rank 11",
    description: "Finished 11th out of 800+ builder teams nationwide with Hive Mind AI, our distributed multi-agent root cause analysis engine.",
    icon: <Award className="w-5 h-5 text-[#A855F7]" />,
    accentBorder: "hover:border-[#A855F7]/70 hover:shadow-[0_12px_35px_rgba(168,85,247,0.14)]",
    metricColor: "text-[#C084FC]",
    proofLabel: "View HiveMind Repo",
    proofUrl: "https://github.com/PrathameshTawar/hivemind-ai",
  },
  {
    title: "AI for Bharat Hackathon",
    subtitle: "Finalist & Project Builder",
    metric: "Finalist",
    description: "Selected as a national finalist for building vernacular voice interfaces combining local Whisper speech-to-text with Indic embeddings.",
    icon: <Flame className="w-5 h-5 text-[#F43F5E]" />,
    accentBorder: "hover:border-[#F43F5E]/70 hover:shadow-[0_12px_35px_rgba(244,63,94,0.16)]",
    metricColor: "text-[#FB7185]",
    proofLabel: "View Indic RAG Repo",
    proofUrl: "https://github.com/PrathameshTawar/indic-rag",
  },
  {
    title: "Meta Hackathon",
    subtitle: "Global Top 0.5% · Shortlisted",
    metric: "India #2",
    description: "Achieved India Rank 2nd where over 4 lakh (400,000+) people applied for the competition and only the top 2,000 all over the world were shortlisted.",
    icon: <Sparkles className="w-5 h-5 text-[#38BDF8]" />,
    accentBorder: "hover:border-[#38BDF8]/70 hover:shadow-[0_12px_35px_rgba(56,189,248,0.16)]",
    metricColor: "text-[#38BDF8]",
    proofLabel: "GitHub Profile",
    proofUrl: "https://github.com/PrathameshTawar",
  },
]

export default function Achievements() {
  return (
    <section id="honors" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#2E2650]">
        <div>
          <div className="inline-flex items-center gap-2 text-[#38A8FF] font-mono text-xs uppercase tracking-wider mb-2">
            <Trophy className="w-4 h-4" />
            <span>Competitive Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight jjk-gradient-text">
            Honors & Problem Solving
          </h2>
        </div>
        <p className="mt-3 md:mt-0 text-[#A9A1C9] text-sm max-w-md font-mono">
          Concrete benchmarks from timed programming contests and national hackathons.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ACHIEVEMENTS.map((item) => (
          <div
            key={item.title}
            className={`card-joy group flex flex-col justify-between p-6 rounded-3xl bg-[#141026] border border-[#2E2650] ${item.accentBorder}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-2xl bg-[#0A0714] border border-[#2E2650] group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                <span className={`font-mono text-2xl font-black ${item.metricColor} transition-colors`}>
                  {item.metric}
                </span>
              </div>

              <h3 className="font-bold text-lg text-[#F1EEFF] mb-1 group-hover:text-[#38A8FF] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs font-mono text-[#A9A1C9] mb-3">
                {item.subtitle}
              </p>
              <p className="text-xs text-[#F1EEFF]/85 leading-relaxed font-sans">
                {item.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#2E2650]">
              <a
                href={item.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-[#38A8FF] hover:underline"
              >
                <span>{item.proofLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
