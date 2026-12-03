// KhojKhobor sample data. Everything on screen is computed from these rows.
// It is invented for the prototype: the family, the calls and the medicines are not real people.

export const TODAY = '2026-11-30' // Monday
const START = Date.UTC(2026, 10, 1) // 1 Nov 2026
export const DAYS = 30
const DAY_MS = 86400000

export const isoOf = (i) => new Date(START + i * DAY_MS).toISOString().slice(0, 10)
export const dateOf = (iso) => new Date(iso + 'T00:00:00Z')

// a small deterministic random, so the numbers are the same on every load
let seed = 20261130
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648)
const between = (a, b) => a + rand() * (b - a)
const round1 = (v) => Math.round(v * 10) / 10

export const family = {
  name: { en: 'Hossain family', bn: 'হোসেন পরিবার' },
  village: { en: 'Daudkandi, Cumilla', bn: 'দাউদকান্দি, কুমিল্লা' },
  viewer: { name: { en: 'Tanvir', bn: 'তানভীর' }, full: { en: 'Tanvir Hossain', bn: 'তানভীর হোসেন' }, place: { en: 'Riyadh', bn: 'রিয়াদ' } },
  contacts: [
    { id: 'tanvir', name: { en: 'Tanvir Hossain', bn: 'তানভীর হোসেন' }, rel: { en: 'Son · Riyadh', bn: 'ছেলে · রিয়াদ' }, how: { en: 'WhatsApp · daily summary and alerts', bn: 'হোয়াটসঅ্যাপ · প্রতিদিনের খবর ও সতর্কতা' } },
    { id: 'nusrat', name: { en: 'Nusrat Jahan', bn: 'নুসরাত জাহান' }, rel: { en: 'Daughter · Mirpur, Dhaka', bn: 'মেয়ে · মিরপুর, ঢাকা' }, how: { en: 'SMS · alerts only', bn: 'এসএমএস · শুধু সতর্কতা' } },
    { id: 'rafiq', name: { en: 'Rafiq Chacha', bn: 'রফিক চাচা' }, rel: { en: 'Neighbour · two houses away', bn: 'প্রতিবেশী · দুই বাড়ি পরে' }, how: { en: 'Phone call · only if nobody answers in 15 minutes', bn: 'ফোন কল · ১৫ মিনিটে কেউ সাড়া না দিলে' } },
  ],
}

export const parents = {
  amma: {
    id: 'amma',
    call: { en: 'Amma', bn: 'আম্মা' },
    name: { en: 'Rahima Begum', bn: 'রহিমা বেগম' },
    age: 66,
    phone: { en: 'Nokia button phone', bn: 'নকিয়া বাটন ফোন' },
    initial: { en: 'A', bn: 'আ' },
    tint: '#d2c4b4', tintInk: '#3f3326', // identity only: the palette's taupe (ink 7.2:1)
    pronoun: { en: 'her', bn: 'তাঁর' },
    subject: { en: 'She', bn: 'তিনি' },
    painSite: { en: 'Knee', bn: 'হাঁটু' },
  },
  abba: {
    id: 'abba',
    call: { en: 'Abba', bn: 'আব্বা' },
    name: { en: 'Abdul Karim', bn: 'আব্দুল করিম' },
    age: 71,
    phone: { en: 'Symphony button phone', bn: 'সিম্ফনি বাটন ফোন' },
    initial: { en: 'A', bn: 'আ' },
    tint: '#aacddc', tintInk: '#1f2e3b', // identity only: the palette's light blue (ink 8.3:1)
    pronoun: { en: 'his', bn: 'তাঁর' },
    subject: { en: 'He', bn: 'তিনি' },
    painSite: { en: 'Back', bn: 'কোমর' },
  },
}
export const parentIds = ['amma', 'abba']

// when a dose is due; setup offers exactly these
export const WHEN = {
  morning: { en: 'Morning', bn: 'সকালে' },
  afterBreakfast: { en: 'After breakfast', bn: 'নাস্তার পরে' },
  afterLunch: { en: 'After lunch', bn: 'দুপুরের খাবারের পরে' },
  afterDinner: { en: 'After dinner', bn: 'রাতের খাবারের পরে' },
  night: { en: 'Night', bn: 'রাতে' },
}
export const isNightDose = (m) => m.when === 'night' || m.when === 'afterDinner'
// name is always drug + dose, so the two can never disagree
export const med = (id, drug, dose, forWhat, when) => ({ id, drug, dose, name: dose ? `${drug} ${dose}` : drug, for: forWhat, when })

const DIABETES = { en: 'Diabetes', bn: 'ডায়াবেটিস' }
const PRESSURE = { en: 'Blood pressure', bn: 'প্রেশার' }
export const medicines = {
  amma: [
    med('metformin-am', 'Metformin', '500 mg', DIABETES, 'afterBreakfast'),
    med('calcium', 'Calcium + D3', '', { en: 'Bones', bn: 'হাড়' }, 'afterLunch'),
    med('metformin-pm', 'Metformin', '500 mg', DIABETES, 'afterDinner'),
  ],
  abba: [
    med('losartan', 'Losartan', '50 mg', PRESSURE, 'morning'),
    med('amlodipine', 'Amlodipine', '5 mg', PRESSURE, 'night'),
  ],
}

export const schedule = { time: 9 * 60 + 30, retries: 2, retryGap: 10, order: ['amma', 'abba'] }

const MOODS = {
  cheerful: { en: 'Cheerful', bn: 'হাসিখুশি' },
  calm: { en: 'Calm', bn: 'শান্ত' },
  tired: { en: 'Tired', bn: 'ক্লান্ত' },
  low: { en: 'Low', bn: 'মন খারাপ' },
}
export { MOODS }

const MEALS = {
  amma: [{ en: 'Roti and egg', bn: 'রুটি আর ডিম' }, { en: 'Rice and lentils', bn: 'ভাত আর ডাল' }, { en: 'Muri and tea', bn: 'মুড়ি আর চা' }, { en: 'Roti and vegetables', bn: 'রুটি আর সবজি' }],
  abba: [{ en: 'Roti and dal', bn: 'রুটি আর ডাল' }, { en: 'Rice and fish curry', bn: 'ভাত আর মাছ' }, { en: 'Paratha and tea', bn: 'পরোটা আর চা' }, { en: 'Khichuri', bn: 'খিচুড়ি' }],
}

// the events that make this month's story; everything else is an ordinary day
const NO_ANSWER = { amma: ['2026-11-17'] }
const MISSED = { amma: { '2026-11-12': ['calcium'] }, abba: { '2026-11-28': ['amlodipine'], '2026-11-29': ['amlodipine'], '2026-11-30': ['amlodipine'] } }
const CONCERN = {
  abba: { '2026-11-09': { en: 'Felt dizzy when he stood up', bn: 'উঠে দাঁড়ালে মাথা ঘুরেছে' }, '2026-11-30': { en: 'Head feels heavy', bn: 'মাথা ভার ভার লাগে' } },
}
const SLEEP = { abba: { '2026-11-29': 5, '2026-11-30': 4.5 } }
const PAIN = { amma: { '2026-11-30': 5 } }
const MOOD = { amma: { '2026-11-30': 'cheerful' }, abba: { '2026-11-28': 'tired', '2026-11-29': 'tired', '2026-11-30': 'tired', '2026-11-09': 'low' } }
const MEAL = { amma: { '2026-11-30': { en: 'Roti and egg', bn: 'রুটি আর ডিম' } }, abba: { '2026-11-30': { en: 'Roti and dal', bn: 'রুটি আর ডাল' } } }
const LENGTH = { amma: { '2026-11-30': 228 }, abba: { '2026-11-29': 96, '2026-11-30': 192 } } // 29 Nov: a short, tired call
const TIME = { amma: { '2026-11-30': 9 * 60 + 32 }, abba: { '2026-11-30': 9 * 60 + 41 } }

function makeCall(pid, i) {
  const date = isoOf(i)
  const id = `${pid}-${date}`
  const base = pid === 'amma' ? schedule.time : schedule.time + 8
  if ((NO_ANSWER[pid] || []).includes(date)) {
    return { id, pid, date, answered: false, tries: 1 + schedule.retries, time: base, length: 0, doses: null, pain: null, mood: null, sleep: null, meal: null, concern: null }
  }
  const missed = MISSED[pid]?.[date] || []
  const doses = medicines[pid].map((m) => ({ med: m.id, taken: !missed.includes(m.id) }))
  const time = TIME[pid]?.[date] ?? base + Math.round(between(0, 4))
  const length = LENGTH[pid]?.[date] ?? Math.round(between(150, 230))
  const pain = PAIN[pid]?.[date] ?? (pid === 'amma' ? Math.round(between(2, 3.4)) : Math.round(between(0, 1.4)))
  const sleep = SLEEP[pid]?.[date] ?? Math.round(between(6, 7.5) * 2) / 2
  rand() // this draw once set an answer delay; kept so every other sample value stays as it was
  const mood = MOOD[pid]?.[date] ?? (pid === 'amma' ? (rand() < 0.75 ? 'cheerful' : 'calm') : rand() < 0.6 ? 'calm' : 'cheerful')
  const pickMeal = MEALS[pid][Math.floor(rand() * MEALS[pid].length)]
  const meal = MEAL[pid]?.[date] ?? pickMeal
  return { id, pid, date, answered: true, tries: 1, time, length, doses, pain, mood, sleep, meal, concern: CONCERN[pid]?.[date] || null }
}

export const calls = []
for (let i = 0; i < DAYS; i++) for (const pid of parentIds) calls.push(makeCall(pid, i))

export const dosesTaken = (c) => (c.doses ? c.doses.filter((d) => d.taken).length : 0)
export const dosesDue = (c) => (c.doses ? c.doses.length : 0)
const mean = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0)

export const missedMeds = (c) => (c.doses ? medicines[c.pid].filter((m) => !c.doses.find((d) => d.med === m.id).taken) : [])
export const callsFor = (pid) => calls.filter((c) => c.pid === pid)
export const todayCall = (pid) => calls.find((c) => c.pid === pid && c.date === TODAY)

// counts for the home screen, from the rows
const lastN = (n) => calls.filter((c) => c.date > isoOf(DAYS - 1 - n))
export const summary = {
  answered: calls.filter((c) => c.answered).length,
  total: calls.length,
  dosesTaken7: lastN(7).reduce((s, c) => s + dosesTaken(c), 0),
  dosesDue7: lastN(7).reduce((s, c) => s + dosesDue(c), 0),
  missed7: lastN(7).reduce((s, c) => s + dosesDue(c) - dosesTaken(c), 0),
}

// how many days in a row the night tablet has been missed, up to today
export const missedStreak = (pid, medId) => {
  let n = 0
  for (const c of callsFor(pid).slice().reverse()) {
    const d = c.doses?.find((x) => x.med === medId)
    if (d && !d.taken) n++
    else break
  }
  return n
}

export const alerts = [
  {
    id: 'al-3', pid: 'abba', date: '2026-11-30', time: 9 * 60 + 45, open: true, callId: 'abba-2026-11-30',
    title: { en: 'No night pressure tablet for 3 days', bn: '৩ দিন রাতের প্রেশারের ওষুধ খাননি' },
    detail: {
      en: 'Abba has not taken his Amlodipine 5 mg since Friday night. He says the strip ran out and he has not been to the bazar. He also says he slept badly and his head feels heavy.',
      bn: 'শুক্রবার রাত থেকে আব্বা অ্যামলোডিপিন ৫ মি.গ্রা. খাননি। তিনি বলছেন ওষুধের পাতা শেষ, বাজারে যাওয়া হয়নি। আরও বলছেন ঘুম ভালো হয়নি, মাথা ভার ভার লাগে।',
    },
    short: { en: 'The strip ran out. He says his head feels heavy.', bn: 'ওষুধের পাতা শেষ। বলছেন মাথা ভার ভার লাগে।' },
    sent: { en: 'Sent to Tanvir (WhatsApp) and Nusrat (SMS) at 9:45', bn: 'সকাল ৯:৪৫-এ তানভীর (হোয়াটসঅ্যাপ) ও নুসরাতকে (এসএমএস) পাঠানো হয়েছে' },
  },
  {
    id: 'al-2', pid: 'amma', date: '2026-11-17', time: 9 * 60 + 52, open: false, callId: 'amma-2026-11-17',
    title: { en: 'No answer after 3 tries', bn: '৩ বার চেষ্টা করেও সাড়া নেই' },
    detail: { en: 'Amma did not pick up at 9:30, 9:40 or 9:50.', bn: 'আম্মা ৯:৩০, ৯:৪০ ও ৯:৫০-এ ফোন ধরেননি।' },
    handled: { en: 'Nusrat reached her at 11:10. She was at Rafiq Chacha’s house and had left her phone at home.', bn: 'নুসরাত ১১:১০-এ কথা বলেছে। তিনি রফিক চাচার বাড়িতে ছিলেন, ফোন বাসায় রেখে গিয়েছিলেন।' },
    by: { en: 'Handled by Nusrat', bn: 'নুসরাত দেখেছে' },
  },
  {
    id: 'al-1', pid: 'abba', date: '2026-11-09', time: 9 * 60 + 44, open: false, callId: 'abba-2026-11-09',
    title: { en: 'Said he felt dizzy', bn: 'মাথা ঘোরার কথা বলেছেন' },
    detail: { en: 'Abba said he felt dizzy when he stood up after Fajr.', bn: 'আব্বা বলেছেন ফজরের পর উঠে দাঁড়ালে মাথা ঘুরেছে।' },
    handled: { en: 'Tanvir called him at 10:05. He felt better after lunch; Nusrat booked a blood pressure check at Daudkandi Upazila Health Complex for 12 Nov.', bn: 'তানভীর ১০:০৫-এ ফোন করেছে। দুপুরের পর তিনি ভালো বোধ করেছেন; নুসরাত ১২ নভেম্বর দাউদকান্দি উপজেলা স্বাস্থ্য কমপ্লেক্সে প্রেশার মাপার ব্যবস্থা করেছে।' },
    by: { en: 'Handled by Tanvir', bn: 'তানভীর দেখেছে' },
  },
]

// Hand-written transcripts for the calls that matter; other days use a short template (see transcriptFor)
const T = (who, bn, en) => ({ who, bn, en })
const transcripts = {
  'abba-2026-11-30': [
    T('kk', 'আসসালামু আলাইকুম আব্বা, আমি খোঁজখবর থেকে বলছি। তানভীর আর নুসরাতের হয়ে আপনার খোঁজ নিতে ফোন করলাম। কেমন আছেন?', 'Assalamu alaikum, Abba. This is KhojKhobor, calling for Tanvir and Nusrat. How are you?'),
    T('p', 'ওয়ালাইকুম আসসালাম। আছি… ভালোই আছি।', 'Walaikum assalam. I’m… fine, I suppose.'),
    T('kk', 'সকালে নাস্তা করেছেন?', 'Did you have breakfast?'),
    T('p', 'হ্যাঁ, রুটি আর ডাল খেয়েছি।', 'Yes, roti and dal.'),
    T('kk', 'সকালের প্রেশারের ওষুধ, লোসারটান, খেয়েছেন?', 'Did you take your morning pressure tablet, the Losartan?'),
    T('p', 'হ্যাঁ, খেয়েছি।', 'Yes, I took it.'),
    T('kk', 'আর গতকাল রাতের অ্যামলোডিপিনটা?', 'And last night’s Amlodipine?'),
    T('p', 'রাতেরটা? মনে হয় খাইনি। পাতা শেষ হয়ে গেছে।', 'The night one? I don’t think I did. The strip ran out.'),
    T('kk', 'ওষুধ শেষ হয়ে গেছে? কবে থেকে?', 'It ran out? Since when?'),
    T('p', 'দুই-তিন দিন হবে। বাজারে যাওয়া হয়নি।', 'Two or three days. I haven’t been to the bazar.'),
    T('kk', 'রাতে ঘুম কেমন হয়েছে?', 'How did you sleep last night?'),
    T('p', 'ঘুম ভালো হয়নি। মাথাটা একটু ভার ভার লাগে।', 'Not well. My head feels a bit heavy.'),
    T('kk', 'বুঝতে পারছি। আমি তানভীর আর নুসরাতকে জানিয়ে দিচ্ছি, যাতে ওষুধ আনানোর ব্যবস্থা হয়। মাথা ঘুরলে বা বুকে ব্যথা হলে সাথে সাথে রফিক চাচাকে ডাকবেন, ঠিক আছে?', 'I understand. I’ll tell Tanvir and Nusrat so the medicine can be arranged. If you feel dizzy or have chest pain, call Rafiq Chacha right away, all right?'),
    T('p', 'ঠিক আছে মা।', 'All right, ma.'),
    T('kk', 'আল্লাহ হাফেজ আব্বা। কাল সকালে আবার ফোন দেব।', 'Allah hafez, Abba. I’ll call again tomorrow morning.'),
  ],
  'amma-2026-11-30': [
    T('kk', 'আসসালামু আলাইকুম আম্মা, খোঁজখবর থেকে বলছি। আজ কেমন আছেন?', 'Assalamu alaikum, Amma. This is KhojKhobor. How are you today?'),
    T('p', 'ওয়ালাইকুম আসসালাম। আলহামদুলিল্লাহ, ভালো আছি মা।', 'Walaikum assalam. Alhamdulillah, I’m well, ma.'),
    T('kk', 'নাস্তার পর মেটফরমিন খেয়েছেন?', 'Did you take your Metformin after breakfast?'),
    T('p', 'হ্যাঁ, খেয়েছি। কাল রাতেরটাও খেয়েছি।', 'Yes. Last night’s too.'),
    T('kk', 'কাল দুপুরের ক্যালসিয়ামটা?', 'And yesterday’s calcium after lunch?'),
    T('p', 'হ্যাঁ, ভাতের পরে খেয়েছি।', 'Yes, after rice.'),
    T('kk', 'শরীরে কোথাও ব্যথা আছে?', 'Any pain anywhere?'),
    T('p', 'হাঁটুর ব্যথাটা আজ একটু বেশি, তবে চলাফেরা করতে পারছি।', 'My knee hurts a bit more today, but I can move around.'),
    T('kk', 'এক থেকে দশের মধ্যে ব্যথা কত হবে?', 'From one to ten, how much does it hurt?'),
    T('p', 'পাঁচ ধরো।', 'Say five.'),
    T('kk', 'রাতে ঘুম কেমন হয়েছে?', 'How did you sleep?'),
    T('p', 'ভালোই। ফজরের আগে একবার উঠেছিলাম।', 'Fine. I woke once before Fajr.'),
    T('kk', 'তানভীর জানতে চেয়েছে আজ কী রান্না করছেন।', 'Tanvir asked what you’re cooking today.'),
    T('p', 'ওকে বলো, ইলিশ পেলে ওর জন্য রেখে দেব।', 'Tell him if I find hilsa, I’ll keep some for him.'),
    T('kk', 'বলে দেব। আল্লাহ হাফেজ আম্মা, কাল আবার ফোন দেব।', 'I’ll tell him. Allah hafez, Amma. I’ll call again tomorrow.'),
  ],
}

export const quotes = {
  'amma-2026-11-30': transcripts['amma-2026-11-30'][7],
  'abba-2026-11-30': transcripts['abba-2026-11-30'][7],
}

export function transcriptFor(c) {
  if (transcripts[c.id]) return transcripts[c.id]
  if (!c.answered) return []
  const p = parents[c.pid]
  const meds = medicines[c.pid]
  const lines = [
    T('kk', `আসসালামু আলাইকুম ${p.call.bn}, খোঁজখবর থেকে বলছি। কেমন আছেন?`, `Assalamu alaikum, ${p.call.en}. This is KhojKhobor. How are you?`),
    c.mood === 'low' ? T('p', 'ভালো না মা, একটু খারাপ লাগছে।', 'Not so good, ma. I feel a bit unwell.')
      : c.mood === 'tired' ? T('p', 'আছি, তবে একটু ক্লান্ত লাগছে।', 'I’m all right, but a little tired.')
        : T('p', 'আলহামদুলিল্লাহ, ভালো আছি।', 'Alhamdulillah, I’m well.'),
    T('kk', 'ওষুধগুলো ঠিকমতো খেয়েছেন?', 'Did you take your medicines?'),
    T('p', dosesTaken(c) === dosesDue(c) ? 'হ্যাঁ, সবগুলো খেয়েছি।' : `${meds.filter((m) => !c.doses.find((d) => d.med === m.id).taken).map((m) => m.drug).join(', ')} খাওয়া হয়নি।`, dosesTaken(c) === dosesDue(c) ? 'Yes, all of them.' : `I missed the ${meds.filter((m) => !c.doses.find((d) => d.med === m.id).taken).map((m) => m.drug).join(', ')}.`),
    T('kk', 'নাস্তায় কী খেলেন?', 'What did you have for breakfast?'),
    T('p', `${c.meal.bn}।`, `${c.meal.en}.`),
  ]
  if (c.concern) lines.push(T('p', `${c.concern.bn}।`, `${c.concern.en}.`))
  lines.push(T('kk', `আল্লাহ হাফেজ ${p.call.bn}, কাল আবার ফোন দেব।`, `Allah hafez, ${p.call.en}. I’ll call again tomorrow.`))
  return lines
}

// ---------- the health signals: doses, answering, call length, and the parent's own words ----------

// each parent's usual: the mean of their first 14 answered calls
export const baseline = {}
for (const pid of parentIds) {
  const first = calls.filter((c) => c.pid === pid && c.answered).slice(0, 14)
  baseline[pid] = { pain: Math.round(mean(first.map((c) => c.pain))), length: Math.round(mean(first.map((c) => c.length))) }
}
export const usualPain = (pid) => baseline[pid].pain
export const PAIN_HIGH = 3 // points above the parent's usual that count as high pain
export const SHORT_CALL = 0.6 // a call under 60% of the usual length counts as much shorter
export const painHigh = (c) => c.answered && c.pain >= baseline[c.pid].pain + PAIN_HIGH
export const callShort = (c) => c.answered && c.length < baseline[c.pid].length * SHORT_CALL

// words picked out of what the parent said: pain words, mood words and worrying words
// shortcut: a fixed list of Bangla phrases matched in the transcript; a real system would need a proper language model
const LEXICON = [
  { re: /ব্যথা/, kind: 'pain', label: { en: 'pain', bn: 'ব্যথা' } },
  { re: /মাথা\S* (একটু )?ভার/, kind: 'worry', label: { en: 'head feels heavy', bn: 'মাথা ভার' } },
  { re: /মাথা ঘুর/, kind: 'worry', label: { en: 'dizzy', bn: 'মাথা ঘোরা' } },
  { re: /পাতা শেষ|ওষুধ শেষ/, kind: 'worry', label: { en: 'medicine ran out', bn: 'ওষুধ শেষ' } },
  { re: /খারাপ লাগছে|ভালো না/, kind: 'mood', label: { en: 'feels unwell', bn: 'খারাপ লাগছে' } },
  { re: /ক্লান্ত/, kind: 'mood', label: { en: 'tired', bn: 'ক্লান্ত' } },
  { re: /ঘুম ভালো হয়নি/, kind: 'mood', label: { en: 'slept badly', bn: 'ঘুম ভালো হয়নি' } },
  // emergencies: these open an urgent alert at once (ড় may be typed as one letter or as ড plus a dot)
  { re: /প(ড়|ড়)ে গ/, kind: 'urgent', label: { en: 'fell', bn: 'পড়ে গেছেন' } },
  { re: /বুকে? (খুব )?ব্যথা/, kind: 'urgent', label: { en: 'chest pain', bn: 'বুকে ব্যথা' } },
  { re: /শ্বাস (নিতে )?(পারছি না|কষ্ট)|দম (বন্ধ|নিতে পারছি না)/, kind: 'urgent', label: { en: 'can’t breathe', bn: 'শ্বাস নিতে কষ্ট' } },
]
const wordsIn = (bn) => LEXICON.filter((w) => w.re.test(bn))
const isUrgent = (bn) => wordsIn(bn).some((w) => w.kind === 'urgent')
console.assert(isUrgent('কাল রাতে বাথরুমে পড়ে গিয়েছিলাম') && isUrgent('বুকে ব্যথা করছে') && isUrgent('শ্বাস নিতে পারছি না'), 'urgent words are caught')
console.assert(!isUrgent('আলহামদুলিল্লাহ, ভালো আছি') && !isUrgent('হাঁটুর ব্যথাটা আজ একটু বেশি'), 'ordinary words are not urgent')
export function wordsOf(c) {
  const out = []
  for (const line of transcriptFor(c)) {
    if (line.who !== 'p') continue
    for (const w of wordsIn(line.bn)) if (!out.some((o) => o.label === w.label)) out.push({ kind: w.kind, label: w.label, line })
  }
  return out
}
export const worryingWords = (c) => wordsOf(c).filter((w) => w.kind !== 'pain')

// why a call needs attention; an empty list means all was well
export function flagsOf(c) {
  if (!c.answered) return ['noanswer']
  const f = []
  if (dosesTaken(c) < dosesDue(c)) f.push('missed')
  if (painHigh(c)) f.push('pain')
  if (worryingWords(c).length) f.push('words')
  if (callShort(c)) f.push('short')
  return f
}
export function statusOf(c) {
  if (!c.answered) return 'noanswer'
  return flagsOf(c).length ? 'attention' : 'fine'
}
for (const c of calls) c.status = statusOf(c)
// red is kept for acting now: a missed dose or worrying words; pain or a short call alone is amber
export const urgentCall = (c) => c.status === 'attention' && flagsOf(c).some((f) => f === 'missed' || f === 'words')

// an emergency word in today's call opens an urgent alert at the top of the list
for (const pid of parentIds) {
  const c = todayCall(pid)
  const u = c && wordsOf(c).find((w) => w.kind === 'urgent')
  if (!u) continue
  const p = parents[pid]
  alerts.unshift({
    id: `urgent-${c.id}`, pid, date: c.date, time: c.time, open: true, callId: c.id, urgent: true,
    title: { en: `Urgent: call ${p.call.en} now`, bn: `জরুরি: এখনই ${p.call.bn}কে ফোন দিন` },
    short: { en: `${p.subject.en} said: “${u.line.en}”`, bn: `${p.subject.bn} বলেছেন: “${u.line.bn}”` },
    detail: { en: `${p.subject.en} said: “${u.line.en}”`, bn: `${p.subject.bn} বলেছেন: “${u.line.bn}”` },
    sent: { en: 'Sent to everyone in the family at once', bn: 'পরিবারের সবাইকে সাথে সাথে পাঠানো হয়েছে' },
  })
}
// the heading an alert shows on the home banner and the Alerts screen
export const alertHead = (a) => (a.urgent ? a.title : { en: `${parents[a.pid].call.en}: ${a.title.en}`, bn: `${parents[a.pid].call.bn}: ${a.title.bn}` })

// ---------- recordings: transcripts are always kept, recordings for the retention setting ----------
export const addDays = (iso, d) => new Date(dateOf(iso).getTime() + d * DAY_MS).toISOString().slice(0, 10)
export const daysAgo = (iso) => Math.round((dateOf(TODAY) - dateOf(iso)) / DAY_MS)
export const recordingKept = (c, retention) => c.answered && daysAgo(c.date) < retention

// ---------- what the child told us in setup ----------
export const CONCERN_TAGS = {
  alone: { en: 'Often alone at home', bn: 'প্রায়ই বাড়িতে একা' },
  lonely: { en: 'Feels lonely', bn: 'একাকী বোধ করেন' },
  forgets: { en: 'Forgets things', bn: 'ভুলে যান' },
  hearing: { en: 'Hard of hearing', bn: 'কানে কম শোনেন' },
  unsteady: { en: 'Unsteady on feet', bn: 'হাঁটতে টলমল করেন' },
}
const profiles = {
  amma: {
    routine: { en: 'Blood sugar test at Daudkandi Upazila Health Complex once a month. Takes her tablets with meals.', bn: 'মাসে একবার দাউদকান্দি উপজেলা স্বাস্থ্য কমপ্লেক্সে সুগার পরীক্ষা। খাবারের সঙ্গে ওষুধ খান।' },
    sleep: { bed: 22 * 60, wake: 5 * 60 },
    meals: { en: 'Roti in the morning, rice with lentils or fish at lunch and dinner, tea and muri in the afternoon', bn: 'সকালে রুটি, দুপুর ও রাতে ভাতের সঙ্গে ডাল বা মাছ, বিকেলে চা-মুড়ি' },
    diet: { en: 'Diabetic: no sugar in tea, a small plate of rice', bn: 'ডায়াবেটিস: চায়ে চিনি নয়, ভাত অল্প' },
    conditions: { en: 'Type 2 diabetes; arthritis in her knee', bn: 'টাইপ ২ ডায়াবেটিস; হাঁটুর বাত' },
    watch: { en: 'Knee pain much above her usual; shaky or sweating before meals (low sugar)', bn: 'হাঁটুর ব্যথা স্বাভাবিকের চেয়ে অনেক বেশি; খাবারের আগে কাঁপুনি বা ঘাম (সুগার কমে যাওয়া)' },
    tags: ['forgets'],
    note: { en: 'Leaves her phone at home when she visits Rafiq Chacha’s house.', bn: 'রফিক চাচার বাড়িতে গেলে ফোন বাসায় রেখে যান।' },
    messages: [
      { id: 'amma-m1', from: 'tanvir', date: '2026-11-27', length: 9, text: { en: 'Amma, I’m eating well here, don’t worry. I’ll call you on Friday.', bn: 'আম্মা, আমি এখানে ঠিকমতো খাচ্ছি, চিন্তা কোরো না। শুক্রবার ফোন দেব।' } },
      { id: 'amma-m2', from: 'nusrat', date: '2026-11-29', length: 7, text: { en: 'Amma, Ayaan came first in his class test!', bn: 'আম্মা, আয়ান ক্লাস টেস্টে প্রথম হয়েছে!' } },
    ],
  },
  abba: {
    routine: { en: 'Blood pressure check at the Upazila Health Complex every month. Buys his tablets at the bazar pharmacy.', bn: 'প্রতি মাসে উপজেলা স্বাস্থ্য কমপ্লেক্সে প্রেশার মাপা। বাজারের ফার্মেসি থেকে ওষুধ কেনেন।' },
    sleep: { bed: 21 * 60 + 30, wake: 4 * 60 + 30 },
    meals: { en: 'Roti and dal in the morning, rice and fish at lunch, khichuri or rice at night', bn: 'সকালে রুটি-ডাল, দুপুরে ভাত-মাছ, রাতে খিচুড়ি বা ভাত' },
    diet: { en: 'Low salt for his blood pressure; no extra salt on the plate', bn: 'প্রেশারের জন্য লবণ কম; পাতে বাড়তি লবণ নয়' },
    conditions: { en: 'High blood pressure; lower back pain', bn: 'উচ্চ রক্তচাপ; কোমরের ব্যথা' },
    watch: { en: 'Dizzy on standing, a heavy head, chest pain, tablets running out', bn: 'উঠে দাঁড়ালে মাথা ঘোরা, মাথা ভার, বুকে ব্যথা, ওষুধ ফুরিয়ে যাওয়া' },
    tags: ['unsteady'],
    note: { en: 'Says he is fine so we don’t worry. Ask him twice.', bn: 'আমরা যাতে চিন্তা না করি, তাই বলেন ভালো আছেন। দুবার জিজ্ঞেস করবেন।' },
    messages: [
      { id: 'abba-m1', from: 'tanvir', date: '2026-11-30', length: 8, text: { en: 'Abba, please take your night tablet. Nusrat is bringing a new strip.', bn: 'আব্বা, রাতের ওষুধটা খেয়ো। নুসরাত নতুন পাতা নিয়ে আসছে।' } },
    ],
  },
}

// the call voice: dialect, voice and tone, with one sample greeting per dialect
export const DIALECTS = {
  standard: { name: { en: 'Standard Bangla', bn: 'প্রমিত বাংলা' }, sample: 'আসসালামু আলাইকুম আম্মা, কেমন আছেন? সকালের ওষুধ খেয়েছেন?' },
  sylheti: { name: { en: 'Sylheti', bn: 'সিলেটি' }, sample: 'আসসালামু আলাইকুম আম্মা, কিতা খবর? বালা আছইননি? হকালর দাওয়াই খাইছইননি?' },
  chatgaiya: { name: { en: 'Chatgaiya (Chittagonian)', bn: 'চাটগাঁইয়া' }, sample: 'আসসালামু আলাইকুম আম্মা, কেন আছন? বিয়ানর ওষুধ হাইয়ন নি?' },
  noakhali: { name: { en: 'Noakhali', bn: 'নোয়াখালী' }, sample: 'আসসালামু আলাইকুম আম্মা, কেমুন আছেন? বেয়ানের অষুদ খাইছেন নি?' },
  barishal: { name: { en: 'Barishal', bn: 'বরিশাল' }, sample: 'আসসালামু আলাইকুম আম্মা, কেমন আছেন গো? বেয়ানের ওষুদডা খাইছেন?' },
}
export const SAMPLE_EN = 'Assalamu alaikum, Amma. How are you? Did you take your morning medicine?'
export const VOICES = { female: { en: 'Female', bn: 'নারী' }, male: { en: 'Male', bn: 'পুরুষ' } }
export const TONES = { gentle: { en: 'Gentle', bn: 'নরম' }, calm: { en: 'Calm', bn: 'শান্ত' } }
export const RETENTION = [30, 7, 0]

// the care plan the screens read and setup edits; it lives in memory only
export const carePlan = {
  time: schedule.time, order: schedule.order, retries: schedule.retries, retention: 30,
  dialect: 'standard', voice: 'female', tone: 'gentle',
  parents: Object.fromEntries(parentIds.map((pid) => [pid, { ...profiles[pid], meds: medicines[pid] }])),
}

// ---------- insights: every figure is worked out from the call rows ----------
const HALF = Math.floor(DAYS / 2)
export function statsFor(pid) {
  const rows = callsFor(pid)
  const ans = rows.filter((c) => c.answered)
  const firstHalf = ans.filter((c) => c.date < isoOf(HALF)), secondHalf = ans.filter((c) => c.date >= isoOf(HALF))
  const moods = {}
  for (const c of ans) moods[c.mood] = (moods[c.mood] || 0) + 1
  const taken = rows.reduce((s, c) => s + dosesTaken(c), 0), due = rows.reduce((s, c) => s + dosesDue(c), 0)
  return {
    total: rows.length, answered: ans.length, answerRate: Math.round((ans.length / rows.length) * 100),
    taken, due, adherence: Math.round((taken / due) * 100),
    length: Math.round(mean(ans.map((c) => c.length))),
    lengthFirst: Math.round(mean(firstHalf.map((c) => c.length))), lengthSecond: Math.round(mean(secondHalf.map((c) => c.length))),
    pain: round1(mean(ans.map((c) => c.pain))),
    painFirst: round1(mean(firstHalf.map((c) => c.pain))), painSecond: round1(mean(secondHalf.map((c) => c.pain))),
    moods,
  }
}
export function medStats(pid, medId) {
  const ds = callsFor(pid).flatMap((c) => (c.doses || []).filter((d) => d.med === medId))
  const taken = ds.filter((d) => d.taken).length
  return { taken, due: ds.length, adherence: Math.round((taken / ds.length) * 100) }
}

// plain-language findings, newest first; the screen turns each into a sentence
export const findings = []
for (const pid of parentIds) {
  const rows = callsFor(pid)
  for (const m of medicines[pid]) {
    let run = []
    const close = () => { if (run.length) findings.push({ type: run.length > 1 ? 'streak' : 'missedOnce', pid, med: m.id, date: run[0], n: run.length, ongoing: run.at(-1) === TODAY }); run = [] }
    for (const c of rows) {
      const d = c.doses?.find((x) => x.med === m.id)
      if (d && !d.taken) run.push(c.date)
      else if (d) close()
    }
    close()
  }
  for (const c of rows) {
    if (!c.answered) { findings.push({ type: 'noanswer', pid, date: c.date, n: c.tries }); continue }
    if (painHigh(c)) findings.push({ type: 'pain', pid, date: c.date, n: c.pain })
    if (callShort(c)) findings.push({ type: 'short', pid, date: c.date, n: c.length })
    const words = worryingWords(c)
    if (words.length) findings.push({ type: 'words', pid, date: c.date, labels: words.map((w) => w.label) })
  }
}
findings.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

// checks: the screen's figures must agree with the rows
console.assert(calls.length === DAYS * 2, 'one call a day for each parent')
console.assert(summary.answered === 59, 'answered calls')
console.assert(summary.dosesDue7 === 35 && summary.dosesTaken7 === 32, 'doses in the last 7 days')
console.assert(summary.dosesDue7 - summary.dosesTaken7 === summary.missed7, 'missed doses')
console.assert(missedStreak('abba', 'amlodipine') === 3, 'night tablet streak')
console.assert(alerts.filter((a) => a.open).length === 1, 'one open alert')
console.assert(!calls.some((c) => 'delay' in c), 'answer delay is no longer a signal')
console.assert(statusOf(todayCall('amma')) === 'fine' && statusOf(todayCall('abba')) === 'attention', 'today: Amma fine, Abba needs attention')
console.assert(flagsOf(todayCall('abba')).includes('missed') && flagsOf(todayCall('abba')).includes('words'), 'Abba today: missed dose and worrying words')
console.assert(callShort(calls.find((c) => c.id === 'abba-2026-11-29')), '29 Nov was a short call')
console.assert(statsFor('amma').due === 87 && statsFor('amma').taken === 86 && statsFor('amma').adherence === 99, 'Amma adherence')
console.assert(statsFor('abba').due === 60 && statsFor('abba').taken === 57 && statsFor('abba').adherence === 95, 'Abba adherence')
console.assert(statsFor('amma').answerRate === 97 && statsFor('abba').answerRate === 100, 'answer rates')
console.assert(medStats('abba', 'amlodipine').taken === 27 && medStats('abba', 'amlodipine').due === 30, 'night tablet adherence')
console.assert(findings.some((f) => f.type === 'streak' && f.pid === 'abba' && f.med === 'amlodipine' && f.date === '2026-11-28' && f.n === missedStreak('abba', 'amlodipine') && f.ongoing), 'night tablet streak finding from 28 Nov')
console.assert(findings.filter((f) => f.type === 'noanswer').length === summary.total - summary.answered, 'one finding per unanswered call')
console.assert(wordsOf(todayCall('abba')).some((w) => w.label.en === 'head feels heavy'), 'heavy head picked out of Abba’s words')
console.assert(calls.filter((c) => c.status === 'attention').every((c) => flagsOf(c).length > 0), 'every attention call has a reason')
