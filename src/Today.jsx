import { useEffect, useRef } from 'react'
import { TODAY, DAYS, isoOf, calls, parents, parentIds, medicines, todayCall, summary, baseline, callsFor, usualPain, quotes, missedStreak, family, MOODS, dosesDue, dosesTaken, findings, worryingWords, painHigh, callShort } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, StatusPill, Strip, StripLegend, CardLink, Icon, PhoneLine } from './ui.jsx'

export default function Today({ alerts, plan }) {
  const L = useLang()
  const { t, pick, n, day, clock } = L
  const open = alerts.filter((a) => a.open)
  const streak = missedStreak('abba', 'amlodipine')
  const name = pick(family.viewer.name)

  const hello = L.lang === 'bn' ? `${t('greetingEvening')}, ${name}।` : `${t('greetingEvening')}, ${name}.`
  const fact = open.length
    ? (L.lang === 'bn' ? 'আব্বাকে আজ একটা ফোন দিন।' : 'Abba needs a call today.')
    : (L.lang === 'bn' ? 'আম্মা আর আব্বা দুজনই ভালো আছেন।' : 'Amma and Abba are both well.')

  const finding = open.length
    ? L.lang === 'bn'
      ? <>{day(TODAY)}। <strong>আব্বা {n(streak)} রাত ধরে প্রেশারের ওষুধ খাননি</strong>, পাতা শেষ হয়ে গেছে। আম্মা ভালো আছেন, শুধু হাঁটুর ব্যথা একটু বেশি।</>
      : <>{day(TODAY)}. <strong>Abba has missed his night pressure tablet {streak} nights running</strong>; the strip ran out. Amma is well, with a little more knee pain than usual.</>
    : L.lang === 'bn'
      ? <>{day(TODAY)}। আজকের দুটো কলেই সব ঠিক ছিল।</>
      : <>{day(TODAY)}. Both of today’s calls went well.</>

  return (
    <div className="column">
      <header className="title">
        <div>
          <h1 className="greeting"><span>{hello}</span> <span>{fact}</span></h1>
          <p className="sub">{finding}</p>
        </div>
        {open.length > 0 && (
          <div className="actions">
            <a className="btn primary" href="tel:+8801700000000"><Icon.phone />{L.lang === 'bn' ? `${pick(parents.abba.call)}কে ফোন দিন` : `Call ${pick(parents.abba.call)}`}</a>
          </div>
        )}
      </header>

      <section className="grid home-tiles" aria-label={L.lang === 'bn' ? 'সংক্ষেপে' : 'At a glance'}>
        <div className="tile s3">
          <span className="label">{t('callsAnswered')}</span>
          <span className="value">{n(summary.answered)}<small>{t('of')} {n(summary.total)}</small></span>
          <span className="caption">{t('last30')}</span>
        </div>
        <div className="tile s3">
          <span className="label">{t('dosesTaken')}</span>
          <span className="value">{n(summary.dosesTaken7)}<small>{t('of')} {n(summary.dosesDue7)}</small></span>
          <span className="caption">{t('last7')} · {L.lang === 'bn' ? `আব্বা ${n(summary.missed7)}টি খাননি` : `Abba missed ${summary.missed7}`}</span>
        </div>
        <div className={`tile s3${open.length ? ' alarm' : ''}`}>
          <span className="label">{t('needsYou')}</span>
          <span className="value">{n(open.length)}</span>
          <span className="caption">{open.length ? pick(open[0].title) : (L.lang === 'bn' ? 'সব ঠিক আছে' : 'Nothing open')}</span>
        </div>
        <div className="tile s3">
          <span className="label">{t('nextCheckIn')}</span>
          <span className="value">{clock(plan.time)}</span>
          <span className="caption">{t('tomorrow')} · {pick(parents[plan.order[0]].call)} {t('first')}</span>
        </div>
      </section>

      <section className="grid mt">
        {parentIds.map((pid) => <Lane key={pid} pid={pid} />)}
      </section>

      <section className="grid mt">
        <div className="panel s9">
          <SignalsChart />
        </div>
        <div className="panel s3 side">
          <header>
            <h2>{t('recentAlerts')}</h2>
            <CardLink href="#/alerts">{t('viewAll')}</CardLink>
          </header>
          <ul className="rowcards">
            {alerts.map((a) => (
              <li key={a.id}>
                <a className="rowcard" href="#/alerts">
                  <span className="top"><b>{pick(parents[a.pid].call)}</b><small className="num">{L.short(a.date)}</small></span>
                  <small>{pick(a.title)}</small>
                  <small>{a.open ? <span className="pill neg" style={{ marginTop: 6 }}>{t('open')}</span> : t('handled')}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

function Lane({ pid }) {
  const L = useLang()
  const { t, pick, n, clock, dur } = L
  const p = parents[pid]
  const c = todayCall(pid)
  const q = quotes[c.id]
  const meds = medicines[pid]
  const missed = meds.filter((m) => !c.doses.find((d) => d.med === m.id).taken)
  const usual = usualPain(pid)
  const short = callShort(c)
  const words = worryingWords(c)
  return (
    <article className="panel s6" aria-labelledby={`lane-${pid}`}>
      <div className="lane-head">
        <Avatar pid={pid} size="lg" />
        <div>
          <h2 id={`lane-${pid}`}>{pick(p.call)} · {pick(p.name)}</h2>
          <p className="num">{t('today')} {clock(c.time)}</p>
          <p><PhoneLine pid={pid} /></p>
        </div>
        <StatusPill status={c.status} />
      </div>

      {q && (
        <blockquote className="quote">
          <span className="q-label">{t('inWords', { p: pick(p.pronoun) })}</span>
          <p className="bn" lang="bn">“{q.bn}”</p>
          {L.lang === 'en' && <p className="en">“{q.en}”</p>}
        </blockquote>
      )}

      <dl className="kv">
        <div>
          <dt>{t('medicines')}</dt>
          <dd className="num">
            {missed.length
              ? <span className="bad">{t('missed')}: {missed.map((m) => m.drug).join(', ')}</span>
              : <>{n(meds.length)} {t('of')} {n(meds.length)} {t('taken')}</>}
          </dd>
        </div>
        <div><dt>{t('ate')}</dt><dd>{pick(c.meal)}</dd></div>
        <div><dt>{t('slept')}</dt><dd className="num">{L.lang === 'bn' ? `প্রায় ${n(c.sleep, c.sleep % 1 ? 1 : 0)} ঘণ্টা` : `About ${c.sleep} h`}</dd></div>
        <div>
          <dt>{t('pain')}</dt>
          <dd className="num">{pick(p.painSite)} <span className={painHigh(c) ? 'bad' : ''}>{n(c.pain)}/{n(10)}</span><small>{t('usual')} {n(usual)}</small></dd>
        </div>
        <div>
          <dt>{t('callLength')}</dt>
          <dd className="num"><span className={short ? 'bad' : ''}>{dur(c.length)}</span><small>{t('usual')} {dur(baseline[pid].length)}</small></dd>
        </div>
        <div><dt>{t('mood')}</dt><dd>{pick(MOODS[c.mood])}</dd></div>
        {words.length > 0 && <div><dt>{t('words')}</dt><dd className="bad">{words.map((w) => pick(w.label)).join(', ')}</dd></div>}
      </dl>

      <Strip pid={pid} />
      <StripLegend />
      <div className="lane-foot"><CardLink href={`#/calls/${c.id}`}>{t('openCall')}</CardLink></div>
    </article>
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
