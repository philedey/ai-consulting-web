import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children: ReactNode
  /** Stronger hover lift for featured cards */
  lift?: 'md' | 'lg'
}

const liftY = { md: -3, lg: -6 } as const

export function Card({ className = '', children, lift = 'md', ...props }: Props) {
  return (
    <motion.div
      whileHover={{ y: liftY[lift], transition: { type: 'spring', stiffness: 420, damping: 22 } }}
      className={`group relative overflow-hidden rounded-xl border border-stone-200/80 bg-gradient-to-br from-white via-white to-stone-50/90 p-6 shadow-md shadow-stone-300/25 ring-1 ring-white/60 transition-[box-shadow,border-color] duration-300 hover:border-amber-400/35 hover:shadow-xl hover:shadow-navy-900/12 ${className}`.trim()}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      >
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br from-amber-400/20 to-amber-600/10 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-navy-900/5 blur-2xl" />
      </div>
      <div className="relative">{children}</div>
    </motion.div>
  )
}
