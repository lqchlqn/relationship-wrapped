#!/usr/bin/env node
// Crunches an imessage-exporter .txt chat into aggregate stats for the slides.
//
//   node scripts/chat-stats.mjs ~/imessage_export/+61407743807.txt
//
// Writes src/chatStats.json. Only counts, dates and emojis are written, never
// message text, because everything in src/ ends up on the public site.

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const ME = 'Me'

// Phrases to count (case-insensitive). Add your own pet names / inside jokes here.
const PHRASES = {
  iLoveYou: /\bi love (?:you|u)\b|\bily\b|\bilysm\b/gi,
  goodMorning: /\bgood ?morning\b|\bmorning (?:my )?(?:love|darling|babe|baby)\b/gi,
  goodnight: /\bgood ?night\b|\bnight night\b|\bgn\b/gi,
  darling: /\bdarling\b/gi,
  babe: /\bbabe\b|\bbaby\b/gi,
  myLove: /\bmy love\b/gi,
  sorry: /\bsorry\b/gi,
  haha: /\b(?:ha){2,}h?\b|\blol\b|\blmao\b/gi,
  perchance: /\bperchance\b/gi,
}

const input = process.argv[2]
if (!input) {
  console.error('Usage: node scripts/chat-stats.mjs <path to chat .txt>')
  process.exit(1)
}

// e.g. "Sep 27, 2025  8:31:18 AM (Read by them after 14 seconds)". Top-level
// only: indented copies are reply previews that also appear at the top level.
// Edit-history lines and "kept an audio message" notices also start with a
// timestamp, so a real header must end there or with the read receipt.
const HEADER = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4}) +(\d{1,2}):(\d{2}):(\d{2}) ([AP]M)(?: \(.*\))?$/
const TIMESTAMPED_LINE = /^[A-Z][a-z]{2} \d{1,2}, \d{4} +\d{1,2}:\d{2}:\d{2} [AP]M /
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const TAPBACK = /^ {4}(Loved|Liked|Disliked|Laughed at|Laughed|Emphasized|Questioned|Reacted \S+) by (.+)$/

function parseDate(m) {
  let hour = Number(m[4]) % 12
  if (m[7] === 'PM') hour += 12
  return new Date(Number(m[3]), MONTHS.indexOf(m[1]), Number(m[2]), hour, Number(m[5]), Number(m[6]))
}

function parse(text) {
  const messages = []
  let current = null
  let inTapbacks = false

  for (const line of text.split('\n')) {
    const header = line.match(HEADER)
    if (header) {
      current = { date: parseDate(header), sender: null, body: [], attachments: 0, tapbacks: [] }
      messages.push(current)
      inTapbacks = false
      continue
    }
    if (!current) continue
    if (current.sender === null) {
      current.sender = line.trim()
      continue
    }
    if (line === 'Tapbacks:') {
      inTapbacks = true
      continue
    }
    const tapback = line.match(TAPBACK)
    if (inTapbacks && tapback) {
      current.tapbacks.push({ kind: tapback[1], by: tapback[2].trim() })
      continue
    }
    inTapbacks = false
    if (line.startsWith(' ') || line === '') continue // reply previews, spacing
    if (line.startsWith('This message responded to')) continue
    if (/^Edited .* later: /.test(line) || TIMESTAMPED_LINE.test(line)) continue
    if (/^Reacted .* to /.test(line)) continue
    if (line.startsWith('/Users/') || line === 'Attachment missing!' || line.startsWith('Sticker from')) {
      current.attachments++
      continue
    }
    current.body.push(line)
  }
  return messages.filter((m) => m.sender)
}

const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })
const isEmoji = (g) => /\p{Extended_Pictographic}/u.test(g)
const dayKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const median = (xs) => {
  if (!xs.length) return null
  const s = [...xs].sort((a, b) => a - b)
  return s[Math.floor(s.length / 2)]
}
const top = (counts, n) =>
  Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([value, count]) => ({ value, count }))
const inc = (obj, key, by = 1) => (obj[key] = (obj[key] ?? 0) + by)

function stats(messages) {
  const herLabel = messages.find((m) => m.sender !== ME)?.sender
  const who = (sender) => (sender === ME ? 'me' : 'her')
  const blank = () => ({ me: 0, her: 0 })

  const out = {
    firstMessageAt: messages[0].date.toISOString(),
    firstMessageFrom: who(messages[0].sender),
    lastMessageAt: messages.at(-1).date.toISOString(),
    messages: blank(),
    words: blank(),
    attachments: blank(),
    heartsGiven: blank(),
    tapbacksGiven: blank(),
    phrases: Object.fromEntries(Object.keys(PHRASES).map((k) => [k, blank()])),
    firstILoveYou: null,
    topEmojis: [],
    topEmojisBy: { me: [], her: [] },
    busiestDay: null,
    busiestHour: null,
    lateNightMessages: 0, // midnight to 5am
    daysTexted: 0,
    longestStreakDays: 0,
    medianReplyMinutes: { me: null, her: null },
    byMonth: [],
    byHour: Array(24).fill(0),
  }

  const emojis = {}
  const display = {}
  const emojisBy = { me: {}, her: {} }
  const perDay = {}
  const perMonth = {}
  const replyGaps = { me: [], her: [] }

  messages.forEach((m, i) => {
    const w = who(m.sender)
    const text = m.body.join('\n')
    out.messages[w]++
    out.attachments[w] += m.attachments
    out.words[w] += text.split(/\s+/).filter((t) => /\p{L}/u.test(t)).length

    for (const [key, re] of Object.entries(PHRASES)) {
      const hits = text.match(re)?.length ?? 0
      out.phrases[key][w] += hits
      if (key === 'iLoveYou' && hits && !out.firstILoveYou) {
        out.firstILoveYou = { at: m.date.toISOString(), from: w }
      }
    }

    for (const { segment } of segmenter.segment(text)) {
      if (!isEmoji(segment)) continue
      const e = segment.replace(/\uFE0F/g, '') // count both forms of ❤️ as the same emoji
      // Show the form with the selector, or some emojis render as plain text
      if (segment !== e || !display[e]) display[e] = segment
      inc(emojis, e)
      inc(emojisBy[w], e)
    }

    for (const t of m.tapbacks) {
      const by = t.by === ME ? 'me' : t.by === herLabel ? 'her' : null
      if (!by) continue
      out.tapbacksGiven[by]++
      if (t.kind === 'Loved') out.heartsGiven[by]++
    }

    const day = dayKey(m.date)
    inc(perDay, day)
    inc(perMonth, day.slice(0, 7))
    out.byHour[m.date.getHours()]++
    if (m.date.getHours() < 5) out.lateNightMessages++

    // Reply time: the gap between the other person's last message and this one
    const prev = messages[i - 1]
    if (prev && prev.sender !== m.sender) {
      replyGaps[w].push((m.date - prev.date) / 60000)
    }
  })

  const topEmojis = (counts, n) =>
    top(counts, n).map((t) => ({ ...t, value: display[t.value] }))
  out.topEmojis = topEmojis(emojis, 5)
  out.topEmojisBy = { me: topEmojis(emojisBy.me, 3), her: topEmojis(emojisBy.her, 3) }

  const [busiestDay, busiestCount] = Object.entries(perDay).sort((a, b) => b[1] - a[1])[0]
  out.busiestDay = { date: busiestDay, messages: busiestCount }
  out.busiestHour = out.byHour.indexOf(Math.max(...out.byHour))
  out.byMonth = Object.entries(perMonth).map(([month, count]) => ({ month, count }))

  const days = Object.keys(perDay).sort()
  out.daysTexted = days.length
  let streak = 1
  for (let i = 1; i < days.length; i++) {
    const gap = (new Date(days[i]) - new Date(days[i - 1])) / 86400000
    streak = gap === 1 ? streak + 1 : 1
    out.longestStreakDays = Math.max(out.longestStreakDays, streak)
  }

  out.medianReplyMinutes = {
    me: Math.round(median(replyGaps.me) * 10) / 10,
    her: Math.round(median(replyGaps.her) * 10) / 10,
  }

  return out
}

const result = stats(parse(readFileSync(input, 'utf8')))
const outPath = fileURLToPath(new URL('../src/chatStats.json', import.meta.url))
writeFileSync(outPath, JSON.stringify(result, null, 2) + '\n')

const { byMonth: _m, byHour: _h, ...summary } = result
console.log(JSON.stringify(summary, null, 2))
console.log(`\nWrote ${outPath}`)
