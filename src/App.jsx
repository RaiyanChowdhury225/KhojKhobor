import { useEffect, useState } from 'react'
import { alerts as seedAlerts, family, carePlan } from './data.js'
import { LangContext, useLang } from './i18n.jsx'
import { Icon, Mark } from './ui.jsx'
import Today from './Today.jsx'
import { CallList, CallDetail } from './Calls.jsx'
import Alerts from './Alerts.jsx'
import CarePlan from './CarePlan.jsx'
import Insights from './Insights.jsx'
import Setup from './Setup.jsx'

const parse = () => {
  const h = location.hash.replace(/^#\/?/, '')
  const [a, b] = h.split('/')
  if (a === 'calls' && b) return { view: 'call', id: b }
  if (['calls', 'alerts', 'plan', 'insights', 'setup'].includes(a)) return { view: a }
  return { view: 'today' }
}

export default function App() {
  const [lang, setLang] = useState(() => {
    const q = new URLSearchParams(location.search).get('lang')
    if (q === 'bn' || q === 'en') return q
    try { return localStorage.getItem('kk-lang') || 'en' } catch { return 'en' }
  })
  const [route, setRoute] = useState(parse)
  const [alerts, setAlerts] = useState(seedAlerts)
  const [justHandled, setJustHandled] = useState(null)
  const [plan, setPlan] = useState(carePlan) // in memory only: a reload starts from the sample family

  useEffect(() => {
    const on = () => { setRoute(parse()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('kk-lang', lang) } catch { /* storage may be unavailable */ }
  }, [lang])

  const setHandled = (id, handled) => {
    setAlerts((list) => list.map((a) => (a.id === id ? { ...a, open: !handled } : a)))
    setJustHandled(handled ? id : null)
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Shell route={route} alerts={alerts}>
        {route.view === 'today' && <Today alerts={alerts} plan={plan} />}
        {route.view === 'calls' && <CallList plan={plan} />}
        {route.view === 'call' && <CallDetail id={route.id} plan={plan} />}
        {route.view === 'alerts' && <Alerts alerts={alerts} setHandled={setHandled} justHandled={justHandled} />}
        {route.view === 'plan' && <CarePlan plan={plan} setPlan={setPlan} />}
        {route.view === 'insights' && <Insights />}
        {route.view === 'setup' && <Setup plan={plan} setPlan={setPlan} />}
      </Shell>
    </LangContext.Provider>
  )
}

function Shell({ route, alerts, children }) {
  const L = useLang()
  const { t, pick, n } = L
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [route])
  const openCount = alerts.filter((a) => a.open).length
  const items = [
    { href: '#/', view: ['today'], label: t('today'), icon: Icon.today },
    { href: '#/calls', view: ['calls', 'call'], label: t('calls'), icon: Icon.calls },
    { href: '#/alerts', view: ['alerts'], label: t('alerts'), icon: Icon.alerts, count: openCount },
    { href: '#/insights', view: ['insights'], label: t('insights'), icon: Icon.insights },
    { href: '#/plan', view: ['plan'], label: t('carePlan'), icon: Icon.plan },
    { href: '#/setup', view: ['setup'], label: t('setup'), icon: Icon.setup },
  ]
  const current = items.find((i) => i.view.includes(route.view))
  return (
    <div className="app">
      <aside className={`sidebar${open ? ' open' : ''}`} aria-label={L.lang === 'bn' ? 'নেভিগেশন' : 'Navigation'}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a className="brand" href="#/"><Mark />{L.lang === 'bn' ? 'খোঁজখবর' : 'KhojKhobor'}</a>
          <button className="btn sheet-close" onClick={() => setOpen(false)} aria-label={t('close')}><Icon.close /></button>
        </div>
        <div className="scope">
          <b>{pick(family.name)}</b>
          <span>{L.lang === 'bn' ? `আম্মা ও আব্বা · ${pick(family.village)}` : `Amma and Abba · ${pick(family.village)}`}</span>
        </div>
        <nav className="nav">
          {items.map((i) => (
            <a key={i.href} className="nav-item" href={i.href} aria-current={current === i ? 'page' : undefined}>
              <i.icon />{i.label}
              {i.count > 0 && <span className="count num" aria-label={`${i.count} ${t('openAlert')}`}>{n(i.count)}</span>}
            </a>
          ))}
        </nav>
        <div className="bottom">
          <div className="lang">
            <span>{t('language')}</span>
            <div className="segmented" role="group" aria-label={t('language')}>
              <button aria-pressed={L.lang === 'en'} onClick={() => L.setLang('en')}>English</button>
              <button aria-pressed={L.lang === 'bn'} onClick={() => L.setLang('bn')} lang="bn">বাংলা</button>
            </div>
          </div>
          <div className="user">
            <span className="avatar" style={{ background: '#e3ece9', color: '#174a44' }} aria-hidden="true">{pick(family.viewer.name).slice(0, 1)}</span>
            <div>
              {pick(family.viewer.full)}
              <small>{L.lang === 'bn' ? `ছেলে · ${pick(family.viewer.place)}` : `Son · ${pick(family.viewer.place)}`}</small>
            </div>
          </div>
        </div>
      </aside>

      <div className="canvas">
        <div className="topbar">
          <a className="brand" href="#/"><Mark />{current?.label}</a>
          <button className="btn" onClick={() => setOpen(true)} aria-label={t('menu')} aria-expanded={open}><Icon.menu />{t('menu')}</button>
        </div>
        <main>{children}</main>
      </div>
    </div>
  )
}
