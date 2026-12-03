import { useEffect, useMemo, useRef, useState } from 'react'
import { TODAY, calls, parents, medicines, baseline, transcriptFor, MOODS, usualPain, DAYS, isoOf, WHEN, recordingKept, addDays, wordsOf, painHigh, callShort, missedMeds } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, StatusPill, Icon, PhoneLine, Said, SheetSelect } from './ui.jsx'
import { useFamily } from './session.jsx'
import { PhoneWaves } from './art.jsx'
import { callLine, callSummary } from './summary.js'

const PAGE = 14

export function CallList({ plan, onDemo }) {
  const fam = useFamily()
  if (!fam.sample) return <NoCallsYet plan={plan} />
  return <SampleCallList plan={plan} onDemo={onDemo} />
}

// a family that has just signed up has no calls yet
function NoCallsYet({ plan }) {
  const { t, n, at } = useLang()
  return (
    <div className="column">
      <header className="title tight"><div><h1 className="page-title">{t('calls')}</h1></div></header>
      <div className="panel empty-state rise">
        <PhoneWaves className="scene-small" />
        <h2>{t('noCallsTitle')}</h2>
        <p>{t('noCallsYet', { t: at(plan.time) })} {plan.retention ? t('callsSaved', { r: n(plan.retention) }) : t('callsSavedNoRec')}</p>
      </div>
    </div>
  )
}

function SampleCallList({ plan, onDemo }) {
  const L = useLang()
  const { t, pick, n, day, short, clock, dur } = L
  const [who, setWho] = useState('all')
  const [date, setDate] = useState('all')
  const [shown, setShown] = useState(PAGE)
  const rows = useMemo(() => calls.filter((c) => (who === 'all' || c.pid === who) && (date === 'all' || c.date === date)).slice().reverse(), [who, date])
  const visible = rows.slice(0, shown)
  const answered = rows.filter((c) => c.answered).length
  const go = (c) => { location.hash = `#/calls/${c.id}` }

  const keptLabel = (c) => t(!c.answered ? 'keptLog' : recordingKept(c, plan.retention) ? 'keptRec' : 'keptTranscript')
  // the phone list, grouped by day: Today, Yesterday, 28 Nov
  const groups = []
  for (const c of visible) {
    const g = groups.at(-1)
    if (g && g[0] === c.date) g[1].push(c); else groups.push([c.date, [c]])
  }
  const dayName = (d) => (d === TODAY ? t('today') : d === addDays(TODAY, -1) ? t('yesterday') : short(d))

  return (
    <div className="column">
      <nav className="crumb desk-only" aria-label={t('breadcrumb')}><Icon.back /><a href="#/">{t('backToday')}</a></nav>
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('calls')}</h1>
          <p className="sub">{t('callsSub', { n: n(rows.length), a: n(answered) })} {plan.retention ? t('callsSaved', { r: n(plan.retention) }) : t('callsSavedNoRec')}</p>
        </div>
        <div className="actions"><button className="btn" onClick={onDemo}><Icon.wave />{t('tryDemo')}</button></div>
      </header>

      <div className="toolbar">
        <div className="segmented" role="group" aria-label={t('who')}>
          {['all', 'amma', 'abba'].map((k) => (
            <button key={k} aria-pressed={who === k} onClick={() => { setWho(k); setShown(PAGE) }}>
              {k === 'all' ? t('all') : pick(parents[k].call)}
            </button>
          ))}
        </div>
        <SheetSelect
          id="day" label={t('date')} value={date}
          options={[{ value: 'all', label: t('allDays') }, ...Array.from({ length: DAYS }, (_, i) => isoOf(DAYS - 1 - i)).map((d) => ({ value: d, label: day(d, { weekday: 'short', day: 'numeric', month: 'short' }) }))]}
          onChange={(v) => { setDate(v); setShown(PAGE) }}
        />
        <span className="count num">{t('showing', { a: n(visible.length), b: n(rows.length) })}</span>
      </div>

      <div className="panel table-panel">
        <table className="calls">
          <thead>
            <tr>
              <th>{t('date')}</th>
              <th>{t('who')}</th>
              <th>{t('summaryH')}</th>
              <th className="n">{t('time')}</th>
              <th className="n">{t('length')}</th>
              <th>{t('kept')}</th>
              <th>{t('status')}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((c) => (
              <tr key={c.id} onClick={() => go(c)}>
                <td><a href={`#/calls/${c.id}`}>{day(c.date, { weekday: 'short', day: 'numeric', month: 'short' })}</a></td>
                <td><span className="who"><Avatar pid={c.pid} />{pick(parents[c.pid].call)}</span></td>
                <td className="line-cell">{callLine(c, L)}</td>
                <td className="n">{clock(c.time)}</td>
                <td className="n">{c.answered ? dur(c.length) : <span className="dash">–</span>}</td>
                <td>{keptLabel(c)}</td>
                <td><StatusPill call={c} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="callrows">
          {groups.map(([d, list]) => (
            <section key={d} className="day-group">
              <h2 className="day-h">{dayName(d)}</h2>
              <ul>
                {list.map((c) => (
                  <li key={c.id}>
                    <a className="callrow" href={`#/calls/${c.id}`}>
                      <Avatar pid={c.pid} />
                      <b>{pick(parents[c.pid].call)}</b>
                      <StatusPill call={c} />
                      <span className="callrow-line">{callLine(c, L)}</span>
                      <small className="num">{clock(c.time)}{c.answered ? ` · ${dur(c.length)}` : ''} · {keptLabel(c)}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="more">
          <span className="num">{t('showing', { a: n(visible.length), b: n(rows.length) })}</span>
          {shown < rows.length && <button className="btn" onClick={() => setShown(shown + PAGE)}>{t('showMore')}</button>}
        </div>
      </div>
    </div>
  )
}

// a new family has no recorded calls, so a sample call link (the demo call, an old bookmark) shows the empty state
// a new family has no recorded calls, so a sample call link (the demo call, an old bookmark) shows the empty state
export function CallDetail({ id, plan, alerts, setHandled }) {
  const fam = useFamily()
  if (!fam.sample) return <NoCallsYet plan={plan} />
  return <SampleCallDetail id={id} plan={plan} alerts={alerts} setHandled={setHandled} />
}

// summary first; the conversation and the player stay folded away until asked for
function SampleCallDetail({ id, plan, alerts, setHandled }) {
  const L = useLang()
  const { t, pick, n, day, short, clock, dur } = L
  const c = calls.find((x) => x.id === id) || calls[calls.length - 1]
  const p = parents[c.pid]
  const lines = transcriptFor(c)
  const same = calls.filter((x) => x.pid === c.pid)
  const idx = same.indexOf(c)
  const prev = same[idx - 1], next = same[idx + 1]

  // the screen is keyed by call, so this state starts fresh for every call
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const timer = useRef(null)
  const nowRef = useRef(null)
  useEffect(() => {
    if (playing) nowRef.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [pos, playing])
  useEffect(() => {
    if (!playing) return
    timer.current = setTimeout(() => {
      if (pos + 1 >= lines.length) { setPlaying(false); setPos(lines.length) } else setPos(pos + 1)
    }, pos < 0 ? 300 : Math.max(1600, lines[pos].en.length * 45))
    return () => clearTimeout(timer.current)
  }, [playing, pos, lines])
  const toggle = () => {
    if (playing) return setPlaying(false)
    if (pos >= lines.length) setPos(-1)
    setPlaying(true)
  }
  const fold = () => { setPlaying(false); setOpen(!open) }
  const progress = lines.length ? Math.max(0, Math.min(1, (pos + 1) / lines.length)) : 0
  const elapsed = Math.round(progress * c.length)

  const usual = usualPain(c.pid)
  const kept = recordingKept(c, plan.retention)
  const words = c.answered ? wordsOf(c) : []
  const missed = missedMeds(c)
  const alert = alerts.find((a) => a.open && a.callId === c.id)
  const handled = alerts.find((a) => !a.open && a.callId === c.id)
  const acts = alert || (c.date === TODAY && c.status !== 'fine')

  return (
    <div className="column call-page">
      <nav className="crumb desk-only" aria-label={t('breadcrumb')}><Icon.back /><a href="#/calls">{t('backToCalls')}</a></nav>
      <header className="title">
        <div>
          <h1 className="page-title">{pick(p.call)} · {day(c.date)}</h1>
          <p className="sub num">
            {clock(c.time)} · {c.answered ? `${dur(c.length)} · ${t('answeredFirst')}` : t('tries', { n: n(c.tries) })} · <PhoneLine pid={c.pid} />
          </p>
        </div>
        <div className="actions"><StatusPill call={c} /></div>
      </header>

      <section className="panel summary" aria-labelledby="sum-h">
        <h2 id="sum-h" className="panel-h">{t('summaryH')}</h2>
        <p className="plain">{callSummary(c, L).join(' ')}</p>
        {c.answered && (
          <dl className="kv big">
            {medicines[c.pid].map((m) => (
              <div key={m.id}>
                <dt>{m.name}<small className="when">{pick(WHEN[m.when])}</small></dt>
                <dd>{missed.includes(m) ? <span className="bad">{t('missed')}</span> : t('taken')}</dd>
              </div>
            ))}
            <div><dt>{t('ate')}</dt><dd>{pick(c.meal)}</dd></div>
            <div><dt>{t('slept')}</dt><dd className="num">{L.lang === 'bn' ? `প্রায় ${n(c.sleep, c.sleep % 1 ? 1 : 0)} ঘণ্টা` : `About ${c.sleep} h`}</dd></div>
            <div><dt>{t('pain')}</dt><dd className="num">{pick(p.painSite)} <span className={painHigh(c) ? 'warn-text' : ''}>{n(c.pain)}/{n(10)}</span><small>{t('usual')} {n(usual)}</small></dd></div>
            <div><dt>{t('mood')}</dt><dd>{pick(MOODS[c.mood])}</dd></div>
            <div><dt>{t('callLength')}</dt><dd className="num"><span className={callShort(c) ? 'warn-text' : ''}>{dur(c.length)}</span><small>{t('usual')} {dur(baseline[c.pid].length)}</small></dd></div>
          </dl>
        )}
        {words.length > 0 && (
          <div className="signal">
            <h3 className="sub-h">{t('words')}</h3>
            <Said words={words} />
          </div>
        )}
      </section>

      {(acts || handled) && (
        <div className="call-acts">
          {acts && <a className="btn primary big" href="tel:+8801700000000"><Icon.phone />{t('callWho', { p: pick(p.call) })}</a>}
          {alert && <button className="btn big" onClick={() => setHandled(alert.id, true)}>{t('markHandled')}</button>}
          {handled && <span className="pill" role="status">{t('handled')}</span>}
        </div>
      )}

      {c.answered ? (
        <>
          <button className="btn big listen" aria-expanded={open} aria-controls="call-body" onClick={fold}>
            {open ? <Icon.down /> : <Icon.play />}{open ? t('hideCall') : kept ? t('listen') : t('readCall')}
          </button>
          {open && (
            <div id="call-body" className="call-body">
              {kept ? (
                <>
                  <div className="player" role="group" aria-label={t('play')}>
                    <button className="btn primary" onClick={toggle} aria-pressed={playing}>
                      {playing ? <Icon.pause /> : <Icon.play />}
                      {playing ? t('pause') : pos >= lines.length ? t('replay') : t('play')}
                    </button>
                    <div className="track" aria-hidden="true"><i style={{ width: `${progress * 100}%` }} /></div>
                    <span className="time num">{dur(elapsed)} / {dur(c.length)}</span>
                  </div>
                  <p className="kept-note num">{t('recKept', { d: short(addDays(c.date, plan.retention)) })}</p>
                </>
              ) : <p className="empty">{plan.retention ? t('recGone', { r: n(plan.retention) }) : t('recNone')}</p>}
              <section className="panel" aria-labelledby="tr-h">
                <header>
                  <h2 id="tr-h">{t('transcript')}</h2>
                  {L.lang === 'en' && <span className="meta">{t('translation')}</span>}
                </header>
                <ol className={`bubbles detail${playing || (pos >= 0 && pos < lines.length) ? ' playing' : ''}`}>
                  {lines.map((l, i) => (
                    <li key={i} ref={i === pos ? nowRef : null} className={`bubble ${l.who}${i === pos ? ' now' : ''}${i < pos ? ' done' : ''}`} aria-current={i === pos ? 'true' : undefined}>
                      <span className="by">{l.who === 'kk' ? t('kk') : pick(p.call)}</span>
                      <p className="bn" lang="bn">{l.bn}</p>
                      {L.lang === 'en' && <p className="en">{l.en}</p>}
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          )}
        </>
      ) : <p className="empty">{t('noTranscript')}</p>}

      <nav className="pager" aria-label={t('otherCalls')}>
        {prev ? <a className="btn" href={`#/calls/${prev.id}`}><Icon.back />{t('previous')}</a> : <span />}
        {next ? <a className="btn" href={`#/calls/${next.id}`}>{t('next')}<Icon.chevron /></a> : <span />}
      </nav>
    </div>
  )
}
