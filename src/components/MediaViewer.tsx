import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { MediaItem } from '../types'

interface MediaViewerProps {
  item: MediaItem
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function MediaViewer({ item, onClose, onPrev, onNext }: MediaViewerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  const isVideoFile =
    item.type === 'video' &&
    item.src &&
    /\.(mp4|webm|ogg|mov)$/i.test(item.src)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 sm:p-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-paper border border-ink/10 rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 rule-b">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            {item.dateLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 hover:bg-ink hover:text-paper text-ink transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="h-[260px] sm:h-[430px] w-full flex items-center justify-center"
          style={{ backgroundColor: item.src ? '#111315' : item.bg }}
        >
          {isVideoFile ? (
            <video
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              className="h-full w-full object-contain bg-ink"
            />
          ) : item.src ? (
            <img
              src={item.poster || item.src}
              alt={item.title}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="text-center text-white px-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] opacity-75">
                {item.type === 'video' ? 'VIDEO SLOT' : 'STILL SLOT'}
              </p>
              <p className="mt-2 font-sans text-2xl sm:text-3xl font-bold tracking-tight">
                {item.title}
              </p>
              <p className="mt-3 font-mono text-[11px] opacity-70">
                Drop real file in public/media/ &amp; update src/data/media.ts
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div className="max-w-xl">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-ink">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{item.caption}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 hover:bg-ink hover:text-paper text-ink transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#7C3AED] text-white hover:bg-[#FF5A5F] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
