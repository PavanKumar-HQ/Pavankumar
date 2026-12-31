import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface PreloaderProps {
  onDone: () => void
}

export function Preloader({ onDone }: PreloaderProps) {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 950
    let raf = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setPct(Math.round(eased * 100))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(onDone, 180)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#FBF7F0] px-6 py-8 sm:px-10 sm:py-10"
    >
      {/* Top Row */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-bold text-sm text-[#171513]">
          <span className="flex -space-x-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED] ring-2 ring-[#FBF7F0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A5F] ring-2 ring-[#FBF7F0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00A878] ring-2 ring-[#FBF7F0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B] ring-2 ring-[#FBF7F0]" />
          </span>
          <span>Pavan Kumar S.</span>
        </span>
        <span className="font-mono text-[11px] font-medium text-[#5F5852]">
          Bengaluru, IN
        </span>
      </div>

      {/* Center Animated Title */}
      <div className="flex flex-col items-center text-center gap-4">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-extrabold tracking-[-0.04em] text-[#171513]"
          style={{ fontSize: 'clamp(2.2rem, 6vw, 4.4rem)' }}
        >
          Building <span className="text-[#7C3AED]">things</span> that{' '}
          <span className="text-[#00A878]">matter.</span>
        </motion.h1>

        {/* Multi-color progress track */}
        <div className="w-full max-w-xs h-1.5 rounded-full bg-[#171513]/8 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${pct}%`,
              backgroundColor:
                pct < 33 ? '#7C3AED' : pct < 66 ? '#FF5A5F' : '#00A878',
              transition: 'background-color 220ms ease',
            }}
          />
        </div>
      </div>

      {/* Bottom Counter */}
      <div className="flex items-end justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#5F5852]">
          Brandex · Geniusphere · Varsity Tribe
        </span>
        <span className="font-mono text-3xl sm:text-5xl font-bold tabular-nums text-[#171513] leading-none">
          {String(pct).padStart(2, '0')}
        </span>
      </div>
    </motion.div>
  )
}
