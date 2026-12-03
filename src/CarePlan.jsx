import { useState } from 'react'
import { WHEN, RETENTION, todayCall, missedStreak } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar, Icon, PhoneLine } from './ui.jsx'
import { TimeSelect, VoicePicker } from './Setup.jsx'
import { useFamily } from './session.jsx'

export default function CarePlan({ plan, setPlan }) {
  const L = useLang()
  const { t, pick, n, clock } = L
  const bn = L.lang === 'bn'
  const fam = useFamily()
  const parentIds = fam.ids
  const parents = Object.fromEntries(fam.ids.map((pid) => [pid, fam.who(pid)]))
  const family = fam
  const [time, setTime] = useState(plan.time)
  const [first, setFirst] = useState(plan.order[0])
  const [retries, setRetries] = useState(plan.retries)
  const [savedAt, setSavedAt] = useState(null)
  const [voice, setVoice] = useState({ dialect: plan.dialect, voice: plan.voice, tone: plan.tone })
  const [retention, setRetention] = useState(plan.retention)
  const [voiceSaved, setVoiceSaved] = useState(false)
  const order = [first, ...parentIds.filter((k) => k !== first)]
  const [p1, p2 = p1] = plan.order.map((k) => pick(parents[k].call))
  const names = plan.order.map((k) => pick(parents[k].call)).join(bn ? ' ও ' : ' and ')
  const amma = todayCall('amma')
  const contactsOn = (id) => contacts[id] ?? true
  const streak = missedStreak('abba', 'amlodipine')
  const [contacts, setContacts] = useState({})
  const [paused, setPaused] = useState(false)

  return (
    <div className="column">
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('carePlan')}</h1>
          <p className="sub">
            {bn
              ? `${pick(family.name)} · প্রতিদিন সকাল ${clock(plan.time)}-এ ${p1}, তারপর ${p2}কে কল করা হয়।`
              : `${pick(family.name)} · Every morning at ${clock(plan.time)}, ${p1} first, then ${p2}.`}
          </p>
        </div>
        <div className="actions"><a className="btn" href="#/setup"><Icon.setup />{t('editSetup')}</a><a className="btn" href="#/profile"><Icon.user />{t('profile')}</a></div>
      </header>

      <div style={{ marginTop: 24 }}>
        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'প্রতিদিনের কল' : 'Daily check-in call'}</h2>
            <p>{bn ? 'বাংলাদেশ সময়ে। কেউ না ধরলে ১০ মিনিট পর আবার চেষ্টা করা হয়।' : 'In Bangladesh time. If nobody picks up, KhojKhobor tries again 10 minutes later.'}</p>
          </div>
          <div className="set-panel">
            <div className="fields">
              <div className="field">
                <label htmlFor="time">{bn ? 'কলের সময়' : 'Call time'}</label>
                <TimeSelect id="time" value={time} from={7 * 60} to={12 * 60} step={15} onChange={setTime} />
              </div>
              <div className="field">
                <label htmlFor="order">{bn ? 'কাকে আগে' : 'Who first'}</label>
                <select id="order" className="input" value={first} onChange={(e) => setFirst(e.target.value)}>
                  {parentIds.map((pid) => <option key={pid} value={pid}>{pick(parents[pid].call)}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="retries">{bn ? 'আবার চেষ্টা' : 'Retries'}</label>
                <select id="retries" className="input" value={retries} onChange={(e) => setRetries(Number(e.target.value))}>
                  {[1, 2, 3].map((r) => <option key={r} value={r}>{bn ? `${n(r)} বার` : `${r} ${r === 1 ? 'time' : 'times'}`}</option>)}
                </select>
              </div>
            </div>
            <div className="set-foot">
              <span role="status">{savedAt != null ? `${t('saved')} ${clock(savedAt)}` : ''}</span>
              <button className="btn primary" onClick={() => { setPlan({ ...plan, time, order, retries }); setSavedAt(time) }}>{t('save')}</button>
            </div>
          </div>
        </section>

        {parentIds.map((pid) => (
          <section className="set-row" key={pid}>
            <div className="set-label">
              <h2>{bn ? `${pick(parents[pid].call)}র ওষুধ` : `${pick(parents[pid].call)}’s medicines`}</h2>
              <p>{bn ? 'প্রতিটি কলে খোঁজখবর এগুলোর কথা নাম ধরে জিজ্ঞেস করে।' : 'KhojKhobor asks about each of these by name on every call.'}</p>
            </div>
            <div className="set-panel">
              <div className="lane-head" style={{ marginBottom: 8 }}>
                <Avatar pid={pid} />
                <div>
                  <h2 style={{ fontSize: 14 }}>{pick(parents[pid].name)}, {n(parents[pid].age)}</h2>
                  <p><PhoneLine pid={pid} /></p>
                </div>
              </div>
              <table className="medtable">
                <thead><tr><th>{bn ? 'ওষুধ' : 'Medicine'}</th><th>{bn ? 'কিসের জন্য' : 'For'}</th><th>{bn ? 'কখন' : 'When'}</th></tr></thead>
                <tbody>
                  {plan.parents[pid].meds.map((m) => (
                    <tr key={m.id}><td>{m.name}</td><td>{pick(m.for)}</td><td>{pick(WHEN[m.when])}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'কে খবর পাবে' : 'Who hears about it'}</h2>
            <p>{fam.sample ? (bn ? 'কোনো সমস্যা হলে সবাই একসাথে খবর পায়। কেউ ১৫ মিনিটে সাড়া না দিলে রফিক চাচাকে ফোন করা হয়।' : 'Everyone on the list hears about an alert at once. If nobody responds in 15 minutes, Rafiq Chacha gets a call.') : t('whoHearsNew')}</p>
          </div>
          <div className="set-panel">
            {family.contacts.map((c) => (
              <label className="contact" key={c.id}>
                <div>
                  <b style={{ fontWeight: 500 }}>{pick(c.name)}</b>
                  <small>{pick(c.rel)}</small>
                  <small>{pick(c.how)}</small>
                </div>
                <input type="checkbox" className="switch" checked={contactsOn(c.id)} onChange={(e) => setContacts({ ...contacts, [c.id]: e.target.checked })} aria-label={pick(c.name)} />
              </label>
            ))}
          </div>
        </section>

        {fam.sample && <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'প্রতিদিনের খবর' : 'Daily summary'}</h2>
            <p>{bn ? 'প্রতিদিন কলের পর তানভীরের হোয়াটসঅ্যাপে এভাবে আসে।' : 'This is how it arrives on Tanvir’s WhatsApp after each morning’s calls.'}</p>
          </div>
          <div className="set-panel">
            <div className="wa" lang={bn ? 'bn' : 'en'}>
              {bn ? (
                <>
                  <p><b>খোঁজখবর · ৩০ নভেম্বর</b></p>
                  <p>আম্মা ভালো আছেন। সব ওষুধ খেয়েছেন। হাঁটুর ব্যথা আজ একটু বেশি ({n(amma.pain)}/{n(10)})। বলেছেন: “ইলিশ পেলে তোমার জন্য রেখে দেবেন।”</p>
                  <p>আব্বা: {n(streak)} রাত ধরে প্রেশারের রাতের ওষুধ খাননি, পাতা শেষ। মাথা ভার লাগছে বলেছেন। আজ একটা ফোন দিন।</p>
                </>
              ) : (
                <>
                  <p><b>KhojKhobor · 30 Nov</b></p>
                  <p>Amma is well. Took all her medicines. Knee pain a bit higher today ({amma.pain}/10). She says she’ll keep some hilsa for you if she finds it.</p>
                  <p>Abba: no night pressure tablet for {streak} nights, the strip ran out. Says his head feels heavy. Please call him today.</p>
                </>
              )}
              <small className="num">{clock(9 * 60 + 45)}</small>
            </div>
          </div>
        </section>}

        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'কণ্ঠ আর সম্মতি' : 'Voice and consent'}</h2>
            <p>{fam.sample ? (bn ? 'আম্মা আর আব্বা ২৮ অক্টোবর প্রথম কলে রেকর্ড করা সম্মতি দিয়েছেন।' : 'Amma and Abba both gave recorded consent on their first call, 28 October.') : t('consentPending', { p: names })}</p>
          </div>
          <div className="set-panel">
            <VoicePicker idPrefix="plan" value={voice} onChange={(v) => { setVoice(v); setVoiceSaved(false) }} />
            <div className="fields mt-l">
              <div className="field">
                <label htmlFor="rec">{t('keepRecordings')}</label>
                <select id="rec" className="input" value={retention} onChange={(e) => { setRetention(Number(e.target.value)); setVoiceSaved(false) }}>
                  {RETENTION.map((r) => <option key={r} value={r}>{r ? t('keepDays', { n: n(r) }) : t('dontKeep')}</option>)}
                </select>
              </div>
            </div>
            <div className="set-foot">
              <span role="status">{voiceSaved ? t('saved') : ''}</span>
              <button className="btn primary" onClick={() => { setPlan({ ...plan, ...voice, retention }); setVoiceSaved(true) }}>{t('save')}</button>
            </div>
          </div>
        </section>

        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'কল বন্ধ রাখা' : 'Pause calls'}</h2>
            <p>{t('pauseExample', { p: names })}</p>
          </div>
          <div className="set-panel">
            <p>{paused
              ? (bn ? 'কল বন্ধ আছে। আবার চালু না করা পর্যন্ত কাউকে কল করা হবে না।' : 'Calls are paused. Nobody will be called until you turn them back on.')
              : t('pauseWarn', { p: names })}</p>
            <div className="set-foot">
              <button className={`btn ${paused ? '' : 'danger'}`} onClick={() => setPaused(!paused)}>
                {paused ? t('resumeCalls') : t('pauseCallsTo', { p: names })}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
