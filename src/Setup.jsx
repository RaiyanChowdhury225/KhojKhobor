import { useEffect, useRef, useState } from 'react'
import { TODAY, WHEN, CONCERN_TAGS, DIALECTS, SAMPLE_EN, VOICES, TONES, med } from './data.js'
import { strings, useLang } from './i18n.jsx'
import { Avatar, Icon, PhoneLine } from './ui.jsx'
import { useFamily } from './session.jsx'

// a time of day as a select, so the options read in the page's numerals
export function TimeSelect({ id, value, onChange, from, to, step = 30 }) {
  const { clock } = useLang()
  const opts = []
  for (let m = from; m <= to; m += step) opts.push(m)
  if (!opts.includes(value)) opts.push(value)
  opts.sort((a, b) => a - b)
  return (
    <select id={id} className="input num" value={value} onChange={(e) => onChange(Number(e.target.value))}>
      {opts.map((m) => <option key={m} value={m}>{clock(m)}</option>)}
    </select>
  )
}

// dialect, voice and tone, with a sample greeting for the chosen dialect
export function VoicePicker({ value, onChange, idPrefix }) {
  const { t, pick, lang } = useLang()
  const d = DIALECTS[value.dialect]
  const set = (k) => (e) => onChange({ dialect: value.dialect, voice: value.voice, tone: value.tone, [k]: e.target.value })
  return (
    <>
      <div className="fields">
        <div className="field">
          <label htmlFor={`${idPrefix}-dialect`}>{t('dialect')}</label>
          <select id={`${idPrefix}-dialect`} className="input" value={value.dialect} onChange={set('dialect')}>
            {Object.entries(DIALECTS).map(([k, x]) => <option key={k} value={k}>{pick(x.name)}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${idPrefix}-voice`}>{t('voice')}</label>
          <select id={`${idPrefix}-voice`} className="input" value={value.voice} onChange={set('voice')}>
            {Object.entries(VOICES).map(([k, x]) => <option key={k} value={k}>{pick(x)}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${idPrefix}-tone`}>{t('tone')}</label>
          <select id={`${idPrefix}-tone`} className="input" value={value.tone} onChange={set('tone')}>
            {Object.entries(TONES).map(([k, x]) => <option key={k} value={k}>{pick(x)}</option>)}
          </select>
        </div>
      </div>
      <figure className="sample" aria-live="polite">
        <figcaption>{t('sampleLine', { d: pick(d.name) })} · {t('sampleVoice', { v: pick(VOICES[value.voice]), tone: pick(TONES[value.tone]).toLowerCase() })}</figcaption>
        <p className="bn" lang="bn">“{d.sample}”</p>
        {lang === 'en' && <p className="en">“{SAMPLE_EN}”</p>}
      </figure>
    </>
  )
}

const STEPS = ['stepMeds', 'stepSleepFood', 'stepHealth', 'stepCall', 'stepMessages']
const DESC = { stepMeds: 'dMeds', stepSleepFood: 'dSleepFood', stepHealth: 'dHealth', stepCall: 'dCall', stepMessages: 'dMessages' }

export default function Setup({ plan, setPlan, onDone }) {
  const fam = useFamily()
  const parentIds = fam.ids
  const L = useLang()
  const { t, pick, short, dur } = L
  const [draft, setDraft] = useState(plan)
  const [pid, setPid] = useState(fam.ids[0])
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState(null)
  const [rec, setRec] = useState(null) // seconds recorded so far, or null when not recording
  const [playing, setPlaying] = useState(null)
  const heading = useRef(null)
  const moved = useRef(false)

  const P = draft.parents[pid]
  const p = fam.who(pid)
  const key = STEPS[step]
  const perParent = key !== 'stepCall'
  const id = (k) => `setup-${pid}-${k}`
  const recording = rec != null

  const edit = (patch) => { setDraft((d) => ({ ...d, ...patch })); setStatus('dirty') }
  const editP = (patch) => { setDraft((d) => ({ ...d, parents: { ...d.parents, [pid]: { ...d.parents[pid], ...patch } } })); setStatus('dirty') }
  const setMed = (i, patch) => {
    const m = { ...P.meds[i], ...patch }
    editP({ meds: P.meds.map((x, j) => (j === i ? med(m.id, m.drug, m.dose, m.for, m.when) : x)) })
  }
  const save = () => {
    // a row with no medicine name is an unfinished row, not a medicine
    const clean = Object.fromEntries(parentIds.map((k) => [k, { ...draft.parents[k], meds: draft.parents[k].meds.filter((m) => m.drug.trim()) }]))
    const next = { ...draft, parents: clean }
    setDraft(next)
    setPlan(next)
    setStatus('saved')
    onDone?.()
  }

  // move focus to the new step's heading, so keyboard and screen reader users land on it
  useEffect(() => {
    if (moved.current) heading.current?.focus()
    moved.current = true
  }, [step])

  useEffect(() => {
    if (!recording) return
    const timer = setInterval(() => setRec((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [recording])

  useEffect(() => {
    if (!playing) return
    const m = P.messages.find((x) => x.id === playing)
    const timer = setTimeout(() => setPlaying(null), (m ? m.length : 0) * 1000)
    return () => clearTimeout(timer)
  }, [playing, P.messages])

  const choose = (k) => { setPid(k); setRec(null); setPlaying(null) }
  const stopRec = () => {
    editP({ messages: [...P.messages, { id: `${pid}-m${Date.now()}`, from: fam.sample ? 'tanvir' : 'me', date: fam.sample ? TODAY : new Date().toISOString().slice(0, 10), length: Math.max(1, rec), text: strings.newRecording }] })
    setRec(null)
  }
  const fromName = (m) => (m.from === 'me' ? pick(fam.viewer.full) : pick(fam.contacts.find((c) => c.id === m.from)?.name) || pick(fam.viewer.full))

  return (
    <div className="column">
      <header className="title tight">
        <div>
          <h1 className="page-title">{t('setup')}</h1>
          <p className="sub">{t('anyPhoneSetup')}</p>
        </div>
      </header>

      <nav className="steps" aria-label={t('setupSteps')}>
        <ol>
          {STEPS.map((k, i) => (
            <li key={k}><button aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)}>{t(k)}</button></li>
          ))}
        </ol>
      </nav>

      <section className="set-row first" aria-labelledby="step-h">
        <div className="set-label">
          <h2 id="step-h" ref={heading} tabIndex={-1}>{t(key)}{perParent ? ` · ${pick(p.call)}` : ''}</h2>
          <p>{t(DESC[key], { p: pick(p.pronoun) })}</p>
          {perParent && (
            <>
              <div className="field mt">
                <span className="field-label" id="for-who">{t('forWho')}</span>
                <div className="segmented" role="group" aria-labelledby="for-who">
                  {parentIds.map((k) => <button key={k} aria-pressed={pid === k} onClick={() => choose(k)}>{pick(fam.who(k).call)}</button>)}
                </div>
              </div>
              <div className="lane-head mt">
                <Avatar pid={pid} />
                <div>
                  <h3 className="who-name">{pick(p.name)}</h3>
                  <p><PhoneLine pid={pid} /></p>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="set-panel">
          {key === 'stepMeds' && (
            <>
              <ul className="medrows">
                {P.meds.map((m, i) => (
                  <li key={m.id} className="medrow">
                    <div className="field">
                      <label htmlFor={id(`drug-${m.id}`)}>{t('medName')}</label>
                      <input id={id(`drug-${m.id}`)} className="input" value={m.drug} onChange={(e) => setMed(i, { drug: e.target.value })} />
                    </div>
                    <div className="field">
                      <label htmlFor={id(`dose-${m.id}`)}>{t('dose')}</label>
                      <input id={id(`dose-${m.id}`)} className="input" value={m.dose} onChange={(e) => setMed(i, { dose: e.target.value })} />
                    </div>
                    <div className="field">
                      <label htmlFor={id(`when-${m.id}`)}>{t('when')}</label>
                      <select id={id(`when-${m.id}`)} className="input" value={m.when} onChange={(e) => setMed(i, { when: e.target.value })}>
                        {Object.entries(WHEN).map(([k, w]) => <option key={k} value={k}>{pick(w)}</option>)}
                      </select>
                    </div>
                    <button className="btn" onClick={() => editP({ meds: P.meds.filter((_, j) => j !== i) })} aria-label={`${t('removeMed')}: ${m.name || t('medName')}`}>{t('removeMed')}</button>
                  </li>
                ))}
              </ul>
              <button className="btn mt" onClick={() => editP({ meds: [...P.meds, med(`${pid}-new-${Date.now()}`, '', '', '', 'morning')] })}>{t('addMed')}</button>
              <div className="field mt-l">
                <label htmlFor={id('routine')}>{t('routine')}</label>
                <textarea id={id('routine')} className="input" rows={3} value={pick(P.routine)} onChange={(e) => editP({ routine: e.target.value })} />
              </div>
            </>
          )}

          {key === 'stepSleepFood' && (
            <>
              <div className="fields two">
                <div className="field">
                  <label htmlFor={id('bed')}>{t('bedTime')}</label>
                  <TimeSelect id={id('bed')} value={P.sleep.bed} from={19 * 60} to={23 * 60 + 30} onChange={(v) => editP({ sleep: { ...P.sleep, bed: v } })} />
                </div>
                <div className="field">
                  <label htmlFor={id('wake')}>{t('wakeTime')}</label>
                  <TimeSelect id={id('wake')} value={P.sleep.wake} from={3 * 60} to={8 * 60} onChange={(v) => editP({ sleep: { ...P.sleep, wake: v } })} />
                </div>
              </div>
              <div className="field mt-l">
                <label htmlFor={id('meals')}>{t('meals')}</label>
                <textarea id={id('meals')} className="input" rows={3} value={pick(P.meals)} onChange={(e) => editP({ meals: e.target.value })} />
              </div>
              <div className="field mt-l">
                <label htmlFor={id('diet')}>{t('diet')}</label>
                <input id={id('diet')} className="input" value={pick(P.diet)} onChange={(e) => editP({ diet: e.target.value })} />
              </div>
            </>
          )}

          {key === 'stepHealth' && (
            <>
              <div className="field">
                <label htmlFor={id('conditions')}>{t('conditions')}</label>
                <textarea id={id('conditions')} className="input" rows={2} value={pick(P.conditions)} onChange={(e) => editP({ conditions: e.target.value })} />
              </div>
              <div className="field mt-l">
                <label htmlFor={id('watch')}>{t('watchFor')}</label>
                <textarea id={id('watch')} className="input" rows={2} value={pick(P.watch)} onChange={(e) => editP({ watch: e.target.value })} />
              </div>
              <fieldset className="checks mt-l">
                <legend>{t('otherConcerns')}</legend>
                {Object.entries(CONCERN_TAGS).map(([k, label]) => (
                  <label key={k} className="check">
                    <input type="checkbox" checked={P.tags.includes(k)} onChange={(e) => editP({ tags: e.target.checked ? [...P.tags, k] : P.tags.filter((x) => x !== k) })} />
                    {pick(label)}
                  </label>
                ))}
              </fieldset>
              <div className="field mt-l">
                <label htmlFor={id('note')}>{t('otherNote')}</label>
                <textarea id={id('note')} className="input" rows={2} value={pick(P.note)} onChange={(e) => editP({ note: e.target.value })} />
              </div>
            </>
          )}

          {key === 'stepCall' && (
            <>
              <div className="fields">
                <div className="field">
                  <label htmlFor="setup-time">{t('callTime')}</label>
                  <TimeSelect id="setup-time" value={draft.time} from={7 * 60} to={12 * 60} step={15} onChange={(v) => edit({ time: v })} />
                </div>
              </div>
              <div className="mt-l">
                <VoicePicker idPrefix="setup" value={draft} onChange={(v) => edit(v)} />
              </div>
            </>
          )}

          {key === 'stepMessages' && (
            <>
              {P.messages.length === 0 && <p className="empty">{t('noMessages')}</p>}
              <ul className="msgs">
                {[...P.messages].reverse().map((m, i) => (
                  <li key={m.id} className="msg">
                    <button className="btn icon" aria-pressed={playing === m.id} aria-label={`${t(playing === m.id ? 'stopMsg' : 'playMsg')}: ${pick(m.text)}`} onClick={() => setPlaying(playing === m.id ? null : m.id)}>
                      {playing === m.id ? <Icon.pause /> : <Icon.play />}
                    </button>
                    <div>
                      <p>{pick(m.text)}</p>
                      <small className="num">{fromName(m)} · {short(m.date)} · {dur(m.length)}{i === 0 ? ` · ${t('nextPlays')}` : ''}</small>
                    </div>
                    <button className="btn" onClick={() => editP({ messages: P.messages.filter((x) => x.id !== m.id) })} aria-label={`${t('deleteMsg')}: ${pick(m.text)}`}>{t('deleteMsg')}</button>
                  </li>
                ))}
              </ul>
              <div className="rec mt">
                {recording
                  ? <button className="btn danger" onClick={stopRec}><Icon.stop />{t('stopRec')}</button>
                  : <button className="btn" onClick={() => setRec(0)}><Icon.mic />{t('record')}</button>}
                <span role="status" className="num">{recording ? t('recording', { s: dur(rec) }) : ''}</span>
              </div>
              <p className="note">{t('mockNote')}</p>
            </>
          )}

          <div className="set-foot wizard-foot thumb-foot">
            <span role="status">{status === 'saved' ? t('savedSetup') : status === 'dirty' ? t('unsaved') : ''}</span>
            <div className="actions">
              <button className="btn" onClick={() => setStep(step - 1)} disabled={step === 0}><Icon.back />{t('back')}</button>
              <button className="btn" onClick={() => setStep(step + 1)} disabled={step === STEPS.length - 1}>{t('nextStep')}<Icon.chevron /></button>
              <button className="btn primary" onClick={save}>{t(onDone ? 'saveContinue' : 'save')}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
