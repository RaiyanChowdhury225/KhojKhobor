import { parents, WHEN, MOODS, baseline, dosesDue, painHigh, callShort, worryingWords, missedMeds } from './data.js'

// "Amlodipine (night)": the drug and when it is due
export const medLabel = (m, pick) => `${m.drug} (${pick(WHEN[m.when]).toLowerCase()})`

// one line for the list: "Missed Amlodipine (night), head feels heavy"
export function callLine(c, L) {
  const { t, pick, n } = L
  if (!c.answered) return t('tries', { n: n(c.tries) })
  const bits = [
    ...missedMeds(c).map((m) => t('missedMed', { m: medLabel(m, pick) })),
    ...(painHigh(c) ? [`${pick(parents[c.pid].painSite)} ${n(c.pain)}/${n(10)}`] : []),
    ...worryingWords(c).map((w) => pick(w.label)),
    ...(callShort(c) ? [t('shortCall')] : []),
  ]
  if (!bits.length) return t('allWell')
  return bits.map((b, i) => (i ? b[0].toLowerCase() : b[0].toUpperCase()) + b.slice(1)).join(', ')
}

// the plain-language summary at the top of a call
export function callSummary(c, L) {
  const { t, pick, n } = L
  const p = parents[c.pid]
  if (!c.answered) return [t('sumNoAnswer', { p: pick(p.call), n: n(c.tries) })]
  const s = pick(p.subject)
  const missed = missedMeds(c)
  const words = worryingWords(c)
  return [
    t('sumMood', { p: pick(p.call), m: pick(MOODS[c.mood]).toLowerCase() }),
    missed.length
      ? t('sumMissed', { s, pr: pick(p.pronoun), m: missed.map((m) => medLabel(m, pick)).join(L.lang === 'bn' ? ' ও ' : ' and ') })
      : t('sumAllTaken', { s, n: n(dosesDue(c)) }),
    painHigh(c) && t('sumPain', { site: pick(p.painSite), v: n(c.pain), u: n(baseline[c.pid].pain) }),
    words.length > 0 && t('sumWords', { s, w: words.map((w) => pick(w.label)).join(', ') }),
    callShort(c) && t('sumShort'),
  ].filter(Boolean)
}
