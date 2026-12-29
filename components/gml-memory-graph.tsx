"use client"

import React, { useEffect, useRef } from "react"

interface Node3D {
  label: string
  sublabel: string
  x: number
  y: number
  z: number
  color: string
  phase: number
}

/**
 * Plain-canvas 3D GML Memory Graph illustrating three LLM families
 * (GPT-4o, Claude 3.5, Gemini) sharing one canonical memory core.
 */
export default function GmlMemoryGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animId = 0
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.5,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.5,
      }
    }
    canvas.addEventListener("mousemove", onMouseMove)

    const render = () => {
      t += 0.014
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const cx = w / 2
      const cy = h / 2
      const isLight = document.documentElement.classList.contains("light")

      const accent = isLight ? "#0F766E" : "#2DD4BF"
      const accentRgba = isLight ? "15, 118, 110" : "45, 212, 191"
      const textMain = isLight ? "#0F172A" : "#E6F4F1"
      const textMuted = isLight ? "#64748B" : "#8FB0AA"
      const nodeBg = isLight ? "rgba(255,255,255,0.92)" : "rgba(14,31,28,0.92)"

      ctx.clearRect(0, 0, w, h)

      const rotY = t * 0.55 + mouseRef.current.x
      const rotX = 0.28 + Math.sin(t * 0.4) * 0.12 + mouseRef.current.y
      const radius = Math.min(w, h) * 0.34

      const models: Node3D[] = [
        { label: "GPT-4o", sublabel: "OpenAI", x: 0, y: 0, z: 0, color: accent, phase: 0 },
        { label: "Claude 3.5", sublabel: "Anthropic", x: 0, y: 0, z: 0, color: accent, phase: (Math.PI * 2) / 3 },
        { label: "Gemini", sublabel: "Google", x: 0, y: 0, z: 0, color: accent, phase: (Math.PI * 4) / 3 },
      ]

      const project = (x: number, y: number, z: number) => {
        // Rotate around Y
        const x1 = x * Math.cos(rotY) - z * Math.sin(rotY)
        const z1 = x * Math.sin(rotY) + z * Math.cos(rotY)
        // Rotate around X
        const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX)
        const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX)
        const fov = 340
        const scale = fov / (fov + z2 + 90)
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          scale,
          z: z2,
        }
      }

      // Compute 3D positions for the 3 orbiting models
      const projectedModels = models.map((m, idx) => {
        const angle = m.phase
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = Math.sin(t * 1.1 + idx * 2.1) * 16
        return { ...m, ...project(x, y, z) }
      })

      const core = project(0, 0, 0)

      // Subtle orbital ring
      ctx.beginPath()
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2
        const p = project(Math.cos(a) * radius, 0, Math.sin(a) * radius)
        if (i === 0) ctx.moveTo(p.sx, p.sy)
        else ctx.lineTo(p.sx, p.sy)
      }
      ctx.strokeStyle = `rgba(${accentRgba}, 0.16)`
      ctx.lineWidth = 1
      ctx.setLineDash([4, 4])
      ctx.stroke()
      ctx.setLineDash([])

      // Edges & Protobuf memory packets between each model and the GML core
      projectedModels.forEach((m, idx) => {
        ctx.beginPath()
        ctx.moveTo(core.sx, core.sy)
        ctx.lineTo(m.sx, m.sy)
        ctx.strokeStyle = `rgba(${accentRgba}, ${0.32 + m.scale * 0.25})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Animated memory packet traveling along the edge
        const pT = (t * 0.6 + idx * 0.33) % 1
        const pingPong = pT < 0.5 ? pT * 2 : (1 - pT) * 2
        const px = core.sx + (m.sx - core.sx) * pingPong
        const py = core.sy + (m.sy - core.sy) * pingPong

        ctx.beginPath()
        ctx.arc(px, py, 3.2, 0, Math.PI * 2)
        ctx.fillStyle = accent
        ctx.fill()
      })

      // Draw back-to-front by z depth
      const drawables = [
        ...projectedModels.map((m) => ({ kind: "model" as const, z: m.z, data: m })),
        { kind: "core" as const, z: core.z, data: core },
      ].sort((a, b) => b.z - a.z)

      drawables.forEach((item) => {
        if (item.kind === "core") {
          const r = 24 * item.data.scale
          const grad = ctx.createRadialGradient(item.data.sx, item.data.sy, 2, item.data.sx, item.data.sy, r * 2.1)
          grad.addColorStop(0, `rgba(${accentRgba}, 0.35)`)
          grad.addColorStop(1, `rgba(${accentRgba}, 0)`)
          ctx.beginPath()
          ctx.arc(item.data.sx, item.data.sy, r * 2.1, 0, Math.PI * 2)
          ctx.fillStyle = grad
          ctx.fill()

          ctx.beginPath()
          ctx.arc(item.data.sx, item.data.sy, r, 0, Math.PI * 2)
          ctx.fillStyle = nodeBg
          ctx.fill()
          ctx.lineWidth = 2
          ctx.strokeStyle = accent
          ctx.stroke()

          ctx.fillStyle = textMain
          ctx.font = `700 ${Math.round(10 * item.data.scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`
          ctx.textAlign = "center"
          ctx.textBaseline = "middle"
          ctx.fillText("GML", item.data.sx, item.data.sy - 4 * item.data.scale)

          ctx.fillStyle = accent
          ctx.font = `600 ${Math.round(8 * item.data.scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`
          ctx.fillText("99.4%", item.data.sx, item.data.sy + 7 * item.data.scale)
        } else {
          const m = item.data
          const r = 16 * m.scale
          ctx.beginPath()
          ctx.arc(m.sx, m.sy, r, 0, Math.PI * 2)
          ctx.fillStyle = nodeBg
          ctx.fill()
          ctx.lineWidth = 1.5
          ctx.strokeStyle = `rgba(${accentRgba}, 0.65)`
          ctx.stroke()

          ctx.fillStyle = textMain
          ctx.font = `600 ${Math.round(10 * m.scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`
          ctx.textAlign = "center"
          ctx.textBaseline = "top"
          ctx.fillText(m.label, m.sx, m.sy + r + 5)

          ctx.fillStyle = textMuted
          ctx.font = `500 ${Math.round(8.5 * m.scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`
          ctx.fillText(m.sublabel, m.sx, m.sy + r + 17)
        }
      })

      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("mousemove", onMouseMove)
    }
  }, [])

  return (
    <div className="relative w-full h-52 sm:h-56 rounded-2xl bg-[#07110F] border border-[#1E3531] overflow-hidden">
      <div className="absolute top-2.5 left-3 z-10 flex items-center gap-1.5 text-[10px] font-mono text-[#8FB0AA]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
        <span>GML 3D MEMORY GRAPH · PROTOBUF SYNC</span>
      </div>
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />
    </div>
  )
}
