import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const studies = [
  {
    title: 'Inventory intelligence agent',
    before:
      'A Canadian manufacturer with 15 retail locations and 4,800+ SKUs had no centralized inventory visibility.',
    after:
      'Built an autonomous agent monitoring 50,000 inventory positions. Day one: 719 critical issues flagged (negative inventory, stockouts, stale POs). Within two weeks: real-time alerts instead of “we do not know.”',
    metrics: ['50,000 positions monitored', '719 issues on day one', '2 weeks to live alerts'],
    tech: 'Edge hardware, retail POS API, agent framework, telephony alerts',
  },
  {
    title: 'Warranty pipeline automation',
    before: 'An OEM processing hundreds of warranty claims monthly through email and spreadsheets.',
    after:
      'A six-stage agent pipeline: eligibility, parts sourcing, approvals, shipment tracking, reimbursement, and fraud signals. Every claim scored with confidence and risk so humans spend time on the exceptions.',
    metrics: ['Six-agent pipeline', 'Confidence + fraud scoring', 'Target: ~60% faster handling'],
    tech: 'CRM, ticketing, email ingestion, custom scoring',
  },
  {
    title: 'AI search visibility (GEO)',
    before:
      'A national brand was invisible on AI search — major assistants surfaced competitors first.',
    after:
      'Generative engine optimization roadmap targeting meaningful share of voice. Schema, structured FAQs, and content architecture tuned for citation — tracked across major AI platforms.',
    metrics: ['18–20% share-of-voice goal', 'Schema + FAQ systems', 'Cross-platform tracking'],
    tech: 'Structured data, content model, measurement',
  },
] as const

export function CaseStudies() {
  return (
    <section
      id="results"
      className="border-b border-stone-200/80 bg-gradient-to-b from-stone-100/90 via-amber-50/20 to-stone-50 py-16 md:py-24"
      aria-labelledby="results-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="results-heading"
          eyebrow="Anonymized outcomes"
          title="Results from the field"
          description="Real numbers from production work — framed so clients stay private."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {studies.map((cs) => (
            <Reveal key={cs.title}>
              <Card lift="lg" className="flex h-full flex-col">
                <h3 className="text-lg font-semibold text-navy-900">{cs.title}</h3>
                <p className="mt-3 text-sm font-medium text-stone-500">Before</p>
                <p className="mt-1 text-stone-600">{cs.before}</p>
                <p className="mt-4 text-sm font-medium text-amber-600">After</p>
                <p className="mt-1 text-stone-600">{cs.after}</p>
                <ul className="mt-4 space-y-1 text-sm text-navy-900">
                  {cs.metrics.map((m) => (
                    <li key={m} className="flex gap-2">
                      <span className="text-amber-600" aria-hidden="true">
                        ·
                      </span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-stone-500">Tech: {cs.tech}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
