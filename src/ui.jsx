import { parents, statusOf, callsFor, TODAY } from './data.js'
import { useLang } from './i18n.jsx'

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
  const p = parents[pid]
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
  const p = parents[pid]
  return t('anyPhone', { his: pick(p.pronoun), phone: pick(p.phone) })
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

export function StatusPill({ status }) {
  const { t } = useLang()
  const cls = status === 'fine' ? 'pos' : status === 'attention' ? 'neg' : 'warn'
  return <span className={`pill ${cls}`}>{t(status)}</span>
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

export function CardLink({ href, children }) {
  return (<a className="card-link" href={href}>{children}<Icon.chevron /></a>)
}
