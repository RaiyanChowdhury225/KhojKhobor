import { createContext, useContext } from 'react'
import { dateOf } from './data.js'

export const strings = {
  today: { en: 'Today', bn: 'আজ' },
  calls: { en: 'Calls', bn: 'কল' },
  alerts: { en: 'Alerts', bn: 'সতর্কতা' },
  carePlan: { en: 'Care plan', bn: 'যত্নের পরিকল্পনা' },
  family: { en: 'Family', bn: 'পরিবার' },
  menu: { en: 'Menu', bn: 'মেনু' },
  close: { en: 'Close', bn: 'বন্ধ' },
  language: { en: 'Language', bn: 'ভাষা' },
  greetingEvening: { en: 'Good evening', bn: 'শুভ সন্ধ্যা' },
  needsCall: { en: 'needs a call', bn: 'কে একটা ফোন দিন' },
  callNow: { en: 'Call', bn: 'ফোন দিন' },
  callsAnswered: { en: 'Calls answered', bn: 'ধরা কল' },
  last30: { en: 'Last 30 days', bn: 'গত ৩০ দিন' },
  dosesTaken: { en: 'Doses taken', bn: 'ওষুধ খাওয়া' },
  last7: { en: 'Last 7 days', bn: 'গত ৭ দিন' },
  needsYou: { en: 'Needs you', bn: 'আপনার দেখার মতো' },
  openAlert: { en: 'open alert', bn: 'খোলা সতর্কতা' },
  nextCheckIn: { en: 'Next check-in', bn: 'পরের কল' },
  tomorrow: { en: 'Tomorrow', bn: 'আগামীকাল' },
  first: { en: 'first', bn: 'আগে' },
  of: { en: 'of', bn: '/' },
  inWords: { en: 'In {p} words', bn: '{p} কথায়' },
  medicines: { en: 'Medicines', bn: 'ওষুধ' },
  ate: { en: 'Breakfast', bn: 'নাস্তা' },
  slept: { en: 'Slept', bn: 'ঘুম' },
  pain: { en: 'Pain', bn: 'ব্যথা' },
  mood: { en: 'Mood', bn: 'মেজাজ' },
  answerTime: { en: 'Answer time', bn: 'উত্তরের সময়' },
  usual: { en: 'usual', bn: 'সাধারণত' },
  hours: { en: 'h', bn: 'ঘণ্টা' },
  sec: { en: 's', bn: 'সে.' },
  taken: { en: 'taken', bn: 'খেয়েছেন' },
  missed: { en: 'Missed', bn: 'খাননি' },
  fine: { en: 'Fine', bn: 'ভালো আছেন' },
  attention: { en: 'Needs attention', bn: 'খেয়াল রাখুন' },
  noanswer: { en: 'No answer', bn: 'সাড়া নেই' },
  openCall: { en: 'Open today’s call', bn: 'আজকের কল দেখুন' },
  month: { en: 'November', bn: 'নভেম্বর' },
  stripFine: { en: 'All well', bn: 'সব ঠিক' },
  stripMissed: { en: 'Missed a dose', bn: 'ওষুধ বাদ' },
  stripConcern: { en: 'Said something worrying', bn: 'চিন্তার কথা' },
  stripNoAnswer: { en: 'No answer', bn: 'সাড়া নেই' },
  chartTitle: { en: 'How quickly Abba answers', bn: 'আব্বা কত দ্রুত উত্তর দেন' },
  chartSub: { en: 'Seconds before he answers each question, per call', bn: 'প্রতিটি প্রশ্নের উত্তর দিতে কত সেকেন্ড লাগে, প্রতি কলে' },
  hisNormal: { en: 'His normal, up to {v} s', bn: 'তাঁর স্বাভাবিক, {v} সে. পর্যন্ত' },
  ranOut: { en: 'Night tablet ran out', bn: 'রাতের ওষুধ শেষ' },
  dizzy: { en: 'Felt dizzy', bn: 'মাথা ঘোরা' },
  recentAlerts: { en: 'Alerts this month', bn: 'এ মাসের সতর্কতা' },
  viewAll: { en: 'View all', bn: 'সব দেখুন' },
  handled: { en: 'Handled', bn: 'সমাধান হয়েছে' },
  open: { en: 'Open', bn: 'খোলা' },
  callsSub: { en: '{n} calls in November, {a} answered', bn: 'নভেম্বরে {n}টি কল, {a}টি ধরেছেন' },
  all: { en: 'Both', bn: 'দুজনই' },
  date: { en: 'Date', bn: 'তারিখ' },
  who: { en: 'Who', bn: 'কে' },
  time: { en: 'Time', bn: 'সময়' },
  length: { en: 'Length', bn: 'দৈর্ঘ্য' },
  status: { en: 'How they were', bn: 'অবস্থা' },
  showMore: { en: 'Show more', bn: 'আরও দেখুন' },
  showing: { en: 'Showing {a} of {b}', bn: '{b}টির মধ্যে {a}টি' },
  play: { en: 'Play call', bn: 'কল শুনুন' },
  pause: { en: 'Pause', bn: 'থামান' },
  replay: { en: 'Play again', bn: 'আবার শুনুন' },
  transcript: { en: 'Transcript', bn: 'কথোপকথন' },
  translation: { en: 'English translation under each line', bn: 'প্রতিটি লাইনের নিচে ইংরেজি অনুবাদ' },
  whatWeHeard: { en: 'What KhojKhobor heard', bn: 'খোঁজখবর যা শুনেছে' },
  comparedNormal: { en: 'Compared with {p} normal', bn: '{p} স্বাভাবিকের তুলনায়' },
  kk: { en: 'KhojKhobor', bn: 'খোঁজখবর' },
  answeredFirst: { en: 'answered first ring', bn: 'প্রথম রিংয়েই ধরেছেন' },
  tries: { en: '{n} tries, no answer', bn: '{n} বার চেষ্টা, সাড়া নেই' },
  previous: { en: 'Previous call', bn: 'আগের কল' },
  next: { en: 'Next call', bn: 'পরের কল' },
  backToCalls: { en: 'Calls', bn: 'কল' },
  noTranscript: { en: 'No conversation: the call was not answered. The alert went to the family at 9:52.', bn: 'কোনো কথা হয়নি: কল ধরা হয়নি। সকাল ৯:৫২-এ পরিবারকে জানানো হয়েছে।' },
  alertsSub: { en: '{o} needs you · {h} handled this month', bn: '{o}টি আপনার দেখার মতো · এ মাসে {h}টি সমাধান' },
  markHandled: { en: 'Mark as handled', bn: 'সমাধান হয়েছে' },
  askRafiq: { en: 'Ask Rafiq Chacha', bn: 'রফিক চাচাকে বলুন' },
  seeCall: { en: 'See the call', bn: 'কলটি দেখুন' },
  handledNote: { en: 'Marked as handled by you just now', bn: 'আপনি এইমাত্র সমাধান হিসেবে চিহ্নিত করেছেন' },
  undo: { en: 'Undo', bn: 'ফিরিয়ে নিন' },
  noOpen: { en: 'Nothing needs you right now. The next check-in is tomorrow at 9:30.', bn: 'এই মুহূর্তে দেখার মতো কিছু নেই। পরের কল আগামীকাল সকাল ৯:৩০-এ।' },
  needsYouNow: { en: 'Needs you', bn: 'আপনার দেখার মতো' },
  handledThisMonth: { en: 'Handled this month', bn: 'এ মাসে সমাধান' },
  saved: { en: 'Saved', bn: 'সংরক্ষিত' },
  save: { en: 'Save', bn: 'সংরক্ষণ' },
}

export const LangContext = createContext({ lang: 'en' })

export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  const pick = (o) => (o == null ? '' : typeof o === 'string' ? o : o[lang] ?? o.en)
  const t = (key, vars = {}) => {
    let s = pick(strings[key]) || key
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v)
    return s
  }
  const locale = lang === 'bn' ? 'bn-BD' : 'en-GB'
  const n = (v, d = 0) => new Intl.NumberFormat(locale, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v)
  const day = (iso, opts = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...opts }).format(dateOf(iso))
  const short = (iso) => day(iso, { day: 'numeric', month: 'short' })
  const clock = (m) => `${n(Math.floor(m / 60))}:${n(m % 60).padStart(2, lang === 'bn' ? '০' : '0')}`
  const dur = (s) => (lang === 'bn' ? `${n(Math.floor(s / 60))} মি. ${n(s % 60)} সে.` : `${Math.floor(s / 60)} m ${s % 60} s`)
  return { lang, setLang, t, pick, n, day, short, clock, dur, locale }
}
