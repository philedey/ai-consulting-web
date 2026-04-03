import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const models = [
  {
    title: 'Project-based',
    body: 'Fixed-scope builds with clear deliverables. Typically 4–12 weeks. Best for a first agent, automation build-out, or integration sprint.',
  },
  {
    title: 'Monthly retainer',
    body: 'Ongoing optimization, monitoring, and support for production systems that need continuous attention.',
  },
  {
    title: 'Strategy session',
    body: 'A 90-minute deep dive into operations and AI readiness. You leave with a prioritized roadmap and architecture recommendation.',
  },
] as const

export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-b border-stone-200 bg-white py-16 md:py-24"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="pricing-heading"
          eyebrow="Engagement models"
          title="Pricing"
          description="No rate card on the site — we pick the shape of the work first."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {models.map((m) => (
            <Reveal key={m.title}>
              <Card className="h-full">
                <h3 className="text-lg font-semibold text-navy-900">{m.title}</h3>
                <p className="mt-3 text-stone-600">{m.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <motion.div
            className="mx-auto mt-12 max-w-2xl rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/[0.07] via-white to-stone-50 p-8 text-center shadow-sm"
            whileHover={{ y: -2, borderColor: 'rgba(212, 145, 59, 0.45)' }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          >
            <p className="text-lg font-medium text-navy-900">Let&apos;s figure out the right fit.</p>
            <p className="mt-2 text-stone-600">Book a free intro call — no chatbot gatekeepers.</p>
            <Button
              className="mt-6"
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact me
            </Button>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
