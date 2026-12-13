import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'
import { useStory } from '../storyContext'

export function Finale({ message, signOff }: { message: string; signOff: string }) {
  const { restart } = useStory()

  return (
    <SlideBody>
      <Reveal>
        <p className="text-5xl font-black tracking-tight">Here's to the next one.</p>
      </Reveal>
      <Reveal delay={1}>
        <p className="text-xl leading-relaxed whitespace-pre-line">{message}</p>
      </Reveal>
      <Reveal delay={2}>
        <p className="text-xl font-bold">{signOff}</p>
      </Reveal>
      <Reveal delay={3} className="mt-auto">
        <button
          onClick={restart}
          className="w-full rounded-full bg-white py-4 text-lg font-bold text-black active:scale-95"
        >
          Replay ↺
        </button>
      </Reveal>
    </SlideBody>
  )
}
