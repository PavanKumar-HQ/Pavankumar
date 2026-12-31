import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Camera, Play } from 'lucide-react'
import { MEDIA_ITEMS } from '../data/media'
import type { MediaItem } from '../types'

interface MediaArchiveProps {
  onOpenMedia: (item: MediaItem) => void
}

type Filter = 'all' | 'brandex' | 'geniusphere' | 'tribe' | 'codeclub' | 'videos' | 'certificates'

const FILTERS: { id: Filter; label: string; color: string }[] = [
  { id: 'all', label: 'All', color: '#171513' },
  { id: 'brandex', label: 'Brandex', color: '#7C3AED' },
  { id: 'geniusphere', label: 'Geniusphere', color: '#FF5A5F' },
  { id: 'tribe', label: 'Varsity Tribe', color: '#00A878' },
  { id: 'codeclub', label: 'Volunteering', color: '#EC4899' },
  { id: 'videos', label: 'Videos', color: '#171513' },
  { id: 'certificates', label: 'Education', color: '#F59E0B' },
]

const TONE: Record<MediaItem['category'], { bg: string; fg: string; sub: string }> = {
  brandex: { bg: '#7C3AED', fg: '#FFFFFF', sub: 'rgba(255,255,255,0.82)' },
  geniusphere: { bg: '#EA580C', fg: '#FFFFFF', sub: 'rgba(255,255,255,0.84)' },
  tribe: { bg: '#0D9488', fg: '#FFFFFF', sub: 'rgba(255,255,255,0.84)' },
  codeclub: { bg: '#DB2777', fg: '#FFFFFF', sub: 'rgba(255,255,255,0.82)' },
  certificates: { bg: '#D97706', fg: '#FFFFFF', sub: 'rgba(255,255,255,0.84)' },
  offclock: { bg: '#4F46E5', fg: '#FFFFFF', sub: 'rgba(255,255,255,0.82)' },
}

export function MediaArchive({ onOpenMedia }: MediaArchiveProps) {
  const [filter, setFilter] = useState<Filter>('all')

  const items = MEDIA_ITEMS.filter((item) => {
    if (filter === 'all') return true
    if (filter === 'videos') return item.type === 'video'
    return item.category === filter
  })

  return (
    <section id="moments" className="scroll-mt-24 py-16 sm:py-22 bg-paper-tint/65 rule-t">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EC4899] mb-2">
              Photos &amp; Videos
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Moments &amp; records
            </h2>
            <p className="mt-2 max-w-lg text-sm text-muted leading-relaxed">
              Every category wears its own color. Drop real files into{' '}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-ink border border-ink/10">
                public/media/
              </code>{' '}
              and link them in{' '}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-ink border border-ink/10">
                src/data/media.ts
              </code>
              .
            </p>
          </div>

          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-muted hover:text-ink bg-white border border-ink/10'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="color-archive-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: f.color }}
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => {
            const swatch = TONE[item.category]
            const isHero = item.featured && filter === 'all'
            return (
              <motion.button
                layout
                key={item.id}
                type="button"
                onClick={() => onOpenMedia(item)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.03, 0.14) }}
                className={`group relative overflow-hidden rounded-2xl text-left cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between p-5 sm:p-6 ${
                  isHero ? 'sm:col-span-2 min-h-[260px] sm:min-h-[300px]' : 'min-h-[220px]'
                }`}
                style={{ backgroundColor: item.src ? '#1A2027' : swatch.bg, color: swatch.fg }}
              >
                {item.src && (
                  <img
                    src={item.poster || item.src}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.12em]" style={{ color: swatch.sub }}>
                  <span>{item.dateLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: swatch.fg }} />
                </div>

                {!item.src && (
                  <div className="relative z-10 my-4 flex items-center justify-center">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110"
                      style={{ borderColor: swatch.sub }}
                    >
                      {item.type === 'video' ? (
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      ) : (
                        <Camera className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                )}

                <div className="relative z-10">
                  <h3 className="text-base sm:text-lg font-bold tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed line-clamp-2" style={{ color: swatch.sub }}>
                    {item.caption}
                  </p>
                </div>

                {item.duration && (
                  <span className="absolute top-4 right-11 rounded-full bg-black/35 px-2 py-0.5 font-mono text-[10px] text-white">
                    {item.duration}
                  </span>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
