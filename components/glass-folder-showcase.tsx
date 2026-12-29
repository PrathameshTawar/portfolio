"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import GlassFolder, { FolderFile } from "@/components/ui/glass-folder-cards"
import { Sparkles, ArrowUpRight } from "lucide-react"

const AGENT_FILES: FolderFile[] = [
  {
    name: "DARKSEID Engine",
    meta: "LangGraph · p95 -35%",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
    href: "https://github.com/PrathameshTawar/darkseid-rag",
  },
  {
    name: "StateGraph Spec",
    meta: "Python · 12 Nodes",
    art: "dusk",
    href: "https://github.com/PrathameshTawar/darkseid-rag",
  },
  {
    name: "Redis Cache Layer",
    meta: "Cosine Sim >= 0.94",
    href: "https://github.com/PrathameshTawar/darkseid-rag",
  },
  {
    name: "Bedrock Streaming",
    meta: "FastAPI SSE · 120ms TTFT",
    art: "aurora",
    href: "https://github.com/PrathameshTawar/darkseid-rag",
  },
]

const PATENT_FILES: FolderFile[] = [
  {
    name: "GML Memory Protocol",
    meta: "Patent Filed · Cross-LLM",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80",
    href: "https://github.com/PrathameshTawar/portfolio",
  },
  {
    name: "Indic RAG Paper",
    meta: "IEEE ICONAT/ICCCNT",
    href: "https://github.com/PrathameshTawar/indic-rag",
  },
  {
    name: "Attention Sync Matrix",
    meta: "Protobuf · 99.4% Recall",
    art: "glacier",
    href: "https://github.com/PrathameshTawar/portfolio",
  },
  {
    name: "BGE-M3 Benchmark",
    meta: "MRR +28% vs Vanilla",
    href: "https://github.com/PrathameshTawar/translations-",
  },
]

const HONOR_FILES: FolderFile[] = [
  {
    name: "Codeforces Expert",
    meta: "1650+ Max Rating",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600&auto=format&fit=crop&q=80",
    href: "https://github.com/PrathameshTawar",
  },
  {
    name: "Build & Grow AI",
    meta: "Rank 11 / 800+ Teams",
    art: "ember",
    href: "https://github.com/PrathameshTawar/hivemind-ai",
  },
  {
    name: "AI for Bharat",
    meta: "Semifinalist · Vernacular AI",
    href: "https://github.com/PrathameshTawar/hivemind-ai",
  },
  {
    name: "Meta Hackathon",
    meta: "Top 0.5% · India Rank 2",
    art: "dusk",
    href: "https://github.com/PrathameshTawar",
  },
]

const EXCLUDED_REPOS = new Set([
  "et",
  "vs-extention",
  "open",
  "wind-",
  "cursor-",
  "open-testing-",
  "cursor-testing",
  "wind-testing-",
  "winding-",
  "codex-",
  "claude-",
])

const FALLBACK_PROJECT_FILES: FolderFile[] = [
  { name: "First GitHub Repo", meta: "Chronological #01", art: "glacier", href: "/projects" },
  { name: "SwarmIQ", meta: "225 Passing Tests", art: "aurora", href: "/projects" },
  { name: "Monarch", meta: "LangGraph + MCP", art: "dusk", href: "/projects" },
  { name: "All Repositories", meta: "Live GitHub Sync", art: "ember", href: "/projects" },
]

export default function GlassFolderShowcase() {
  const router = useRouter()
  const [isLightMode, setIsLightMode] = useState(false)
  const [repoCount, setRepoCount] = useState<number | null>(null)
  const [projectFiles, setProjectFiles] = useState<FolderFile[]>(FALLBACK_PROJECT_FILES)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const syncTheme = () => {
        setIsLightMode(document.documentElement.classList.contains("light"))
      }
      syncTheme()
      const observer = new MutationObserver(syncTheme)
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
      return () => observer.disconnect()
    }
  }, [])

  useEffect(() => {
    let active = true
    fetch("https://api.github.com/users/PrathameshTawar/repos?per_page=100&sort=created&direction=asc", {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Array<{ name: string; language: string | null; html_url: string; created_at: string }> | null) => {
        if (!active || !Array.isArray(data) || data.length === 0) return
        const filtered = data.filter((r) => !EXCLUDED_REPOS.has(r.name))
        if (filtered.length === 0) return
        setRepoCount(filtered.length)
        const sample = [filtered[0], ...filtered.slice(-3)].slice(0, 4)
        const arts = ["glacier", "aurora", "dusk", "ember"] as const
        setProjectFiles(
          sample.map((repo, idx) => ({
            name: repo.name,
            meta: repo.language || new Date(repo.created_at).getFullYear().toString(),
            art: arts[idx % arts.length],
            href: repo.html_url,
          }))
        )
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="proof-of-work" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#0A0714]">
      {/* Background subtle grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(#F1EEFF 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#38A8FF]/5 rounded-full blur-[140px] opacity-60"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141026] text-[#F1EEFF] border border-[#2E2650] text-xs font-mono font-medium shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#38A8FF]" />
              <span>Interactive Living Artifacts</span>
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F1EEFF] mb-4">
            Interactive Proof-of-Work Vault
          </h2>
          <p className="text-[#A9A1C9] text-sm sm:text-base leading-relaxed font-mono">
            Tangible proof is better than static bullet points. Explore live system architectures, patent specifications, competitive benchmarks, and your full chronological GitHub archive.
          </p>
        </div>

        {/* 3 Glass Folders above */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-16 items-end justify-items-center">
          <GlassFolder
            label="Agent Architectures"
            tone={isLightMode ? "light" : "dark"}
            art="ember"
            seed={7}
            appearDelay={0}
            action="none"
            files={AGENT_FILES}
          />

          <GlassFolder
            label="Patents & Research"
            tone={isLightMode ? "light" : "dark"}
            art="aurora"
            seed={19}
            action="none"
            labelPlacement="top-left"
            appearDelay={120}
            files={PATENT_FILES}
          />

          <GlassFolder
            label="Competitive Honors"
            tone={isLightMode ? "light" : "dark"}
            art="verdant"
            seed={42}
            action="none"
            labelPlacement="top-right"
            appearDelay={240}
            files={HONOR_FILES}
          />
        </div>

        {/* Projects GlassFolder centered below — clicking opens /projects */}
        <div className="mt-16 flex justify-center">
          <div
            onClickCapture={(e) => {
              e.preventDefault()
              e.stopPropagation()
              router.push("/projects")
            }}
            onKeyDownCapture={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                e.stopPropagation()
                router.push("/projects")
              }
            }}
            className="cursor-pointer group flex flex-col items-center"
            title="Open full chronological GitHub projects archive"
          >
            <GlassFolder
              label="Projects"
              meta={repoCount !== null ? `${repoCount} GitHub repos · Live` : "All GitHub repos · Live"}
              tone={isLightMode ? "light" : "dark"}
              art="glacier"
              seed={88}
              action="none"
              appearDelay={360}
              files={projectFiles}
            />
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-mono text-[#38A8FF] group-hover:underline">
              <span>Open Full Timeline</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
