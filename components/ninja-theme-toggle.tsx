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

function drawSlashArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  startAng: number,
  endAng: number,
  color: string,
  alpha: number
) {
  if (alpha <= 0) return
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.strokeStyle = color
  ctx.shadowColor = color
  ctx.shadowBlur = 8
  ctx.lineWidth = 2.4
  ctx.lineCap = "round"
  ctx.beginPath()
  ctx.arc(cx, cy, radius, startAng, endAng)
  ctx.stroke()

  // Inner bright core
  ctx.strokeStyle = "#FFFFFF"
  ctx.lineWidth = 1.1
  ctx.beginPath()
  ctx.arc(cx, cy, radius, startAng + 0.15, endAng - 0.1)
  ctx.stroke()
  ctx.restore()
}

function drawSparks(ctx: CanvasRenderingContext2D, cx: number, cy: number, phase: number, alpha: number) {
  if (alpha <= 0) return
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.strokeStyle = "#FFFFFF"
  ctx.shadowColor = "#FACC15"
  ctx.shadowBlur = 6
  ctx.lineWidth = 1.5
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2 + phase
    const r1 = 2.5
    const r2 = 8.5 + (i % 2) * 3
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1)
    ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2)
    ctx.stroke()
  }
  ctx.restore()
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
    const duration = animating === "to-night" ? 1650 : animating === "to-day" ? 1650 : 0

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

      // Trigger theme change cleanly at the finishing strike (62%)
      if (p >= 0.62 && !switchedRef.current) {
        switchedRef.current = true
        onToggle()
      }

      if (animating === "to-night") {
        // Day -> Night: Black ninja dashes in, 3-hit sword duel, finishing slash defeats White ninja, night sweeps over
        if (p < 0.6) {
          drawDayBackdrop()
        } else {
          drawDayBackdrop()
          ctx.save()
          ctx.beginPath()
          const sweep = Math.min(1, (p - 0.6) / 0.25)
          ctx.rect(0, 0, w * sweep, h)
          ctx.clip()
          drawNightBackdrop()
          ctx.restore()
        }

        drawDecorations(p > 0.65)

        // Sakura petals swirl across
        petals.forEach((pt) => {
          pt.x += pt.vx
          pt.y += pt.vy
          pt.rot += pt.vrot
          ctx.save()
          ctx.translate(pt.x, pt.y)
          ctx.rotate(pt.rot)
          ctx.fillStyle = `rgba(244, 114, 182, ${pt.alpha * (1 - p * 0.45)})`
          ctx.beginPath()
          ctx.ellipse(0, 0, pt.r, pt.r * 0.55, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        })

        const cx = w * 0.5

        // White ninja: dashes to center, duels, then gets knocked back & dissolves after finishing slash (p > 0.62)
        if (p < 0.78) {
          let wx = w - 20
          let wy = h * 0.56
          let wAlpha = 1
          if (p < 0.22) {
            wx = w - 20 - (p / 0.22) * (w - 20 - (cx + 10))
          } else if (p < 0.62) {
            wx = cx + 10 + Math.sin((p - 0.22) * 35) * 3.5
          } else {
            const ko = (p - 0.62) / 0.16
            wx = cx + 10 + ko * 18
            wy = h * 0.56 + ko * 6
            wAlpha = Math.max(0, 1 - ko)
          }
          ctx.save()
          ctx.globalAlpha = wAlpha
          drawNinja(ctx, wx, wy, 0.92, true, false, p < 0.62 ? "dash" : "idle", p * 8)
          ctx.restore()
        }

        // Black ninja: dashes in, duels, then settles on the Moon
        let bx = 22
        if (p < 0.22) {
          bx = 10 + (p / 0.22) * (cx - 20)
        } else if (p < 0.65) {
          bx = cx - 10 + Math.cos((p - 0.22) * 35) * 3.5
        } else {
          const ret = (p - 0.65) / 0.35
          bx = cx - 10 - ret * (cx - 10 - 22)
        }
        drawNinja(ctx, bx, h * 0.56, 0.92, false, true, p < 0.85 ? "dash" : "idle", p * 8)

        // 3-hit sword slashes & sparks during duel (p = 0.22..0.66)
        if (p >= 0.22 && p <= 0.36) {
          const a = 1 - Math.abs(p - 0.29) / 0.07
          drawSlashArc(ctx, cx, h * 0.48, 12, -1.2, 0.9, "#38BDF8", a)
          drawSparks(ctx, cx, h * 0.48, p * 12, a)
        }
        if (p >= 0.36 && p <= 0.5) {
          const a = 1 - Math.abs(p - 0.43) / 0.07
          drawSlashArc(ctx, cx, h * 0.48, 13, 1.9, 4.1, "#EF4444", a)
          drawSparks(ctx, cx + 2, h * 0.46, p * 15, a)
        }
        if (p >= 0.5 && p <= 0.66) {
          const a = 1 - Math.abs(p - 0.58) / 0.08
          drawSlashArc(ctx, cx + 4, h * 0.48, 15, -0.9, 1.3, "#EF4444", a)
          drawSlashArc(ctx, cx + 4, h * 0.48, 15, 2.2, 4.4, "#FFFFFF", a)
          drawSparks(ctx, cx + 5, h * 0.48, p * 18, a)
        }
      } else {
        // Night -> Day: White ninja leaps in, 3-hit sword duel, finishing kick+slash defeats Black ninja & shatters night
        drawDayBackdrop()
        drawDecorations(false)

        const cx = w * 0.5

        if (p < 0.58) {
          drawNightBackdrop()
          drawDecorations(true)
        } else {
          // Shattering dark sky shards after finishing strike
          const sp = (p - 0.58) / 0.42
          shards.forEach((sh) => {
            sh.cx += sh.vx
            sh.cy += sh.vy
            sh.vy += 0.16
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

        // Black ninja: lunges to center, duels, then gets defeated & dissolves after p = 0.58
        if (p < 0.75) {
          let bx = 22
          let by = h * 0.56
          let bAlpha = 1
          if (p < 0.22) {
            bx = 22 + (p / 0.22) * (cx - 10 - 22)
          } else if (p < 0.58) {
            bx = cx - 10 + Math.sin((p - 0.22) * 35) * 3.5
          } else {
            const ko = (p - 0.58) / 0.17
            bx = cx - 10 - ko * 18
            by = h * 0.56 + ko * 6
            bAlpha = Math.max(0, 1 - ko)
          }
          ctx.save()
          ctx.globalAlpha = bAlpha
          drawNinja(ctx, bx, by, 0.92, false, true, p < 0.58 ? "dash" : "idle", p * 8)
          ctx.restore()
        }

        // White ninja: dashes in from right, duels, delivers leaping kick+slash, lands on Sun
        let wx = w - 20
        let wy = h * 0.56
        let pose: "idle" | "dash" | "kick" = "idle"
        if (p < 0.22) {
          wx = w - 12 - (p / 0.22) * (w - 12 - (cx + 10))
          pose = "dash"
        } else if (p < 0.55) {
          wx = cx + 10 + Math.cos((p - 0.22) * 35) * 3.5
          pose = "dash"
        } else if (p < 0.85) {
          const lp = (p - 0.55) / 0.3
          wx = cx + 10 + lp * (w - 20 - (cx + 10))
          wy = h * 0.56 - Math.sin(lp * Math.PI) * 9
          pose = "kick"
        }
        drawNinja(ctx, wx, wy, 0.92, true, p >= 0.55 && p < 0.85, pose, p * 8)

        // 3-hit sword slashes & sparks during duel
        if (p >= 0.22 && p <= 0.35) {
          const a = 1 - Math.abs(p - 0.285) / 0.065
          drawSlashArc(ctx, cx, h * 0.48, 12, 1.9, 4.1, "#38BDF8", a)
          drawSparks(ctx, cx, h * 0.48, p * 12, a)
        }
        if (p >= 0.35 && p <= 0.48) {
          const a = 1 - Math.abs(p - 0.415) / 0.065
          drawSlashArc(ctx, cx, h * 0.48, 13, -1.2, 0.9, "#EF4444", a)
          drawSparks(ctx, cx - 2, h * 0.46, p * 15, a)
        }
        if (p >= 0.48 && p <= 0.64) {
          const a = 1 - Math.abs(p - 0.56) / 0.08
          drawSlashArc(ctx, cx - 4, h * 0.48, 15, -1.1, 1.2, "#38BDF8", a)
          drawSlashArc(ctx, cx - 4, h * 0.48, 15, 2.0, 4.3, "#FFFFFF", a)
          drawSparks(ctx, cx - 5, h * 0.48, p * 18, a)
        }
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
