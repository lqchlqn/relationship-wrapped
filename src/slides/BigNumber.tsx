import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

/** Reusable "lead-in / huge number / unit / punchline" slide. */
export function BigNumber({
  lead,
  value,
  unit,
  punchline,
}: {
  lead: string
  value: number
  unit: string
  punchline?: string
}) {
  return (
    <SlideBody>
      <Reveal>
        <p className="text-2xl font-bold">{lead}</p>
      </Reveal>
      <Reveal delay={0.6}>
        <p className="text-[5rem] leading-none font-black tracking-tighter">
          <CountUp to={value} delay={0.6} />
        </p>
        <p className="text-3xl font-black">{unit}</p>
      </Reveal>
      {punchline && (
        <Reveal delay={2.4}>
          <p className="text-lg opacity-85">{punchline}</p>
        </Reveal>
      )}
    </SlideBody>
  )
}
