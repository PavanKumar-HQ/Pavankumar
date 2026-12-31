import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Initiatives' },
  { id: 'education', label: 'Education' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'moments', label: 'Media' },
  { id: 'builds', label: 'Builds' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export function SectionRail() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    )

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <aside
      aria-label="Section navigator"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {SECTIONS.map((s) => {
        const isActive = active === s.id
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollTo(s.id)}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5"
          >
            <span
              className={`font-mono text-[10px] font-medium tracking-wider transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-cobalt translate-x-0'
                  : 'opacity-0 translate-x-2 text-muted group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-2.5 w-6 bg-cobalt'
                  : 'h-2 w-2 bg-ink/20 group-hover:bg-emerald group-hover:w-3.5'
              }`}
            />
          </button>
        )
      })}
    </aside>
  )
}
