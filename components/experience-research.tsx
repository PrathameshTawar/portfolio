"use client"

import React from "react"
import { Briefcase, BookOpen, Award, Calendar, MapPin } from "lucide-react"

interface ExperienceItem {
  type: "experience" | "research" | "patent"
  title: string
  organization: string
  period: string
  location?: string
  bullets: string[]
  tags: string[]
}

const TIMELINE: ExperienceItem[] = [
  {
    type: "patent",
    title: "Cross-Vendor LLM Memory Sync Protocol (Patent Filed)",
    organization: "Independent Research & Patent Filing",
    period: "2024 - Present",
    bullets: [
      "Designed an episodic memory normalization protocol that serializes dialogue context into unified Protobuf embeddings, enabling zero-drift handoffs across Claude 3.5, GPT-4o, and Llama 3.",
      "Benchmarked 99.4% context recall parity on multi-turn dialogue evaluations without model retraining.",
      "Reduced cold-start context ingestion latency by 45% compared to raw conversational prompt re-feeding.",
    ],
    tags: ["Patent", "Memory Architectures", "Embeddings", "Protobuf"],
  },
  {
    type: "experience",
    title: "AI Engineer",
    organization: "Gigze (Microsoft-backed startup)",
    period: "Feb 2026 - Present",
    location: "Remote",
    bullets: [
      "Build deterministic agentic AI pipelines and multi-agent RAG infrastructure using LangGraph, FastAPI, and AWS Bedrock; reduced latency by 35% against baseline.",
      "Engineered asynchronous task pipelines using FastAPI, Celery, and Redis, lowering p99 API response times from 3.2s to 850ms.",
      "Implemented semantic search on PostgreSQL using pgvector with tuned HNSW indexes and responsive React / Next.js interfaces.",
    ],
    tags: ["LangGraph", "FastAPI", "AWS Bedrock", "React", "Next.js", "pgvector"],
  },
  {
    type: "research",
    title: "Efficient RAG for Indic-Language QA (IEEE ICONAT/ICCCNT)",
    organization: "IEEE ICONAT / ICCCNT (In Preparation)",
    period: "2024 - Present",
    bullets: [
      "Analyzed dense retrieval degradation caused by tokenization fragmentation in 7 Indic languages (Hindi, Marathi, Bengali, Gujarati, Kannada, Tamil, Telugu).",
      "Implemented a bilingual dense retrieval pipeline with IndicBERT, BGE-M3, and quantized FAISS, improving MRR by +28%, Recall@5 by +22.2, and cutting hallucinations by 28.9%.",
      "Published reproducible benchmarking scripts and an interactive Flask + React / Streamlit dashboard.",
    ],
    tags: ["IEEE", "RAG", "BGE-M3", "FAISS", "Cross-Lingual", "PyTorch"],
  },
  {
    type: "research",
    title: "B.Tech, Computer Engineering & BS, Data Science",
    organization: "MIT Academy of Engineering, Pune · IIT Madras",
    period: "2023 - Present",
    bullets: [
      "Pursuing B.Tech in Computer Engineering at MIT Academy of Engineering (MIT AOE), Pune.",
      "Pursuing BS in Data Science & Applications (Online) at Indian Institute of Technology (IIT) Madras.",
    ],
    tags: ["IIT Madras", "MIT AOE", "Computer Engineering", "Data Science"],
  },
]

export default function ExperienceResearch() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#1E3531]">
        <div>
          <div className="inline-flex items-center gap-2 text-[#2DD4BF] font-mono text-xs uppercase tracking-wider mb-2">
            <Briefcase className="w-4 h-4" />
            <span>Track Record · 04 / 07</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#E6F4F1]">
            Experience, Patents & Research
          </h2>
        </div>
        <p className="mt-3 md:mt-0 text-[#8FB0AA] text-sm max-w-md font-mono">
          Production software engineering, patent-backed LLM systems research, and algorithmic benchmarks.
        </p>
      </div>

      <div className="relative border-l-2 border-[#1E3531] ml-4 sm:ml-6 space-y-12">
        {TIMELINE.map((item, index) => {
          const isPatent = item.type === "patent"
          const isResearch = item.type === "research"

          return (
            <div key={item.title + index} className="relative pl-6 sm:pl-8 group">
              {/* Timeline marker icon */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#0E1F1C] border-2 border-[#1E3531] text-[#2DD4BF] group-hover:border-[#2DD4BF]/60 group-hover:shadow-[0_0_15px_rgba(45,212,191,0.25)] flex items-center justify-center transition-all group-hover:scale-110">
                {isPatent ? (
                  <Award className="w-3.5 h-3.5" />
                ) : isResearch ? (
                  <BookOpen className="w-3.5 h-3.5" />
                ) : (
                  <Briefcase className="w-3.5 h-3.5" />
                )}
              </div>

              {/* Content card */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#0E1F1C] border border-[#1E3531] hover:border-[#2DD4BF]/50 hover:shadow-[0_0_25px_rgba(45,212,191,0.08)] transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-[#E6F4F1] group-hover:text-[#2DD4BF] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-[#8FB0AA] font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                    {item.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-sm font-semibold mb-4 text-[#2DD4BF] font-mono">
                  {item.organization}
                </div>

                <ul className="space-y-2 mb-5">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-sm text-[#E6F4F1]/90 flex items-start gap-2.5 leading-relaxed font-sans">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 bg-[#2DD4BF]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-[#1E3531]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-[#142926] text-[#E6F4F1] font-mono border border-[#1E3531] hover:border-[#2DD4BF]/40 transition-colors"
                    >
                      {tag}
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
