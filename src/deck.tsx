import chat from './chatStats.json'
import { data, photo } from './data'
import type { Slide } from './Story'
import { BigNumber } from './slides/BigNumber'
import { Finale } from './slides/Finale'
import { IntroSlide } from './slides/IntroSlide'
import { TogetherTimer } from './slides/TogetherTimer'
import { TopFive } from './slides/TopFive'
import { TopSpot } from './slides/TopSpot'
import { Versus } from './slides/Versus'

const TEST_DURATION = 1000000

// Regenerate with: node scripts/chat-stats.mjs <path to chat .txt>
const totalMessages = chat.messages.me + chat.messages.her
const dateLabel = (iso: string, opts: Intl.DateTimeFormatOptions = {}) =>
  new Date(iso).toLocaleString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', ...opts })
const hourLabel = (h: number) => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`
const ily = chat.phrases.iLoveYou
const firstIly = chat.firstILoveYou

// Slide order, colours and timing. Add, remove or reorder freely.
export const slides: Slide[] = [
  {
    id: 'intro',
    background: 'linear-gradient(160deg, #ff2e63 0%, #7a1fa2 100%)',
    duration: TEST_DURATION,
    content: <IntroSlide name={data.herName} year={data.year} />,
  },
  {
    id: 'together',
    background: 'linear-gradient(160deg, #1e3cff 0%, #00c2a8 100%)',
    duration: TEST_DURATION,
    content: <TogetherTimer since={data.officialSince} />,
  },
  {
    id: 'first-text',
    background: 'linear-gradient(160deg, #6a00f4 0%, #db00b6 100%)',
    content: (
      <BigNumber
        lead={`Since our first text on ${dateLabel(chat.firstMessageAt)}, we've sent`}
        value={totalMessages}
        unit="messages"
        punchline="All because of some art tutoring I definitely needed."
      />
    ),
  },
  {
    id: 'messages-split',
    background: 'linear-gradient(160deg, #00b4d8 0%, #0077b6 100%)',
    content: (
      <Versus
        lead="Who texts more?"
        left={{ label: 'Me', value: chat.messages.me }}
        right={{ label: data.herName, value: chat.messages.her }}
        punchline={`That's ${(chat.words.me + chat.words.her).toLocaleString()} words. Roughly a whole novel.`}
      />
    ),
  },
  {
    id: 'i-love-you',
    background: 'linear-gradient(160deg, #ff0a54 0%, #ff85a1 100%)',
    duration: TEST_DURATION,
    content: (
      <BigNumber
        lead="We've said “I love you” over text"
        value={ily.me + ily.her}
        unit="times"
        punchline={
          `The first time was ${dateLabel(firstIly.at, { hour: 'numeric', minute: '2-digit' })}. ` +
          `${ily.me} from me, ${ily.her} from you. I'm winning by ${Math.abs(ily.me - ily.her)}.`
        }
      />
    ),
  },
  {
    id: 'darling',
    background: 'linear-gradient(160deg, #9d4edd 0%, #f72585 100%)',
    content: (
      <Versus
        lead="Times we called each other “darling”"
        left={{ label: 'Me', value: chat.phrases.darling.me }}
        right={{ label: data.herName, value: chat.phrases.darling.her }}
        punchline="To be fair, I was never much of a 'darling' guy before I met you."
      />
    ),
  },
  {
    id: 'emojis',
    background: 'linear-gradient(160deg, #ffbe0b 0%, #fb5607 100%)',
    duration: TEST_DURATION,
    content: (
      <TopFive
        title="Our top emojis"
        items={chat.topEmojis.map((e) => ({ name: e.value, detail: `${e.count.toLocaleString()} times` }))}
      />
    ),
  },
  {
    id: 'reply-time',
    background: 'linear-gradient(160deg, #2b9348 0%, #80b918 100%)',
    content: (
      <Versus
        lead="Typical time to reply"
        left={{ label: data.herName, value: chat.medianReplyMinutes.her }}
        right={{ label: 'Me', value: chat.medianReplyMinutes.me }}
        unit="min"
        decimals={1}
        punchline="I'm working on it, I promise."
      />
    ),
  },
  {
    id: 'hearts',
    background: 'linear-gradient(160deg, #d00000 0%, #ff7b00 100%)',
    content: (
      <Versus
        lead="Messages we ❤️'d"
        left={{ label: data.herName, value: chat.heartsGiven.her }}
        right={{ label: 'Me', value: chat.heartsGiven.me }}
        punchline="You're far more generous with the hearts."
      />
    ),
  },
  {
    id: 'streak',
    background: 'linear-gradient(160deg, #3a86ff 0%, #8338ec 100%)',
    content: (
      <BigNumber
        lead="Our longest texting streak"
        value={chat.longestStreakDays}
        unit="days in a row"
        punchline={`Blame America, not me. We've texted on ${chat.daysTexted} different days in total.`}
      />
    ),
  },
  {
    id: 'late-night',
    background: 'linear-gradient(160deg, #03045e 0%, #240046 100%)',
    content: (
      <BigNumber
        lead="Messages sent between midnight and 5am"
        value={chat.lateNightMessages}
        unit="late-night texts"
        punchline={`Our favourite time to text: ${hourLabel(chat.busiestHour)}.`}
      />
    ),
  },
  {
    id: 'perchance',
    background: 'linear-gradient(160deg, #111 0%, #444 100%)',
    content: (
      <BigNumber
        lead="Times we've said “perchance”, despite it being banned"
        value={chat.phrases.perchance.me + chat.phrases.perchance.her}
        unit="times"
        punchline={`${chat.phrases.perchance.me} of those were me. Not sorry.`}
      />
    ),
  },
  {
    id: 'top-spot',
    background: 'linear-gradient(160deg, #ff8a00 0%, #e52e71 100%)',
    duration: TEST_DURATION,
    content: (
      <TopSpot
        label="Our favourite dinner spot this year was…"
        name={data.topDinnerSpot.name}
        visits={data.topDinnerSpot.visits}
        photoUrl={data.topDinnerSpot.photo && photo(data.topDinnerSpot.photo)}
        tagline={data.topDinnerSpot.tagline}
      />
    ),
  },
  {
    id: 'new-places',
    background: 'linear-gradient(160deg, #0f9b0f 0%, #c6f432 100%)',
    content: (
      <BigNumber
        lead="We tried"
        value={data.newPlacesTried}
        unit="new places"
        punchline="And still went back to Golden Lotus every time."
      />
    ),
  },
  {
    id: 'top-five',
    background: 'linear-gradient(160deg, #111 0%, #3a0ca3 100%)',
    duration: TEST_DURATION,
    content: <TopFive title="Our top restaurants" items={data.topRestaurants} />,
  },
  {
    id: 'finale',
    background: 'linear-gradient(160deg, #ff2e63 0%, #ff9a8b 100%)',
    duration: TEST_DURATION,
    content: <Finale message={data.finale.message} signOff={data.finale.signOff} />,
  },
]
