import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Command, Grid2X2, Home, Mail, Play, User } from 'lucide-react'

interface HeaderProps {
  onOpenPalette: () => void
}

function getIST() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
      .format(new Date())
      .toUpperCase()
  } catch {
    return 'IST'
  }
}

export function Header({ onOpenPalette }: HeaderProps) {
  const [time, setTime] = useState(getIST)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 240, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const id = setInterval(() => setTime(getIST()), 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#7C3AED] pointer-events-none"
      />

      {/* Rounded Liquid Glass Top Navbar Pill */}
      <header className="fixed top-0 left-0 right-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <div className="pointer-events-auto liquid-glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 sm:px-5 sm:py-2.5">
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
            <span>Pavan Kumar S.</span>
            <span className="hidden lg:inline font-mono text-[11px] font-medium text-muted ml-1.5">
              BLR · {time}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 text-[13px] font-medium text-ink/75">
            {[
              { href: '#work', label: 'Initiatives' },
              { href: '#education', label: 'Education' },
              { href: '#volunteering', label: 'Volunteering' },
              { href: '#moments', label: 'Media' },
              { href: '#about', label: 'About' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 hover:bg-white/70 hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              title="Quick jump (⌘K)"
              className="inline-flex items-center gap-1 rounded-full bg-white/65 border border-white/80 hover:bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-ink/80 transition-colors cursor-pointer"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#7C3AED] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#171513] transition-colors shadow-sm"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Rounded Liquid Glass Mobile Bottom Dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden"
      >
        <div className="liquid-glass flex items-center gap-1 rounded-full px-2 py-1.5">
          {[
            { href: '#top', label: 'Home', icon: Home },
            { href: '#work', label: 'Work', icon: Grid2X2 },
            { href: '#moments', label: 'Media', icon: Play },
            { href: '#about', label: 'About', icon: User },
            { href: '#contact', label: 'Hi', icon: Mail },
          ].map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className="flex flex-col items-center justify-center rounded-full px-3.5 py-1.5 text-ink/75 active:bg-white/80 hover:text-[#7C3AED] transition-colors"
            >
              <Icon className="h-4 w-4 stroke-[2]" />
              <span className="mt-0.5 text-[9px] font-semibold leading-none">{label}</span>
            </a>
          ))}
        </div>
      </nav>
    </>
  )
}
