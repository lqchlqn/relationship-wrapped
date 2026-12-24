// Fixed positions, picked once, so re-renders don't make the snow jump
const FLAKES = Array.from({ length: 36 }, () => ({
  left: Math.random() * 100,
  size: 3 + Math.random() * 5,
  duration: 7 + Math.random() * 8,
  delay: -Math.random() * 15,
  opacity: 0.4 + Math.random() * 0.5,
}))

export function Snow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake absolute top-0 rounded-full bg-white"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
