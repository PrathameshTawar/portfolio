"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Mail, Copy, Check, Send, Sparkles, Phone, FolderGit2, FileText, Link2 } from "lucide-react"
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
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="rounded-3xl bg-[#141026] border border-[#2E2650] p-7 sm:p-12 relative overflow-hidden shadow-2xl hover:border-[#00B4D8]/50 transition-all duration-300">
        {/* Ambient subtle glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 bg-[#A855F7]/15 rounded-full blur-[120px]"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Human invitation & direct email */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0714] text-[#F1EEFF] border border-[#2E2650] text-xs font-mono font-medium mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#00B4D8]" />
              <span>Let&apos;s Build Your Next Milestone</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight jjk-gradient-text mb-4 mx-auto lg:mx-0">
              Let&apos;s Connect
            </h2>

            <p className="text-[#C9C2E6] text-sm sm:text-base leading-relaxed mb-7 font-sans max-w-lg mx-auto lg:mx-0">
              If you want an engineer who brings energy, ownership, and real systems depth to your team—let&apos;s talk. Together we&apos;ll ship faster and build something lasting.
            </p>

            {/* Email action card */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#0A0714] border border-[#2E2650] w-full max-w-xl mx-auto lg:mx-0 shadow-inner">
              <div className="flex items-center gap-2 px-3 py-2 font-mono text-xs sm:text-sm text-[#F1EEFF] min-w-0 max-w-full">
                <Mail className="w-4 h-4 text-[#00B4D8] flex-shrink-0" />
                <span className="truncate sm:overflow-visible">{email}</span>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto justify-center flex-shrink-0">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1E1838] hover:bg-[#2E2650] text-xs font-medium text-[#F1EEFF] border border-[#2E2650] hover:border-[#00B4D8]/40 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#00B4D8]" /> : <Copy className="w-3.5 h-3.5 text-[#A9A1C9]" />}
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F1EEFF] text-[#0A0714] text-xs font-semibold shadow-sm transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Connect Hub (inspired by friend's CV) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-sm">
              <a
                href="https://www.linkedin.com/in/prathamesh-taware-39bab8288"
                target="_blank"
                rel="noopener noreferrer"
                className="card-joy flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#38A8FF] text-xs font-mono text-[#F1EEFF]"
              >
                <LinkedinIcon className="w-5 h-5 text-[#38A8FF]" />
                <span>LinkedIn</span>
              </a>

              <a
                href="tel:+918208199820"
                className="card-joy flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#00B4D8] text-xs font-mono text-[#F1EEFF]"
              >
                <Phone className="w-5 h-5 text-[#00B4D8]" />
                <span>Phone</span>
              </a>

              <a
                href={`mailto:${email}`}
                className="card-joy flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#A855F7] text-xs font-mono text-[#F1EEFF]"
              >
                <Mail className="w-5 h-5 text-[#A855F7]" />
                <span>Mail</span>
              </a>

              <Link
                href="/projects"
                className="card-joy flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#FF4D6D] text-xs font-mono text-[#F1EEFF]"
              >
                <FolderGit2 className="w-5 h-5 text-[#FF4D6D]" />
                <span>Projects</span>
              </Link>

              <div className="flex flex-col items-center justify-center gap-1 p-4 rounded-2xl bg-gradient-to-br from-[#00B4D8] via-[#A855F7] to-[#FF4D6D] text-white font-mono text-xs font-bold shadow-[0_0_25px_rgba(168,85,247,0.35)]">
                <Link2 className="w-5 h-5" />
                <span>Connect</span>
              </div>

              <a
                href="https://github.com/PrathameshTawar"
                target="_blank"
                rel="noopener noreferrer"
                className="card-joy flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl bg-[#0A0714] border border-[#2E2650] hover:border-[#38A8FF] text-xs font-mono text-[#F1EEFF]"
              >
                <GithubIcon className="w-5 h-5 text-[#38A8FF]" />
                <span>GitHub</span>
              </a>
            </div>

            <a
              href="/Prathamesh_Taware_Resume.pdf"
              download="Prathamesh_Taware_Resume.pdf"
              className="mt-4 inline-flex items-center gap-2 text-xs font-mono text-[#00B4D8] hover:underline"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
