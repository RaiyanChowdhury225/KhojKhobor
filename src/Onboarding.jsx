import { useEffect, useRef, useState } from 'react'
import { DIALECTS } from './data.js'
import { useLang } from './i18n.jsx'
import { Icon, LangSwitch } from './ui.jsx'
import { WelcomeScene, PhoneWaves, VillageScene, Portrait } from './art.jsx'
import Setup from './Setup.jsx'
import { COUNTRIES, CALL_NAMES, PHONE_TYPES, RELATIONS, CHANNELS, FamilyContext, familyFrom, blankParent, parentValid, newPlan, phoneValid, fullPhone, digits, emailValid, country, load, todayIso } from './session.jsx'

const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
const explore = (setSession) => { setSession({ mode: 'sample' }); location.hash = '#/' }

export default function Onboarding({ view, setSession }) {
  if (view === 'signup') return <Signup setSession={setSession} />
  if (view === 'login') return <Login setSession={setSession} />
  return <Welcome setSession={setSession} />
}

// ---------- the welcome: the whole story in four seconds ----------
function seen() { try { return sessionStorage.getItem('kk-intro') === '1' } catch { return true } }
function Welcome({ setSession }) {
  const { t } = useLang()
  const [play, setPlay] = useState(() => !reducedMotion() && !seen())
  useEffect(() => {
    try { sessionStorage.setItem('kk-intro', '1') } catch { /* private mode: the intro may play again */ }
    if (!play) return
    const id = setTimeout(() => setPlay(false), 4200)
    return () => clearTimeout(id)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const skip = () => { if (play) setPlay(false) }
  // one sentence per line, one span per word so the words can rise in turn
  const sentences = t('welcomeH').split(/(?<=[.।])\s+/).map((s) => s.split(' '))
  const lines = sentences.map((ws, j) => ws.map((w, x) => ({ w, i: sentences.slice(0, j).reduce((sum, l) => sum + l.length, 0) + x })))
  return (
    <div className={`welcome${play ? ' play' : ''}`} onPointerDown={skip} onKeyDown={skip}>
      <header className="welcome-top">
        <span className="brand">
          <svg className="w-mark mark" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="15" className="w-mark-fill c-db" />
            <circle cx="16" cy="16" r="15" className="w-mark-ring s-db" fill="none" strokeWidth="2" pathLength="1" />
            <path d="M9 19.5c2.2 2.6 4.6 3.9 7 3.9s4.8-1.3 7-3.9" className="w-mark-arc s-white" fill="none" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="16" cy="11.5" r="3.2" className="w-mark-head c-white" />
          </svg>
          {t('kk')}
        </span>
        <LangSwitch compact />
      </header>
      <div className="welcome-scene"><WelcomeScene label={t('welcomeScene')} /></div>
      <div className="welcome-copy">
        <h1 className="welcome-h">
          {lines.map((line, j) => (
            <span key={j}><span className="w-line">{line.map(({ w, i }, x) => <span key={i}><span className="w-word" style={{ '--i': i }}>{w}</span>{x < line.length - 1 ? ' ' : ''}</span>)}</span>{j < lines.length - 1 ? ' ' : ''}</span>
          ))}
        </h1>
        <p className="welcome-sub">{t('welcomeSub')}</p>
        <div className="welcome-acts">
          <a className="btn primary big w-act" style={{ '--i': 0 }} href="#/signup">{t('createAccount')}</a>
          <a className="btn big w-act" style={{ '--i': 1 }} href="#/login">{t('logIn')}</a>
          <button className="btn big explore w-act" style={{ '--i': 2 }} onClick={() => explore(setSession)}>{t('exploreSample')}</button>
        </div>
      </div>
    </div>
  )
}

// ---------- shared pieces ----------
function Step({ flow, step, title, sub, onBack, onNext, canGo = true, nextLabel, foot = true, children }) {
  const { t } = useLang()
  const idx = flow.indexOf(step)
  const head = useRef(null)
  useEffect(() => { head.current?.focus() }, [step])
  return (
    <div className="ob">
      <header className="ob-top">
        <button className="btn icon ghost" onClick={onBack} aria-label={t('back')}><Icon.back /></button>
        <div className="ob-progress" role="progressbar" aria-label={t('progress')} aria-valuemin={1} aria-valuemax={flow.length} aria-valuenow={idx + 1} aria-valuetext={t('stepOf', { a: idx + 1, b: flow.length })}>
          <i style={{ transform: `scaleX(${(idx + 1) / flow.length})` }} />
        </div>
        <LangSwitch compact />
      </header>
      <main className="ob-body screen fade" key={step}>
        {title && <h1 className="page-title" ref={head} tabIndex={-1}>{title}</h1>}
        {sub && <p className="sub">{sub}</p>}
        {children}
      </main>
      {foot && (
        <footer className="ob-foot">
          <button className="btn big" onClick={onBack}>{t('back')}</button>
          <button className="btn primary big" onClick={onNext} disabled={!canGo}>{nextLabel || t('continue')}</button>
        </footer>
      )}
    </div>
  )
}

// a field: the label above, "required" said in words, the error beside it and tied to the input
function Field({ id, label, required, error, hint, children }) {
  const { t } = useLang()
  return (
    <div className="field ob-field">
      <label htmlFor={id}>{label}{required ? <span className="req"> · {t('required')}</span> : <span className="req"> · {t('optional')}</span>}</label>
      {children}
      {hint && <small className="hint" id={`${id}-hint`}>{hint}</small>}
      {error && <small className="err" id={`${id}-err`} role="alert">{error}</small>}
    </div>
  )
}

function PhoneField({ id, label, cc, phone, onCc, onPhone, touched, onBlur }) {
  const { t, pick } = useLang()
  const bad = touched && !phoneValid(cc, phone)
  return (
    <Field id={id} label={label} required error={bad ? t('phoneBad', { e: country(cc).example }) : null}>
      <div className="phone-row">
        <select className="input cc" value={cc} onChange={(e) => onCc(e.target.value)} aria-label={t('countryCode')}>
          {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{pick(c.name)} +{c.dial}</option>)}
        </select>
        <input id={id} className="input" type="tel" inputMode="tel" autoComplete="tel-national" value={phone} placeholder={country(cc).example}
          onChange={(e) => onPhone(e.target.value)} onBlur={onBlur} aria-invalid={bad || undefined} aria-describedby={bad ? `${id}-err` : undefined} />
      </div>
    </Field>
  )
}

// six boxes: typing moves on, backspace moves back, a pasted code fills them all
function Otp({ value, onChange, label }) {
  const { t } = useLang()
  const boxes = useRef([])
  useEffect(() => { boxes.current[0]?.focus() }, [])
  const put = (i, typed) => {
    const d = String(typed).replace(/[০-৯]/g, (x) => '০১২৩৪৫৬৭৮৯'.indexOf(x)).replace(/\D/g, '') // a code may start with 0
    if (!d) return
    const v = (value.slice(0, i) + d).slice(0, 6)
    onChange(v)
    boxes.current[Math.min(v.length, 5)]?.focus()
  }
  return (
    <div className="otp" role="group" aria-label={label}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <input key={i} ref={(el) => { boxes.current[i] = el }} className="input otp-box num" inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={t('digitN', { n: i + 1 })} value={value[i] || ''}
          onChange={(e) => put(i, e.target.value.replace(value[i] || '', '') || e.target.value)}
          onPaste={(e) => { e.preventDefault(); put(0, e.clipboardData.getData('text')) }}
          onKeyDown={(e) => { if (e.key === 'Backspace') { e.preventDefault(); const v = value.slice(0, value[i] ? i : Math.max(0, i - 1)); onChange(v); boxes.current[Math.max(0, value[i] ? i : i - 1)]?.focus() } }}
          onFocus={(e) => e.target.select()} />
      ))}
    </div>
  )
}

function Resend() {
  const { t, n } = useLang()
  const [left, setLeft] = useState(30)
  useEffect(() => {
    if (left <= 0) return
    const id = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(id)
  }, [left])
  return (
    <p className="resend">
      <button className="card-link" disabled={left > 0} onClick={() => setLeft(30)}>{left > 0 ? t('resendIn', { s: n(left) }) : t('resend')}</button>
    </p>
  )
}

function OtpStep({ phone, code, setCode }) {
  const { t } = useLang()
  return (
    <>
      <Otp value={code} onChange={setCode} label={t('otpLabel')} />
      <Resend />
      <p className="note demo-note">{t('otpDemo', { p: phone })}</p>
    </>
  )
}

// ---------- create an account ----------
const MAIN = ['account', 'otp', 'role', 'parents', 'setup', 'invite', 'consent', 'done']
const INVITED = ['account', 'otp', 'role', 'join', 'done']

function Signup({ setSession }) {
  const L = useLang()
  const { t, pick, n, at } = L
  const [step, setStep] = useState('account')
  const [user, setUser] = useState({ name: '', cc: 'BD', phone: '', email: '', google: false })
  const [touched, setTouched] = useState({})
  const [code, setCode] = useState('')
  const [role, setRole] = useState(null)
  const [kin, setKin] = useState([blankParent('p1', 'amma')])
  const [plan, setPlan] = useState(null)
  const [invites, setInvites] = useState([])
  const [consent, setConsent] = useState(false)
  const [joinCode, setJoinCode] = useState('')
  const flow = role === 'invited' ? INVITED : MAIN
  const idx = flow.indexOf(step)
  const go = (s) => { setStep(s); setTouched({}); window.scrollTo(0, 0) }
  const back = () => (idx === 0 ? location.assign('#/welcome') : go(flow[idx - 1]))
  const touch = (k) => () => setTouched((x) => ({ ...x, [k]: true }))
  const phoneFull = fullPhone(user.cc, user.phone)
  const taken = Boolean(load('kk-accounts', {})[phoneFull])

  const me = { id: 'me', name: user.name.trim(), rel: { en: 'You · main account', bn: 'আপনি · মূল অ্যাকাউন্ট' }, how: { en: 'WhatsApp · daily summary and alerts', bn: 'হোয়াটসঅ্যাপ · প্রতিদিনের খবর ও সতর্কতা' } }
  const contacts = [me, ...invites.filter((c) => c.sent).map((c) => ({ id: c.id, name: c.name.trim(), rel: RELATIONS[c.rel], how: CHANNELS[c.how] }))]
  const draftUser = { id: phoneFull, name: user.name.trim() || '…', cc: user.cc, phone: digits(user.phone), email: user.email.trim(), role: role || 'main', createdAt: todayIso() }
  const draftFamily = { parents: kin, contacts }

  const finish = () => {
    setSession(role === 'invited'
      ? { mode: 'account', user: draftUser, family: null, createdAt: todayIso() }
      : { mode: 'account', user: draftUser, family: draftFamily, plan, createdAt: todayIso() })
    location.hash = '#/'
  }
  const names = kin.map((p) => pick(p.callKey === 'custom' ? p.callCustom : CALL_NAMES[p.callKey])).join(L.lang === 'bn' ? ' ও ' : ' and ')
  const common = { flow, step, onBack: back }

  if (step === 'account') {
    const nameBad = user.name.trim().length < 2, phoneBad = !phoneValid(user.cc, user.phone), mailBad = !emailValid(user.email)
    return (
      <Step {...common} title={t('createAccount')} sub={t('accountSub')} canGo={!nameBad && !phoneBad && !mailBad && !taken} onNext={() => go('otp')}>
        <button className="btn big google" onClick={() => setUser((u) => ({ ...u, google: true, name: u.name || 'Demo User', email: u.email || 'demo.user@example.com' }))}>
          {t('google')}
        </button>
        {user.google && <p className="note demo-note" role="status">{t('googleDemo')}</p>}
        <div className="or"><span>{t('or')}</span></div>
        <Field id="su-name" label={t('yourName')} required error={touched.name && nameBad ? t('nameBad') : null}>
          <input id="su-name" className="input" autoComplete="name" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} onBlur={touch('name')}
            aria-invalid={(touched.name && nameBad) || undefined} aria-describedby={touched.name && nameBad ? 'su-name-err' : undefined} />
        </Field>
        <PhoneField id="su-phone" label={t('yourPhone')} cc={user.cc} phone={user.phone} onCc={(cc) => setUser({ ...user, cc })} onPhone={(phone) => setUser({ ...user, phone })} touched={touched.phone} onBlur={touch('phone')} />
        {taken && <p className="err" role="alert">{t('phoneTaken')} <a className="card-link" href="#/login">{t('logIn')}</a></p>}
        <Field id="su-email" label={t('email')} error={touched.email && mailBad ? t('emailBad') : null}>
          <input id="su-email" className="input" type="email" inputMode="email" autoComplete="email" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} onBlur={touch('email')}
            aria-invalid={(touched.email && mailBad) || undefined} aria-describedby={touched.email && mailBad ? 'su-email-err' : undefined} />
        </Field>
      </Step>
    )
  }

  if (step === 'otp') {
    return (
      <Step {...common} title={t('otpTitle')} sub={t('otpSent', { p: phoneFull })} canGo={code.length === 6} onNext={() => go('role')}>
        <OtpStep phone={phoneFull} code={code} setCode={setCode} />
      </Step>
    )
  }

  if (step === 'role') {
    return (
      <Step {...common} title={t('roleTitle')} canGo={Boolean(role)} onNext={() => go(role === 'invited' ? 'join' : 'parents')}>
        <fieldset className="choices">
          <legend className="sr">{t('roleTitle')}</legend>
          {['main', 'invited'].map((r) => (
            <label key={r} className={`choice${role === r ? ' on' : ''}`}>
              <input type="radio" name="role" checked={role === r} onChange={() => setRole(r)} />
              <span><b>{t(r === 'main' ? 'roleMainQ' : 'roleInvitedQ')}</b><small>{t(r === 'main' ? 'roleMainSub' : 'roleInvitedSub')}</small></span>
            </label>
          ))}
        </fieldset>
      </Step>
    )
  }

  if (step === 'join') {
    return (
      <Step {...common} title={t('joinTitle')} sub={t('joinSub')} canGo={joinCode.length === 6} onNext={() => go('done')}>
        <Otp value={joinCode} onChange={setJoinCode} label={t('inviteCode')} />
        <p className="note demo-note">{t('joinDemo')}</p>
      </Step>
    )
  }

  if (step === 'parents') {
    const set = (i, patch) => setKin((list) => list.map((p, j) => (j === i ? { ...p, ...patch } : p)))
    return (
      <Step {...common} title={t('parentsTitle')} sub={t('parentsSub')} canGo={kin.every(parentValid)}
        onNext={() => { setPlan((old) => (old && old.order.join() === kin.map((p) => p.id).join() ? old : newPlan(kin.map((p) => p.id)))); go('setup') }}>
        {kin.map((p, i) => (
          <ParentForm key={p.id} p={p} i={i} set={(patch) => set(i, patch)} touched={touched} touch={touch}
            onRemove={i > 0 ? () => setKin((list) => list.filter((_, j) => j !== i)) : null} />
        ))}
        {kin.length < 2 && (
          <button className="btn big add" onClick={() => setKin((list) => [...list, blankParent('p2', list[0].callKey === 'abba' ? 'amma' : 'abba')])}>{t('addParent')}</button>
        )}
      </Step>
    )
  }

  if (step === 'setup') {
    return (
      <Step {...common} foot={false}>
        <FamilyContext.Provider value={familyFrom({ mode: 'account', user: draftUser, family: draftFamily })}>
          <Setup plan={plan} setPlan={setPlan} onDone={() => go('invite')} />
        </FamilyContext.Provider>
      </Step>
    )
  }

  if (step === 'invite') {
    const set = (i, patch) => setInvites((list) => list.map((c, j) => (j === i ? { ...c, ...patch } : c)))
    const ok = (c) => c.name.trim().length >= 2 && phoneValid(c.cc, c.phone)
    const unsent = invites.filter((c) => !c.sent)
    return (
      <Step {...common} title={t('inviteTitle')} sub={t('inviteSub')} canGo={unsent.length === 0}
        nextLabel={invites.length ? t('continue') : t('skipForNow')} onNext={() => go('consent')}>
        {invites.map((c, i) => (
          <fieldset key={c.id} className="ob-card">
            <legend className="sr">{t('contactN', { n: i + 1 })}</legend>
            <Field id={`iv-name-${c.id}`} label={t('theirName')} required error={touched[`n${c.id}`] && c.name.trim().length < 2 ? t('nameBad') : null}>
              <input id={`iv-name-${c.id}`} className="input" value={c.name} disabled={c.sent} onChange={(e) => set(i, { name: e.target.value })} onBlur={touch(`n${c.id}`)} />
            </Field>
            <PhoneField id={`iv-phone-${c.id}`} label={t('theirPhone')} cc={c.cc} phone={c.phone} onCc={(cc) => set(i, { cc })} onPhone={(phone) => set(i, { phone })} touched={touched[`p${c.id}`]} onBlur={touch(`p${c.id}`)} />
            <Choice label={t('relation')} name={`rel-${c.id}`} value={c.rel} options={RELATIONS} onChange={(rel) => set(i, { rel })} />
            <Choice label={t('notifyBy')} name={`how-${c.id}`} value={c.how} options={CHANNELS} onChange={(how) => set(i, { how })} />
            {c.sent
              ? <p className="sent-ok" role="status"><Icon.check />{t('inviteSent', { how: pick(CHANNELS[c.how]) })}</p>
              : <div className="row-acts">
                  <button className="btn primary" disabled={!ok(c)} onClick={() => set(i, { sent: true })}>{t('sendInvite')}</button>
                  <button className="btn" onClick={() => setInvites((list) => list.filter((_, j) => j !== i))}>{t('removeMed')}</button>
                </div>}
          </fieldset>
        ))}
        <button className="btn big add" onClick={() => setInvites((list) => [...list, { id: `c${Date.now()}`, name: '', cc: 'BD', phone: '', rel: list.length ? 'neighbour' : 'sibling', how: 'whatsapp', sent: false }])}>{t('addContact')}</button>
      </Step>
    )
  }

  if (step === 'consent') {
    return (
      <Step {...common} title={t('consentTitle')} sub={t('consentSub', { p: names })} canGo={consent} onNext={() => go('done')}>
        <PhoneWaves className="scene-small" />
        <figure className="sample consent-sample">
          <figcaption>{t('consentSampleLabel')}</figcaption>
          <p className="bn" lang="bn">“আসসালামু আলাইকুম। আমি খোঁজখবর। আপনার পরিবারের অনুরোধে প্রতিদিন সকালে আপনার খোঁজ নিতে ফোন করব। কলগুলো রেকর্ড করা হবে, যাতে আপনার ছেলেমেয়েরা জানতে পারে আপনি কেমন আছেন। আপনি কি রাজি? রাজি থাকলে ‘হ্যাঁ’ বলুন।”</p>
          {L.lang === 'en' && <p className="en">“Assalamu alaikum. This is KhojKhobor. At your family’s request I will call every morning to ask how you are. The calls will be recorded so your children can know how you are. Do you agree? If you do, please say ‘yes’.”</p>}
        </figure>
        <ul className="steps-list">
          <li>{t('consent1')}</li>
          <li>{t('consent2')}</li>
          <li>{t('consent3')}</li>
        </ul>
        <label className="check big-check">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          {t('consentAck')}
        </label>
      </Step>
    )
  }

  // done
  const medCount = plan ? kin.reduce((s, p) => s + plan.parents[p.id].meds.length, 0) : 0
  return (
    <Step {...common} title={role === 'invited' ? t('joinedTitle') : t('doneTitle', { t: at(plan.time) })} sub={role === 'invited' ? t('joinedSub') : t('doneSub')} nextLabel={t('openDashboard')} onNext={finish}>
      {role === 'invited' ? <VillageScene className="scene-wide" /> : (
        <>
          <ul className="done-people">
            {kin.map((p) => (
              <li key={p.id}>
                <Portrait gender={p.gender} size={64} ring="idle" />
                <div>
                  <b>{pick(p.callKey === 'custom' ? p.callCustom : CALL_NAMES[p.callKey])} · {p.name}</b>
                  <small>{t('anyPhone', { his: t(p.gender === 'f' ? 'her' : 'his'), phone: pick(PHONE_TYPES[p.phoneType]) })}</small>
                </div>
              </li>
            ))}
          </ul>
          <dl className="kv">
            <div><dt>{t('callTime')}</dt><dd className="num">{at(plan.time)}</dd></div>
            <div><dt>{t('medicines')}</dt><dd className="num">{n(medCount)}</dd></div>
            <div><dt>{t('dialect')}</dt><dd>{pick(DIALECTS[plan.dialect].name)}</dd></div>
            <div><dt>{t('familyInvited')}</dt><dd className="num">{n(contacts.length - 1)}</dd></div>
            <div><dt>{t('consentTitle')}</dt><dd>{t('askedFirstCall')}</dd></div>
          </dl>
        </>
      )}
    </Step>
  )
}

function Choice({ label, name, value, options, onChange }) {
  const { pick } = useLang()
  return (
    <fieldset className="chips">
      <legend>{label}</legend>
      {Object.entries(options).map(([k, o]) => (
        <label key={k} className={`chip${value === k ? ' on' : ''}`}>
          <input type="radio" name={name} checked={value === k} onChange={() => onChange(k)} />
          {pick(o)}
        </label>
      ))}
    </fieldset>
  )
}

function ParentForm({ p, i, set, touched, touch, onRemove }) {
  const { t, pick } = useLang()
  const id = (k) => `pa-${p.id}-${k}`
  const age = Number(p.age)
  return (
    <fieldset className="ob-card">
      <legend className="ob-card-h">
        <Portrait gender={p.gender} size={44} />
        {p.name.trim() || t('parentN', { n: i + 1 })}
      </legend>
      <Choice label={t('callThem')} name={id('call')} value={p.callKey} options={{ ...Object.fromEntries(Object.entries(CALL_NAMES).map(([k, v]) => [k, { en: v.en, bn: v.bn }])), custom: { en: 'Other', bn: 'অন্য' } }}
        onChange={(callKey) => set({ callKey, gender: CALL_NAMES[callKey]?.g || p.gender })} />
      {p.callKey === 'custom' && (
        <Field id={id('custom')} label={t('callCustom')} required error={touched[id('custom')] && !p.callCustom.trim() ? t('nameBad') : null}>
          <input id={id('custom')} className="input" value={p.callCustom} onChange={(e) => set({ callCustom: e.target.value })} onBlur={touch(id('custom'))} />
        </Field>
      )}
      <Choice label={t('pronounQ')} name={id('g')} value={p.gender} options={{ f: { en: 'She', bn: 'নারী' }, m: { en: 'He', bn: 'পুরুষ' } }} onChange={(gender) => set({ gender })} />
      <Field id={id('name')} label={t('theirName')} required error={touched[id('name')] && !p.name.trim() ? t('nameBad') : null}>
        <input id={id('name')} className="input" autoComplete="off" value={p.name} onChange={(e) => set({ name: e.target.value })} onBlur={touch(id('name'))}
          aria-invalid={(touched[id('name')] && !p.name.trim()) || undefined} aria-describedby={touched[id('name')] && !p.name.trim() ? `${id('name')}-err` : undefined} />
      </Field>
      <div className="fields two">
        <Field id={id('age')} label={t('age')} required error={touched[id('age')] && !(age >= 40 && age <= 110) ? t('ageBad') : null}>
          <input id={id('age')} className="input num" inputMode="numeric" value={p.age} onChange={(e) => set({ age: digits(e.target.value).slice(0, 3) })} onBlur={touch(id('age'))}
            aria-invalid={(touched[id('age')] && !(age >= 40 && age <= 110)) || undefined} aria-describedby={touched[id('age')] && !(age >= 40 && age <= 110) ? `${id('age')}-err` : undefined} />
        </Field>
        <Field id={id('village')} label={t('village')} required error={touched[id('village')] && !p.village.trim() ? t('villageBad') : null}>
          <input id={id('village')} className="input" value={p.village} onChange={(e) => set({ village: e.target.value })} onBlur={touch(id('village'))}
            aria-invalid={(touched[id('village')] && !p.village.trim()) || undefined} aria-describedby={touched[id('village')] && !p.village.trim() ? `${id('village')}-err` : undefined} />
        </Field>
      </div>
      <PhoneField id={id('phone')} label={t('theirPhone')} cc={p.cc} phone={p.phone} onCc={(cc) => set({ cc })} onPhone={(phone) => set({ phone })} touched={touched[id('phone')]} onBlur={touch(id('phone'))} />
      <Choice label={t('phoneType')} name={id('type')} value={p.phoneType} options={{ button: { en: 'Button phone', bn: 'বাটন ফোন' }, smart: { en: 'Smartphone', bn: 'স্মার্টফোন' } }} onChange={(phoneType) => set({ phoneType })} />
      <p className="no-app"><Icon.phone />{t('anyPhone', { his: t(p.gender === 'f' ? 'her' : 'his'), phone: pick(PHONE_TYPES[p.phoneType]) })}</p>
      {onRemove && <button className="btn" onClick={onRemove}>{t('removeParent')}</button>}
    </fieldset>
  )
}

// ---------- log in ----------
function Login({ setSession }) {
  const { t } = useLang()
  const [step, setStep] = useState('phone')
  const [cc, setCc] = useState('BD')
  const [phone, setPhone] = useState('')
  const [touched, setTouched] = useState(false)
  const [code, setCode] = useState('')
  const flow = ['phone', 'otp']
  const full = fullPhone(cc, phone)
  const account = load('kk-accounts', {})[full]
  const valid = phoneValid(cc, phone)
  if (step === 'otp') {
    return (
      <Step flow={flow} step="otp" title={t('otpTitle')} sub={t('otpSent', { p: full })} onBack={() => setStep('phone')} canGo={code.length === 6}
        nextLabel={t('logIn')} onNext={() => { setSession(account); location.hash = '#/' }}>
        <OtpStep phone={full} code={code} setCode={setCode} />
      </Step>
    )
  }
  return (
    <Step flow={flow} step="phone" title={t('logIn')} sub={t('loginSub')} onBack={() => (location.hash = '#/welcome')} canGo={valid && Boolean(account)} onNext={() => setStep('otp')}>
      <PhoneField id="li-phone" label={t('yourPhone')} cc={cc} phone={phone} onCc={setCc} onPhone={setPhone} touched={touched} onBlur={() => setTouched(true)} />
      {valid && !account && (
        <p className="err" role="alert" id="li-none">{t('noAccount')} <a className="card-link" href="#/signup">{t('createAccount')}</a></p>
      )}
      <div className="or"><span>{t('or')}</span></div>
      <button className="btn big explore" onClick={() => explore(setSession)}>{t('exploreSample')}</button>
    </Step>
  )
}
