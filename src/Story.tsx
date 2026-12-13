import { AnimatePresence, motion } from 'motion/react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { StoryContext } from './storyContext'

export type Slide = {
  id: string
  /** Any CSS background value: colour, gradient or image. */
  background: string
  /** Milliseconds before auto-advancing. Default 7000. */
  duration?: number
  content: ReactNode
}

const DEFAULT_DURATION = 20000
const SWIPE_THRESHOLD_PX = 50
// A press longer than this pauses instead of counting as a tap
const HOLD_MS = 250

export function Story({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [progress, setProgress] = useState(0)
  const [held, setHeld] = useState(false)
  const [hidden, setHidden] = useState(false)
  const pointerStart = useRef<{ x: number; y: number; t: number } | null>(null)

  const isLast = index === slides.length - 1
  const paused = held || hidden

  const go = useCallback(
    (delta: number) => {
      setDirection(delta)
      setIndex((i) => Math.min(Math.max(i + delta, 0), slides.length - 1))
      setProgress(0)
    },
    [slides.length],
  )

  const restart = useCallback(() => {
    setDirection(-1)
    setIndex(0)
    setProgress(0)
  }, [])

  // Advance the progress bar; paused while held or while the tab is in the background
  useEffect(() => {
    if (paused) return
    const duration = slides[index].duration ?? DEFAULT_DURATION
    let last = performance.now()
    let raf = requestAnimationFrame(function tick(now) {
      const dt = now - last
      last = now
      setProgress((p) => Math.min(p + dt / duration, 1))
      raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [index, paused, slides])

  useEffect(() => {
    if (progress >= 1 && !isLast) go(1)
  }, [progress, isLast, go])

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('keydown', onKey)
    }
  }, [go])

  const isInteractive = (e: PointerEvent) =>
    (e.target as HTMLElement).closest('button, a, [data-interactive]') !== null

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (isInteractive(e)) return
    pointerStart.current = { x: e.clientX, y: e.clientY, t: performance.now() }
    setHeld(true)
  }

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current
    pointerStart.current = null
    setHeld(false)
    if (!start) return

    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1)
      return
    }
    if (performance.now() - start.t > HOLD_MS) return

    // Tap: left third goes back, the rest goes forward (same as Instagram stories)
    const { left, width } = e.currentTarget.getBoundingClientRect()
    go(e.clientX - left < width / 3 ? -1 : 1)
  }

  const onPointerCancel = () => {
    pointerStart.current = null
    setHeld(false)
  }

  const slide = slides[index]

  return (
    <StoryContext.Provider value={{ restart }}>
      <div
        className="relative mx-auto h-dvh w-full max-w-[480px] touch-none overflow-hidden bg-black"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onContextMenu={(e) => e.preventDefault()}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%' }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? '-25%' : '25%', opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 flex flex-col"
            style={{ background: slide.background }}
          >
            {slide.content}
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex gap-1 px-3 pt-[max(env(safe-area-inset-top),0.75rem)]">
          {slides.map((s, i) => (
            <div key={s.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
              <div
                className="h-full bg-white"
                style={{ width: `${i < index ? 100 : i === index ? progress * 100 : 0}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </StoryContext.Provider>
  )
}
