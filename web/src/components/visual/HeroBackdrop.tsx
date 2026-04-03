import { motion } from 'framer-motion'

export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-stone-50 via-stone-50 to-stone-100/90" />
      <motion.div
        className="absolute -right-24 -top-40 h-[min(520px,90vw)] w-[min(520px,90vw)] rounded-full bg-amber-500/20 blur-3xl"
        animate={{
          scale: [1, 1.12, 1],
          x: [0, -12, 0],
          y: [0, 16, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-32 top-1/3 h-[min(380px,70vw)] w-[min(380px,70vw)] rounded-full bg-navy-900/10 blur-3xl"
        animate={{
          scale: [1, 1.06, 1],
          x: [0, 20, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <svg
        className="absolute inset-0 h-full w-full text-navy-900/[0.07]"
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
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '50% 50%' }}
      />
    </div>
  )
}
