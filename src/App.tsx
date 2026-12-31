import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Camera,
  Check,
  ChevronDown,
  GraduationCap,
  HeartHandshake,
  Play,
} from 'lucide-react'
import { Preloader } from './components/Preloader'
import { SectionRail } from './components/SectionRail'
import { TechGridBackground } from './components/TechGridBackground'
import { ParallaxFilmStrip } from './components/ParallaxFilmStrip'
import { Reveal } from './components/Reveal'
import { Header } from './components/Header'
import { MediaArchive } from './components/MediaArchive'
import { InitiativePanel } from './components/InitiativePanel'
import { MediaViewer } from './components/MediaViewer'
import { CommandPalette } from './components/CommandPalette'
import { ContactBand } from './components/ContactBand'
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIMENTS,
  INITIATIVES,
  PROFILE,
  TIMELINE,
  VOLUNTEERING,
} from './data/portfolio'
import { MEDIA_ITEMS } from './data/media'
import type { Initiative, MediaItem } from './types'

export function App() {
  const [selectedInitiative, setSelectedInitiative] = useState<Initiative | null>(null)
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [openBuild, setOpenBuild] = useState<number | null>(0)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const titleY = useTransform(heroScroll, [0, 1], [0, -45])
  const stackBackY = useTransform(heroScroll, [0, 1], [0, -85])
  const stackMidY = useTransform(heroScroll, [0, 1], [0, -45])
  const stackFrontY = useTransform(heroScroll, [0, 1], [0, -18])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const openAdjacentMedia = (dir: -1 | 1) => {
    if (!lightboxItem) return
    const idx = MEDIA_ITEMS.findIndex((m) => m.id === lightboxItem.id)
    if (idx === -1) return
    setLightboxItem(MEDIA_ITEMS[(idx + dir + MEDIA_ITEMS.length) % MEDIA_ITEMS.length])
  }

  const eduTones = ['#FFF8DB', '#F2ECFF']
  const eduAccents = ['#F59E0B', '#7C3AED']
  const volTones = [
    { bg: '#E2FBF2', accent: '#00A878' },
    { bg: '#F2ECFF', accent: '#7C3AED' },
    { bg: '#FFEBEB', accent: '#FF5A5F' },
    { bg: '#FCE7F3', accent: '#EC4899' },
  ]
  const timelineColors = ['#F59E0B', '#FF5A5F', '#7C3AED', '#00A878']

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen bg-paper text-ink">
        <AnimatePresence>
          {loading && <Preloader onDone={() => setLoading(false)} />}
        </AnimatePresence>
        <TechGridBackground />
        <SectionRail />
        <Header onOpenPalette={() => setPaletteOpen(true)} />

        {/* ═══════════════ HERO ═══════════════ */}
        <section
          ref={heroRef}
          className="relative z-10 flex min-h-[88svh] items-center pt-24 sm:pt-28 pb-12 overflow-hidden"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <motion.div style={{ y: titleY }} className="lg:col-span-7 space-y-5 will-change-transform">
              {/* Color-coded identity dots */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="liquid-glass inline-flex flex-wrap items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ink"
              >
                <span className="flex -space-x-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED] ring-2 ring-white" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A5F] ring-2 ring-white" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00A878] ring-2 ring-white" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B] ring-2 ring-white" />
                </span>
                <span>Bengaluru · FinTech · Tech · Education</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-extrabold tracking-[-0.04em] leading-[1.0] text-ink"
                style={{ fontSize: 'clamp(2.7rem, 6vw, 4.9rem)' }}
              >
                Pavan Kumar S.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="max-w-xl text-base sm:text-lg text-muted leading-relaxed"
              >
                CEO at{' '}
                <button
                  type="button"
                  onClick={() => setSelectedInitiative(INITIATIVES.brandex)}
                  className="font-bold text-[#7C3AED] editorial-link cursor-pointer"
                >
                  Brandex
                </button>
                , founder of{' '}
                <button
                  type="button"
                  onClick={() => setSelectedInitiative(INITIATIVES.geniusphere)}
                  className="font-bold text-[#FF5A5F] editorial-link cursor-pointer"
                >
                  Geniusphere
                </button>
                , and volunteer educator with{' '}
                <button
                  type="button"
                  onClick={() => setSelectedInitiative(INITIATIVES.tribe)}
                  className="font-bold text-[#00A878] editorial-link cursor-pointer"
                >
                  Zerodha Varsity Tribe
                </button>
                . Pursuing my MCA at{' '}
                <a href="#education" className="font-bold text-[#F59E0B] editorial-link">
                  PES University
                </a>
                .
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <a
                  href="#moments"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white hover:bg-ink transition-colors shadow-sm"
                >
                  <span>Photos &amp; Videos</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#education"
                  className="rounded-full bg-[#FFF8DB] border border-[#F59E0B]/25 px-5 py-3 text-sm font-semibold text-[#8A5200] hover:border-[#F59E0B] transition-colors"
                >
                  Education
                </a>
                <a
                  href="#volunteering"
                  className="rounded-full bg-[#E2FBF2] border border-[#00A878]/25 px-5 py-3 text-sm font-semibold text-[#00A878] hover:border-[#00A878] transition-colors"
                >
                  Volunteering
                </a>
              </motion.div>
            </motion.div>

            {/* Color-Coded Parallax Photo Stack */}
            <div className="lg:col-span-5 relative h-[340px] sm:h-[420px] w-full flex items-center justify-center">
              <motion.button
                type="button"
                onClick={() => setLightboxItem(MEDIA_ITEMS[1])}
                style={{ y: stackBackY }}
                initial={{ opacity: 0, rotate: -7 }}
                animate={{ opacity: 1, rotate: -6 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="absolute left-3 sm:left-5 top-5 h-[195px] w-[175px] sm:h-[240px] sm:w-[215px] rounded-2xl bg-[#7C3AED] text-white p-5 text-left flex flex-col justify-between shadow-xl cursor-pointer hover:z-30 will-change-transform"
              >
                <span className="font-mono text-[10px] tracking-wider opacity-80">Brandex</span>
                <Camera className="h-6 w-6 opacity-85" />
                <span className="text-sm font-bold leading-tight">Software &amp; Campus</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setLightboxItem(MEDIA_ITEMS[2])}
                style={{ y: stackMidY }}
                initial={{ opacity: 0, rotate: 7 }}
                animate={{ opacity: 1, rotate: 5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute right-3 sm:right-5 bottom-5 h-[195px] w-[175px] sm:h-[240px] sm:w-[215px] rounded-2xl bg-[#00A878] text-white p-5 text-left flex flex-col justify-between shadow-xl cursor-pointer hover:z-30 will-change-transform"
              >
                <span className="font-mono text-[10px] tracking-wider opacity-80">Volunteering</span>
                <HeartHandshake className="h-6 w-6 opacity-85" />
                <span className="text-sm font-bold leading-tight">Varsity Tribe &amp; Schools</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setLightboxItem(MEDIA_ITEMS[0])}
                style={{ y: stackFrontY }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28 }}
                className="relative z-20 h-[220px] w-[205px] sm:h-[268px] sm:w-[248px] rounded-2xl bg-[#FF5A5F] text-white p-5 text-left flex flex-col justify-between shadow-2xl cursor-pointer group will-change-transform"
              >
                <div className="flex items-center justify-between font-mono text-[10px] opacity-85">
                  <span>Geniusphere</span>
                  <span>01:42</span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/55 transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-4 w-4 fill-white ml-0.5" />
                  </span>
                </div>
                <div>
                  <p className="text-base font-bold leading-tight">Workshop Reel</p>
                  <p className="font-mono text-[10px] opacity-75 mt-0.5">Tap to preview</p>
                </div>
              </motion.button>
            </div>
          </div>
        </section>

        {/* ═══════════════ COLOR-CODED OPPOSING PARALLAX FILM STRIP ═══════════════ */}
        <ParallaxFilmStrip onOpenMedia={setLightboxItem} />

        {/* ═══════════════ ASYMMETRIC COLORED INITIATIVES (NOT 3 equal boxes!) ═══════════════ */}
        <section id="work" className="relative z-10 scroll-mt-24 py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7C3AED] mb-2">
                  Initiatives
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                  Three distinct worlds
                </h2>
              </div>
              <p className="text-sm text-muted max-w-xs">
                Click any panel to inspect its focus areas and linked photos.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Brandex — Wide Hero Cobalt Card (7 cols) */}
              <Reveal className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setSelectedInitiative(INITIATIVES.brandex)}
                  className="group h-full w-full rounded-3xl bg-[#7C3AED] p-7 sm:p-9 text-left text-white flex flex-col justify-between gap-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="rounded-full bg-white/18 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
                        01 · CEO
                      </span>
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
                      {INITIATIVES.brandex.name}
                    </h3>
                    <p className="mt-3 max-w-md text-sm sm:text-base text-white/85 leading-relaxed">
                      {INITIATIVES.brandex.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {['Workflow Automation', 'Brandex Education', 'Campus Ambassadors'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              </Reveal>

              {/* Stacked Terracotta + Emerald (5 cols) */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <Reveal delay={0.06} className="flex-1">
                  <button
                    type="button"
                    onClick={() => setSelectedInitiative(INITIATIVES.geniusphere)}
                    className="group h-full w-full rounded-3xl bg-[#FF5A5F] p-6 sm:p-7 text-left text-white flex flex-col justify-between gap-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="rounded-full bg-white/18 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                          02 · Founder
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                        {INITIATIVES.geniusphere.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-white/90 leading-relaxed">
                        AI literacy, unplugged computing &amp; future skills for schools.
                      </p>
                    </div>
                  </button>
                </Reveal>

                <Reveal delay={0.12} className="flex-1">
                  <button
                    type="button"
                    onClick={() => setSelectedInitiative(INITIATIVES.tribe)}
                    className="group h-full w-full rounded-3xl bg-[#00A878] p-6 sm:p-7 text-left text-white flex flex-col justify-between gap-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="rounded-full bg-white/18 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                          03 · Member
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                        {INITIATIVES.tribe.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-white/90 leading-relaxed">
                        Financial literacy, compounding &amp; UPI safety in classrooms.
                      </p>
                    </div>
                  </button>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════ EDUCATION & CREDENTIALS (Warm Ochre + Cobalt) ═══════════════ */}
        <section id="education" className="relative z-10 scroll-mt-24 py-16 sm:py-22 bg-paper-tint/70 rule-t">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F59E0B] mb-2 inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Education &amp; Credentials
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                  Academic background
                </h2>
              </div>
              <a
                href={PROFILE.orcidUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F59E0B] editorial-link"
              >
                <span>ORCID {PROFILE.orcid}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {EDUCATION.map((edu, i) => (
                <Reveal key={edu.degree} delay={i * 0.06}>
                  <div
                    className="h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 border border-ink/8 hover:-translate-y-1 transition-transform duration-300"
                    style={{ backgroundColor: eduTones[i % eduTones.length] }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-white"
                          style={{ backgroundColor: eduAccents[i % eduAccents.length] }}
                        >
                          {edu.period}
                        </span>
                        <span className="text-xs font-medium text-ink/65">{edu.location}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-ink leading-snug">
                        {edu.degree}
                      </h3>
                      <p
                        className="mt-1 text-sm font-bold"
                        style={{ color: eduAccents[i % eduAccents.length] }}
                      >
                        {edu.institution}
                      </p>
                    </div>
                    <p className="text-sm text-ink/75 leading-relaxed pt-4 border-t border-ink/10">
                      {edu.focus}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5A5F] mb-4 inline-flex items-center gap-2">
                <Award className="h-4 w-4" />
                Google for Education &amp; AI · {CERTIFICATES.length} Credentials
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CERTIFICATES.map((cert, i) => {
                  const chip = ['#F59E0B', '#7C3AED', '#00A878', '#FF5A5F'][i % 4]
                  return (
                    <button
                      key={cert.code}
                      type="button"
                      onClick={() => setLightboxItem(MEDIA_ITEMS[9])}
                      className="soft-card rounded-2xl p-5 text-left cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: chip }}
                        />
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted group-hover:text-ink" />
                      </div>
                      <h4 className="mt-3 text-sm font-bold text-ink leading-snug">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════ VOLUNTEERING & COMMUNITY (Color-Tinted Surfaces) ═══════════════ */}
        <section id="volunteering" className="relative z-10 scroll-mt-24 py-16 sm:py-22 rule-t">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <Reveal>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00A878] mb-2 inline-flex items-center gap-2">
                <HeartHandshake className="h-4 w-4" />
                Volunteering &amp; Community
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                Classrooms, mentoring &amp; outreach
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {VOLUNTEERING.map((item, i) => {
                const v = volTones[i % volTones.length]
                return (
                  <Reveal key={item.index} delay={i * 0.05}>
                    <div
                      className="h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-4 border border-ink/8 hover:-translate-y-1 transition-transform duration-300"
                      style={{ backgroundColor: v.bg }}
                    >
                      <div>
                        <span
                          className="font-mono text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: v.accent }}
                        >
                          {item.role}
                        </span>
                        <h3 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-ink">
                          {item.org}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-ink/60">
                          {item.where}
                        </p>
                        <p className="mt-3 text-sm text-ink/80 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════ COLOR-CODED MEDIA ARCHIVE ═══════════════ */}
        <div className="relative z-10">
          <MediaArchive onOpenMedia={setLightboxItem} />
        </div>

        {/* ═══════════════ BUILDS & EXPERIMENTS ═══════════════ */}
        <section id="builds" className="relative z-10 scroll-mt-24 py-16 sm:py-22 rule-t">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EC4899] mb-2">
                Builds &amp; Experiments
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                Things I&apos;ve built &amp; tested
              </h2>
            </Reveal>

            <div className="rounded-3xl bg-white border border-ink/8 divide-y divide-ink/8 overflow-hidden shadow-sm">
              {EXPERIMENTS.map((exp, idx) => {
                const isOpen = openBuild === idx
                const tagColors = ['#FF5A5F', '#7C3AED', '#00A878']
                return (
                  <div key={exp.title}>
                    <button
                      type="button"
                      onClick={() => setOpenBuild(isOpen ? null : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-paper-tint/45 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                        <span
                          className="font-mono text-[11px] font-bold sm:w-44 shrink-0"
                          style={{ color: tagColors[idx % tagColors.length] }}
                        >
                          {exp.tag.split('·')[0].trim()}
                        </span>
                        <h3 className="text-lg font-bold text-ink">{exp.title}</h3>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-ink' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 sm:pl-[224px] max-w-2xl text-sm text-muted leading-relaxed">
                            {exp.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════ ABOUT & TIMELINE ═══════════════ */}
        <section id="about" className="relative z-10 scroll-mt-24 py-16 sm:py-22 bg-paper-tint/65 rule-t">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-6 space-y-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5A5F]">
                About
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                A builder who prefers real rooms over slide decks.
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base text-muted leading-relaxed">
                {PROFILE.aboutParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            <div className="lg:col-span-6 space-y-3.5">
              {TIMELINE.map((step, i) => (
                <Reveal key={step.year} delay={i * 0.05}>
                  <div className="soft-card rounded-2xl p-5 flex gap-4 items-start">
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-white shrink-0"
                      style={{ backgroundColor: timelineColors[i % timelineColors.length] }}
                    >
                      {step.year}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink">{step.title}</h3>
                      <p
                        className="text-xs font-semibold mt-0.5"
                        style={{ color: timelineColors[i % timelineColors.length] }}
                      >
                        {step.subtitle}
                      </p>
                      <p className="mt-1.5 text-sm text-muted leading-relaxed">{step.note}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ CONTACT ═══════════════ */}
        <div className="relative z-10">
          <ContactBand copied={copied} onCopyEmail={copyEmail} />
        </div>

        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper shadow-lg"
            >
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Email copied</span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedInitiative && (
            <InitiativePanel
              initiative={selectedInitiative}
              onClose={() => setSelectedInitiative(null)}
              onOpenMedia={(item) => {
                setSelectedInitiative(null)
                setLightboxItem(item)
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {lightboxItem && (
            <MediaViewer
              item={lightboxItem}
              onClose={() => setLightboxItem(null)}
              onPrev={() => openAdjacentMedia(-1)}
              onNext={() => openAdjacentMedia(1)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {paletteOpen && (
            <CommandPalette
              onClose={() => setPaletteOpen(false)}
              onOpenInitiative={setSelectedInitiative}
              onCopyEmail={copyEmail}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
