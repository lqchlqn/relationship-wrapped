import { useEffect, useState } from 'react'
import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

function elapsed(since: Date, now: Date) {
  const total = Math.max(0, Math.floor((now.getTime() - since.getTime()) / 1000))
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    totalHours: Math.floor(total / 3600),
  }
}

const pad = (n: number) => n.toString().padStart(2, '0')

export function TogetherTimer({ since }: { since: string }) {
  const start = new Date(since)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const t = elapsed(start, now)
  const startLabel = start.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <SlideBody>
      <Reveal>
        <p className="text-2xl font-bold">We've officially been together for</p>
      </Reveal>
      <Reveal delay={0.5}>
        <p className="text-8xl leading-none font-black tracking-tight">
          <CountUp to={t.days} delay={0.5} duration={2} />
        </p>
        <p className="text-3xl font-black">days</p>
      </Reveal>
      <Reveal delay={2.5}>
        <p className="text-3xl font-bold">
          and {t.hours} hours
        </p>
      </Reveal>
      <Reveal delay={3.5}>
        <p className="text-3xl font-bold">
          and {t.minutes} minutes
        </p>
      </Reveal>
      <Reveal delay={4.5}>
        <p className="text-3xl font-bold">
          and {t.seconds} seconds
        </p>
      </Reveal>
      <Reveal delay={5.5}>
        <p className="mt-1 text-sm opacity-70">and counting, live</p>
      </Reveal>
      <Reveal delay={7}>
        <p className="text-lg opacity-85">
          That's {t.totalHours.toLocaleString()} hours since {startLabel}, around 11am.
        </p>
      </Reveal>
    </SlideBody>
  )
}
