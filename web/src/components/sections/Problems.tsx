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
      className="border-b border-stone-200 bg-white py-16 md:py-24"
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
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-sm font-bold text-amber-500">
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
