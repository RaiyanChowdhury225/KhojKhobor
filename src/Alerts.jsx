import { parents, callsFor, alertHead } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, Icon, kindOf } from './ui.jsx'
import { useFamily } from './session.jsx'
import { PhoneWaves } from './art.jsx'

export default function Alerts({ alerts, setHandled, justHandled }) {
  const L = useLang()
  const { t, pick, n, day, clock, short } = L
  const open = alerts.filter((a) => a.open)
  const done = alerts.filter((a) => !a.open)
  const fam = useFamily()
  if (!fam.sample) {
    return (
      <div className="column">
        <header className="title tight"><div><h1 className="page-title">{t('alerts')}</h1></div></header>
        <div className="panel empty-state rise">
          <PhoneWaves className="scene-small" />
          <h2>{t('noAlertsTitle')}</h2>
          <p>{t('noAlertsYet')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="column">
      <nav className="crumb desk-only" aria-label={t('breadcrumb')}><Icon.back /><a href="#/">{t('backToday')}</a></nav>
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('alerts')}</h1>
          <p className="sub">{t('alertsSub', { o: n(open.length), h: n(done.length) })}</p>
        </div>
      </header>

      <h2 className="section-h">{t('needsYouNow')}</h2>
      {open.length === 0 && <p className="empty">{t('noOpen')}</p>}
      {justHandled && (
        <div className="toast" role="status">
          <span>{t('handledNote')}</span>
          <button className="card-link" onClick={() => setHandled(justHandled, false)}>{t('undo')}</button>
        </div>
      )}
      {open.map((a) => {
        const recent = callsFor(a.pid).slice(-7)
        return (
          <article key={a.id} className="panel alert open rise" style={{ '--i': 1 }}>
            <div>
              <div className="lane-head" style={{ marginBottom: 8 }}>
                <Avatar pid={a.pid} size="lg" />
                <div>
                  <h3><Icon.alert />{pick(alertHead(a))}</h3>
                  <p className="when num">{day(a.date)} · {clock(a.time)}</p>
                </div>
              </div>
              <p className="body">{pick(a.detail)}</p>
              <div className="mini-strip" aria-label={t('last7')}>
                {recent.map((c) => <span key={c.id} className={`k-${kindOf(c)}`} title={short(c.date)} />)}
                <em>{t('last7')}</em>
              </div>
              <p className="sent">{pick(a.sent)}</p>
            </div>
            <div className="acts">
              <a className="btn primary big" href="tel:+8801700000000"><Icon.phone />{t('callWho', { p: pick(parents[a.pid].call) })}</a>
              <a className="btn" href="tel:+8801800000000">{t('askRafiq')}</a>
              <a className="btn" href={`#/calls/${a.callId}`}>{t('seeCall')}</a>
              <button className="btn" onClick={() => setHandled(a.id, true)}>{t('markHandled')}</button>
            </div>
          </article>
        )
      })}

      <h2 className="section-h">{t('handledThisMonth')}</h2>
      <div className="grid">
        {done.map((a) => (
          <article key={a.id} className={`panel alert done ${done.length % 3 === 0 ? 's4' : 's6'}`}>
            <div>
              <div className="lane-head" style={{ marginBottom: 4 }}>
                <Avatar pid={a.pid} />
                <div>
                  <h3 style={{ fontSize: 15, lineHeight: '22px' }}>{pick(alertHead(a))}</h3>
                  <p className="when num">{day(a.date)} · {clock(a.time)}</p>
                </div>
              </div>
              <p className="body">{pick(a.detail)}</p>
              {(
                <div className="resolution">
                  <small>{pick(a.by) || (L.lang === 'bn' ? 'আপনি দেখেছেন' : 'Handled by you')}</small>
                  {pick(a.handled) || (L.lang === 'bn' ? 'আপনি সমাধান হিসেবে চিহ্নিত করেছেন।' : 'You marked this as handled.')}
                </div>
              )}
              <p className="foot"><a className="card-link" href={`#/calls/${a.callId}`}>{t('seeCall')}<Icon.chevron /></a></p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
