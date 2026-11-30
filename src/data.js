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
    tint: '#f2e7c9', tintInk: '#4d3d12', // identity only: a pale gold
    pronoun: { en: 'her', bn: 'তাঁর' },
    painSite: { en: 'Knee', bn: 'হাঁটু' },
  },
  abba: {
    id: 'abba',
    call: { en: 'Abba', bn: 'আব্বা' },
    name: { en: 'Abdul Karim', bn: 'আব্দুল করিম' },
    age: 71,
    phone: { en: 'Symphony button phone', bn: 'সিম্ফনি বাটন ফোন' },
    initial: { en: 'A', bn: 'আ' },
    tint: '#dbe6f3', tintInk: '#17345a', // identity only: a pale blue, about 170 degrees from Amma's
    pronoun: { en: 'his', bn: 'তাঁর' },
    painSite: { en: 'Back', bn: 'কোমর' },
  },
}
export const parentIds = ['amma', 'abba']

export const medicines = {
  amma: [
    { id: 'metformin-am', name: 'Metformin 500 mg', for: { en: 'Diabetes', bn: 'ডায়াবেটিস' }, when: { en: 'After breakfast', bn: 'নাস্তার পরে' } },
    { id: 'calcium', name: 'Calcium + D3', for: { en: 'Bones', bn: 'হাড়' }, when: { en: 'After lunch', bn: 'দুপুরের খাবারের পরে' } },
    { id: 'metformin-pm', name: 'Metformin 500 mg', for: { en: 'Diabetes', bn: 'ডায়াবেটিস' }, when: { en: 'After dinner', bn: 'রাতের খাবারের পরে' } },
  ],
  abba: [
    { id: 'losartan', name: 'Losartan 50 mg', for: { en: 'Blood pressure', bn: 'প্রেশার' }, when: { en: 'Morning', bn: 'সকালে' } },
    { id: 'amlodipine', name: 'Amlodipine 5 mg', for: { en: 'Blood pressure', bn: 'প্রেশার' }, when: { en: 'Night', bn: 'রাতে' } },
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
const DELAY = { abba: { '2026-11-09': 1.5, '2026-11-28': 2.1, '2026-11-29': 2.3, '2026-11-30': 2.4 } }
const SLEEP = { abba: { '2026-11-29': 5, '2026-11-30': 4.5 } }
const PAIN = { amma: { '2026-11-30': 5 } }
const MOOD = { amma: { '2026-11-30': 'cheerful' }, abba: { '2026-11-28': 'tired', '2026-11-29': 'tired', '2026-11-30': 'tired', '2026-11-09': 'low' } }
const MEAL = { amma: { '2026-11-30': { en: 'Roti and egg', bn: 'রুটি আর ডিম' } }, abba: { '2026-11-30': { en: 'Roti and dal', bn: 'রুটি আর ডাল' } } }
const LENGTH = { amma: { '2026-11-30': 228 }, abba: { '2026-11-30': 192 } }
const TIME = { amma: { '2026-11-30': 9 * 60 + 32 }, abba: { '2026-11-30': 9 * 60 + 41 } }

function makeCall(pid, i) {
  const date = isoOf(i)
  const id = `${pid}-${date}`
  const base = pid === 'amma' ? schedule.time : schedule.time + 8
  if ((NO_ANSWER[pid] || []).includes(date)) {
    return { id, pid, date, answered: false, tries: 1 + schedule.retries, time: base, length: 0, doses: null, pain: null, mood: null, sleep: null, meal: null, delay: null, concern: null }
  }
  const missed = MISSED[pid]?.[date] || []
  const doses = medicines[pid].map((m) => ({ med: m.id, taken: !missed.includes(m.id) }))
  const time = TIME[pid]?.[date] ?? base + Math.round(between(0, 4))
  const length = LENGTH[pid]?.[date] ?? Math.round(between(150, 230))
  const pain = PAIN[pid]?.[date] ?? (pid === 'amma' ? Math.round(between(2, 3.4)) : Math.round(between(0, 1.4)))
  const sleep = SLEEP[pid]?.[date] ?? Math.round(between(6, 7.5) * 2) / 2
  const delay = DELAY[pid]?.[date] ?? round1(pid === 'amma' ? between(0.9, 1.3) : between(1.0, 1.4))
  const mood = MOOD[pid]?.[date] ?? (pid === 'amma' ? (rand() < 0.75 ? 'cheerful' : 'calm') : rand() < 0.6 ? 'calm' : 'cheerful')
  const pickMeal = MEALS[pid][Math.floor(rand() * MEALS[pid].length)]
  const meal = MEAL[pid]?.[date] ?? pickMeal
  return { id, pid, date, answered: true, tries: 1, time, length, doses, pain, mood, sleep, meal, delay, concern: CONCERN[pid]?.[date] || null }
}

export const calls = []
for (let i = 0; i < DAYS; i++) for (const pid of parentIds) calls.push(makeCall(pid, i))

// Abba's normal: his first 14 answered calls
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length
const sd = (a) => Math.sqrt(mean(a.map((v) => (v - mean(a)) ** 2)))
export const baseline = {}
for (const pid of parentIds) {
  const first = calls.filter((c) => c.pid === pid && c.answered).slice(0, 14).map((c) => c.delay)
  const m = mean(first), s = sd(first)
  baseline[pid] = { mean: round1(m), sd: Math.round(s * 100) / 100, limit: round1(m + 2.5 * s) }
}

export const dosesTaken = (c) => (c.doses ? c.doses.filter((d) => d.taken).length : 0)
export const dosesDue = (c) => (c.doses ? c.doses.length : 0)

export function statusOf(c) {
  if (!c.answered) return 'noanswer'
  if (dosesTaken(c) < dosesDue(c) || c.concern || c.delay > baseline[c.pid].limit) return 'attention'
  return 'fine'
}
for (const c of calls) c.status = statusOf(c)

export const callsFor = (pid) => calls.filter((c) => c.pid === pid)
export const todayCall = (pid) => calls.find((c) => c.pid === pid && c.date === TODAY)
export const usualPain = (pid) => Math.round(mean(callsFor(pid).filter((c) => c.answered && c.date !== TODAY).map((c) => c.pain)))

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
      en: 'Abba has not taken his Amlodipine 5 mg since Friday night. He says the strip ran out and he has not been to the bazar. He is also answering more slowly than his normal and says his head feels heavy.',
      bn: 'শুক্রবার রাত থেকে আব্বা অ্যামলোডিপিন ৫ মি.গ্রা. খাননি। তিনি বলছেন ওষুধের পাতা শেষ, বাজারে যাওয়া হয়নি। স্বাভাবিকের চেয়ে ধীরে উত্তর দিচ্ছেন, আর বলছেন মাথা ভার ভার লাগে।',
    },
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
    T('p', c.mood === 'low' ? 'ভালো না মা, একটু খারাপ লাগছে।' : 'আলহামদুলিল্লাহ, ভালো আছি।', c.mood === 'low' ? 'Not so good, ma. I feel a bit unwell.' : 'Alhamdulillah, I’m well.'),
    T('kk', 'ওষুধগুলো ঠিকমতো খেয়েছেন?', 'Did you take your medicines?'),
    T('p', dosesTaken(c) === dosesDue(c) ? 'হ্যাঁ, সবগুলো খেয়েছি।' : `${meds.filter((m) => !c.doses.find((d) => d.med === m.id).taken).map((m) => m.name.split(' ')[0]).join(', ')} খাওয়া হয়নি।`, dosesTaken(c) === dosesDue(c) ? 'Yes, all of them.' : `I missed the ${meds.filter((m) => !c.doses.find((d) => d.med === m.id).taken).map((m) => m.name.split(' ')[0]).join(', ')}.`),
    T('kk', 'নাস্তায় কী খেলেন?', 'What did you have for breakfast?'),
    T('p', `${c.meal.bn}।`, `${c.meal.en}.`),
  ]
  if (c.concern) lines.push(T('p', `${c.concern.bn}।`, `${c.concern.en}.`))
  lines.push(T('kk', `আল্লাহ হাফেজ ${p.call.bn}, কাল আবার ফোন দেব।`, `Allah hafez, ${p.call.en}. I’ll call again tomorrow.`))
  return lines
}

// checks: the screen's figures must agree with the rows
console.assert(calls.length === DAYS * 2, 'one call a day for each parent')
console.assert(summary.answered === 59, 'answered calls')
console.assert(summary.dosesDue7 === 35 && summary.dosesTaken7 === 32, 'doses in the last 7 days')
console.assert(summary.dosesDue7 - summary.dosesTaken7 === summary.missed7, 'missed doses')
console.assert(missedStreak('abba', 'amlodipine') === 3, 'night tablet streak')
console.assert(todayCall('abba').delay > baseline.abba.limit, 'today is past Abba’s normal')
console.assert(alerts.filter((a) => a.open).length === 1, 'one open alert')
