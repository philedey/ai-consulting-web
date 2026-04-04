import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const items = [
  {
    title: 'Systems that do not talk',
    body: 'Your team is drowning in manual data entry between systems that do not talk to each other.',
  },
  {
    title: 'Decisions on gut feel',
    body: 'You are making inventory decisions on gut feel because your data is scattered across many locations.',
  },
  {
    title: 'Slow, painful workflows',
    body: 'Your warranty claims take too long to process. Your dealers are frustrated. Your team is buried.',
  },
  {
    title: 'AI without the $200K pitch',
    body: 'You know AI could help, but every vendor wants a fortune and a multi-year runway.',
  },
] as const

export function Problems() {
  return (
    <section
      id="problem"
      className="border-b border-stone-200/80 bg-gradient-to-b from-white via-stone-50/90 to-amber-50/25 py-16 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)] md:py-24"
      aria-labelledby="problem-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="problem-heading"
          eyebrow="Sound familiar?"
          title="The problems I fix"
          description="Short version: I connect operations, data, and AI so your business runs calmer and faster."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <Card className="h-full">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-navy-800 to-navy-950 text-sm font-bold text-amber-400 shadow-md shadow-navy-900/30 ring-1 ring-white/10">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-stone-600">{item.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
