import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useCountUp } from '../../hooks/useCountUp'
import { Button } from '../ui/Button'
import { HeroBackdrop } from '../visual/HeroBackdrop'

const ROTATING_LINES = [
  'Inventory that finally tells the truth.',
  'Warranty queues that clear instead of stall.',
  'Reporting your dealers actually trust.',
  'Voice coverage when the shop is closed.',
] as const

const headline = 'I build AI systems that actually work.'.split(' ')

function HeroStat({
  label,
  end,
  suffix = '',
  duration = 1600,
}: {
  label: string
  end: number
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const n = useCountUp(end, duration, inView)
  return (
    <motion.div
      ref={ref}
      className="rounded-xl border border-stone-200/80 bg-gradient-to-br from-white/95 via-white/85 to-amber-50/40 px-4 py-4 shadow-md shadow-stone-400/15 ring-1 ring-white/50 backdrop-blur-md md:px-5"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="font-display text-2xl font-semibold tabular-nums tracking-tight text-navy-900 md:text-3xl">
        {n.toLocaleString('en-CA')}
        {suffix}
      </p>
      <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">{label}</p>
    </motion.div>
  )
}

export function Hero() {
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setLineIndex((i) => (i + 1) % ROTATING_LINES.length)
    }, 4200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-stone-200"
      aria-labelledby="hero-heading"
    >
      <HeroBackdrop />
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-28">
        <motion.p
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-amber-600"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-amber-500 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
          </span>
          Based in Stony Plain, AB — serving Western Canada and beyond
        </motion.p>

        <h1
          id="hero-heading"
          className="font-display max-w-4xl text-4xl font-semibold tracking-tight text-navy-900 md:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
        >
          {headline.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className="inline-block pr-[0.28em] last:pr-0"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.08 + i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="mt-6 max-w-2xl text-lg text-stone-600 md:text-xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          AI agents, automation, and analytics for Canadian manufacturers, distributors, and service
          businesses — especially teams juggling dealers, inventory, and operations that do not talk to
          each other.
        </motion.p>

        <div className="relative mt-8 min-h-[3rem] md:min-h-[3.25rem]">
          <AnimatePresence mode="wait">
            <motion.p
              key={ROTATING_LINES[lineIndex]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 max-w-xl text-base font-medium text-navy-800 md:text-lg"
              aria-live="polite"
            >
              <span className="text-amber-600">→</span> {ROTATING_LINES[lineIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.55 }}
        >
          <Button
            type="button"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Let&apos;s talk
          </Button>
          <Button
            variant="secondary"
            type="button"
            onClick={() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See what I build
          </Button>
        </motion.div>

        <motion.div
          className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <HeroStat label="Dealers supported" end={200} suffix="+" />
          <HeroStat label="Corporate stores in scope" end={15} suffix="+" />
          <HeroStat label="SKUs under watch (sample)" end={4800} suffix="+" />
          <HeroStat label="Human in the loop" end={1} />
        </motion.div>
      </div>
    </section>
  )
}
