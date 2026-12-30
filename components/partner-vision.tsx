"use client"

import React from "react"
import { HeartHandshake, Rocket, ShieldCheck, Sparkles } from "lucide-react"

const PILLARS = [
  {
    title: "Relentless Ownership",
    subtitle: "From blank canvas to shipped product",
    description:
      "I don't wait for perfect specs. Whether it's debugging production latency at Gigze or competing in 400,000+ applicant hackathons, I take full ownership until the system works reliably.",
    icon: <Rocket className="w-5 h-5 text-[#00B4D8]" />,
    accent: "hover:border-[#00B4D8]/70 hover:shadow-[0_12px_35px_rgba(0,180,216,0.16)]",
    tag: "Execution",
  },
  {
    title: "Deep Systems Clarity",
    subtitle: "Built to scale, never fragile",
    description:
      "With a patent-filed cross-vendor LLM memory protocol and Codeforces Expert fundamentals, I design architectures that stay fast, clean, and maintainable as your product grows.",
    icon: <ShieldCheck className="w-5 h-5 text-[#A855F7]" />,
    accent: "hover:border-[#A855F7]/70 hover:shadow-[0_12px_35px_rgba(168,85,247,0.16)]",
    tag: "Architecture",
  },
  {
    title: "Shared Prosperity",
    subtitle: "Your team ships faster & wins together",
    description:
      "Working alongside me means having a teammate who lifts the room—mentoring peers at E-Cell MIT AOE, automating bottlenecks, and turning ambitious ideas into measurable wins for everyone.",
    icon: <HeartHandshake className="w-5 h-5 text-[#FF4D6D]" />,
    accent: "hover:border-[#FF4D6D]/70 hover:shadow-[0_12px_35px_rgba(255,77,109,0.16)]",
    tag: "Partnership",
  },
]

export default function PartnerVision() {
  return (
    <section id="vision" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-5 border-b border-[#2E2650]">
        <div>
          <div className="inline-flex items-center gap-2 text-[#00B4D8] font-mono text-xs uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Working Together</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight jjk-gradient-text">
            What You Gain When We Build Together
          </h2>
        </div>
        <p className="mt-3 md:mt-0 text-[#A9A1C9] text-sm max-w-md font-mono">
          Code is only half the story—how we think, collaborate, and grow together defines the outcome.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className={`card-joy group p-6 sm:p-7 rounded-3xl bg-[#141026] border border-[#2E2650] flex flex-col justify-between ${pillar.accent}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-2xl bg-[#0A0714] border border-[#2E2650] group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#1E1838] border border-[#2E2650] text-[10px] font-mono uppercase tracking-wider text-[#A9A1C9]">
                  {pillar.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#F1EEFF] mb-1">{pillar.title}</h3>
              <p className="text-xs font-mono text-[#38A8FF] mb-3">{pillar.subtitle}</p>
              <p className="text-sm text-[#C9C2E6] leading-relaxed">{pillar.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
