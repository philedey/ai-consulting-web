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
      className={`group relative overflow-hidden rounded-xl border border-stone-200/90 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-amber-500/25 hover:shadow-lg hover:shadow-navy-900/5 ${className}`.trim()}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      >
        <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl" />
      </div>
      <div className="relative">{children}</div>
    </motion.div>
  )
}
