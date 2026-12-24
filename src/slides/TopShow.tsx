import { motion } from 'motion/react'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

/** Most-watched show, with one bar per season filled up to the current episode. */
export function TopShow({
  lead,
  name,
  season,
  episode,
  totalSeasons,
  episodesInSeason,
  punchline,
}: {
  lead: string
  name: string
  season: number
  episode: number
  totalSeasons: number
  episodesInSeason: number
  punchline?: string
}) {
  const filled = (s: number) =>
    s < season ? 1 : s === season ? Math.min(episode / episodesInSeason, 1) : 0

  return (
    <SlideBody>
      <Reveal>
        <p className="text-2xl font-bold">{lead}</p>
      </Reveal>
      <Reveal delay={1.2}>
        <h2 className="text-7xl leading-[0.95] font-black tracking-tight">{name}</h2>
      </Reveal>
      <Reveal delay={2.2}>
        <p className="text-2xl font-semibold">
          We're up to season {season}, episode {episode}.
        </p>
        <div className="mt-5 flex gap-1.5">
          {Array.from({ length: totalSeasons }, (_, i) => i + 1).map((s) => (
            <div key={s} className="flex-1 text-center">
              <div className="h-4 overflow-hidden rounded-full bg-white/25">
                <motion.div
                  className="h-full bg-white"
                  initial={{ width: 0 }}
                  animate={{ width: `${filled(s) * 100}%` }}
                  transition={{ delay: 2.5 + s * 0.2, duration: 0.2, ease: 'linear' }}
                />
              </div>
              <span className="mt-1 block text-sm font-bold opacity-80">{s}</span>
            </div>
          ))}
        </div>
      </Reveal>
      {punchline && (
        <Reveal delay={4.4}>
          <p className="text-lg opacity-85">{punchline}</p>
        </Reveal>
      )}
    </SlideBody>
  )
}
