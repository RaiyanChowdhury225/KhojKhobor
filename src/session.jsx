// The mock account: who is signed in and which family they look after. Nothing leaves the browser.
import { createContext, useContext } from 'react'
import { parents as sampleParents, parentIds, family as sampleFamily, carePlan } from './data.js'

// ---------- storage, wrapped so a private window or full disk never breaks the app ----------
export const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
export const save = (key, value) => {
  try { if (value == null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage may be unavailable */ }
}
export const todayIso = () => new Date().toISOString().slice(0, 10)

// ---------- phone numbers: children are often abroad ----------
export const COUNTRIES = [
  { code: 'BD', dial: '880', name: { en: 'Bangladesh', bn: 'বাংলাদেশ' }, re: /^1[3-9]\d{8}$/, example: '1712 345678' },
  { code: 'SA', dial: '966', name: { en: 'Saudi Arabia', bn: 'সৌদি আরব' }, re: /^5\d{8}$/, example: '50 123 4567' },
  { code: 'AE', dial: '971', name: { en: 'UAE', bn: 'সংযুক্ত আরব আমিরাত' }, re: /^5\d{8}$/, example: '50 123 4567' },
  { code: 'QA', dial: '974', name: { en: 'Qatar', bn: 'কাতার' }, re: /^[3567]\d{7}$/, example: '3312 3456' },
  { code: 'MY', dial: '60', name: { en: 'Malaysia', bn: 'মালয়েশিয়া' }, re: /^1\d{8,9}$/, example: '12 345 6789' },
  { code: 'GB', dial: '44', name: { en: 'United Kingdom', bn: 'যুক্তরাজ্য' }, re: /^7\d{9}$/, example: '7700 900123' },
]
const BN_DIGITS = '০১২৩৪৫৬৭৮৯'
// digits only, Bangla digits read as Latin, and the trunk 0 dropped (01712… is 1712…)
export const digits = (s) => String(s || '').replace(/[০-৯]/g, (d) => BN_DIGITS.indexOf(d)).replace(/\D/g, '').replace(/^0+/, '')
export const country = (cc) => COUNTRIES.find((c) => c.code === cc) || COUNTRIES[0]
export const phoneValid = (cc, s) => country(cc).re.test(digits(s))
export const fullPhone = (cc, s) => `+${country(cc).dial} ${digits(s)}`
export const emailValid = (s) => !s || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim())

console.assert(phoneValid('BD', '01712-345678') && phoneValid('BD', '১৭১২৩৪৫৬৭৮') && !phoneValid('BD', '1712'), 'Bangladesh numbers')
console.assert(phoneValid('GB', '07700 900123') && phoneValid('SA', '501234567') && !phoneValid('QA', '1234567'), 'numbers abroad')
console.assert(emailValid('') && emailValid('a@b.co') && !emailValid('a@b'), 'email is optional but checked')

// ---------- parents a new family can add ----------
export const CALL_NAMES = {
  amma: { en: 'Amma', bn: 'আম্মা', g: 'f' },
  abba: { en: 'Abba', bn: 'আব্বা', g: 'm' },
  nanu: { en: 'Nanu', bn: 'নানু', g: 'f' },
  dadu: { en: 'Dadu', bn: 'দাদু', g: 'm' },
}
export const PHONE_TYPES = { button: { en: 'button phone', bn: 'বাটন ফোন' }, smart: { en: 'smartphone', bn: 'স্মার্টফোন' } }
export const RELATIONS = { sibling: { en: 'Brother or sister', bn: 'ভাই বা বোন' }, neighbour: { en: 'Neighbour', bn: 'প্রতিবেশী' }, relative: { en: 'Relative', bn: 'আত্মীয়' } }
export const CHANNELS = { whatsapp: { en: 'WhatsApp', bn: 'হোয়াটসঅ্যাপ' }, sms: { en: 'SMS', bn: 'এসএমএস' }, call: { en: 'Phone call', bn: 'ফোন কল' } }
const PRONOUN = { f: { en: 'her', bn: 'তাঁর' }, m: { en: 'his', bn: 'তাঁর' } }

export const blankParent = (id, callKey) => ({ id, callKey, callCustom: '', gender: CALL_NAMES[callKey]?.g || 'f', name: '', age: '', village: '', cc: 'BD', phone: '', phoneType: 'button' })
export const parentValid = (p) => Boolean(p.name.trim() && (p.callKey !== 'custom' || p.callCustom.trim()) && Number(p.age) >= 40 && Number(p.age) <= 110 && p.village.trim() && phoneValid(p.cc, p.phone))

// a new family's care plan: the sample's settings, with nothing known yet about the parents
export const newPlan = (ids) => ({
  ...carePlan,
  order: ids,
  parents: Object.fromEntries(ids.map((id) => [id, { meds: [], routine: '', sleep: { bed: 22 * 60, wake: 5 * 60 }, meals: '', diet: '', conditions: '', watch: '', tags: [], note: '', messages: [] }])),
})

// ---------- one shape for the sample family and a new one, so every screen reads the same thing ----------
export function familyFrom(session) {
  const own = session?.mode === 'account' && session.family
  const user = session?.user
  if (!own) {
    return {
      sample: true,
      ids: parentIds,
      who: (pid) => ({ ...sampleParents[pid], gender: pid === 'amma' ? 'f' : 'm' }),
      name: sampleFamily.name,
      village: sampleFamily.village,
      contacts: sampleFamily.contacts,
      viewer: user
        ? { name: user.name.split(' ')[0], full: user.name, sub: user.role === 'invited' ? 'roleInvited' : 'roleMain' }
        : { name: sampleFamily.viewer.name, full: sampleFamily.viewer.full, sub: { en: `Son · ${sampleFamily.viewer.place.en}`, bn: `ছেলে · ${sampleFamily.viewer.place.bn}` } },
    }
  }
  const byId = Object.fromEntries(own.parents.map((p) => [p.id, p]))
  const surname = user.name.trim().split(/\s+/).slice(-1)[0]
  return {
    sample: false,
    ids: own.parents.map((p) => p.id),
    who: (pid) => {
      const p = byId[pid]
      const look = p.gender === 'f' ? sampleParents.amma : sampleParents.abba
      const call = p.callKey === 'custom' ? p.callCustom : { en: CALL_NAMES[p.callKey].en, bn: CALL_NAMES[p.callKey].bn }
      return { id: pid, call, name: p.name, age: Number(p.age), phone: PHONE_TYPES[p.phoneType], phoneType: p.phoneType, pronoun: PRONOUN[p.gender], tint: look.tint, tintInk: look.tintInk, gender: p.gender, village: p.village, number: fullPhone(p.cc, p.phone) }
    },
    name: { en: `${surname} family`, bn: `${surname} পরিবার` },
    village: own.parents[0].village,
    contacts: own.contacts,
    viewer: { name: user.name.trim().split(/\s+/)[0], full: user.name, sub: 'roleMain' },
  }
}

export const FamilyContext = createContext(familyFrom(null))
export const useFamily = () => useContext(FamilyContext)
