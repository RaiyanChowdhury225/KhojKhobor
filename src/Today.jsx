import { TODAY, parents, parentIds, todayCall, quotes, MOODS, dosesDue, dosesTaken, painHigh, missedMeds, alertHead } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, Icon, PhoneLine } from './ui.jsx'
import { useFamily, todayIso } from './session.jsx'
import { Portrait, VillageScene } from './art.jsx'
import { medLabel } from './summary.js'

// the home screen answers one question: are my parents okay today? Everything else lives on Calls and Insights.
const LOOK = { fine: 'pos', attention: 'neg', noanswer: 'warn', handled: 'idle' }

// an open alert makes a parent need attention; once it is handled the card calms down
function stateOf(pid, c, alerts) {
  if (alerts.some((a) => a.open && a.pid === pid)) return 'attention'
  if (c.status === 'noanswer') return 'noanswer'
  if (c.status === 'attention') return alerts.some((a) => a.pid === pid && a.callId === c.id) ? 'handled' : 'attention'
  return 'fine'
}

export default function Today({ alerts, plan, onDemo }) {
  const fam = useFamily()
  if (!fam.sample) return <FirstDay plan={plan} onDemo={onDemo} />
  return <SampleToday alerts={alerts} plan={plan} />
}

function SampleToday({ alerts, plan }) {
  const fam = useFamily()
  const { t, pick, day, at } = useLang()
  const open = alerts.filter((a) => a.open)
  const today = parentIds.map((pid) => {
    const c = todayCall(pid)
    return { pid, c, state: stateOf(pid, c, alerts) }
  })

  return (
    <div className="column home">
      {open.map((a) => <Emergency key={a.id} a={a} />)}

      <header className="home-hello rise">
        <p className="hero-date">{day(TODAY)}</p>
        <h1 className="greeting">{t('greetingEvening')}, {pick(fam.viewer.name)}</h1>
        <p className="home-line">{today.map(({ pid, state }) => t(`line_${state}`, { p: pick(parents[pid].call) })).join(' ')}</p>
      </header>

      <section className="home-cards" aria-label={t('parentsLabel')}>
        {today.map((x, i) => <ParentCard key={x.pid} {...x} i={i} />)}
      </section>

      <p className="next-check rise" style={{ '--i': 3 }}><span>{t('nextCheckIn')}</span><b className="num">{t('tomorrow')}, {at(plan.time)}</b></p>

      <nav className="home-links rise" style={{ '--i': 4 }} aria-label={t('navigation')}>
        <a className="home-link" href="#/calls">{t('seeAllCalls')}<Icon.chevron /></a>
        <a className="home-link" href="#/insights">{t('seeInsights')}<Icon.chevron /></a>
      </nav>
    </div>
  )
}

// red means act now: only an open alert gets this banner
function Emergency({ a }) {
  const { t, pick } = useLang()
  return (
    <section className="emergency rise" aria-labelledby={`em-${a.id}`}>
      <span className="em-icon"><Icon.alert /></span>
      <div>
        <h2 id={`em-${a.id}`}>{pick(alertHead(a))}</h2>
        <p>{pick(a.short)}</p>
      </div>
      <div className="em-acts">
        <a className="btn big on-red" href="tel:+8801700000000"><Icon.phone />{t('callWho', { p: pick(parents[a.pid].call) })}</a>
        <a className="btn big on-red-line" href="#/alerts">{t('seeDetails')}</a>
      </div>
    </section>
  )
}

function ParentCard({ pid, c, state, i }) {
  const L = useLang()
  const { t, pick, n } = L
  const fam = useFamily()
  const p = parents[pid]
  const q = quotes[c.id]
  const missed = missedMeds(c)
  return (
    <article className="panel pcard rise" style={{ '--i': i + 1 }} aria-labelledby={`pc-${pid}`}>
      <div className="pcard-head">
        <Portrait gender={fam.who(pid).gender} size={56} ring={LOOK[state]} />
        <div>
          <h2 id={`pc-${pid}`} className="pcard-name">{pick(p.call)}</h2>
          <p className={`big-status st-${LOOK[state]}`}>{t(`home_${state}`)}</p>
        </div>
      </div>
      {c.answered ? (
        <dl className="kv big">
          <div>
            <dt>{t('medicines')}</dt>
            <dd>{missed.length
              ? <span className="bad">{t('missedMed', { m: missed.map((m) => medLabel(m, pick)).join(', ') })}</span>
              : t('allTaken', { a: n(dosesTaken(c)), b: n(dosesDue(c)) })}</dd>
          </div>
          <div><dt>{t('pain')}</dt><dd className="num">{pick(p.painSite)} <span className={painHigh(c) ? 'warn-text' : ''}>{n(c.pain)}/{n(10)}</span></dd></div>
          <div><dt>{t('mood')}</dt><dd>{pick(MOODS[c.mood])}</dd></div>
        </dl>
      ) : <p className="pcard-none warn-text">{t('tries', { n: n(c.tries) })}</p>}
      {q && <p className="pcard-said">“{pick(q)}”</p>}
      <a className="btn big pcard-btn" href={`#/calls/${c.id}`}>{t('seeTodayCall')}</a>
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
