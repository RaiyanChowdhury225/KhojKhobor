import { useEffect, useRef, useState } from 'react'
import { TODAY, DAYS, isoOf, calls, parents, parentIds, medicines, MOODS, WHEN, baseline, callsFor, statsFor, medStats, findings, flagsOf, wordsOf, painHigh, callShort, dosesTaken, dosesDue, isNightDose, summary, urgentCall } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, Icon, StatusPill, CardLink, Said, SheetSelect, Strip, StripLegend, Calendar, CountUp, Meter } from './ui.jsx'
import { useFamily } from './session.jsx'
import { PhoneWaves } from './art.jsx'

export default function Insights() {
  const fam = useFamily()
  const { t } = useLang()
  if (!fam.sample) {
    return (
      <div className="column">
        <header className="title tight"><div><h1 className="page-title">{t('insights')}</h1></div></header>
        <div className="panel empty-state rise">
          <PhoneWaves className="scene-small" />
          <h2>{t('noInsightsTitle')}</h2>
          <p>{t('noInsightsYet')}</p>
        </div>
      </div>
    )
  }
  return <SampleInsights />
}

function SampleInsights() {
  const L = useLang()
  const { t, pick, n, day } = L
  const [date, setDate] = useState(TODAY)

  return (
    <div className="column">
      <nav className="crumb desk-only" aria-label={t('breadcrumb')}><Icon.back /><a href="#/">{t('backToday')}</a></nav>
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('insights')}</h1>
          <p className="sub">{t('insightsSub', { n: n(calls.length) })}</p>
        </div>
      </header>

      <div className="toolbar">
        <h2 className="section-h flush">{t('daily')}</h2>
        <SheetSelect
          id="insight-day" label={t('dayLabel')} value={date} onChange={setDate}
          options={Array.from({ length: DAYS }, (_, i) => isoOf(DAYS - 1 - i)).map((d) => ({ value: d, label: day(d, { weekday: 'short', day: 'numeric', month: 'short' }) }))}
        />
      </div>
      <section className="grid top" aria-label={t('daily')}>
        {parentIds.map((pid) => <DayCard key={pid} pid={pid} date={date} />)}
      </section>

      <h2 className="section-h">{t('monthNumbers')}</h2>
      <section className="grid top">
        <div className="tile s6">
          <span className="label">{t('callsAnswered')}</span>
          <span className="value big"><CountUp value={summary.answered} format={(v) => n(v)} /><small>{t('of')} {n(summary.total)}</small></span>
          <Meter value={summary.answered} max={summary.total} />
          <span className="caption">{t('last30')}</span>
        </div>
        <div className="tile s6">
          <span className="label">{t('dosesTaken')}</span>
          <span className="value big"><CountUp value={summary.dosesTaken7} format={(v) => n(v)} /><small>{t('of')} {n(summary.dosesDue7)}</small></span>
          <Meter value={summary.dosesTaken7} max={summary.dosesDue7} />
          <span className="caption">{t('last7')} · {L.lang === 'bn' ? `আব্বা ${n(summary.missed7)}টি খাননি` : `Abba missed ${summary.missed7}`}</span>
        </div>
        {parentIds.map((pid) => (
          <div key={pid} className="panel s6">
            <header><h3 className="panel-h">{pick(parents[pid].call)} · {t('thirtyDays')}</h3></header>
            <div className="desk-only"><Strip pid={pid} /></div>
            <div className="phone-only"><Calendar pid={pid} /></div>
            <StripLegend />
          </div>
        ))}
        <div className="panel s12"><SignalsChart /></div>
      </section>

      <h2 className="section-h">{t('last30')}</h2>
      <section className="grid top">
        <div className="panel s12">
          <header><h3 className="panel-h">{t('findingsH')}</h3></header>
          <Findings />
        </div>
        {parentIds.map((pid) => <Overall key={pid} pid={pid} />)}
        <div className="panel s6">
          <header><h3 className="panel-h">{t('byMedicine')}</h3></header>
          <table className="medtable">
            <thead><tr><th>{t('medicine')}</th><th>{t('who')}</th><th className="n">{t('takenCol')}</th><th className="n">%</th></tr></thead>
            <tbody>
              {parentIds.flatMap((pid) => medicines[pid].map((m) => {
                const s = medStats(pid, m.id)
                return (
                  <tr key={m.id}>
                    <td>{m.name}<small className="cell-sub">{pick(WHEN[m.when])}</small></td>
                    <td>{pick(parents[pid].call)}</td>
                    <td className="n">{n(s.taken)} {t('of')} {n(s.due)}</td>
                    <td className="n">{n(s.adherence)}%</td>
                  </tr>
                )
              }))}
            </tbody>
          </table>
        </div>
        <div className="panel s6">
          <LengthChart />
        </div>
      </section>
    </div>
  )
}

function DayCard({ pid, date }) {
  const L = useLang()
  const { t, pick, n, day, clock, dur } = L
  const p = parents[pid]
  const c = calls.find((x) => x.pid === pid && x.date === date)
  const missed = c.answered ? medicines[pid].filter((m) => !c.doses.find((d) => d.med === m.id).taken) : []
  const flags = c.answered ? flagsOf(c) : []
  const words = c.answered ? wordsOf(c) : []
  const b = baseline[pid]
  return (
    <article className="panel s6" aria-labelledby={`day-${pid}`}>
      <div className="lane-head">
        <Avatar pid={pid} size="lg" />
        <div>
          <h3 id={`day-${pid}`} className="who-name lg">{pick(p.call)} · {pick(p.name)}</h3>
          <p>{day(date)}</p>
        </div>
        <StatusPill call={c} />
      </div>
      <dl className="kv">
        <div><dt>{t('answered')}</dt><dd className="num">{c.answered ? t('answeredAt', { t: clock(c.time) }) : <span className="warn-text">{t('notAnswered', { n: n(c.tries) })}</span>}</dd></div>
        {c.answered && (
          <>
            <div>
              <dt>{t('medicines')}</dt>
              <dd className="num">
                {n(dosesTaken(c))} {t('of')} {n(dosesDue(c))} {t('taken')}
                {missed.length > 0 && <small className="bad-small">{t('missed')}: {missed.map((m) => m.drug).join(', ')}</small>}
              </dd>
            </div>
            <div><dt>{t('callLength')}</dt><dd className="num"><span className={callShort(c) ? 'warn-text' : ''}>{dur(c.length)}</span><small>{t('usual')} {dur(b.length)}</small></dd></div>
            <div><dt>{t('pain')}</dt><dd className="num">{pick(p.painSite)} <span className={painHigh(c) ? 'warn-text' : ''}>{n(c.pain)}/{n(10)}</span><small>{t('usual')} {n(b.pain)}</small></dd></div>
            <div><dt>{t('mood')}</dt><dd>{pick(MOODS[c.mood])}</dd></div>
            {flags.length > 0 && <div><dt>{t('why')}</dt><dd className={urgentCall(c) ? 'bad' : 'warn-text'}>{flags.map((f) => t(`flag_${f}`)).join(', ')}</dd></div>}
          </>
        )}
      </dl>
      {c.answered && (
        <div className="signal">
          <h4 className="sub-h">{t('words')}</h4>
          {words.length === 0
            ? <p className="muted">{t('nothingWorrying')}</p>
            : <Said words={words} />}
        </div>
      )}
      <div className="lane-foot"><CardLink href={`#/calls/${c.id}`}>{t('seeCall')}</CardLink></div>
    </article>
  )
}

function Overall({ pid }) {
  const { t, pick, n, dur } = useLang()
  const s = statsFor(pid)
  const moods = Object.entries(s.moods).sort((a, b) => b[1] - a[1])
  return (
    <article className="panel s6" aria-labelledby={`all-${pid}`}>
      <div className="lane-head">
        <Avatar pid={pid} />
        <h3 id={`all-${pid}`} className="who-name">{pick(parents[pid].call)} · {t('last30')}</h3>
      </div>
      <dl className="kv">
        <div><dt>{t('callsAnswered')}</dt><dd className="num">{n(s.answerRate)}%<small>{n(s.answered)} {t('of')} {n(s.total)}</small></dd></div>
        <div><dt>{t('medsTaken')}</dt><dd className="num">{n(s.adherence)}%<small>{n(s.taken)} {t('of')} {n(s.due)}</small></dd></div>
        <div><dt>{t('avgLength')}</dt><dd className="num">{dur(s.length)}<small className="block">{t('halves', { a: dur(s.lengthFirst), b: dur(s.lengthSecond) })}</small></dd></div>
        <div><dt>{t('avgPain')}</dt><dd className="num">{n(s.pain, 1)}/{n(10)}<small className="block">{t('halves', { a: n(s.painFirst, 1), b: n(s.painSecond, 1) })}</small></dd></div>
        <div><dt>{t('mood')}</dt><dd className="num">{moods.map(([k, v]) => `${pick(MOODS[k])} ${n(v)}`).join(' · ')}</dd></div>
      </dl>
    </article>
  )
}

function Findings() {
  const { t, pick, n, short, dur } = useLang()
  const sentence = (f) => {
    const p = pick(parents[f.pid].call)
    const d = short(f.date)
    const m = f.med && medicines[f.pid].find((x) => x.id === f.med)
    if (f.type === 'streak') return t(f.ongoing ? 'fStreakOngoing' : 'fStreak', { p, med: m.name, n: n(f.n), unit: t(isNightDose(m) ? 'nights' : 'daysUnit'), d })
    if (f.type === 'missedOnce') return t('fOnce', { p, med: m.name, d })
    if (f.type === 'noanswer') return t('fNoanswer', { p, d, n: n(f.n) })
    if (f.type === 'pain') return t('fPain', { p, site: pick(parents[f.pid].painSite).toLowerCase(), v: n(f.n), u: n(baseline[f.pid].pain), d })
    if (f.type === 'short') return t('fShort', { p, d, v: dur(f.n), u: dur(baseline[f.pid].length) })
    return t('fWords', { p, d, w: f.labels.map((l) => pick(l)).join('”, “') })
  }
  return (
    <ul className="rowcards findings">
      {findings.map((f) => (
        <li key={`${f.type}-${f.pid}-${f.date}-${f.med || ''}`}>
          <a className="rowcard finding" href={`#/calls/${f.pid}-${f.date}`}>
            <Avatar pid={f.pid} />
            <span>{sentence(f)}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function LengthChart() {
  const ref = useRef(null)
  const legend = useRef(null)
  const L = useLang()
  const { t, n, short, pick } = L
  useEffect(() => {
    const draw = () => {
      if (!window.Charts || !ref.current) return
      const days = Array.from({ length: DAYS }, (_, i) => isoOf(i))
      window.Charts.line(ref.current, {
        labels: days.map((d) => short(d)),
        series: parentIds.map((pid) => ({ name: pick(parents[pid].call), values: callsFor(pid).map((c) => (c.answered ? Math.round((c.length / 60) * 10) / 10 : null)) })),
        format: (v) => `${n(v, 1)} ${t('minutes')}`,
        tickFormat: (v) => n(v),
        yTicks: [0, 1, 2, 3, 4, 5],
        height: 200,
        annotations: findings.filter((f) => f.type === 'short').map((f) => ({ at: days.indexOf(f.date), label: t('shortCall') })),
        legend: legend.current,
      })
    }
    draw()
    document.fonts?.ready.then(draw)
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [L.lang])
  return (
    <>
      <div className="chart-head">
        <h3 className="panel-h">{t('lengthChartTitle')}</h3>
        <div ref={legend} />
      </div>
      <p className="chart-sub">{t('lengthChartSub')}</p>
      <div className="inner"><div className="chart" ref={ref} /></div>
    </>
  )
}

function SignalsChart() {
  const bars = useRef(null)
  const pain = useRef(null)
  const legend = useRef(null)
  const L = useLang()
  const { t, n, short, pick } = L
  useEffect(() => {
    const draw = () => {
      if (!window.Charts || !bars.current) return
      const days = Array.from({ length: DAYS }, (_, i) => isoOf(i))
      const labels = days.map((d) => short(d))
      const tick = (v) => n(v, v % 1 ? 1 : 0)
      const run = findings.find((f) => f.type === 'streak' && f.ongoing)
      window.Charts.bars(bars.current, {
        labels,
        values: days.map((d) => calls.filter((c) => c.date === d).reduce((s, c) => s + dosesDue(c) - dosesTaken(c), 0)),
        format: (v) => `${n(v)} ${t('dosesMissed').toLowerCase()}`,
        tickFormat: (v) => (v % 1 ? '' : n(v)), // doses are whole numbers
        height: 160,
        annotations: run ? [{ at: days.indexOf(run.date), label: t('ranOut') }] : [],
      })
      window.Charts.line(pain.current, {
        labels,
        series: parentIds.map((pid) => ({ name: pick(parents[pid].call), values: callsFor(pid).map((c) => c.pain) })),
        format: (v) => `${n(v)}/${n(10)}`,
        tickFormat: tick,
        yTicks: [0, 5, 10],
        height: 150,
        legend: legend.current,
      })
    }
    draw()
    document.fonts?.ready.then(draw)
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [L.lang])
  return (
    <>
      <div className="chart-head">
        <h2>{t('chartTitle')}</h2>
        <p>{t('chartSub')}</p>
      </div>
      <div className="inner"><div className="chart" ref={bars} /></div>
      <div className="chart-head mt">
        <p>{t('painChartSub')}</p>
        <div ref={legend} />
      </div>
      <div className="inner"><div className="chart" ref={pain} /></div>
    </>
  )
}
