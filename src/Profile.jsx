import { useState } from 'react'
import { useLang } from './i18n.jsx'
import { Avatar, PhoneLine, LangSwitch, Icon } from './ui.jsx'
import { useFamily } from './session.jsx'

export default function Profile({ session, setSession }) {
  const L = useLang()
  const { t, pick, day } = L
  const fam = useFamily()
  const [notify, setNotify] = useState({ summary: true, alerts: true, weekly: false })
  const user = session.user
  const exploring = session.mode === 'sample'
  const leave = (to) => { setSession(null); location.hash = to }

  return (
    <div className="column">
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('profile')}</h1>
          <p className="sub">{exploring ? t('exploringNote') : t('profileSub')}</p>
        </div>
      </header>

      <section className="grid top mt">
        <div className="panel s5 rise" style={{ '--i': 0 }}>
          <div className="me">
            <span className="avatar viewer xl" aria-hidden="true">{pick(fam.viewer.name).slice(0, 1)}</span>
            <div>
              <h2>{pick(fam.viewer.full)}</h2>
              <p>{typeof fam.viewer.sub === 'string' ? t(fam.viewer.sub) : pick(fam.viewer.sub)}</p>
            </div>
          </div>
          <dl className="kv">
            <div><dt>{t('phone')}</dt><dd className="num">{user ? user.id : t('noPhoneSample')}</dd></div>
            {user?.email && <div><dt>{t('email')}</dt><dd>{user.email}</dd></div>}
            <div><dt>{t('role')}</dt><dd>{t(user?.role === 'invited' ? 'roleInvited' : 'roleMain')}</dd></div>
            {user?.createdAt && <div><dt>{t('joined')}</dt><dd>{day(user.createdAt, { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>}
          </dl>
        </div>

        <div className="panel s7 rise" style={{ '--i': 1 }}>
          <header><h2>{pick(fam.name)}</h2></header>
          <ul className="people">
            {fam.ids.map((pid) => (
              <li key={pid}>
                <Avatar pid={pid} />
                <div>
                  <b>{pick(fam.who(pid).call)} · {pick(fam.who(pid).name)}</b>
                  <small>{t('roleParent')} · <PhoneLine pid={pid} /></small>
                </div>
              </li>
            ))}
            {fam.contacts.map((c) => (
              <li key={c.id}>
                <span className="avatar viewer" aria-hidden="true">{pick(c.name).slice(0, 1)}</span>
                <div>
                  <b>{pick(c.name)}</b>
                  <small>{pick(c.rel)} · {pick(c.how)}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel s6 rise" style={{ '--i': 2 }}>
          <header><h2>{t('language')}</h2></header>
          <LangSwitch />
        </div>

        <div className="panel s6 rise" style={{ '--i': 3 }}>
          <header><h2>{t('notifications')}</h2></header>
          {['summary', 'alerts', 'weekly'].map((k) => (
            <label className="contact" key={k}>
              <div><b>{t(`notify_${k}`)}</b><small>{t(`notify_${k}_sub`)}</small></div>
              <input type="checkbox" className="switch" checked={notify[k]} onChange={(e) => setNotify({ ...notify, [k]: e.target.checked })} />
            </label>
          ))}
        </div>

        <div className="panel s12 rise account-acts" style={{ '--i': 4 }}>
          <header><h2>{t('account')}</h2></header>
          <div className="row-acts">
            {session.mode === 'account' && session.family && (
              <button className="btn" onClick={() => { setSession({ mode: 'sample', back: session }); location.hash = '#/' }}>{t('switchSample')}</button>
            )}
            {exploring && session.back && (
              <button className="btn" onClick={() => { setSession(session.back); location.hash = '#/' }}>{t('backToMine')}</button>
            )}
            {exploring && !session.back && <button className="btn primary" onClick={() => leave('#/signup')}>{t('createAccount')}</button>}
            <button className="btn danger" onClick={() => leave('#/welcome')}><Icon.close />{exploring && !session.back ? t('leaveSample') : t('logOut')}</button>
          </div>
        </div>
      </section>
    </div>
  )
}
