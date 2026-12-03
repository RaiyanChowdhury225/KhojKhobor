import { useEffect, useRef, useState } from 'react'
import { TODAY, DAYS, isoOf, calls, parents, parentIds, medicines, todayCall, summary, baseline, callsFor, usualPain, quotes, missedStreak, MOODS, dosesDue, dosesTaken, findings, worryingWords, painHigh, callShort } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, StatusPill, Strip, StripLegend, Calendar, CardLink, Icon, PhoneLine, CountUp, Meter } from './ui.jsx'
import { useFamily, todayIso } from './session.jsx'
import { Portrait, VillageScene } from './art.jsx'

const RING = { fine: 'pos', attention: 'neg', noanswer: 'warn' }

export default function Today({ alerts, plan, onDemo }) {
  const fam = useFamily()
  if (!fam.sample) return <FirstDay plan={plan} onDemo={onDemo} />
  return <SampleToday alerts={alerts} plan={plan} onDemo={onDemo} />
}

function SampleToday({ alerts, plan, onDemo }) {
  const fam = useFamily()
  const L = useLang()
  const { t, pick, n, day, clock } = L
  const open = alerts.filter((a) => a.open)
  const streak = missedStreak('abba', 'amlodipine')
  const name = pick(fam.viewer.name)
  const needs = open.length ? open[0].pid : null
  const callLabel = needs ? t('callWho', { p: pick(parents[needs].call) }) : ''

  const hello = L.lang === 'bn' ? `${t('greetingEvening')}, ${name}।` : `${t('greetingEvening')}, ${name}.`
  const fact = open.length
    ? (L.lang === 'bn' ? 'আব্বাকে আজ একটা ফোন দিন।' : 'Abba needs a call today.')
    : (L.lang === 'bn' ? 'আম্মা আর আব্বা দুজনই ভালো আছেন।' : 'Amma and Abba are both well.')
  const finding = open.length
    ? L.lang === 'bn'
      ? <><strong>আব্বা {n(streak)} রাত ধরে প্রেশারের ওষুধ খাননি</strong>, পাতা শেষ হয়ে গেছে। আম্মা ভালো আছেন, শুধু হাঁটুর ব্যথা একটু বেশি।</>
      : <><strong>Abba has missed his night pressure tablet {streak} nights running</strong>; the strip ran out. Amma is well, with a little more knee pain than usual.</>
    : t('bothWell')

  return (
    <div className="column today">
      <section className="hero rise" style={{ '--i': 0 }} aria-labelledby="hero-h">
        <div className="hero-text">
          <p className="hero-date">{day(TODAY)}</p>
          <h1 className="greeting" id="hero-h"><span>{hello}</span> <span>{fact}</span></h1>
          <p className="hero-sub">{finding}</p>
          <div className="hero-acts">
            <button className="btn on-band" onClick={onDemo}><Icon.wave />{t('tryDemo')}</button>
            {needs && <a className="btn primary desk-only" href="tel:+8801700000000"><Icon.phone />{callLabel}</a>}
          </div>
        </div>
        <ul className="hero-people">
          {parentIds.map((pid) => {
            const c = todayCall(pid)
            return (
              <li key={pid}>
                <a href={`#/calls/${c.id}`}>
                  <Portrait gender={fam.who(pid).gender} size={72} ring={RING[c.status]} />
                  <span className="who-call">{pick(parents[pid].call)}</span>
                  <span className="status-word">{t(`word_${c.status}`)}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="grid home-tiles" aria-label={t('atGlance')}>
        <div className="tile s3 rise" style={{ '--i': 1 }}>
          <span className="label">{t('callsAnswered')}</span>
          <span className="value big"><CountUp value={summary.answered} format={(v) => n(v)} /><small>{t('of')} {n(summary.total)}</small></span>
          <Meter value={summary.answered} max={summary.total} />
          <span className="caption">{t('last30')}</span>
        </div>
        <div className="tile s3 rise" style={{ '--i': 2 }}>
          <span className="label">{t('dosesTaken')}</span>
          <span className="value big"><CountUp value={summary.dosesTaken7} format={(v) => n(v)} /><small>{t('of')} {n(summary.dosesDue7)}</small></span>
          <Meter value={summary.dosesTaken7} max={summary.dosesDue7} />
          <span className="caption">{t('last7')} · {L.lang === 'bn' ? `আব্বা ${n(summary.missed7)}টি খাননি` : `Abba missed ${summary.missed7}`}</span>
        </div>
        <a href="#/alerts" className={`tile s3 rise tap${open.length ? ' alarm' : ''}`} style={{ '--i': 3 }}>
          <span className="label">{t('needsYou')}</span>
          <span className="value big">{n(open.length)}</span>
          <span className="caption">{open.length ? pick(open[0].title) : t('nothingOpen')}</span>
        </a>
        <div className="tile s3 rise" style={{ '--i': 4 }}>
          <span className="label">{t('nextCheckIn')}</span>
          <span className="value big">{clock(plan.time)}</span>
          <span className="caption">{t('tomorrow')} · {pick(parents[plan.order[0]].call)} {t('first')}</span>
        </div>
      </section>

      <Lanes ids={parentIds} render={(pid) => <Lane key={pid} pid={pid} />} />

      <section className="grid mt">
        <div className="panel s9 rise" style={{ '--i': 7 }}>
          <SignalsChart />
        </div>
        <div className="panel s3 side rise" style={{ '--i': 8 }}>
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

      {needs && (
        <div className="thumb phone-only">
          <a className="btn primary big" href="tel:+8801700000000"><Icon.phone />{callLabel}</a>
        </div>
      )}
    </div>
  )
}

// the parent cards: side by side on wide screens, swipeable on phones with dots and Prev/Next
function Lanes({ ids, render }) {
  const { t, pick } = useLang()
  const fam = useFamily()
  const track = useRef(null)
  const [at, setAt] = useState(0)
  const go = (i) => {
    const el = track.current?.children[i]
    if (el) track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const onScroll = () => {
    const el = track.current
    if (el) setAt(Math.round(el.scrollLeft / Math.max(1, el.scrollWidth / ids.length)))
  }
  return (
    <section className="lanes-wrap mt rise" style={{ '--i': 5 }} aria-label={t('parentsLabel')}>
      <div className="lanes" ref={track} onScroll={onScroll}>{ids.map(render)}</div>
      {ids.length > 1 && (
        <div className="lane-nav">
          <button className="btn icon" onClick={() => go(Math.max(0, at - 1))} disabled={at === 0} aria-label={t('prevParent')}><Icon.back /></button>
          <span className="dots">
            {ids.map((pid, i) => <button key={pid} aria-current={at === i ? 'true' : undefined} onClick={() => go(i)} aria-label={t('showParent', { p: pick(fam.who(pid).call) })}><i /></button>)}
          </span>
          <button className="btn icon" onClick={() => go(Math.min(ids.length - 1, at + 1))} disabled={at === ids.length - 1} aria-label={t('nextParent')}><Icon.chevron /></button>
        </div>
      )}
    </section>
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
    <article className="panel lane" aria-labelledby={`lane-${pid}`}>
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

      <div className="desk-only"><Strip pid={pid} /></div>
      <div className="phone-only"><Calendar pid={pid} /></div>
      <StripLegend />
      <div className="lane-foot"><CardLink href={`#/calls/${c.id}`}>{t('openCall')}</CardLink></div>
    </article>
  )
}

// a family that has just signed up: no calls yet, so say what happens next
function FirstDay({ plan, onDemo }) {
  const L = useLang()
  const { t, pick, day, at } = L
  const fam = useFamily()
  const names = plan.order.map((pid) => pick(fam.who(pid).call)).join(L.lang === 'bn' ? ', তারপর ' : ', then ')
  const hello = L.lang === 'bn' ? `${t('greetingEvening')}, ${pick(fam.viewer.name)}।` : `${t('greetingEvening')}, ${pick(fam.viewer.name)}.`
  return (
    <div className="column today">
      <section className="hero rise" style={{ '--i': 0 }} aria-labelledby="hero-h">
        <div className="hero-text">
          <p className="hero-date">{day(todayIso())}</p>
          <h1 className="greeting" id="hero-h"><span>{hello}</span> <span>{t('firstCallTomorrow', { t: at(plan.time) })}</span></h1>
          <p className="hero-sub">{t('firstDaySub')}</p>
          <div className="hero-acts desk-only"><button className="btn on-band" onClick={onDemo}><Icon.wave />{t('hearSample')}</button></div>
        </div>
        <ul className="hero-people">
          {fam.ids.map((pid) => (
            <li key={pid}>
              <span>
                <Portrait gender={fam.who(pid).gender} size={72} ring="idle" />
                <span className="who-call">{pick(fam.who(pid).call)}</span>
                <span className="status-word">{t('word_waiting')}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid mt">
        <div className="panel s7 rise next-up" style={{ '--i': 1 }}>
          <VillageScene className="scene-wide" />
          <h2>{t('whatNext')}</h2>
          <ul className="steps-list">
            <li>{t('next1', { t: at(plan.time), names })}</li>
            <li>{t('next2')}</li>
            <li>{t('next3')}</li>
          </ul>
          <div className="row-acts">
            <a className="btn" href="#/plan">{t('reviewPlan')}</a>
            <a className="btn" href="#/setup">{t('editSetup')}</a>
          </div>
        </div>
        <div className="s5 stack">
          {fam.ids.map((pid, i) => (
            <article key={pid} className="panel rise" style={{ '--i': 2 + i }}>
              <div className="lane-head">
                <Avatar pid={pid} size="lg" />
                <div>
                  <h2>{pick(fam.who(pid).call)} · {fam.who(pid).name}</h2>
                  <p><PhoneLine pid={pid} /></p>
                </div>
              </div>
              <p className="empty">{t('noCallsYet', { t: at(plan.time) })}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="thumb phone-only">
        <button className="btn primary big" onClick={onDemo}><Icon.wave />{t('hearSample')}</button>
      </div>
    </div>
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
