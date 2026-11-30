import { useState } from 'react'
import { parents, parentIds, medicines, family, schedule } from './data.js'
import { useLang } from './i18n.jsx'
import { Avatar } from './ui.jsx'

export default function CarePlan() {
  const L = useLang()
  const { t, pick, n, clock } = L
  const bn = L.lang === 'bn'
  const [time, setTime] = useState('09:30')
  const [savedAt, setSavedAt] = useState(null)
  const [contacts, setContacts] = useState({ tanvir: true, nusrat: true, rafiq: true })
  const [paused, setPaused] = useState(false)

  return (
    <div className="column">
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('carePlan')}</h1>
          <p className="sub">
            {bn
              ? `${pick(family.name)} · প্রতিদিন সকাল ${clock(schedule.time)}-এ আম্মা, তারপর আব্বাকে কল করা হয়।`
              : `${pick(family.name)} · Every morning at ${clock(schedule.time)}, Amma first, then Abba.`}
          </p>
        </div>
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
                <input id="time" className="input num" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="order">{bn ? 'কাকে আগে' : 'Who first'}</label>
                <select id="order" className="input" defaultValue="amma">
                  {parentIds.map((pid) => <option key={pid} value={pid}>{pick(parents[pid].call)}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="retries">{bn ? 'আবার চেষ্টা' : 'Retries'}</label>
                <select id="retries" className="input" defaultValue={String(schedule.retries)}>
                  {[1, 2, 3].map((r) => <option key={r} value={r}>{bn ? `${n(r)} বার` : `${r} ${r === 1 ? 'time' : 'times'}`}</option>)}
                </select>
              </div>
            </div>
            <div className="set-foot">
              {savedAt && <span role="status">{t('saved')} {savedAt}</span>}
              <button className="btn primary" onClick={() => setSavedAt(time)}>{t('save')}</button>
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
                  <p>{pick(parents[pid].phone)}</p>
                </div>
              </div>
              <table className="medtable">
                <thead><tr><th>{bn ? 'ওষুধ' : 'Medicine'}</th><th>{bn ? 'কিসের জন্য' : 'For'}</th><th>{bn ? 'কখন' : 'When'}</th></tr></thead>
                <tbody>
                  {medicines[pid].map((m) => (
                    <tr key={m.id}><td>{m.name}</td><td>{pick(m.for)}</td><td>{pick(m.when)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'কে খবর পাবে' : 'Who hears about it'}</h2>
            <p>{bn ? 'কোনো সমস্যা হলে সবাই একসাথে খবর পায়। কেউ ১৫ মিনিটে সাড়া না দিলে রফিক চাচাকে ফোন করা হয়।' : 'Everyone on the list hears about an alert at once. If nobody responds in 15 minutes, Rafiq Chacha gets a call.'}</p>
          </div>
          <div className="set-panel">
            {family.contacts.map((c) => (
              <label className="contact" key={c.id}>
                <div>
                  <b style={{ fontWeight: 500 }}>{pick(c.name)}</b>
                  <small>{pick(c.rel)}</small>
                  <small>{pick(c.how)}</small>
                </div>
                <input type="checkbox" className="switch" checked={contacts[c.id]} onChange={(e) => setContacts({ ...contacts, [c.id]: e.target.checked })} aria-label={pick(c.name)} />
              </label>
            ))}
          </div>
        </section>

        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'প্রতিদিনের খবর' : 'Daily summary'}</h2>
            <p>{bn ? 'প্রতিদিন কলের পর তানভীরের হোয়াটসঅ্যাপে এভাবে আসে।' : 'This is how it arrives on Tanvir’s WhatsApp after each morning’s calls.'}</p>
          </div>
          <div className="set-panel">
            <div className="wa" lang={bn ? 'bn' : 'en'}>
              {bn ? (
                <>
                  <p><b>খোঁজখবর · ৩০ নভেম্বর</b></p>
                  <p>আম্মা ভালো আছেন। সব ওষুধ খেয়েছেন। হাঁটুর ব্যথা আজ একটু বেশি (৫/১০)। বলেছেন: “ইলিশ পেলে তোমার জন্য রেখে দেবেন।”</p>
                  <p>আব্বা: ৩ রাত ধরে প্রেশারের রাতের ওষুধ খাননি, পাতা শেষ। মাথা ভার লাগছে বলেছেন। আজ একটা ফোন দিন।</p>
                </>
              ) : (
                <>
                  <p><b>KhojKhobor · 30 Nov</b></p>
                  <p>Amma is well. Took all her medicines. Knee pain a bit higher today (5/10). She says she’ll keep some hilsa for you if she finds it.</p>
                  <p>Abba: no night pressure tablet for 3 nights, the strip ran out. Says his head feels heavy. Please call him today.</p>
                </>
              )}
              <small className="num">{clock(9 * 60 + 45)}</small>
            </div>
          </div>
        </section>

        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'কণ্ঠ আর সম্মতি' : 'Voice and consent'}</h2>
            <p>{bn ? 'আম্মা আর আব্বা ২৮ অক্টোবর প্রথম কলে রেকর্ড করা সম্মতি দিয়েছেন।' : 'Amma and Abba both gave recorded consent on their first call, 28 October.'}</p>
          </div>
          <div className="set-panel">
            <div className="fields">
              <div className="field">
                <label htmlFor="voice">{bn ? 'কণ্ঠ' : 'Voice'}</label>
                <select id="voice" className="input" defaultValue="f">
                  <option value="f">{bn ? 'নারী, নরম' : 'Female, gentle'}</option>
                  <option value="m">{bn ? 'পুরুষ, শান্ত' : 'Male, calm'}</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="lang">{bn ? 'কলের ভাষা' : 'Call language'}</label>
                <select id="lang" className="input" defaultValue="bn">
                  <option value="bn">{bn ? 'বাংলা' : 'Bangla'}</option>
                  <option value="syl">{bn ? 'সিলেটি (শীঘ্রই)' : 'Sylheti (coming soon)'}</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="rec">{bn ? 'রেকর্ডিং রাখা' : 'Keep recordings'}</label>
                <select id="rec" className="input" defaultValue="30">
                  <option value="30">{bn ? '৩০ দিন' : '30 days'}</option>
                  <option value="7">{bn ? '৭ দিন' : '7 days'}</option>
                  <option value="0">{bn ? 'রাখবেন না' : 'Don’t keep'}</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="set-row">
          <div className="set-label">
            <h2>{bn ? 'কল বন্ধ রাখা' : 'Pause calls'}</h2>
            <p>{bn ? 'যেমন, আম্মা-আব্বা ঢাকায় আপনার কাছে বেড়াতে এলে।' : 'For example, while Amma and Abba visit you in Dhaka.'}</p>
          </div>
          <div className="set-panel">
            <p>{paused
              ? (bn ? 'কল বন্ধ আছে। আবার চালু না করা পর্যন্ত কাউকে কল করা হবে না।' : 'Calls are paused. Nobody will be called until you turn them back on.')
              : (bn ? 'আবার চালু না করা পর্যন্ত আম্মা বা আব্বাকে কোনো কল করা হবে না, আর কোনো সতর্কতাও আসবে না।' : 'Neither Amma nor Abba will be called, and no alerts will be sent, until you turn calls back on.')}</p>
            <div className="set-foot">
              <button className={`btn ${paused ? '' : 'danger'}`} onClick={() => setPaused(!paused)}>
                {paused ? (bn ? 'আবার চালু করুন' : 'Turn calls back on') : (bn ? 'আম্মা ও আব্বার কল বন্ধ করুন' : 'Pause calls to Amma and Abba')}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
