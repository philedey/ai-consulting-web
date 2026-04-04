import { AnimatePresence, motion } from 'framer-motion'
import { useId, useState } from 'react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const services = [
  {
    title: 'AI agent development',
    summary:
      'Autonomous agents that monitor, analyse, and act on your business data around the clock — inventory, warranty triage, customer service, lead routing.',
    detail:
      'Built on proven open-source frameworks and deployed where you need them. I build agents that work around the clock so your team can focus on what humans do best.',
  },
  {
    title: 'Business automation',
    summary:
      'End-to-end workflow automation connecting your CRM, POS, ERP, and communication tools — fewer copy-paste bridges, fewer mistakes.',
    detail:
      'Deep experience in the Zoho ecosystem (CRM, Desk, Books, Mail, Analytics) and n8n orchestration for multi-system processes. If your team copies data from one system to another, I can probably eliminate that.',
  },
  {
    title: 'Analytics & BI strategy',
    summary:
      'Centralized reporting across multi-location operations — KPI dashboards, inventory intelligence, sales performance.',
    detail:
      'Data quality audits and remediation when the numbers cannot be trusted. You cannot manage what you cannot measure. I make sure you can measure what matters.',
  },
  {
    title: 'AI voice & communication',
    summary:
      'AI-powered phone receptionists and service agents with CRM and ticketing integration.',
    detail:
      '24/7 call handling, appointment scheduling, and lead qualification. Never miss another call. Your AI receptionist works nights, weekends, and holidays.',
  },
] as const

export function Services() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section
      id="services"
      className="border-b border-stone-200/80 bg-gradient-to-b from-amber-50/60 via-stone-100 to-stone-100/95 py-16 md:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="services-heading"
          eyebrow="What I do"
          title="Services"
          description="Practical builds — pilots first, production when you are ready."
        />
        <ul className="mx-auto max-w-3xl space-y-3">
          {services.map((s, i) => {
            const panelId = `${baseId}-panel-${i}`
            const headerId = `${baseId}-header-${i}`
            const expanded = open === i
            return (
              <Reveal key={s.title}>
                <motion.li
                  layout
                  className="overflow-hidden rounded-xl border border-stone-200/90 bg-gradient-to-br from-white via-white to-stone-50/80 shadow-md shadow-stone-300/20 ring-1 ring-white/50"
                  transition={{ layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
                >
                  <h3>
                    <button
                      type="button"
                      id={headerId}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-navy-900 transition-colors hover:bg-stone-50/80"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpen(expanded ? null : i)}
                    >
                      <span>{s.title}</span>
                      <motion.span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-lg font-normal text-amber-700"
                        animate={{ rotate: expanded ? 45 : 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                        aria-hidden="true"
                      >
                        +
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={headerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-stone-100"
                      >
                        <div className="px-5 pb-5 pt-3">
                          <p className="text-stone-600">{s.summary}</p>
                          <p className="mt-3 text-stone-600">{s.detail}</p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.li>
              </Reveal>
            )
          })}
        </ul>
        <motion.p
          className="mx-auto mt-10 max-w-2xl text-center text-sm text-stone-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.45 }}
        >
          Each section expands in place so you can skim fast or read the full picture — no jumping around
          the page unless you want to.
        </motion.p>
      </div>
    </section>
  )
}
