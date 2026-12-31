import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Camera, Play } from 'lucide-react'
import { MEDIA_ITEMS } from '../data/media'
import type { MediaItem } from '../types'

interface ParallaxFilmStripProps {
  onOpenMedia: (item: MediaItem) => void
}

const ACCENT: Record<MediaItem['category'], { dot: string; tint: string; label: string }> = {
  brandex: { dot: '#7C3AED', tint: '#F3EFFF', label: 'Brandex' },
  geniusphere: { dot: '#EA580C', tint: '#FFF1E8', label: 'Geniusphere' },
  tribe: { dot: '#0D9488', tint: '#E6F7F5', label: 'Varsity Tribe' },
  codeclub: { dot: '#DB2777', tint: '#FCEAF2', label: 'Volunteering' },
  certificates: { dot: '#D97706', tint: '#FEF6E4', label: 'Education' },
  offclock: { dot: '#4F46E5', tint: '#EEF0FF', label: 'Off the Clock' },
}

export function ParallaxFilmStrip({ onOpenMedia }: ParallaxFilmStripProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const rowOneX = useTransform(scrollYProgress, [0, 1], ['1%', '-12%'])
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ['-12%', '1%'])

  const rowOne = MEDIA_ITEMS.slice(0, 6)
  const rowTwo = MEDIA_ITEMS.slice(6, 12)

  const renderTile = (item: MediaItem, idx: number) => {
    const meta = ACCENT[item.category]
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onOpenMedia(item)}
        className="group relative h-[195px] w-[285px] sm:h-[230px] sm:w-[355px] shrink-0 overflow-hidden rounded-2xl bg-white border border-ink/10 text-left cursor-pointer shadow-[0_4px_18px_rgba(23,21,19,0.05)] hover:shadow-[0_14px_32px_rgba(23,21,19,0.10)] transition-all duration-300 hover:-translate-y-1 flex flex-col"
      >
        {/* Crisp top color rule so every category reads instantly without neon walls */}
        <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: meta.dot }} />

        {item.src ? (
          <div className="relative flex-1 w-full overflow-hidden">
            <img
              src={item.poster || item.src}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-white/90 backdrop-blur-md px-4 py-2.5 flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-ink truncate">{item.title}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/60" />
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                style={{ backgroundColor: meta.tint, color: meta.dot }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.dot }} />
                {meta.label}
              </span>
              <span className="font-mono text-[10px] text-muted">
                {String(idx + 1).padStart(2, '0')} · {item.type === 'video' ? item.duration || 'Reel' : 'Photo'}
              </span>
            </div>

            <div className="flex items-center justify-center my-1">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: meta.tint, color: meta.dot }}
              >
                {item.type === 'video' ? (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                ) : (
                  <Camera className="h-4 w-4" />
                )}
              </span>
            </div>

            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold text-ink leading-tight truncate">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted truncate">
                  {item.caption}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        )}
      </button>
    )
  }

  return (
    <section
      ref={sectionRef}
      className="relative z-10 overflow-hidden py-14 sm:py-18 bg-[#F4EFE6] rule-t rule-b"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EA580C] mb-1.5">
            Scroll Parallax Strip
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Captured in real rooms.
          </h2>
        </div>
        <a
          href="#moments"
          className="text-xs sm:text-sm font-semibold text-[#7C3AED] hover:underline underline-offset-4"
        >
          Browse all {MEDIA_ITEMS.length} frames →
        </a>
      </div>

      <div className="space-y-4">
        <motion.div style={{ x: rowOneX }} className="flex gap-4 will-change-transform">
          {rowOne.map((item, idx) => renderTile(item, idx))}
        </motion.div>

        <motion.div style={{ x: rowTwoX }} className="flex gap-4 will-change-transform">
          {rowTwo.map((item, idx) => renderTile(item, idx + 6))}
        </motion.div>
      </div>
    </section>
  )
}
