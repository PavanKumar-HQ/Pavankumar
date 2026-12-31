import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

interface ContactBandProps {
  copied: boolean
  onCopyEmail: () => void
}

export function ContactBand({ copied, onCopyEmail }: ContactBandProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    const subject = encodeURIComponent(`[Portfolio] Note from ${name.trim()}`)
    const body = encodeURIComponent(
      `Hi Pavan,\n\n${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}`,
    )
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_blank')
    setSent(true)
  }

  const socialColors = ['#7C3AED', '#FF5A5F', '#00A878', '#F59E0B']

  return (
    <footer
      id="contact"
      className="scroll-mt-24 bg-[#F3ECE0] text-ink pt-18 sm:pt-22 pb-24 md:pb-12 rule-t"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7C3AED]">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.035em] leading-[1.02] text-ink">
              Let&apos;s build something{' '}
              <span className="text-[#FF5A5F]">meaningful.</span>
            </h2>
            <p className="max-w-md text-sm sm:text-base text-muted leading-relaxed">
              Open to {PROFILE.openTo.toLowerCase()}
            </p>

            {/* One-click Copy Email Pill */}
            <button
              type="button"
              onClick={onCopyEmail}
              className="liquid-glass inline-flex max-w-full items-center gap-3 rounded-full px-5 py-3 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="font-mono text-xs sm:text-sm font-semibold text-ink truncate">
                {PROFILE.email}
              </span>
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-3 pt-2 max-w-sm">
              {PROFILE.socials.map((s, idx) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group liquid-glass flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-ink hover:-translate-y-0.5 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: socialColors[idx % socialColors.length] }}
                    />
                    {s.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="liquid-glass rounded-3xl p-6 sm:p-8">
              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#00A878] text-white">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="text-2xl font-bold text-ink">
                    Draft opened in your mail app
                  </h3>
                  <p className="text-sm text-muted">Thanks for writing in, {name}.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setName('')
                      setEmail('')
                      setMessage('')
                    }}
                    className="mt-2 rounded-full bg-[#7C3AED] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    Write another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                        Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl bg-white/80 border border-ink/10 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/55 focus:bg-white focus:border-[#7C3AED] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                        Email
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl bg-white/80 border border-ink/10 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/55 focus:bg-white focus:border-[#7C3AED] focus:outline-none"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Message *
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What are we building or talking about?"
                      className="mt-1.5 w-full resize-none rounded-xl bg-white/80 border border-ink/10 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/55 focus:bg-white focus:border-[#7C3AED] focus:outline-none"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white hover:bg-[#FF5A5F] transition-colors cursor-pointer shadow-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span>Open Email Draft</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Bengaluru · Brandex · Geniusphere · Varsity Tribe</span>
        </div>
      </div>
    </footer>
  )
}
