import { useEffect, useRef, useState } from 'react'
import { parents, statusOf, callsFor, TODAY, urgentCall } from './data.js'
import { useLang } from './i18n.jsx'
import { useFamily } from './session.jsx'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
export const Icon = {
  today: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M2.5 7 8 2.5 13.5 7v6.5h-11z" /><path d="M6.5 13.5V10h3v3.5" /></svg>),
  calls: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M5.2 2.5H3.4a1 1 0 0 0-1 1.1 10.5 10.5 0 0 0 10 10 1 1 0 0 0 1.1-1v-1.8l-2.6-1.1-1.3 1.3a7 7 0 0 1-3.2-3.2l1.3-1.3z" /></svg>),
  alerts: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M4 11.5V7a4 4 0 0 1 8 0v4.5l1 1.5H3z" /><path d="M6.5 14a1.6 1.6 0 0 0 3 0" /></svg>),
  plan: () => (<svg viewBox="0 0 16 16" {...stroke}><rect x="3" y="2.5" width="10" height="11.5" rx="1.5" /><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3" /></svg>),
  insights: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M2.5 13.5h11" /><path d="M4.5 11V8M8 11V4M11.5 11V6.5" /></svg>),
  setup: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M2.5 4.5h6M11.5 4.5h2M2.5 11.5h2M7.5 11.5h6" /><circle cx="10" cy="4.5" r="1.5" /><circle cx="6" cy="11.5" r="1.5" /></svg>),
  mic: () => (<svg viewBox="0 0 16 16" {...stroke}><rect x="6" y="2.5" width="4" height="7" rx="2" /><path d="M3.8 8a4.2 4.2 0 0 0 8.4 0M8 12.2v1.8" /></svg>),
  stop: () => (<svg viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="4" width="8" height="8" rx="1.5" /></svg>),
  menu: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" /></svg>),
  close: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="m4 4 8 8M12 4l-8 8" /></svg>),
  phone: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M5.2 2.5H3.4a1 1 0 0 0-1 1.1 10.5 10.5 0 0 0 10 10 1 1 0 0 0 1.1-1v-1.8l-2.6-1.1-1.3 1.3a7 7 0 0 1-3.2-3.2l1.3-1.3z" /></svg>),
  play: () => (<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.2v9.6a.5.5 0 0 0 .76.43l7.6-4.8a.5.5 0 0 0 0-.86l-7.6-4.8A.5.5 0 0 0 5 3.2z" /></svg>),
  pause: () => (<svg viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="3" width="3" height="10" rx="1" /><rect x="9" y="3" width="3" height="10" rx="1" /></svg>),
  chevron: () => (<svg viewBox="0 0 12 12" {...stroke}><path d="M4.5 2.5 8 6l-3.5 3.5" /></svg>),
  back: () => (<svg viewBox="0 0 12 12" {...stroke} width="12" height="12"><path d="M7.5 2.5 4 6l3.5 3.5" /></svg>),
  down: () => (<svg viewBox="0 0 12 12" {...stroke}><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>),
  alert: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M8 2.2 14.2 13H1.8z" /><path d="M8 6.5v3M8 11.3v.2" /></svg>),
  check: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="m3.5 8.5 3 3 6-7" /></svg>),
  user: () => (<svg viewBox="0 0 16 16" {...stroke}><circle cx="8" cy="5.5" r="2.8" /><path d="M2.8 14c.6-2.9 2.7-4.4 5.2-4.4s4.6 1.5 5.2 4.4" /></svg>),
  end: () => (<svg viewBox="0 0 16 16" fill="currentColor"><path d="M1.6 9.6c3.6-3.1 9.2-3.1 12.8 0l-1.6 1.9-2.6-1.1v-1.6a8 8 0 0 0-4.4 0v1.6l-2.6 1.1z" /></svg>),
  wave: () => (<svg viewBox="0 0 16 16" {...stroke}><path d="M2.5 8h1M5 5.5v5M7.5 3.5v9M10 5.5v5M12.5 7v2" /></svg>),
}

// The mark: a teal disc with a voice arc under a head, the call that checks in.
export function Mark({ className = 'mark' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" style={{ fill: 'var(--accent)' }} />
      <path d="M9 19.5c2.2 2.6 4.6 3.9 7 3.9s4.8-1.3 7-3.9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="16" cy="11.5" r="3.2" fill="#fff" />
    </svg>
  )
}

export function Avatar({ pid, size = '' }) {
  const p = useFamily().who(pid)
  const { pick } = useLang()
  return (
    <span className={`avatar ${size}`} style={{ background: p.tint, color: p.tintInk }} aria-hidden="true">
      {pick(p.call).slice(0, 2)}
    </span>
  )
}

// "Calls her Nokia button phone · no app or internet needed": one sentence, one source, used everywhere
export function PhoneLine({ pid }) {
  const { t, pick } = useLang()
  const p = useFamily().who(pid)
  return t('anyPhone', { his: pick(p.pronoun), phone: pick(p.phone) })
}

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

// a figure that counts up once when it first appears; the final value is always the real one
export function CountUp({ value, format, ms = 900 }) {
  const [v, setV] = useState(() => (reduced() ? value : 0))
  const el = useRef(null)
  useEffect(() => {
    if (reduced()) return
    let raf, start
    const run = () => {
      const step = (ts) => {
        start ??= ts
        const k = Math.min(1, (ts - start) / ms)
        setV(Math.round(value * (1 - (1 - k) ** 3)))
        if (k < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect() } }) : null
    if (io && el.current) io.observe(el.current); else run()
    return () => { cancelAnimationFrame(raf); io?.disconnect() }
  }, [value, ms])
  return <span ref={el} aria-label={format(value)}><span aria-hidden="true">{format(reduced() ? value : v)}</span></span>
}

// a share as a thin bar: taken of due, answered of total
export function Meter({ value, max, bad = false }) {
  return (
    <span className="meter" aria-hidden="true"><i style={{ transform: `scaleX(${max ? value / max : 0})` }} className={bad ? 'bad' : ''} /></span>
  )
}

// a bottom sheet on phones, a small dialog on wide screens
export function Sheet({ open, title, onClose, children }) {
  const { t } = useLang()
  const box = useRef(null)
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    box.current?.querySelector('button, [href], input, select')?.focus()
    const key = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('keydown', key); prev?.focus?.() }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="sheet-layer" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} ref={box} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <h2>{title}</h2>
          <button className="btn icon" onClick={onClose} aria-label={t('close')}><Icon.close /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

// a select that opens as a bottom sheet of large options
export function SheetSelect({ id, label, value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const current = options.find((o) => o.value === value)
  return (
    <div className="filter">
      <span className="filter-label" id={`${id}-l`}>{label}</span>
      <button id={id} className="btn select-btn" aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-l ${id}`} onClick={() => setOpen(true)}>
        {current?.label}<Icon.down />
      </button>
      <Sheet open={open} title={label} onClose={() => setOpen(false)}>
        <ul className="sheet-options">
          {options.map((o) => (
            <li key={o.value}>
              <button aria-pressed={o.value === value} onClick={() => { onChange(o.value); setOpen(false) }}>
                {o.label}{o.value === value && <Icon.check />}
              </button>
            </li>
          ))}
        </ul>
      </Sheet>
    </div>
  )
}

// the 30 days as a calendar of rounded cells; tapping a day opens that call
export function Calendar({ pid }) {
  const { t, n, short, pick } = useLang()
  const rows = callsFor(pid)
  return (
    <div className="calendar-wrap">
      <div className="strip-title"><span>{t('month')}</span><small>{t('last30')}</small></div>
      <ol className="calendar" aria-label={`${pick(parents[pid].call)}, ${t('last30')}`}>
        {rows.map((c) => {
          const k = kindOf(c)
          const label = { fine: 'stripFine', missed: 'stripMissed', concern: 'stripConcern', noanswer: 'stripNoAnswer' }[k]
          return (
            <li key={c.id}>
              <a href={`#/calls/${c.id}`} className={`k-${k}${c.date === TODAY ? ' k-today' : ''}`} aria-label={`${short(c.date)}: ${t(label)}`}>
                {n(Number(c.date.slice(8)))}
              </a>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

// the parent's own lines that words were picked out of, each line once with its labels
export function Said({ words }) {
  const { t, pick, lang } = useLang()
  const lines = []
  for (const w of words) {
    const at = lines.find((l) => l.line === w.line)
    if (at) at.words.push(w)
    else lines.push({ line: w.line, words: [w] })
  }
  return (
    <ul className="said">
      {lines.map(({ line, words: ws }) => (
        <li key={line.bn}>
          <span className="pills">
            {ws.map((w) => <span key={w.label.en} className={`pill ${w.kind === 'pain' ? '' : 'neg'}`}>{t(`word_${w.kind}`)} · {pick(w.label)}</span>)}
          </span>
          <p className="bn" lang="bn">“{line.bn}”</p>
          {lang === 'en' && <p className="en">“{line.en}”</p>}
        </li>
      ))}
    </ul>
  )
}

export function StatusPill({ call }) {
  const { t } = useLang()
  const cls = call.status === 'fine' ? 'pos' : urgentCall(call) ? 'neg' : 'warn'
  return <span className={`pill ${cls}`}>{t(call.status)}</span>
}

export const kindOf = (c) => {
  const s = statusOf(c)
  if (s === 'noanswer') return 'noanswer'
  if (c.doses && c.doses.some((d) => !d.taken)) return 'missed'
  if (s === 'attention') return 'concern'
  return 'fine'
}

export function Strip({ pid }) {
  const { t, short, pick } = useLang()
  const rows = callsFor(pid)
  return (
    <div className="strip-wrap">
      <div className="strip-title">
        <span>{t('month')}</span>
        <small>{t('last30')}</small>
      </div>
      <div className="strip" role="list" aria-label={`${pick(parents[pid].call)}, ${t('last30')}`}>
        {rows.map((c) => {
          const k = kindOf(c)
          const label = { fine: 'stripFine', missed: 'stripMissed', concern: 'stripConcern', noanswer: 'stripNoAnswer' }[k]
          return (
            <a key={c.id} role="listitem" href={`#/calls/${c.id}`} className={`k-${k}${c.date === TODAY ? ' k-today' : ''}`} title={`${short(c.date)}: ${t(label)}`} aria-label={`${short(c.date)}: ${t(label)}`} />
          )
        })}
      </div>
      <div className="strip-axis num"><span>{short(rows[0].date)}</span><span>{short(rows[14].date)}</span><span>{t('today')}</span></div>
    </div>
  )
}

export function StripLegend() {
  const { t } = useLang()
  return (
    <div className="legend">
      <span><i className="k-fine" />{t('stripFine')}</span>
      <span><i className="k-missed" />{t('stripMissed')}</span>
      <span><i className="k-concern" />{t('stripConcern')}</span>
      <span><i className="k-noanswer" />{t('stripNoAnswer')}</span>
    </div>
  )
}

// English / বাংলা, the same control in the sidebar, the phone header and the welcome screen
export function LangSwitch({ compact = false }) {
  const L = useLang()
  return (
    <div className={`segmented lang-switch${compact ? ' compact' : ''}`} role="group" aria-label={L.t('language')}>
      <button aria-pressed={L.lang === 'en'} onClick={() => L.setLang('en')} lang="en">{compact ? 'EN' : 'English'}</button>
      <button aria-pressed={L.lang === 'bn'} onClick={() => L.setLang('bn')} lang="bn">বাংলা</button>
    </div>
  )
}

export function CardLink({ href, children }) {
  return (<a className="card-link" href={href}>{children}<Icon.chevron /></a>)
}
