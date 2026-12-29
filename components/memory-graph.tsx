"use client"

import { useEffect, useRef } from "react"

const DARK_COLORS = ["#38A8FF", "#A855F7", "#FF4D6D"]
const LIGHT_COLORS = ["#0284C7", "#7E22CE", "#E11D48"]
const NAMES = ["Claude", "GPT", "Llama"]

type Node = { x: number; y: number; z: number; g: number; hub: boolean }

const NODES: Node[] = NAMES.flatMap((_, g) => {
  const t = g * 2.094
  const cx = Math.cos(t) * 150
  const cz = Math.sin(t) * 150
  const cy = (g - 1) * 40
  const hub = { x: cx, y: cy, z: cz, g, hub: true }
  const rest = Array.from({ length: 10 }, (_, i) => {
    const u = i * 2.4
    const v = 1 - (i + 0.5) / 5
    const r = Math.sqrt(1 - v * v) * 55
    return { x: cx + Math.cos(u) * r, y: cy + v * 55, z: cz + Math.sin(u) * r, g, hub: false }
  })
  return [hub, ...rest]
})

export default function MemoryGraph() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = ref.current?.getContext("2d")
    if (!ctx) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let angle = 0.5
    let frame = 0

    const project = (x: number, y: number, z: number) => {
      const X = x * Math.cos(angle) - z * Math.sin(angle)
      const Z = x * Math.sin(angle) + z * Math.cos(angle)
      const s = 600 / (600 + Z)
      return { x: 280 + X * s * 1.1, y: 180 + y * s * 1.1, s }
    }

    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = ctx.shadowColor = color
      ctx.shadowBlur = 18
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
    }

    const line = (a: { x: number; y: number }, b: { x: number; y: number }, color: string, alpha: number) => {
      ctx.globalAlpha = alpha
      ctx.strokeStyle = color
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
      ctx.globalAlpha = 1
    }

    const draw = () => {
      const isLight = document.documentElement.classList.contains("light")
      const COLORS = isLight ? LIGHT_COLORS : DARK_COLORS
      const coreColor = isLight ? "#7E22CE" : "#C084FC"

      ctx.clearRect(0, 0, 560, 360)
      ctx.lineWidth = 1.5
      ctx.font = "600 18px sans-serif"
      ctx.textAlign = "center"
      const core = project(0, 0, 0)
      const pts = NODES.map((n) => ({ ...n, p: project(n.x, n.y, n.z) }))
      pts.forEach((n) => {
        const hub = pts[n.g * 11]
        if (n.hub) {
          line(n.p, core, COLORS[n.g], 0.6)
          const t = (angle * 1.6 + n.g / 3) % 1
          dot(n.p.x + (core.x - n.p.x) * t, n.p.y + (core.y - n.p.y) * t, 5, COLORS[n.g])
        } else {
          line(n.p, hub.p, COLORS[n.g], 0.35)
        }
      })
      pts.forEach((n) => {
        dot(n.p.x, n.p.y, (n.hub ? 10 : 4.5) * n.p.s, COLORS[n.g])
        if (n.hub) {
          ctx.fillStyle = COLORS[n.g]
          ctx.fillText(NAMES[n.g], n.p.x, n.p.y + (n.g === 2 ? 28 : -18))
        }
      })
      dot(core.x, core.y, 17, coreColor)
      ctx.fillStyle = coreColor
      ctx.fillText("GML", core.x, core.y + 40)
    }

    const tick = () => {
      angle += 0.004
      draw()
      frame = requestAnimationFrame(tick)
    }
    if (still) draw()
    else tick()
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <canvas
      ref={ref}
      width={560}
      height={360}
      className="w-full h-auto"
      role="img"
      aria-label="Rotating graph of Claude, GPT and Llama sharing one GML memory core"
    />
  )
}
