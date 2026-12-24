import { motion, useAnimate } from 'motion/react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'
import { Snow } from '../components/Snow'
import { useStory } from '../storyContext'

const LIGHTS = [
  [100, 62, '#ffd166'],
  [84, 88, '#ff5d73'],
  [115, 94, '#7bdff2'],
  [72, 122, '#ffd166'],
  [101, 118, '#ff5d73'],
  [128, 128, '#ffd166'],
  [60, 160, '#7bdff2'],
  [88, 154, '#ffd166'],
  [116, 162, '#ff5d73'],
  [141, 160, '#7bdff2'],
] as const

function Tree() {
  return (
    <svg viewBox="30 5 140 200" className="mx-auto w-16 shrink-0" aria-hidden="true">
      <rect x="90" y="176" width="20" height="26" rx="3" fill="#7a4a2b" />
      <path d="M100 98 L160 180 H40 Z" fill="#1f7a4d" />
      <path d="M100 66 L146 134 H54 Z" fill="#26915c" />
      <path d="M100 34 L132 92 H68 Z" fill="#2fa86b" />
      {LIGHTS.map(([x, y, fill], i) => (
        <circle
          key={i}
          className="tree-light"
          style={{ animationDelay: `${(i % 4) * -0.6}s` }}
          cx={x}
          cy={y}
          r="5"
          fill={fill}
        />
      ))}
      {/* A heart where the star would go */}
      <path
        d="M100 40 C86 30 82 22 87 15 C91 10 98 12 100 18 C102 12 109 10 113 15 C118 22 114 30 100 40 Z"
        fill="#ff4d6d"
      />
    </svg>
  )
}

const ENVELOPE = 'absolute inset-x-0 top-1/2 aspect-[3/2] -translate-y-1/2'
const ENVELOPE_RATIO = 3 / 2
const LETTER_SCALE = 0.9 // while it's inside the envelope

/** The last slide: an envelope that opens, with a letter that slides out on top. */
export function ChristmasLetter({
  name,
  year,
  message,
  signOff,
}: {
  name: string
  year: number
  message: string
  signOff: string
}) {
  const { restart } = useStory()
  const [stage, animate] = useAnimate<HTMLDivElement>()
  const [opened, setOpened] = useState(false)
  const [finished, setFinished] = useState(false)

  const open = async () => {
    setOpened(true)

    const { offsetWidth: width, offsetHeight: height } = stage.current
    const envelopeHeight = width / ENVELOPE_RATIO
    const envelopeTop = (height - envelopeHeight) / 2
    // Only this much of the letter shows until it's out, so it fits the envelope
    const folded = envelopeHeight - 24
    const clip = `inset(0px 0px ${height - folded / LETTER_SCALE}px 0px)`

    // She can swipe away partway through, so check we're still here at each step
    await animate('.seal', { scale: [1, 1.25, 0], opacity: [1, 1, 0] }, { duration: 0.45 })
    if (!stage.current) return
    animate(
      '.letter',
      { y: envelopeTop + 12, scale: LETTER_SCALE, clipPath: clip, opacity: 1 },
      { duration: 0 },
    )
    await animate('.flap', { rotateX: 180 }, { duration: 0.8, ease: 'easeInOut' })
    if (!stage.current) return
    animate('.flap-layer', { zIndex: 0 }, { duration: 0 })
    await animate(
      '.letter',
      { y: envelopeTop - folded },
      { duration: 1.1, ease: [0.4, 0, 0.2, 1] },
    )
    if (!stage.current) return
    // Clear of the envelope: bring it in front and unfold it to full size
    animate('.letter', { zIndex: 40 }, { duration: 0 })
    await animate(
      '.letter',
      // Negative insets leave room for the shadow
      { y: 0, scale: 1, clipPath: 'inset(-40px -40px -40px -40px)' },
      { duration: 1, ease: [0.3, 0, 0.2, 1] },
    )
    if (stage.current) setFinished(true)
  }

  return (
    <>
      <Snow />
      <SlideBody className="items-center">
        <Reveal className="text-center">
          <p className="text-2xl font-black">
            {opened ? `Merry Christmas ${year}` : 'One last thing…'}
          </p>
        </Reveal>

        <motion.div
          className="min-h-0 w-full flex-1"
          initial={{ opacity: 0, y: 80, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 90, damping: 14 }}
        >
          {/* Stacking: envelope back 0, letter 10, pocket 20, flap 30 (0 once open) */}
          <div ref={stage} className="relative isolate h-full w-full">
            <div className={`${ENVELOPE} z-0 rounded-lg bg-[#6d0f12] shadow-2xl`} />

            {/* Scrolls if the message is longer than the screen */}
            <div
              data-interactive={finished || undefined}
              inert={!finished}
              className="letter absolute inset-0 z-10 origin-top touch-pan-y overflow-y-auto overscroll-contain rounded-lg bg-[#fffaf0] px-7 py-7 font-serif text-[#3b2a22] opacity-0 shadow-2xl"
            >
              <div className="flex min-h-full flex-col gap-5">
                <Tree />
                <p className="text-2xl font-bold">Dear {name},</p>
                <p className="text-lg leading-relaxed whitespace-pre-line">{message}</p>
                <p className="text-xl font-bold whitespace-pre-line">{signOff}</p>
              </div>
            </div>

            {/* Front pocket */}
            <div className={`${ENVELOPE} pointer-events-none z-20 overflow-hidden rounded-lg`}>
              <svg viewBox="0 0 300 200" className="h-full w-full" aria-hidden="true">
                <path d="M0 0 L150 112 L300 0 V200 H0 Z" fill="#a4161a" />
                <path d="M0 200 L150 92 L300 200 Z" fill="#b51d22" />
              </svg>
              <p className="absolute inset-x-0 bottom-[7%] text-center font-serif text-xl font-bold text-[#fff3d6]">
                {name}
              </p>
            </div>

            {/* Flap, hinged along the top edge */}
            <div className={`${ENVELOPE} flap-layer pointer-events-none z-30 [perspective:1000px]`}>
              <div className="flap absolute inset-x-0 top-0 h-[60%] origin-top transform-3d">
                <div className="absolute inset-0 bg-[#c1272d] backface-hidden [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                <div className="absolute inset-0 rotate-x-180 bg-[#8a1417] backface-hidden [clip-path:polygon(0_100%,100%_100%,50%_0)]" />
              </div>
              <div className="absolute top-[60%] left-1/2 -translate-1/2">
                <div className="seal flex size-14 items-center justify-center rounded-full bg-[#e9c46a] shadow-lg">
                  <svg viewBox="0 0 24 24" className="size-7" fill="#a4161a" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </div>
            </div>

            <button
              onClick={open}
              inert={opened}
              aria-label="Open the letter"
              className={`${ENVELOPE} z-30`}
            >
              <motion.span
                className="absolute inset-x-0 top-full mt-6 font-semibold"
                animate={opened ? { opacity: 0 } : { opacity: [0.5, 1, 0.5] }}
                transition={opened ? { duration: 0.2 } : { repeat: Infinity, duration: 2 }}
              >
                Tap to open
              </motion.span>
            </button>
          </div>
        </motion.div>

        {/* Always takes up space, so the letter doesn't resize when it appears */}
        <motion.button
          onClick={restart}
          inert={!finished}
          initial={false}
          animate={{ opacity: finished ? 1 : 0 }}
          className="w-full rounded-full bg-white/15 py-3 font-bold"
        >
          Replay ↺
        </motion.button>
      </SlideBody>
    </>
  )
}
