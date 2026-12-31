import { useEffect, useRef } from 'react'

/**
 * Calm, signature FinTech + Editorial background on warm paper (#FBF7F0).
 * Subtle Aubergine (#7C3AED), Pine (#00A878) & Ochre (#F59E0B) compounding curves — ZERO generic blue.
 */
export function TechGridBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let scrollY = window.scrollY
    let targetScrollY = window.scrollY

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onScroll = () => {
      targetScrollY = window.scrollY
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })

    const POINTS = 42
    const curveA = Array.from({ length: POINTS }, (_, i) => {
      const t = i / (POINTS - 1)
      return 0.56 - t * 0.27 + Math.sin(i * 0.65) * 0.032 + Math.cos(i * 1.45) * 0.018
    })
    const curveB = Array.from({ length: POINTS }, (_, i) => {
      const t = i / (POINTS - 1)
      return 0.71 - t * 0.21 + Math.cos(i * 0.55) * 0.028 + Math.sin(i * 1.25) * 0.016
    })
    const curveC = Array.from({ length: POINTS }, (_, i) => {
      const t = i / (POINTS - 1)
      return 0.80 - t * 0.16 + Math.sin(i * 0.48 + 1) * 0.022
    })

    const bars = Array.from({ length: 40 }, (_, i) => ({
      h: 10 + Math.abs(Math.sin(i * 1.37) * 34 + Math.cos(i * 0.61) * 18),
      tone: i % 3 === 0 ? 'plum' : i % 3 === 1 ? 'pine' : 'ochre',
    }))

    let raf = 0
    let time = 0

    const drawCurve = (
      series: number[],
      color: string,
      dotColor: string,
      lineWidth: number,
      phaseOffset: number,
      parallaxFactor: number,
    ) => {
      const stepX = w / (series.length - 1)
      const shiftY = -((scrollY * parallaxFactor) % (h * 0.35))

      ctx.beginPath()
      ctx.strokeStyle = color
      ctx.lineWidth = lineWidth
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'

      const coords: { x: number; y: number }[] = []
      for (let i = 0; i < series.length; i++) {
        const x = i * stepX
        const drift = Math.sin(time + i * 0.32 + phaseOffset) * 6.5
        const y = series[i] * h + drift + shiftY * 0.2
        coords.push({ x, y })
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      const activeIdx = Math.floor((time * 3.2 + phaseOffset * 4) % (coords.length - 1))
      const pt = coords[activeIdx]
      if (pt) {
        ctx.strokeStyle = dotColor
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, 6.5 + Math.sin(time * 2) * 1.8, 0, Math.PI * 2)
        ctx.stroke()

        ctx.fillStyle = dotColor
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const draw = () => {
      time += 0.008
      scrollY += (targetScrollY - scrollY) * 0.08
      ctx.clearRect(0, 0, w, h)

      const gridStep = w < 640 ? 64 : 88
      const offsetY = -(scrollY * 0.06) % gridStep
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.04)'
      ctx.lineWidth = 1
      for (let y = offsetY; y < h + gridStep; y += gridStep) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }
      for (let x = gridStep; x < w; x += gridStep) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }

      const barGap = w / bars.length
      const baseLineY = h - 14
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i]
        const wave = Math.sin(time * 0.9 + i * 0.45) * 6
        const bh = Math.max(6, b.h + wave)
        ctx.fillStyle =
          b.tone === 'plum'
            ? 'rgba(124, 58, 237, 0.075)'
            : b.tone === 'pine'
              ? 'rgba(0, 168, 120, 0.075)'
              : 'rgba(245, 158, 11, 0.065)'
        ctx.fillRect(i * barGap + barGap * 0.28, baseLineY - bh, Math.max(3, barGap * 0.34), bh)
      }

      drawCurve(curveA, 'rgba(124, 58, 237, 0.16)', 'rgba(124, 58, 237, 0.42)', 1.5, 0, 0.34)
      drawCurve(curveB, 'rgba(0, 168, 120, 0.16)', 'rgba(0, 168, 120, 0.42)', 1.35, 1.8, 0.22)
      drawCurve(curveC, 'rgba(245, 158, 11, 0.14)', 'rgba(245, 158, 11, 0.40)', 1.15, 3.2, 0.14)

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  )
}
