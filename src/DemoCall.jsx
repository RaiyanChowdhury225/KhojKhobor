import { useEffect, useRef, useState } from 'react'
import { todayCall, transcriptFor, medicines, MOODS, flagsOf, wordsOf, usualPain, parents, painHigh } from './data.js'
import { useLang } from './i18n.jsx'
import { Icon } from './ui.jsx'
import { Portrait } from './art.jsx'
import { useFamily } from './session.jsx'

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function Wave() {
  return <span className="wave" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} style={{ '--i': i }} />)}</span>
}

// a full-screen simulation of this morning's call, played from the sample family's real transcript
export default function DemoCall({ pid = 'abba', onClose }) {
  const L = useLang()
  const { t, pick, n, dur, clock } = L
  const { sample } = useFamily() // only the sample family has this call in its history
  const c = todayCall(pid)
  const p = parents[pid]
  const lines = transcriptFor(c)
  const [phase, setPhase] = useState('ringing')
  const [shown, setShown] = useState(0)
  const [secs, setSecs] = useState(0)
  const list = useRef(null)
  const closeBtn = useRef(null)
  const summary = useRef(null)

  useEffect(() => {
    if (phase !== 'ringing') return
    const id = setTimeout(() => setPhase('live'), 2600)
    return () => clearTimeout(id)
  }, [phase])
  useEffect(() => {
    if (phase !== 'live') return
    const id = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [phase])
  useEffect(() => {
    if (phase !== 'live') return
    if (shown >= lines.length) { const id = setTimeout(() => setPhase('ended'), 1400); return () => clearTimeout(id) }
    const prev = lines[shown - 1]
    const wait = shown === 0 ? 400 : Math.max(1500, Math.min(3200, prev.en.length * 36))
    const id = setTimeout(() => setShown((s) => s + 1), wait)
    return () => clearTimeout(id)
  }, [phase, shown, lines])
  useEffect(() => { list.current?.lastElementChild?.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }) }, [shown])
  useEffect(() => { if (phase === 'ended') summary.current?.focus() }, [phase])
  useEffect(() => {
    closeBtn.current?.focus()
    const key = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', key)
    document.body.classList.add('locked')
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('locked') }
  }, [onClose])

  const meds = medicines[pid]
  const flags = flagsOf(c)
  const words = wordsOf(c)
  const status = phase === 'ringing' ? t('ringing') : phase === 'live' ? `${t('onCall')} · ${clock(secs)}` : t('callEnded', { d: dur(c.length) })

  return (
    <div className={`call-screen ${phase}`} role="dialog" aria-modal="true" aria-labelledby="demo-h">
      <div className="call-band">
        <div className="call-top">
          <span className="pill">{t('demoBadge')}</span>
          <button ref={closeBtn} className="btn icon" onClick={onClose} aria-label={t('close')}><Icon.close /></button>
        </div>
        <div className="call-who">
          <span className="ringwrap">
            {phase === 'ringing' && <><i className="pulse" /><i className="pulse p2" /><i className="pulse p3" /></>}
            <Portrait gender={pid === 'amma' ? 'f' : 'm'} size={phase === 'ringing' ? 112 : 64} />
          </span>
          <div>
            <h2 id="demo-h">{pick(p.call)} · {pick(p.name)}</h2>
            <p className="num" aria-live="polite">{status}</p>
          </div>
        </div>
      </div>

      {phase !== 'ringing' && (
        <ol className="bubbles" ref={list} aria-live="polite">
          {lines.slice(0, shown).map((l, i) => {
            const now = phase === 'live' && i === shown - 1
            return (
              <li key={i} className={`bubble ${l.who}${now ? ' now' : ''}`}>
                <span className="by">{l.who === 'kk' ? t('kk') : pick(p.call)}</span>
                <p className="bn" lang="bn">{l.bn}</p>
                {L.lang === 'en' && <p className="en">{l.en}</p>}
                {now && <Wave />}
              </li>
            )
          })}
        </ol>
      )}
      {phase === 'ringing' && <p className="call-note">{t('demoRingNote', { p: pick(p.call) })}</p>}

      {phase !== 'ended' && (
        <div className="call-actions">
          <button className="btn end" onClick={() => { setShown(lines.length); setPhase('ended') }}><Icon.end />{t(phase === 'ringing' ? 'skipRing' : 'endCall')}</button>
        </div>
      )}

      {phase === 'ended' && (
        <section className="summary-card" tabIndex={-1} ref={summary} aria-labelledby="sum-h">
          <h2 id="sum-h">{t('whatWeHeard')}</h2>
          <dl className="kv">
            {meds.map((m) => {
              const taken = c.doses.find((d) => d.med === m.id).taken
              return <div key={m.id}><dt>{m.name}</dt><dd>{taken ? t('taken') : <span className="bad">{t('missed')}</span>}</dd></div>
            })}
            <div><dt>{t('pain')}</dt><dd className="num"><span className={painHigh(c) ? 'warn-text' : ''}>{n(c.pain)}/{n(10)}</span><small>{t('usual')} {n(usualPain(pid))}</small></dd></div>
            <div><dt>{t('mood')}</dt><dd>{pick(MOODS[c.mood])}</dd></div>
            {words.length > 0 && <div><dt>{t('words')}</dt><dd className="bad">{words.filter((w) => w.kind !== 'pain').map((w) => pick(w.label)).join(', ')}</dd></div>}
          </dl>
          {flags.length > 0 && <p className="summary-alert"><span className="pill neg">{t('attention')}</span>{t('demoAlertSent')}</p>}
          <div className="summary-acts">
            {sample && <a className="btn primary" href={`#/calls/${c.id}`} onClick={onClose}>{t('seeCall')}</a>}
            <button className={`btn${sample ? '' : ' primary'}`} onClick={onClose}>{t('close')}</button>
          </div>
        </section>
      )}
    </div>
  )
}
