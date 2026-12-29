"use client"

import React, { useState } from "react"
import { Mail, Copy, Check, Send, Sparkles } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons"

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const email = "tawareprathamesh1010@gmail.com"

  const copyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="rounded-3xl bg-[#141026] border border-[#2E2650] p-8 sm:p-12 relative overflow-hidden shadow-2xl hover:border-[#38A8FF]/40 hover:shadow-[0_0_30px_rgba(56,168,255,0.08)] transition-all duration-300">
        {/* Ambient subtle glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 bg-[#38A8FF]/10 rounded-full blur-[120px]"
        />

        <div className="relative text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0714] text-[#F1EEFF] border border-[#2E2650] text-xs font-mono font-medium mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#38A8FF]" />
            <span>Get in Touch</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#F1EEFF] mb-4">
            Let&apos;s Build Something
          </h2>

          <p className="text-[#A9A1C9] text-sm sm:text-base leading-relaxed mb-8 font-sans">
            Have a project in mind, an engineering role to fill, or want to discuss multi-agent systems and memory sync? Drop me an email or find me on GitHub.
          </p>

          {/* Email action card */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#0A0714] border border-[#2E2650] w-full max-w-xl mx-auto mb-8 shadow-inner">
            <div className="flex items-center gap-2 px-3 py-2 font-mono text-xs sm:text-sm text-[#F1EEFF] min-w-0 max-w-full">
              <Mail className="w-4 h-4 text-[#38A8FF] flex-shrink-0" />
              <span className="truncate sm:overflow-visible">{email}</span>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E1838] hover:bg-[#2E2650] text-xs font-medium text-[#F1EEFF] border border-[#2E2650] hover:border-[#38A8FF]/40 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#38A8FF]" /> : <Copy className="w-3.5 h-3.5 text-[#A9A1C9]" />}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F1EEFF] text-[#0A0714] text-xs font-semibold shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm text-[#A9A1C9] font-mono">
            <a
              href="https://github.com/PrathameshTawar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E1838] hover:bg-[#2E2650] text-[#F1EEFF] border border-[#2E2650] hover:border-[#38A8FF]/40 transition-colors text-xs"
            >
              <GithubIcon className="w-4 h-4 text-[#38A8FF]" />
              <span>github.com/PrathameshTawar</span>
            </a>
            <a
              href="https://www.linkedin.com/in/prathamesh-taware-39bab8288"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E1838] hover:bg-[#2E2650] text-[#F1EEFF] border border-[#2E2650] hover:border-[#38A8FF]/40 transition-colors text-xs"
            >
              <LinkedinIcon className="w-4 h-4 text-[#38A8FF]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
