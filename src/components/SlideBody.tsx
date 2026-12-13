import type { ReactNode } from 'react'

/** Standard padding for a slide, clear of the progress bars and the iPhone home bar. */
export function SlideBody({
  children,
  className = 'justify-center',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-6 px-7 pt-[calc(max(env(safe-area-inset-top),0.75rem)+2.5rem)] pb-[calc(env(safe-area-inset-bottom)+2rem)] ${className}`}
    >
      {children}
    </div>
  )
}
