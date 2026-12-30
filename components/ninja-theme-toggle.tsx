"use client"

import React, { useEffect, useRef, useState } from "react"

interface NinjaThemeToggleProps {
  theme: "dark" | "light"
  onToggle: () => void
  compact?: boolean
}

interface Petal {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  rot: number
  vrot: number
  alpha: number
}

interface Shard {
  cx: number
  cy: number
  vx: number
  vy: number
  rot: number
  vrot: number
  pts: [number, number][]
}

function makeShards(w: number, h: number): Shard[] {
  const cols = 6
  const rows = 3
  const cw = w / cols
  const ch = h / rows
  const shards: Shard[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = (c + 0.5) * cw
      const cy = (r + 0.5) * ch
      const dx = (cx - w * 0.45) / w
      const dy = (cy - h * 0.5) / h
      shards.push({
        cx,
        cy,
        vx: dx * 3.2 + (Math.random() - 0.5) * 1.4,
        vy: dy * 2.2 + 0.6 + Math.random() * 1.2,
        rot: 0,
        vrot: (Math.random() - 0.5) * 0.14,
        pts: [
          [-cw * 0.55, -ch * 0.55],
          [cw * 0.55, -ch * 0.48],
          [cw * 0.48, ch * 0.55],
          [-cw * 0.52, ch * 0.48],
        ],
      })
    }
  }
  return shards
}

function drawNinja(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  isWhite: boolean,
  facingRight: boolean,
  pose: "idle" | "dash" | "kick",
  t: number
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(facingRight ? scale : -scale, scale)

  const body = isWhite ? "#F8FAFC" : "#18181B"
  const outline = isWhite ? "#CBD5E1" : "#09090B"
  const scarf = "#DC2626"

  // Flowing red scarf
  ctx.beginPath()
  ctx.moveTo(-2, -11)
  const wave = Math.sin(t * 14) * 2.5
  ctx.quadraticCurveTo(-9, -12 + wave, -14, -7 + wave * 0.6)
  ctx.lineWidth = 2.6
  ctx.lineCap = "round"
  ctx.strokeStyle = scarf
  ctx.stroke()

  // Legs
  ctx.strokeStyle = body
  ctx.lineWidth = 3.2
  ctx.lineCap = "round"
  if (pose === "kick") {
    // Jumping kick pose
    ctx.beginPath()
    ctx.moveTo(-1, 2)
    ctx.lineTo(8, -2)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(-2, 2)
    ctx.lineTo(-6, 7)
    ctx.stroke()
  } else if (pose === "dash") {
    ctx.beginPath()
    ctx.moveTo(0, 2)
    ctx.lineTo(6, 8)
    ctx.moveTo(-1, 2)
    ctx.lineTo(-7, 7)
    ctx.stroke()
  } else {
    ctx.beginPath()
    ctx.moveTo(-2, 2)
    ctx.lineTo(-4, 9)
    ctx.moveTo(2, 2)
    ctx.lineTo(4, 9)
    ctx.stroke()
  }

  // Torso
  ctx.fillStyle = body
  ctx.strokeStyle = outline
  ctx.lineWidth = 0.8
  ctx.beginPath()
  ctx.roundRect(-4.5, -7, 9, 10, 3)
  ctx.fill()
  ctx.stroke()

  // Red sash belt
  ctx.fillStyle = scarf
  ctx.fillRect(-4.5, -0.5, 9, 2.2)

  // Head
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.arc(0, -11.5, 5.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  // Red headband
  ctx.fillStyle = scarf
  ctx.fillRect(-5, -14.2, 10, 2.2)

  // Eye slit + glowing eyes
  ctx.fillStyle = "#0F172A"
  ctx.fillRect(-1.5, -12, 6, 2.2)
  ctx.fillStyle = isWhite ? "#38BDF8" : "#F8FAFC"
  ctx.fillRect(0.2, -11.5, 1.4, 1.1)
  ctx.fillRect(2.6, -11.5, 1.4, 1.1)

  // Katana / arm
  if (pose === "dash" || pose === "kick") {
    ctx.strokeStyle = "#E2E8F0"
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(3, -3)
    ctx.lineTo(12, -7)
    ctx.stroke()
  }

  ctx.restore()
}

export default function NinjaThemeToggle({ theme, onToggle, compact = false }: NinjaThemeToggleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const [animating, setAnimating] = useState<"to-night" | "to-day" | null>(null)
  const switchedRef = useRef(false)

  const w = compact ? 84 : 96
  const h = compact ? 34 : 38

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let petals: Petal[] = []
    let shards: Shard[] = []
    const start = performance.now()
    const duration = animating === "to-night" ? 1250 : animating === "to-day" ? 1150 : 0

    if (animating === "to-night") {
      petals = Array.from({ length: 28 }, () => ({
        x: Math.random() * w * 0.6,
        y: Math.random() * h,
        vx: 0.8 + Math.random() * 1.8,
        vy: -0.4 + Math.random() * 1.1,
        r: 1.5 + Math.random() * 1.8,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.2,
        alpha: 0.75 + Math.random() * 0.25,
      }))
    } else if (animating === "to-day") {
      shards = makeShards(w, h)
    }

    const drawDayBackdrop = () => {
      // Warm ivory parchment
      ctx.fillStyle = "#F4EFE2"
      ctx.fillRect(0, 0, w, h)

      // Distant misty mountains
      ctx.fillStyle = "rgba(180, 172, 152, 0.35)"
      ctx.beginPath()
      ctx.moveTo(0, h)
      ctx.lineTo(w * 0.2, h * 0.55)
      ctx.lineTo(w * 0.45, h * 0.72)
      ctx.lineTo(w * 0.7, h * 0.48)
      ctx.lineTo(w, h * 0.75)
      ctx.lineTo(w, h)
      ctx.closePath()
      ctx.fill()

      // Pagoda silhouette in center-left
      ctx.fillStyle = "rgba(100, 95, 85, 0.42)"
      const px = w * 0.46
      for (let tier = 0; tier < 3; tier++) {
        const tw = 11 - tier * 2.4
        const ty = h - 7 - tier * 5.2
        ctx.fillRect(px - tw * 0.35, ty, tw * 0.7, 3.8)
        ctx.beginPath()
        ctx.moveTo(px - tw * 0.65, ty + 1)
        ctx.lineTo(px + tw * 0.65, ty + 1)
        ctx.lineTo(px, ty - 2.2)
        ctx.closePath()
        ctx.fill()
      }

      // Crimson patterned Sun disc on the right
      const sx = w - 20
      const sy = h * 0.5
      ctx.fillStyle = "#C83E31"
      ctx.beginPath()
      ctx.arc(sx, sy, 12.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "rgba(255, 235, 220, 0.55)"
      ctx.lineWidth = 0.7
      ctx.beginPath()
      ctx.arc(sx, sy, 8.5, 0, Math.PI * 2)
      ctx.stroke()
    }

    const drawNightBackdrop = () => {
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, "#0F172A")
      grad.addColorStop(1, "#1E293B")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      // Twinkling stars
      ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
      ;[
        [w * 0.48, 7],
        [w * 0.62, 12],
        [w * 0.76, 6],
        [w * 0.85, 16],
        [w * 0.55, 25],
      ].forEach(([sx, sy]) => {
        ctx.fillRect(sx, sy, 1.2, 1.2)
      })

      // Glowing full Moon on the left
      const mx = 22
      const my = h * 0.5
      const mGrad = ctx.createRadialGradient(mx, my, 3, mx, my, 17)
      mGrad.addColorStop(0, "rgba(255,255,255,0.45)")
      mGrad.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = mGrad
      ctx.beginPath()
      ctx.arc(mx, my, 17, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = "#F8FAFC"
      ctx.beginPath()
      ctx.arc(mx, my, 10.5, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawDecorations = (isNight: boolean) => {
      // Cherry blossom branch on top-left
      ctx.fillStyle = "#F472B6"
      ;[
        [7, 4, 3.2],
        [13, 3, 3.5],
        [19, 5, 2.8],
        [10, 8, 2.5],
      ].forEach(([bx, by, br]) => {
        ctx.beginPath()
        ctx.arc(bx, by, br, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.fillStyle = "#FBCFE8"
      ctx.beginPath()
      ctx.arc(13, 3, 1.6, 0, Math.PI * 2)
      ctx.fill()

      // Hanging lantern on left
      const lx = 8
      const ly = 14
      if (isNight) {
        const lGlow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 9)
        lGlow.addColorStop(0, "rgba(251, 191, 36, 0.7)")
        lGlow.addColorStop(1, "rgba(251, 191, 36, 0)")
        ctx.fillStyle = lGlow
        ctx.beginPath()
        ctx.arc(lx, ly, 9, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = isNight ? "#F59E0B" : "#DC2626"
      ctx.beginPath()
      ctx.ellipse(lx, ly, 2.6, 3.5, 0, 0, Math.PI * 2)
      ctx.fill()
    }

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, w, h)

      if (!animating) {
        const isNight = theme === "dark"
        if (isNight) {
          drawNightBackdrop()
          drawDecorations(true)
          drawNinja(ctx, 22, h * 0.56, 0.92, false, true, "idle", 0)
        } else {
          drawDayBackdrop()
          drawDecorations(false)
          drawNinja(ctx, w - 20, h * 0.56, 0.92, true, false, "idle", 0)
        }
        return
      }

      const elapsed = now - start
      const p = Math.min(1, elapsed / duration)

      // Trigger theme change cleanly at 42% of the transition
      if (p >= 0.42 && !switchedRef.current) {
        switchedRef.current = true
        onToggle()
      }

      if (animating === "to-night") {
        // Day -> Night: Black ninja dashes in with sakura petals, clashes at center, night sweeps over
        if (p < 0.45) {
          drawDayBackdrop()
        } else {
          drawDayBackdrop()
          ctx.save()
          ctx.beginPath()
          const sweep = Math.min(1, (p - 0.45) / 0.3)
          ctx.rect(0, 0, w * sweep, h)
          ctx.clip()
          drawNightBackdrop()
          ctx.restore()
        }

        drawDecorations(p > 0.5)

        // Sakura petals swirl across
        petals.forEach((pt) => {
          pt.x += pt.vx
          pt.y += pt.vy
          pt.rot += pt.vrot
          ctx.save()
          ctx.translate(pt.x, pt.y)
          ctx.rotate(pt.rot)
          ctx.fillStyle = `rgba(244, 114, 182, ${pt.alpha * (1 - p * 0.5)})`
          ctx.beginPath()
          ctx.ellipse(0, 0, pt.r, pt.r * 0.55, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        })

        // White ninja holds right then exits
        if (p < 0.58) {
          const wx = w - 20 - Math.min(p, 0.38) * (w * 0.45)
          drawNinja(ctx, wx, h * 0.56, 0.92, true, false, p > 0.3 ? "dash" : "idle", p * 6)
        }

        // Black ninja dashes in to clash, then settles at Moon
        const bx = p < 0.45 ? 10 + (p / 0.45) * (w * 0.34) : w * 0.44 - ((p - 0.45) / 0.55) * (w * 0.44 - 22)
        drawNinja(ctx, bx, h * 0.56, 0.92, false, true, p < 0.78 ? "dash" : "idle", p * 6)

        // Bright blade clash spark around p = 0.36..0.52
        if (p >= 0.35 && p <= 0.53) {
          const sparkAlpha = 1 - Math.abs(p - 0.44) / 0.09
          ctx.save()
          ctx.strokeStyle = `rgba(255, 255, 255, ${sparkAlpha})`
          ctx.lineWidth = 1.6
          const cx = w * 0.48
          const cy = h * 0.46
          for (let a = 0; a < 6; a++) {
            const ang = (a / 6) * Math.PI * 2 + p * 8
            ctx.beginPath()
            ctx.moveTo(cx, cy)
            ctx.lineTo(cx + Math.cos(ang) * 9, cy + Math.sin(ang) * 9)
            ctx.stroke()
          }
          ctx.restore()
        }
      } else {
        // Night -> Day: White ninja leaps in with flying kick, shattering dark night into Voronoi shards
        drawDayBackdrop()
        drawDecorations(false)

        if (p < 0.25) {
          drawNightBackdrop()
          drawDecorations(true)
          drawNinja(ctx, 22, h * 0.56, 0.92, false, true, "idle", p * 4)
        } else {
          // Shattering dark sky shards
          const sp = (p - 0.25) / 0.75
          shards.forEach((sh) => {
            sh.cx += sh.vx
            sh.cy += sh.vy
            sh.vy += 0.14
            sh.rot += sh.vrot
            const alpha = Math.max(0, 1 - sp * 1.25)
            if (alpha <= 0) return
            ctx.save()
            ctx.translate(sh.cx, sh.cy)
            ctx.rotate(sh.rot)
            ctx.fillStyle = `rgba(15, 23, 42, ${alpha})`
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha * 0.7})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            sh.pts.forEach(([px, py], idx) => {
              if (idx === 0) ctx.moveTo(px, py)
              else ctx.lineTo(px, py)
            })
            ctx.closePath()
            ctx.fill()
            ctx.stroke()
            ctx.restore()
          })
        }

        // White ninja leaps from left-center to right sun disc
        const arcY = Math.sin(p * Math.PI) * 10
        const wx = 18 + p * (w - 38)
        drawNinja(ctx, wx, h * 0.56 - arcY, 0.92, true, p < 0.85, p < 0.8 ? "kick" : "idle", p * 6)
      }

      if (p < 1) {
        animRef.current = requestAnimationFrame(renderFrame)
      } else {
        setAnimating(null)
      }
    }

    animRef.current = requestAnimationFrame(renderFrame)
    return () => cancelAnimationFrame(animRef.current)
  }, [animating, theme, onToggle, w, h])

  const handleClick = () => {
    if (animating) return
    switchedRef.current = false
    setAnimating(theme === "light" ? "to-night" : "to-day")
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={theme === "dark" ? "Switch to Day Mode" : "Switch to Night Mode"}
      title={theme === "dark" ? "Switch to Day Mode" : "Switch to Night Mode"}
      style={{ width: w, height: h }}
      className="relative rounded-full overflow-hidden border border-[#2E2650] shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)] hover:border-[#38A8FF] transition-colors cursor-pointer flex-shrink-0"
    >
      <canvas ref={canvasRef} style={{ width: w, height: h }} className="block" />
    </button>
  )
}
