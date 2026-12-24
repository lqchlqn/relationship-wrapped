import { motion } from 'motion/react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

/** A two-option question: tap a name, then see the answer. */
export function GuessWho({
  question,
  options,
  answer,
  right,
  wrong,
  reveal,
}: {
  question: string
  options: string[]
  answer: string
  right: string
  wrong: string
  reveal: string
}) {
  const [guess, setGuess] = useState<string | null>(null)

  return (
    <SlideBody>
      <Reveal>
        <p className="text-xl font-bold opacity-85">Pop quiz!</p>
        <h2 className="mt-2 text-5xl leading-[1.05] font-black tracking-tight">{question}</h2>
      </Reveal>
      <Reveal delay={0.8} className="flex flex-col gap-3">
        {options.map((option) => {
          const isAnswer = guess !== null && option === answer
          const isWrongGuess = guess === option && option !== answer
          return (
            <motion.button
              key={option}
              disabled={guess !== null}
              onClick={() => setGuess(option)}
              animate={isAnswer ? { scale: [1, 1.08, 1] } : isWrongGuess ? { x: [0, -8, 8, -8, 0] } : {}}
              transition={{ duration: 0.45 }}
              className={`w-full rounded-2xl py-5 text-2xl font-black transition-colors duration-300 ${
                guess === null || isAnswer ? 'bg-white text-black' : 'bg-white/20 text-white/70'
              }`}
            >
              {option}
              {isAnswer && ' ❤️'}
            </motion.button>
          )
        })}
      </Reveal>
      {/* Fixed height so the buttons don't jump when the answer appears */}
      <div className="h-32">
        {guess !== null && (
          <Reveal delay={0.5}>
            <p className="text-2xl font-black">{guess === answer ? right : wrong}</p>
            <p className="mt-2 text-lg opacity-90">{reveal}</p>
          </Reveal>
        )}
      </div>
    </SlideBody>
  )
}
