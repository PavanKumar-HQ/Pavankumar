import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { INITIATIVES, PROFILE } from '../data/portfolio'
import type { Initiative } from '../types'

interface CommandPaletteProps {
  onClose: () => void
  onOpenInitiative: (init: Initiative) => void
  onCopyEmail: () => void
}

interface ActionItem {
  id: string
  group: string
  label: string
  meta: string
  run: () => void
}

export function CommandPalette({
  onClose,
  onOpenInitiative,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')

  const actions: ActionItem[] = [
    {
      id: 'brandex',
      group: 'Initiatives',
      label: 'Brandex',
      meta: 'CEO · Software & Education',
      run: () => {
        onOpenInitiative(INITIATIVES.brandex)
        onClose()
      },
    },
    {
      id: 'geniusphere',
      group: 'Initiatives',
      label: 'Geniusphere',
      meta: 'Founder · AI & Future Skills',
      run: () => {
        onOpenInitiative(INITIATIVES.geniusphere)
        onClose()
      },
    },
    {
      id: 'tribe',
      group: 'Initiatives',
      label: 'Zerodha Varsity Tribe',
      meta: 'Member · Financial Literacy',
      run: () => {
        onOpenInitiative(INITIATIVES.tribe)
        onClose()
      },
    },
    {
      id: 'jump-education',
      group: 'Navigate',
      label: 'Education & Credentials',
      meta: 'MCA @ PES University · Google certs',
      run: () => {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      id: 'jump-volunteering',
      group: 'Navigate',
      label: 'Volunteering & Outreach',
      meta: 'Varsity Tribe · Code Club · Schools',
      run: () => {
        document.getElementById('volunteering')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      id: 'jump-media',
      group: 'Navigate',
      label: 'Photos & Videos',
      meta: 'Browse workshops & reels',
      run: () => {
        document.getElementById('moments')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      id: 'jump-builds',
      group: 'Navigate',
      label: 'Builds & Lessons',
      meta: 'Squirrel, Workflows, CS',
      run: () => {
        document.getElementById('builds')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      id: 'jump-about',
      group: 'Navigate',
      label: 'About & Timeline',
      meta: 'Bengaluru · MCA @ PESU',
      run: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      id: 'copy-email',
      group: 'Connect',
      label: 'Copy email address',
      meta: PROFILE.email,
      run: () => {
        onCopyEmail()
        onClose()
      },
    },
    {
      id: 'orcid',
      group: 'Connect',
      label: 'Open ORCID profile',
      meta: PROFILE.orcid,
      run: () => {
        window.open(PROFILE.orcidUrl, '_blank', 'noreferrer')
        onClose()
      },
    },
  ]

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.meta.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase()),
  )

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/35 px-4 pt-[14vh] backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-3xl liquid-glass shadow-2xl"
      >
        <div className="flex items-center gap-3 px-5 py-4 rule-b">
          <Search className="h-4 w-4 text-muted shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to Brandex, media, email..."
            className="w-full bg-transparent text-sm font-medium text-ink placeholder:text-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/6 text-ink hover:bg-ink/12 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">No matches.</p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.run}
                className="group flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left hover:bg-ink/[0.06] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{item.label}</p>
                  <p className="font-mono text-[11px] text-muted truncate">{item.meta}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </button>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
