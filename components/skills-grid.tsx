"use client"

import React, { useState } from "react"
import { Bot, Layers, Cloud, Code2, Sparkles } from "lucide-react"

interface SkillCategory {
  id: string
  title: string
  icon: React.ReactNode
  description: string
  skills: { name: string; highlight?: boolean }[]
}

const CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    title: "AI & LLM Engineering",
    icon: <Bot className="w-5 h-5 text-[#00B4D8]" />,
    description: "Frameworks and infrastructure I use to build agent state machines, vector search, and model sync.",
    skills: [
      { name: "LangGraph", highlight: true },
      { name: "RAG Pipelines", highlight: true },
      { name: "AWS Bedrock", highlight: true },
      { name: "Qdrant / pgvector", highlight: true },
      { name: "Whisper STT" },
      { name: "Redis Semantic Cache", highlight: true },
      { name: "BGE-M3 / FAISS" },
      { name: "Hugging Face" },
      { name: "LLM Memory Protocols", highlight: true },
      { name: "Evaluation & Benchmarks" },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack & Backend",
    icon: <Cloud className="w-5 h-5 text-[#A855F7]" />,
    description: "Production web applications, asynchronous task workers, and database optimization.",
    skills: [
      { name: "TypeScript", highlight: true },
      { name: "Python", highlight: true },
      { name: "FastAPI", highlight: true },
      { name: "Next.js & React 19", highlight: true },
      { name: "Docker", highlight: true },
      { name: "PostgreSQL & HNSW" },
      { name: "Redis & Celery" },
      { name: "Tailwind CSS" },
      { name: "Server-Sent Events (SSE)" },
      { name: "AWS (Lambda, S3)" },
    ],
  },
  {
    id: "cs",
    title: "Algorithms & CS Core",
    icon: <Code2 className="w-5 h-5 text-[#FF4D6D]" />,
    description: "Competitive programming and deep computer science fundamentals under strict constraints.",
    skills: [
      { name: "Codeforces Expert (1650+)", highlight: true },
      { name: "300+ LeetCode Solved", highlight: true },
      { name: "C++", highlight: true },
      { name: "Graph Theory" },
      { name: "Dynamic Programming" },
      { name: "Distributed Systems" },
      { name: "Protobuf Serialization" },
      { name: "Concurrency & Memory" },
    ],
  },
]

const MARQUEE_ITEMS = [
  "Python",
  "TypeScript",
  "LangGraph",
  "FastAPI",
  "Next.js",
  "React",
  "AWS Bedrock",
  "PostgreSQL",
  "pgvector",
  "Qdrant",
  "Redis",
  "FAISS",
  "Docker",
  "C++",
  "PyTorch",
]

export default function SkillsGrid() {
  const [activeTab, setActiveTab] = useState<string>("all")

  const visibleCategories =
    activeTab === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === activeTab)

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-[#2E2650]">
        <div>
          <div className="inline-flex items-center gap-2 text-[#38A8FF] font-mono text-xs uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4" />
            <span>Tech Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight jjk-gradient-text">
            Skills &amp; Everyday Toolkit
          </h2>
        </div>
        <p className="mt-3 md:mt-0 text-[#A9A1C9] text-sm max-w-md font-mono">
          Instant filterable stack — no extra scrolling needed.
        </p>
      </div>

      {/* Smooth GPU Marquee Ribbon (inspired by friend's CV) */}
      <div className="mb-8 overflow-hidden rounded-2xl bg-[#141026] border border-[#2E2650] py-3">
        <div className="animate-marquee flex items-center gap-3 px-3">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="px-3.5 py-1.5 rounded-xl bg-[#0A0714] border border-[#2E2650] font-mono text-xs text-[#F1EEFF] whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {[
          { id: "all", label: "All Categories" },
          { id: "ai", label: "AI & LLM" },
          { id: "fullstack", label: "Full-Stack & Cloud" },
          { id: "cs", label: "Algorithms & CS" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-[#00B4D8] text-[#0A0714] shadow-[0_0_18px_rgba(0,180,216,0.3)]"
                : "bg-[#141026] text-[#A9A1C9] border border-[#2E2650] hover:text-[#F1EEFF] hover:border-[#38A8FF]/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className={`grid grid-cols-1 gap-6 sm:gap-8 ${
          visibleCategories.length === 1 ? "max-w-2xl mx-auto" : "md:grid-cols-3"
        }`}
      >
        {visibleCategories.map((category, idx) => {
          const jjkCards = [
            "hover:border-[#00B4D8]/70 hover:shadow-[0_12px_35px_rgba(0,180,216,0.14)]",
            "hover:border-[#A855F7]/70 hover:shadow-[0_12px_35px_rgba(168,85,247,0.14)]",
            "hover:border-[#FF4D6D]/70 hover:shadow-[0_12px_35px_rgba(255,77,109,0.14)]",
          ]
          return (
            <div
              key={category.title}
              className={`card-joy flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-[#141026] border border-[#2E2650] ${jjkCards[idx % jjkCards.length]}`}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-2xl bg-[#0A0714] border border-[#2E2650]">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-lg text-[#F1EEFF] tracking-tight">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-[#A9A1C9] mb-6 leading-relaxed font-sans">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                        skill.highlight
                          ? "bg-[#38A8FF]/10 text-[#38A8FF] border border-[#38A8FF]/30 font-semibold hover:bg-[#38A8FF]/20"
                          : "bg-[#1E1838] text-[#F1EEFF]/90 border border-[#2E2650] hover:border-[#38A8FF]/40 hover:text-[#FFFFFF]"
                      }`}
                    >
                      {skill.highlight && <Sparkles className="w-3 h-3 flex-shrink-0 text-[#38A8FF]" />}
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
