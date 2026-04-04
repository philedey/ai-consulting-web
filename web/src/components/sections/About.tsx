import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section
      id="about"
      className="border-b border-stone-200/80 bg-gradient-to-b from-stone-100/70 via-amber-50/30 to-stone-50 py-16 md:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="about-heading"
          eyebrow="Who you are hiring"
          title="About"
          description="The technical person you wish you had on staff — without the overhead of a big firm."
        />
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[220px_1fr] md:items-start">
          <Reveal>
            <div className="relative mx-auto w-48 max-w-full md:mx-0 md:w-full">
              <motion.div
                className="absolute -inset-[3px] rounded-2xl opacity-80 blur-md"
                style={{
                  background:
                    'conic-gradient(from 120deg, rgba(212,145,59,0.45), rgba(26,35,50,0.35), rgba(212,145,59,0.4), rgba(36,48,68,0.4))',
                }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              />
              <motion.div
                className="relative flex aspect-square w-full items-center justify-center rounded-2xl border border-stone-200/80 bg-white text-center text-sm text-stone-500 shadow-inner"
                role="img"
                aria-label="Placeholder for professional headshot — swap in your photo later"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              >
                Headshot
                <br />
                placeholder
              </motion.div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-5 text-stone-600">
              <p className="text-lg font-medium text-navy-900">
                I&apos;m Phil Edey. I run AI and automation strategy for one of Canada&apos;s largest hot tub
                manufacturers — a team of one managing the stack across 200+ dealers and ~15 corporate
                stores.
              </p>
              <p>
                I got into this work by solving real problems: inventory chaos across stores, warranty
                claims buried in email, and dealers who could not get the data they needed. Every system I
                build for clients comes from something I have already shipped and battle-tested in
                production.
              </p>
              <p>
                When I&apos;m not building agents, I&apos;m on an acreage west of Edmonton watching my daughter
                play competitive volleyball, or tinkering with home automation projects my family tolerates
                with varying degrees of enthusiasm.
              </p>
              <p className="text-sm text-stone-500">
                Serving Edmonton, Stony Plain, Spruce Grove, Sherwood Park, Red Deer, Calgary, and remote
                engagements across Canada.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
