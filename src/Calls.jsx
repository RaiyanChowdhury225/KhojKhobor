import { useEffect, useMemo, useRef, useState } from 'react'
import { calls, parents, medicines, dosesTaken, dosesDue, baseline, transcriptFor, MOODS, usualPain } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, StatusPill, Icon } from './ui.jsx'

const PAGE = 14

export function CallList() {
  const L = useLang()
  const { t, pick, n, day, short, clock, dur } = L
  const [who, setWho] = useState('all')
  const [shown, setShown] = useState(PAGE)
  const rows = useMemo(() => calls.filter((c) => who === 'all' || c.pid === who).slice().reverse(), [who])
  const visible = rows.slice(0, shown)
  const answered = rows.filter((c) => c.answered).length
  const go = (c) => { location.hash = `#/calls/${c.id}` }

  const medCell = (c) => (c.answered
    ? <span className={dosesTaken(c) < dosesDue(c) ? 'bad' : ''}>{n(dosesTaken(c))} {t('of')} {n(dosesDue(c))}</span>
    : <span className="dash">–</span>)

  return (
    <div className="column">
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('calls')}</h1>
          <p className="sub">{t('callsSub', { n: n(rows.length), a: n(answered) })}</p>
        </div>
      </header>

      <div className="toolbar">
        <div className="segmented" role="group" aria-label={t('who')}>
          {['all', 'amma', 'abba'].map((k) => (
            <button key={k} aria-pressed={who === k} onClick={() => { setWho(k); setShown(PAGE) }}>
              {k === 'all' ? t('all') : pick(parents[k].call)}
            </button>
          ))}
        </div>
        <span className="count num">{t('showing', { a: n(visible.length), b: n(rows.length) })}</span>
      </div>

      <div className="panel table-panel">
        <table className="calls">
          <thead>
            <tr>
              <th>{t('date')}</th>
              <th>{t('who')}</th>
              <th className="n">{t('time')}</th>
              <th className="n">{t('length')}</th>
              <th className="n">{t('medicines')}</th>
              <th className="n">{t('pain')}</th>
              <th className="n">{t('answerTime')}</th>
              <th>{t('mood')}</th>
              <th>{t('status')}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((c) => (
              <tr key={c.id} onClick={() => go(c)}>
                <td><a href={`#/calls/${c.id}`}>{day(c.date, { weekday: 'short', day: 'numeric', month: 'short' })}</a></td>
                <td><span className="who"><Avatar pid={c.pid} />{pick(parents[c.pid].call)}</span></td>
                <td className="n">{clock(c.time)}</td>
                <td className="n">{c.answered ? dur(c.length) : <span className="dash">–</span>}</td>
                <td className="n">{medCell(c)}</td>
                <td className="n">{c.answered ? `${n(c.pain)}/${n(10)}` : <span className="dash">–</span>}</td>
                <td className="n">{c.answered ? <span className={c.delay > baseline[c.pid].limit ? 'bad' : ''}>{n(c.delay, 1)} {t('sec')}</span> : <span className="dash">–</span>}</td>
                <td>{c.answered ? pick(MOODS[c.mood]) : <span className="dash">–</span>}</td>
                <td><StatusPill status={c.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <ul className="callrows">
          {visible.map((c) => (
            <li key={c.id}>
              <a className="callrow" href={`#/calls/${c.id}`}>
                <Avatar pid={c.pid} />
                <b style={{ fontWeight: 500 }}>{pick(parents[c.pid].call)} · {short(c.date)}</b>
                <StatusPill status={c.status} />
                <small className="num">
                  {c.answered
                    ? `${clock(c.time)} · ${dur(c.length)} · ${t('medicines')} ${n(dosesTaken(c))} ${t('of')} ${n(dosesDue(c))}`
                    : `${clock(c.time)} · ${t('tries', { n: n(c.tries) })}`}
                </small>
              </a>
            </li>
          ))}
        </ul>

        <div className="more">
          <span className="num">{t('showing', { a: n(visible.length), b: n(rows.length) })}</span>
          {shown < rows.length && <button className="btn" onClick={() => setShown(shown + PAGE)}>{t('showMore')}</button>}
        </div>
      </div>
    </div>
  )
}

export function CallDetail({ id }) {
  const L = useLang()
  const { t, pick, n, day, clock, dur } = L
  const c = calls.find((x) => x.id === id) || calls[calls.length - 1]
  const p = parents[c.pid]
  const lines = transcriptFor(c)
  const same = calls.filter((x) => x.pid === c.pid)
  const idx = same.indexOf(c)
  const prev = same[idx - 1], next = same[idx + 1]

  // the live thing: play the call back line by line
  const [pos, setPos] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const timer = useRef(null)
  useEffect(() => { setPos(-1); setPlaying(false) }, [id])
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
  const progress = lines.length ? Math.max(0, Math.min(1, (pos + 1) / lines.length)) : 0
  const elapsed = Math.round(progress * c.length)

  const meds = medicines[c.pid]
  const usual = usualPain(c.pid)
  const b = baseline[c.pid]
  const slow = c.answered && c.delay > b.limit
  const scaleMax = 3

  return (
    <div className="column">
      <nav className="crumb" aria-label="Breadcrumb"><Icon.back /><a href="#/calls">{t('backToCalls')}</a></nav>
      <header className="title">
        <div>
          <h1 className="page-title">{pick(p.call)} · {day(c.date)}</h1>
          <p className="sub num">
            {clock(c.time)} · {c.answered ? `${dur(c.length)} · ${t('answeredFirst')}` : t('tries', { n: n(c.tries) })} · {pick(p.phone)}
          </p>
        </div>
        <div className="actions"><StatusPill status={c.status} /></div>
      </header>

      {c.answered && (
        <div className="player" role="group" aria-label={t('play')}>
          <button className="btn primary" onClick={toggle} aria-pressed={playing}>
            {playing ? <Icon.pause /> : <Icon.play />}
            {playing ? t('pause') : pos >= lines.length ? t('replay') : t('play')}
          </button>
          <div className="track" aria-hidden="true"><i style={{ width: `${progress * 100}%` }} /></div>
          <span className="time num">{dur(elapsed)} / {dur(c.length)}</span>
        </div>
      )}

      <div className="grid top mt">
        <section className="panel s7" aria-labelledby="tr-h">
          <header>
            <h2 id="tr-h">{t('transcript')}</h2>
            {L.lang === 'en' && c.answered && <span className="meta">{t('translation')}</span>}
          </header>
          {c.answered ? (
            <ol className={`lines${playing || (pos >= 0 && pos < lines.length) ? ' playing' : ''}`}>
              {lines.map((l, i) => (
                <li key={i} className={`line${i === pos ? ' now' : ''}${i < pos ? ' done' : ''}`}>
                  <span className={`speaker ${l.who}`}>{l.who === 'kk' ? t('kk') : pick(p.call)}</span>
                  <div>
                    <p className="bn" lang="bn">{l.bn}</p>
                    {L.lang === 'en' && <p className="en">{l.en}</p>}
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="empty">{t('noTranscript')}</p>
          )}
        </section>

        <aside className="panel s5 sticky" aria-labelledby="heard-h">
          <header><h2 id="heard-h">{t('whatWeHeard')}</h2></header>
          {c.answered ? (
            <>
              <dl className="kv" style={{ marginTop: 0 }}>
                {meds.map((m) => {
                  const taken = c.doses.find((d) => d.med === m.id).taken
                  return (
                    <div key={m.id}>
                      <dt>{m.name}<small style={{ display: 'block', fontSize: 12 }}>{pick(m.when)}</small></dt>
                      <dd>{taken ? t('taken') : <span className="bad">{t('missed')}</span>}</dd>
                    </div>
                  )
                })}
                <div><dt>{t('ate')}</dt><dd>{pick(c.meal)}</dd></div>
                <div><dt>{t('slept')}</dt><dd className="num">{L.lang === 'bn' ? `প্রায় ${n(c.sleep, c.sleep % 1 ? 1 : 0)} ঘণ্টা` : `About ${c.sleep} h`}</dd></div>
                <div><dt>{t('pain')}</dt><dd className="num">{pick(p.painSite)} {n(c.pain)}/{n(10)}<small>{t('usual')} {n(usual)}</small></dd></div>
                <div><dt>{t('mood')}</dt><dd>{pick(MOODS[c.mood])}</dd></div>
                {c.concern && <div><dt>{L.lang === 'bn' ? 'চিন্তার কথা' : 'Worth noting'}</dt><dd className="bad">{pick(c.concern)}</dd></div>}
              </dl>

              <div className="signal">
                <h3 style={{ fontSize: 14, fontWeight: 600 }}>{t('comparedNormal', { p: pick(p.pronoun) })}</h3>
                <p className="num" style={{ marginTop: 8 }}>
                  {t('answerTime')}: <span className={slow ? 'bad' : ''}>{n(c.delay, 1)} {t('sec')}</span>
                  <span style={{ color: 'var(--muted)' }}> · {L.lang === 'bn' ? `স্বাভাবিক ${n(b.mean, 1)} সে., সীমা ${n(b.limit, 1)} সে.` : `normal ${b.mean} s, limit ${b.limit} s`}</span>
                </p>
                <div className="signal-bar" aria-hidden="true">
                  <i style={{ width: `${(Math.min(c.delay, scaleMax) / scaleMax) * 100}%`, background: slow ? 'var(--negative)' : 'var(--accent)' }} />
                  <b style={{ left: `${(b.limit / scaleMax) * 100}%` }} />
                </div>
                <div className="signal-scale num"><span>{n(0)} {t('sec')}</span><span>{n(scaleMax)} {t('sec')}</span></div>
              </div>
            </>
          ) : (
            <p className="empty">{t('noanswer')}</p>
          )}
        </aside>
      </div>

      <nav className="pager" aria-label={L.lang === 'bn' ? 'অন্য কল' : 'Other calls'}>
        {prev ? <a className="btn" href={`#/calls/${prev.id}`}><Icon.back />{t('previous')}</a> : <span />}
        {next ? <a className="btn" href={`#/calls/${next.id}`}>{t('next')}<Icon.chevron /></a> : <span />}
      </nav>
    </div>
  )
}
