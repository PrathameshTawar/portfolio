"use client"

import React, { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ArrowLeft, ArrowUpRight, Calendar, Clock, GitFork, RefreshCw, Star, ArrowUpDown, FolderGit2 } from "lucide-react"
import { GithubIcon } from "@/components/icons"

interface GitHubRepo {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  created_at: string
  updated_at: string
  pushed_at: string
  topics?: string[]
  fork: boolean
}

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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export default function ProjectsArchivePage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [order, setOrder] = useState<"asc" | "desc">("asc")
  const [selectedLang, setSelectedLang] = useState<string>("All")
  const [lastSynced, setLastSynced] = useState<string>("")

  const fetchRepos = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const all: GitHubRepo[] = []
      let page = 1
      while (page <= 5) {
        const res = await fetch(
          `https://api.github.com/users/PrathameshTawar/repos?per_page=100&page=${page}&sort=created&direction=asc`,
          { cache: "no-store" }
        )
        if (!res.ok) {
          throw new Error(`GitHub API returned ${res.status}`)
        }
        const batch: GitHubRepo[] = await res.json()
        all.push(...batch)
        if (batch.length < 100) break
        page += 1
      }

      // Exclude unwanted repos and sort chronologically by created_at ascending (first project -> latest)
      const visible = all.filter((r) => !EXCLUDED_REPOS.has(r.name))
      visible.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
      setRepos(visible)
      setLastSynced(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load repositories from GitHub")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRepos()
  }, [fetchRepos])

  const languages = ["All", ...Array.from(new Set(repos.map((r) => r.language).filter((l): l is string => Boolean(l))))]

  const orderedRepos = order === "asc" ? repos : [...repos].reverse()
  const filteredRepos =
    selectedLang === "All" ? orderedRepos : orderedRepos.filter((r) => r.language === selectedLang)

  return (
    <main className="min-h-screen flex flex-col bg-background text-foreground relative">
      <Navbar />

      <div className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        {/* Top Navigation & Live Sync Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/#proof-of-work"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141026] border border-[#2E2650] text-xs font-mono text-[#F1EEFF] hover:border-[#38A8FF] transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#38A8FF]" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141026] border border-[#2E2650] text-xs font-mono text-[#A9A1C9]">
              <span className="w-2 h-2 rounded-full bg-[#38A8FF] animate-pulse" />
              <span>Live GitHub Sync{lastSynced ? ` · ${lastSynced}` : ""}</span>
            </span>
            <button
              type="button"
              onClick={fetchRepos}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141026] border border-[#2E2650] text-xs font-mono text-[#F1EEFF] hover:border-[#38A8FF] transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#38A8FF] ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Page Title */}
        <div className="mb-10 pb-6 border-b border-[#2E2650]">
          <div className="inline-flex items-center gap-2 text-[#38A8FF] font-mono text-xs uppercase tracking-wider mb-2">
            <FolderGit2 className="w-4 h-4" />
            <span>Complete Chronological Archive · {repos.length} Repositories</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight jjk-text mb-3">
            All GitHub Projects (Start to Present)
          </h1>
          <p className="text-sm sm:text-base text-[#A9A1C9] font-mono max-w-3xl">
            Automatically synced with{" "}
            <a
              href="https://github.com/PrathameshTawar?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38A8FF] hover:underline"
            >
              github.com/PrathameshTawar
            </a>
            . Every new repository or push appears here in exact chronological order from project #01.
          </p>
        </div>

        {/* Controls: Order Toggle & Language Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={() => setOrder((prev) => (prev === "asc" ? "desc" : "asc"))}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141026] border border-[#2E2650] text-xs font-mono font-semibold text-[#F1EEFF] hover:border-[#A855F7] transition-all cursor-pointer w-fit"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>{order === "asc" ? "Order: First Project → Latest" : "Order: Latest → First Project"}</span>
          </button>

          <div className="flex flex-wrap gap-1.5">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                  selectedLang === lang
                    ? "bg-[#38A8FF] text-[#0A0714] font-bold"
                    : "bg-[#141026] text-[#A9A1C9] border border-[#2E2650] hover:text-[#F1EEFF]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Loading / Error / Timeline */}
        {loading && repos.length === 0 ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-32 rounded-3xl bg-[#141026] border border-[#2E2650] animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="p-8 rounded-3xl bg-[#141026] border border-[#FF4D6D]/50 text-center">
            <p className="text-sm font-mono text-[#FF6B85] mb-4">{error}</p>
            <button
              type="button"
              onClick={fetchRepos}
              className="px-4 py-2 rounded-xl bg-[#38A8FF] text-[#0A0714] font-mono text-xs font-bold cursor-pointer"
            >
              Retry GitHub Fetch
            </button>
          </div>
        ) : (
          <div className="relative border-l-2 border-[#2E2650] ml-3 sm:ml-6 space-y-6">
            {filteredRepos.map((repo) => {
              const originalIndex = repos.findIndex((r) => r.id === repo.id) + 1
              const numLabel = String(originalIndex).padStart(2, "0")
              const themeIdx = (originalIndex - 1) % 3
              const accentClass =
                themeIdx === 0
                  ? "hover:border-[#38A8FF] hover:shadow-[0_0_28px_rgba(56,168,255,0.2)]"
                  : themeIdx === 1
                  ? "hover:border-[#C084FC] hover:shadow-[0_0_28px_rgba(192,132,252,0.2)]"
                  : "hover:border-[#FF6B85] hover:shadow-[0_0_28px_rgba(255,107,133,0.2)]"
              const badgeTextClass =
                themeIdx === 0 ? "text-[#38A8FF]" : themeIdx === 1 ? "text-[#C084FC]" : "text-[#FF6B85]"

              return (
                <div key={repo.id} className="relative pl-6 sm:pl-9">
                  {/* Chronological Index Node */}
                  <div
                    className={`absolute -left-[17px] top-6 w-8 h-8 rounded-full bg-[#141026] border-2 border-[#2E2650] flex items-center justify-center font-mono text-[11px] font-bold ${badgeTextClass}`}
                  >
                    {numLabel}
                  </div>

                  <div className={`card-joy p-5 sm:p-6 rounded-3xl bg-[#141026] border border-[#2E2650] ${accentClass}`}>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-lg sm:text-xl font-bold text-[#F1EEFF] hover:underline inline-flex items-center gap-1.5 ${badgeTextClass}`}
                          >
                            <span>{repo.name}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                          {repo.fork && (
                            <span className="px-2 py-0.5 rounded-md bg-[#1E1838] border border-[#2E2650] text-[10px] font-mono text-[#A9A1C9]">
                              Fork
                            </span>
                          )}
                          {originalIndex === 1 && (
                            <span className="px-2 py-0.5 rounded-md bg-[#38A8FF]/15 border border-[#38A8FF]/40 text-[10px] font-mono text-[#38A8FF] font-semibold">
                              First Project
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#C9C2E6] leading-relaxed">
                          {repo.description || "Repository on GitHub — click to inspect source code and commit history."}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {repo.homepage && (
                          <a
                            href={repo.homepage.startsWith("http") ? repo.homepage : `https://${repo.homepage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1E1838] border border-[#2E2650] text-xs font-mono text-[#F1EEFF] hover:border-[#38A8FF] transition-colors"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-[#0A0714] text-xs font-mono font-bold hover:bg-[#F1EEFF] transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Metadata Footer */}
                    <div className="mt-4 pt-3 border-t border-[#2E2650] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[#A9A1C9]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#38A8FF]" />
                        <span>Created {formatDate(repo.created_at)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#C084FC]" />
                        <span>Last push {formatDate(repo.pushed_at)}</span>
                      </span>
                      {repo.language && (
                        <span className="px-2 py-0.5 rounded-md bg-[#1E1838] border border-[#2E2650] text-[#F1EEFF]">
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[#FBBF24]" />
                          <span>{repo.stargazers_count}</span>
                        </span>
                      )}
                      {repo.forks_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" />
                          <span>{repo.forks_count}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
