import chat from './chatStats.json'
import { data, photo } from './data'
import type { Slide } from './Story'
import { BigNumber } from './slides/BigNumber'
import { ChristmasLetter } from './slides/ChristmasLetter'
import { GuessWho } from './slides/GuessWho'
import { IntroSlide } from './slides/IntroSlide'
import { RandomImage } from './slides/RandomImage'
import { RelationshipType } from './slides/RelationshipType'
import { TogetherTimer } from './slides/TogetherTimer'
import { TopFive } from './slides/TopFive'
import { TopShow } from './slides/TopShow'
import { TopSpot } from './slides/TopSpot'
import { Versus } from './slides/Versus'

// Regenerate with: node scripts/chat-stats.mjs <path to chat .txt>
const totalMessages = chat.messages.me + chat.messages.her
const dateLabel = (iso: string, opts: Intl.DateTimeFormatOptions = {}) =>
  new Date(iso).toLocaleString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', ...opts })
const hourLabel = (h: number) => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`
const ily = chat.phrases.iLoveYou
const firstIly = chat.firstILoveYou
const ilyGap = Math.abs(ily.me - ily.her)
const ilyScore =
  ilyGap === 0 ? "Yeah, it actually became tied when I messaged last night" : `${ily.me > ily.her ? "I'm" : "You're"} winning by ${ilyGap}.`

// Every image in src/assets/funny/ is picked up automatically
const funnyImages = Object.values(
  import.meta.glob<string>('./assets/funny/*.{jpg,jpeg,png,gif,webp}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)

// Slide order, colours and timing. Add, remove or reorder freely.
export const slides: Slide[] = [
  {
    id: 'intro',
    background: 'linear-gradient(160deg, #ff2e63 0%, #7a1fa2 100%)',
    duration: 8000,
    content: <IntroSlide name={data.herName} year={data.year} />,
  },
  {
    id: 'together',
    background: 'linear-gradient(160deg, #1e3cff 0%, #00c2a8 100%)',
    duration: 16000,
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
    id: 'guess-i-love-you',
    background: 'linear-gradient(160deg, #7209b7 0%, #ff0a54 100%)',
    duration: Infinity, // waits for her to answer
    content: (
      <GuessWho
        question="Who texted “I love you” first?"
        options={[data.herName, data.yourName]}
        answer={firstIly.from === 'me' ? data.yourName : data.herName}
        right="You know us too well."
        wrong="Nope, it was me!"
        reveal="It was New Year's Eve, and I've meant it every time since."
      />
    ),
  },
  {
    id: 'i-love-you',
    background: 'linear-gradient(160deg, #ff0a54 0%, #ff85a1 100%)',
    duration: 8000,
    content: (
      <BigNumber
        lead="We've said “I love you” over text"
        value={ily.me + ily.her}
        unit="times"
        punchline={
          `The first time was ${dateLabel(firstIly.at, { hour: 'numeric', minute: '2-digit' })}. ` +
          `${ily.me} from me, ${ily.her} from you. ${ilyScore}`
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
    duration: 8000,
    content: (
      <TopFive
        title="Our top emojis"
        items={chat.topEmojis.map((e) => ({ name: e.value, detail: `${e.count.toLocaleString()} times` }))}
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
    id: 'busiest-day',
    background: 'linear-gradient(160deg, #14213d 0%, #fca311 100%)',
    duration: 9000,
    content: (
      <BigNumber
        lead={`Our busiest day of texting was ${dateLabel(`${chat.busiestDay.date}T12:00:00`)}`}
        value={chat.busiestDay.messages}
        unit="messages"
        punchline="160 of them were between 10 and 11pm, while I explained how AI was about to crash the economy. Thanks for listening."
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
    duration: 8000,
    content: (
      <TopSpot
        label="Our favourite dinner spot this year was…"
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
    duration: 8000,
    content: <TopFive title="Our top restaurants" items={data.topRestaurants} />,
  },
  {
    id: 'top-show',
    background: 'linear-gradient(160deg, #0b3954 0%, #087e8b 100%)',
    duration: 8000,
    content: <TopShow lead="The show we watched the most was…" {...data.topShow} />,
  },
  {
    id: 'relationship-type',
    background: 'linear-gradient(160deg, #10002b 0%, #7b2cbf 60%, #ff6d9e 100%)',
    duration: 10000,
    content: (
      <RelationshipType
        lead="I ran the numbers. Our relationship type is…"
        {...data.relationshipType}
        evidence={[
          { value: chat.lateNightMessages, label: 'texts after midnight' },
          { value: chat.phrases.darling.me + chat.phrases.darling.her, label: '“darling”s' },
          {
            value: chat.phrases.iLoveYou.me + chat.phrases.iLoveYou.her,
            label: '"I love you"s',
          },
        ]}
      />
    ),
  },
  // Left out until there are images to show
  ...(funnyImages.length
    ? [
        {
          id: 'random-image',
          background: 'linear-gradient(160deg, #f72585 0%, #4361ee 100%)',
          duration: Infinity, // never auto-advances, so she can keep tapping
          content: <RandomImage title="A random gem from our chat" images={funnyImages} />,
        },
      ]
    : []),
  {
    id: 'christmas-letter',
    background: 'linear-gradient(180deg, #0b1d3a 0%, #14453d 100%)',
    duration: 15000,
    content: <ChristmasLetter name={data.herName} year={data.year} {...data.christmasCard} />,
  },
]
