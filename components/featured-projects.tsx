"use client"

import React, { useState } from "react"
import { ArrowUpRight, TrendingUp, Cpu, ChevronDown, ChevronUp, GitBranch, Lock } from "lucide-react"
import { GithubIcon } from "@/components/icons"

interface CaseStudy {
  problem: string
  architecture: string[]
  hardDecision: string
  measurement: string
}

interface Project {
  title: string
  tagline: string
  description: string
  metric: string
  metricLabel: string
  stack: string[]
  githubUrl?: string
  liveDemoUrl?: string
  privateNote?: string
  badge: string
  badgeColor: string
  caseStudy: CaseStudy
}

const PROJECTS: Project[] = [
  {
    title: "DARKSEID",
    tagline: "LangGraph Multi-Agent Runtime with Semantic Caching",
    description:
      "Standard multi-agent chains suffer from high tail latency and redundant token costs on semantically similar queries. DARKSEID runs deterministic agent state machines with a Redis semantic cache, reducing end-to-end latency by 35%.",
    metric: "-35%",
    metricLabel: "Latency Reduction Across 500+ Documents",
    stack: ["LangGraph", "FastAPI", "AWS Bedrock", "Qdrant", "Redis", "Docker"],
    privateNote: "Private Repo",
    badge: "Core Architecture",
    badgeColor: "bg-[#38A8FF]/10 text-[#38A8FF] border-[#38A8FF]/30",
    caseStudy: {
      problem: "Multi-hop RAG agents re-executed full retrieval and LLM chains even on semantically repeated queries, increasing response latency.",
      architecture: ["FastAPI SSE", "Redis Semantic Cache", "LangGraph StateGraph", "Qdrant Vector DB", "AWS Bedrock"],
      hardDecision: "Added a strict semantic cache lookup before graph execution with namespace isolation so cached hits return without risking cross-tenant context leakage.",
      measurement: "Measured end-to-end response latency against the uncached baseline across a 500+ document corpus (-35% orchestration latency, -42% retrieval latency).",
    },
  },
  {
    title: "GML Memory Protocol",
    tagline: "Cross-Vendor LLM Context Synchronization",
    description:
      "Switching between models (OpenAI, Anthropic, Gemini) typically loses conversation history or forces expensive raw context re-ingestion. This patent-filed protocol normalizes episodic memory into compact Protobuf vectors with 99.4% context recall parity.",
    metric: "99.4%",
    metricLabel: "Context Recall Parity Across Model Families",
    stack: ["Python", "pgvector", "FastAPI", "OpenAI SDK", "Anthropic API", "Protobuf"],
    privateNote: "Private (Patent Filed)",
    badge: "Patent Filed",
    badgeColor: "bg-white/10 text-white border-white/25",
    caseStudy: {
      problem: "Provider-specific message schemas and prompt formats lock agent state to one vendor, causing context drift when routing across models.",
      architecture: ["Model Adapter", "Episodic Extractor", "Protobuf Vectorizer", "pgvector Store", "Cross-Vendor Hydrator"],
      hardDecision: "Serialized canonical context into typed Protobuf embeddings rather than raw JSON chat logs so state transfers cleanly across OpenAI, Anthropic, and Gemini.",
      measurement: "Evaluated multi-turn handoffs across model families by scoring factual entity and intent recall before and after model switches (99.4% parity).",
    },
  },
  {
    title: "Hive Mind AI",
    tagline: "Distributed Multi-Agent Diagnostics",
    description:
      "Built for Build & Grow AI 2.0 (Rank 11 / 800+ teams). A distributed multi-agent system that ingests cloud error logs, runs concurrent root-cause hypotheses through debate agents, and surfaces traced diagnostics.",
    metric: "Rank 11",
    metricLabel: "National Finalist out of 800+ Teams",
    stack: ["Next.js", "TypeScript", "LangChain", "Celery", "Redis", "PostgreSQL"],
    privateNote: "Hackathon Build",
    badge: "Hackathon Finalist",
    badgeColor: "bg-[#38A8FF]/10 text-[#38A8FF] border-[#38A8FF]/30",
    caseStudy: {
      problem: "Single-agent log analyzers hallucinate root causes when correlating cascading microservice failures across traces and deployment logs.",
      architecture: ["Log Ingestor", "Celery Worker Pool", "Debate Agents (LangChain)", "Evidence Scorer", "Next.js Dashboard"],
      hardDecision: "Bounded agent debate rounds with mandatory log-line citations instead of open-ended loops to keep latency predictable and prevent unsupported guesses.",
      measurement: "Evaluated on multi-service failure scenarios and ranked 11th out of 800+ teams at Build & Grow AI 2.0.",
    },
  },
  {
    title: "Indic-Language RAG",
    tagline: "Bilingual Retrieval for Low-Resource Dialects",
    description:
      "Standard embedding models degrade on Indic scripts due to token fragmentation. Implemented a bilingual dense retrieval pipeline using IndicBERT / BGE-M3 and FAISS across 7 Indic languages with -42% retrieval latency.",
    metric: "-42%",
    metricLabel: "Retrieval Latency & +28% MRR Across 7 Languages",
    stack: ["HuggingFace", "PyTorch", "FAISS", "FastAPI", "BGE-M3", "Streamlit"],
    privateNote: "IEEE (In Preparation)",
    badge: "Research & Benchmarking",
    badgeColor: "bg-white/10 text-[#F1EEFF] border-white/20",
    caseStudy: {
      problem: "Subword tokenizers split Indic agglutinative words into fragments, dropping Recall@5 and increasing hallucinations in cross-lingual QA.",
      architecture: ["Indic Normalizer", "IndicBERT / BGE-M3", "FAISS Index", "Reranker", "Evaluation Harness"],
      hardDecision: "Paired dense IndicBERT/BGE-M3 embeddings with quantized FAISS indexing rather than sparse TF-IDF alone to balance semantic recall and query speed.",
      measurement: "Benchmarked across 7 Indic languages against TF-IDF baselines: 28.9% hallucination reduction, Recall@5 +22.2, F1 +12.8, and +28% MRR.",
    },
  },
]

export default function FeaturedProjects() {
  const [expandedTitle, setExpandedTitle] = useState<string | null>("DARKSEID")

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#2E2650]">
        <div>
          <div className="inline-flex items-center gap-2 text-[#38A8FF] font-mono text-xs uppercase tracking-wider mb-2">
            <Cpu className="w-4 h-4" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight jjk-gradient-text">
            Projects & Real-World Execution
          </h2>
        </div>
        <p className="mt-3 md:mt-0 text-[#A9A1C9] text-sm max-w-md font-mono">
          Problem, architecture, hard engineering decisions, and how each metric was measured.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {PROJECTS.map((project, idx) => {
          const jjkThemes = [
            "hover:border-[#38A8FF]/70 hover:shadow-[0_12px_35px_rgba(56,189,248,0.14)]",
            "hover:border-[#A855F7]/70 hover:shadow-[0_12px_35px_rgba(168,85,247,0.14)]",
            "hover:border-[#F43F5E]/70 hover:shadow-[0_12px_35px_rgba(244,63,94,0.14)]",
          ]
          const jjkHover = jjkThemes[idx % jjkThemes.length]
          const isOpen = expandedTitle === project.title

          return (
            <div
              key={project.title}
              className={`card-joy group relative flex flex-col justify-between rounded-3xl bg-[#141026] border border-[#2E2650] p-6 sm:p-8 ${jjkHover}`}
            >
              <div>
                {/* Header tags */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium border ${project.badgeColor}`}>
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className="p-2 text-[#A9A1C9] hover:text-[#38A8FF] hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    ) : project.privateNote ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0A0714] border border-[#2E2650] text-[10px] font-mono text-[#A9A1C9]">
                        <Lock className="w-3 h-3 text-[#38A8FF]" />
                        <span>{project.privateNote}</span>
                      </span>
                    ) : null}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Documentation & benchmark for ${project.title}`}
                        className="p-2 text-[#A9A1C9] hover:text-[#38A8FF] hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-2xl font-bold text-[#F1EEFF] mb-2 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-mono text-[#38A8FF] mb-3">{project.tagline}</p>
                <p className="text-sm text-[#C9C2E6] leading-relaxed mb-5">{project.description}</p>

                {/* Metric Card */}
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0A0714] border border-[#2E2650] mb-4 hover:border-[#38A8FF]/30 transition-colors">
                  <div className="text-2xl font-extrabold tracking-tight font-mono text-white">
                    {project.metric}
                  </div>
                  <div className="text-xs text-[#A9A1C9] flex items-center gap-1.5 font-mono">
                    <TrendingUp className="w-3.5 h-3.5 text-[#38A8FF] flex-shrink-0" />
                    <span>{project.metricLabel}</span>
                  </div>
                </div>

                {/* Expandable Case Study & Architecture Proof */}
                <div className="mb-5">
                  <button
                    type="button"
                    onClick={() => setExpandedTitle(isOpen ? null : project.title)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0A0714] border border-[#2E2650] hover:border-[#38A8FF]/50 text-xs font-mono font-semibold text-[#F1EEFF] transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 text-left">
                      <GitBranch className="w-3.5 h-3.5 text-[#38A8FF] flex-shrink-0" />
                      <span>Case Study: Architecture &amp; Measurement</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#38A8FF] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#A9A1C9] flex-shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-2.5 p-4 rounded-2xl bg-[#0A0714] border border-[#2E2650] space-y-3 text-xs leading-relaxed">
                      <div>
                        <span className="font-mono font-bold text-[#38A8FF] uppercase tracking-wider text-[10px]">Problem: </span>
                        <span className="text-[#C9C2E6]">{project.caseStudy.problem}</span>
                      </div>

                      <div>
                        <div className="font-mono font-bold text-[#38A8FF] uppercase tracking-wider text-[10px] mb-1.5">
                          Architecture Flow
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.caseStudy.architecture.map((node, nIdx) => (
                            <React.Fragment key={node}>
                              <span className="px-2 py-0.5 rounded-md bg-[#1E1838] border border-[#2E2650] font-mono text-[10.5px] text-[#F1EEFF]">
                                {node}
                              </span>
                              {nIdx < project.caseStudy.architecture.length - 1 && (
                                <span className="text-[#38A8FF] font-mono">→</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-mono font-bold text-[#38A8FF] uppercase tracking-wider text-[10px]">Hard Decision: </span>
                        <span className="text-[#C9C2E6]">{project.caseStudy.hardDecision}</span>
                      </div>

                      <div>
                        <span className="font-mono font-bold text-[#38A8FF] uppercase tracking-wider text-[10px]">How Measured: </span>
                        <span className="text-[#C9C2E6]">{project.caseStudy.measurement}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tech stack badge pills */}
              <div className="pt-4 border-t border-[#2E2650] flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs rounded-md bg-[#1E1838] text-[#C9C2E6] font-mono border border-[#2E2650] hover:text-[#F1EEFF] hover:border-[#38A8FF]/40 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
