import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, MapPin, X } from 'lucide-react'
import { MEDIA_ITEMS } from '../data/media'
import type { Initiative, MediaItem } from '../types'

interface InitiativePanelProps {
  initiative: Initiative
  onClose: () => void
  onOpenMedia: (item: MediaItem) => void
}

const ACCENT: Record<Initiative['id'], string> = {
  brandex: '#7C3AED',
  geniusphere: '#FF5A5F',
  tribe: '#00A878',
}

export function InitiativePanel({
  initiative,
  onClose,
  onOpenMedia,
}: InitiativePanelProps) {
  const accent = ACCENT[initiative.id]
  const related = MEDIA_ITEMS.filter((m) => m.category === initiative.id)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-ink/45"
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col bg-paper border-l border-ink/10 rounded-l-3xl shadow-2xl overflow-y-auto"
      >
        <div
          className="px-6 sm:px-10 pt-8 pb-10 text-white"
          style={{ backgroundColor: accent }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
              {initiative.role}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h2 className="mt-6 font-sans text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-none">
            {initiative.name}
          </h2>
          <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs text-white/80">
            <MapPin className="h-3.5 w-3.5" />
            {initiative.location}
          </p>
          <p className="mt-5 text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
            {initiative.summary}
          </p>
        </div>

        <div className="flex-1 px-6 sm:px-10 py-9 space-y-9">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-3">
              Focus Areas
            </p>
            <div className="divide-y divide-ink/12 border-y border-ink/12">
              {initiative.focus.map((item, idx) => (
                <div key={item.title} className="py-5 flex gap-5">
                  <span className="font-mono text-xs font-semibold pt-0.5 shrink-0" style={{ color: accent }}>
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-3">
              Highlights
            </p>
            <ul className="space-y-3">
              {initiative.details.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm font-medium text-ink">
                  <Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: accent }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {related.length > 0 && (
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-3">
                Related Media
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenMedia(item)}
                    className="group text-left cursor-pointer rounded-2xl overflow-hidden border border-ink/10 bg-white shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div
                      className="h-24 w-full flex items-end p-3 text-white font-mono text-[10px] uppercase tracking-widest"
                      style={{ backgroundColor: accent }}
                    >
                      {item.src ? (
                        <img
                          src={item.poster || item.src}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="opacity-85">{item.dateLabel}</span>
                      )}
                    </div>
                    <p className="p-3 text-sm font-bold text-ink">
                      {item.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-5 rule-t flex flex-wrap items-center justify-between gap-3">
            {initiative.externalUrl ? (
              <a
                href={initiative.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink editorial-link pb-0.5"
              >
                <span>Visit {initiative.externalLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span />
            )}
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
              style={{ backgroundColor: accent }}
            >
              <span>Collaborate</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  )
}
