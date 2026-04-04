import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const tiers = [
  {
    name: 'Strategy & roadmap',
    tagline: 'Clarity before you build',
    price: 'From ~$950 CAD',
    cadence: 'Single engagement · 1–2 weeks',
    bestFor: 'Leaders who need an honest read on systems, data, and where AI actually helps.',
    includes: [
      '90-minute working session (ops + systems walkthrough)',
      'Written summary: priorities, risks, and quick wins',
      'High-level architecture options with tradeoffs',
      'Ballpark phases & budget bands for next steps',
    ],
    cta: 'Book a strategy block',
    featured: false,
  },
  {
    name: 'Build sprint',
    tagline: 'Ship something real',
    price: 'Typically $15k–$40k CAD',
    cadence: 'Fixed scope · about 4–10 weeks',
    bestFor: 'First agent, automation workflow, or integration with clear start/end.',
    includes: [
      'Discovery checkpoint + written scope you sign off on',
      'Working pilot in your environment (not a slide deck)',
      'Handoff: runbook, access, and a short Loom-style walkthrough',
      '30 days of fix-it support after go-live',
    ],
    cta: 'Discuss a sprint',
    featured: true,
  },
  {
    name: 'Ongoing partnership',
    tagline: 'Operate & improve',
    price: 'From ~$3.5k / month CAD',
    cadence: 'Monthly retainer · 3-month minimum to start',
    bestFor: 'Production agents, multi-system automation, or analytics that need steady care.',
    includes: [
      'Agreed hours for builds, tuning, and incident response',
      'Monitoring & small improvements as vendors/APIs change',
      'Monthly checkpoint call + short written update',
      'Optional: priority window for urgent break-fix',
    ],
    cta: 'Talk retainers',
    featured: false,
  },
] as const

const addOns = [
  { title: 'Data & integration audit', detail: 'Map sources, gaps, and duplication before you automate.' },
  { title: 'Team workshop (half-day)', detail: 'Hands-on session so staff trust the new workflow.' },
  { title: 'Dealer or franchise rollout', detail: 'Phased template for multi-location adoption.' },
  { title: 'Vendor evaluation support', detail: 'Structured shortlist and POC criteria — not a sales pitch.' },
] as const

export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-b border-stone-200/80 bg-gradient-to-b from-white via-stone-50/70 to-amber-50/25 py-16 md:py-24"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="pricing-heading"
          eyebrow="Engagement models"
          title="Pricing & options"
          description="Indicative Canadian-dollar ranges so you can orient before we scope. Final numbers follow discovery — no surprise invoices."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.06}>
              <Card
                lift={tier.featured ? 'lg' : 'md'}
                className={`flex h-full flex-col ${tier.featured ? 'ring-2 ring-amber-500/35 ring-offset-2 ring-offset-stone-50' : ''}`}
              >
                {tier.featured ? (
                  <p className="mb-3 inline-flex w-fit rounded-full bg-amber-500/15 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
                    Most common
                  </p>
                ) : null}
                <h3 className="font-display text-xl font-semibold text-navy-900">{tier.name}</h3>
                <p className="mt-1 text-sm text-stone-500">{tier.tagline}</p>
                <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-navy-900">{tier.price}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-stone-500">{tier.cadence}</p>
                <p className="mt-4 text-sm text-stone-600">{tier.bestFor}</p>
                <ul className="mt-4 flex-1 space-y-2.5 border-t border-stone-100 pt-4 text-sm text-stone-700">
                  {tier.includes.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true">
                        ✓
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-6 w-full"
                  type="button"
                  variant={tier.featured ? 'primary' : 'secondary'}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {tier.cta}
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="rounded-2xl border border-stone-200/90 bg-gradient-to-br from-stone-50 via-white to-amber-50/20 px-6 py-8 shadow-md shadow-stone-300/25 ring-1 ring-white/50 md:px-10">
            <h3 className="font-display text-center text-lg font-semibold text-navy-900 md:text-xl">
              Add-ons & options
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-stone-600">
              Priced as fixed mini-scopes or folded into a sprint — we decide together.
            </p>
            <ul className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
              {addOns.map((a) => (
                <li
                  key={a.title}
                  className="rounded-xl border border-stone-200/90 bg-gradient-to-br from-white to-stone-50/80 px-4 py-3 shadow-sm shadow-stone-300/20"
                >
                  <p className="font-medium text-navy-900">{a.title}</p>
                  <p className="mt-1 text-sm text-stone-600">{a.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <motion.div
            className="mx-auto mt-12 max-w-2xl rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/[0.07] via-white to-stone-50 p-8 text-center shadow-sm"
            whileHover={{ y: -2, borderColor: 'rgba(212, 145, 59, 0.45)' }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          >
            <p className="text-lg font-medium text-navy-900">Not sure which bucket fits?</p>
            <p className="mt-2 text-stone-600">
              Send a short note — I&apos;ll reply with which model matches and what I&apos;d need to quote
              precisely.
            </p>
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
