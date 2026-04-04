import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'

const steps = [
  {
    title: 'Discovery',
    body: 'I learn your operations, pain points, and existing systems. No generic questionnaires — I dig into your actual workflows.',
  },
  {
    title: 'Architecture',
    body: 'I design a solution using the right tools for your situation. Options with tradeoffs — not a one-size-fits-all pitch.',
  },
  {
    title: 'Build & pilot',
    body: 'Iterative builds starting with a pilot. You see working software in weeks, with real data and real results.',
  },
  {
    title: 'Operate & optimize',
    body: 'I do not build and disappear. Ongoing support, monitoring, and optimization as your business evolves.',
  },
] as const

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.06 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Process() {
  return (
    <section
      id="process"
      className="border-b border-stone-200/80 bg-gradient-to-b from-white via-stone-50/50 to-white py-16 md:py-24"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="process-heading"
          eyebrow="Engagements"
          title="How I work"
          description="A straight line from messy reality to something your team can run."
        />
        <motion.ol
          className="relative mx-auto max-w-3xl space-y-8 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-1rem)] before:w-[2px] before:rounded-full before:bg-gradient-to-b before:from-amber-400/70 before:via-amber-500/25 before:to-stone-300/80 before:shadow-[0_0_12px_rgba(212,145,59,0.15)] md:before:left-[19px]"
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-8%' }}
        >
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              variants={itemVariants}
              className="relative flex gap-6 pl-2 md:gap-8"
            >
                <motion.span
                  className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy-800 to-navy-950 text-sm font-semibold text-amber-400 shadow-lg shadow-navy-900/35 ring-2 ring-amber-500/20 md:h-10 md:w-10"
                aria-hidden="true"
                whileHover={{ scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                {i + 1}
              </motion.span>
              <div className="pb-2">
                <h3 className="text-lg font-semibold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-stone-600">{step.body}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
