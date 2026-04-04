import { motion } from 'framer-motion'

export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100/35 via-stone-50 to-stone-200/40" />
      <div className="absolute inset-0 bg-gradient-to-tr from-navy-900/[0.04] via-transparent to-amber-500/[0.06]" />
      <motion.div
        className="absolute -right-24 -top-40 h-[min(520px,90vw)] w-[min(520px,90vw)] rounded-full bg-gradient-to-br from-amber-400/35 to-amber-600/20 blur-3xl"
        animate={{
          scale: [1, 1.12, 1],
          x: [0, -12, 0],
          y: [0, 16, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-32 top-1/3 h-[min(380px,70vw)] w-[min(380px,70vw)] rounded-full bg-gradient-to-tr from-navy-900/18 to-navy-700/10 blur-3xl"
        animate={{
          scale: [1, 1.06, 1],
          x: [0, 20, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-[min(280px,55vw)] w-[min(280px,55vw)] -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl"
        animate={{
          opacity: [0.5, 0.85, 0.5],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-200/30 to-transparent" />
      <svg
        className="absolute inset-0 h-full w-full text-navy-900/[0.08]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/55 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '50% 50%' }}
      />
    </div>
  )
}
