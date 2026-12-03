import { useCallback, useEffect, useMemo, useState } from 'react'
import { alerts as seedAlerts, carePlan } from './data.js'
import { LangContext, useLang } from './i18n.jsx'
import { Icon, Mark, LangSwitch } from './ui.jsx'
import { FamilyContext, familyFrom, load, save, useFamily } from './session.jsx'
import Today from './Today.jsx'
import { CallList, CallDetail } from './Calls.jsx'
import Alerts from './Alerts.jsx'
import CarePlan from './CarePlan.jsx'
import Insights from './Insights.jsx'
import Setup from './Setup.jsx'
import Profile from './Profile.jsx'
import Onboarding from './Onboarding.jsx'
import DemoCall from './DemoCall.jsx'

const OPEN = ['welcome', 'signup', 'login']
const parse = () => {
  const h = location.hash.replace(/^#\/?/, '')
  const [a, b] = h.split('/')
  if (a === 'calls' && b) return { view: 'call', id: b }
  if (['calls', 'alerts', 'plan', 'insights', 'setup', 'profile', ...OPEN].includes(a)) return { view: a }
  return { view: 'today' }
}
// sub-screens slide in from the right and get a back arrow in the phone header
const BACK = { call: '#/calls', setup: '#/plan', profile: '#/plan', calls: '#/', insights: '#/', alerts: '#/' }

export default function App() {
  const [lang, setLang] = useState(() => {
    const q = new URLSearchParams(location.search).get('lang')
    if (q === 'bn' || q === 'en') return q
    return load('kk-lang', 'en')
  })
  const [route, setRoute] = useState(parse)
  const [session, setSessionState] = useState(() => load('kk-session', null))
  const [alerts, setAlerts] = useState(seedAlerts)
  const [justHandled, setJustHandled] = useState(null)
  const [samplePlan, setSamplePlan] = useState(carePlan) // the sample family's plan lives in memory only
  const [demo, setDemo] = useState(false)

  useEffect(() => {
    const on = () => { setRoute(parse()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  useEffect(() => { document.documentElement.lang = lang; save('kk-lang', lang) }, [lang])

  const setSession = useCallback((s) => {
    setSessionState(s)
    save('kk-session', s)
    if (s?.mode === 'account') save('kk-accounts', { ...load('kk-accounts', {}), [s.user.id]: s })
  }, [])

  const fam = useMemo(() => familyFrom(session), [session])
  const plan = fam.sample ? samplePlan : session.plan
  const setPlan = fam.sample ? setSamplePlan : (p) => setSession({ ...session, plan: p })
  const shownAlerts = fam.sample ? alerts : []
  const setHandled = (id, handled) => {
    setAlerts((list) => list.map((a) => (a.id === id ? { ...a, open: !handled } : a)))
    setJustHandled(handled ? id : null)
  }
  const openDemo = useCallback(() => setDemo(true), [])
  const closeDemo = useCallback(() => setDemo(false), [])

  // the route guard: without a session only the welcome, sign-up and log-in screens exist
  const signedOut = !session
  useEffect(() => {
    if (signedOut && !OPEN.includes(route.view)) location.replace('#/welcome')
    if (!signedOut && OPEN.includes(route.view)) location.replace('#/')
  }, [signedOut, route.view])

  const lc = { lang, setLang }
  if (signedOut) {
    return (
      <LangContext.Provider value={lc}>
        <Onboarding view={OPEN.includes(route.view) ? route.view : 'welcome'} setSession={setSession} />
      </LangContext.Provider>
    )
  }

  const key = route.view === 'call' ? `call-${route.id}` : route.view
  return (
    <LangContext.Provider value={lc}>
      <FamilyContext.Provider value={fam}>
        <Shell route={route} alerts={shownAlerts}>
          <main key={key} className={`screen ${BACK[route.view] && BACK[route.view] !== '#/' ? 'slide' : 'fade'}`}>
            {route.view === 'today' && <Today alerts={shownAlerts} plan={plan} onDemo={openDemo} />}
            {route.view === 'calls' && <CallList plan={plan} onDemo={openDemo} />}
            {route.view === 'call' && <CallDetail id={route.id} plan={plan} alerts={shownAlerts} setHandled={setHandled} />}
            {route.view === 'alerts' && <Alerts alerts={shownAlerts} setHandled={setHandled} justHandled={justHandled} />}
            {route.view === 'plan' && <CarePlan plan={plan} setPlan={setPlan} />}
            {route.view === 'insights' && <Insights />}
            {route.view === 'setup' && <Setup plan={plan} setPlan={setPlan} />}
            {route.view === 'profile' && <Profile session={session} setSession={setSession} />}
          </main>
        </Shell>
        {demo && <DemoCall onClose={closeDemo} />}
      </FamilyContext.Provider>
    </LangContext.Provider>
  )
}

function Shell({ route, alerts, children }) {
  const L = useLang()
  const { t, pick, n } = L
  const fam = useFamily()
  const openCount = alerts.filter((a) => a.open).length
  const items = [
    { href: '#/', view: ['today'], label: t('today'), icon: Icon.today },
    { href: '#/calls', view: ['calls', 'call'], label: t('calls'), icon: Icon.calls },
    { href: '#/insights', view: ['insights'], label: t('insights'), icon: Icon.insights },
    { href: '#/alerts', view: ['alerts'], label: t('alerts'), icon: Icon.alerts, count: openCount },
    { href: '#/plan', view: ['plan'], label: t('carePlan'), tab: t('planTab'), icon: Icon.plan },
    { href: '#/setup', view: ['setup'], label: t('setup'), icon: Icon.setup, side: true },
  ]
  const current = items.find((i) => i.view.includes(route.view))
  const tabCurrent = route.view === 'setup' || route.view === 'profile' ? items[4] : current
  const back = BACK[route.view]
  const title = route.view === 'profile' ? t('profile') : current?.label
  const names = fam.ids.map((pid) => pick(fam.who(pid).call)).join(L.lang === 'bn' ? ' ও ' : ' and ')
  const badge = (i) => i.count > 0 && <span className="count num" aria-label={`${i.count} ${t('openAlert')}`}>{n(i.count)}</span>

  return (
    <div className="app">
      <aside className="sidebar" aria-label={t('navigation')}>
        <a className="brand" href="#/"><Mark />{t('kk')}</a>
        <div className="scope">
          <b>{pick(fam.name)}</b>
          <span>{names} · {pick(fam.village)}</span>
        </div>
        <nav className="nav">
          {items.map((i) => (
            <a key={i.href} className="nav-item" href={i.href} aria-current={current === i ? 'page' : undefined}>
              <i.icon />{i.label}{badge(i)}
            </a>
          ))}
        </nav>
        <div className="bottom">
          <div className="lang">
            <span>{t('language')}</span>
            <LangSwitch />
          </div>
          <a className="user" href="#/profile" aria-current={route.view === 'profile' ? 'page' : undefined}>
            <span className="avatar viewer" aria-hidden="true">{pick(fam.viewer.name).slice(0, 1)}</span>
            <div>
              {pick(fam.viewer.full)}
              <small>{typeof fam.viewer.sub === 'string' ? t(fam.viewer.sub) : pick(fam.viewer.sub)}</small>
            </div>
          </a>
        </div>
      </aside>

      <div className="canvas">
        <header className="appbar">
          {back
            ? <a className="btn icon ghost" href={back} aria-label={t('back')}><Icon.back /></a>
            : <a className="appbar-mark" href="#/" aria-label={t('kk')}><Mark /></a>}
          <div className="appbar-title">
            <strong>{title}</strong>
            <small>{pick(fam.name)}</small>
          </div>
          <LangSwitch compact />
          <a className="appbar-me" href="#/profile" aria-label={t('profile')}><span className="avatar viewer" aria-hidden="true">{pick(fam.viewer.name).slice(0, 1)}</span></a>
        </header>
        {children}
      </div>

      <nav className="tabbar" aria-label={t('navigation')}>
        {items.filter((i) => !i.side).map((i) => (
          <a key={i.href} href={i.href} aria-current={tabCurrent === i ? 'page' : undefined}>
            <span className="tab-icon"><i.icon />{badge(i)}</span>
            <span className="tab-label">{i.tab || i.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
