import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const groups = [
  {
    label: 'AI & agents',
    items: ['Claude', 'GPT', 'OpenClaw', 'Retell AI', 'LangGraph'],
  },
  {
    label: 'Automation',
    items: ['n8n', 'Zoho One', 'Supabase', 'Apify'],
  },
  {
    label: 'Platforms',
    items: ['Lightspeed Retail', 'RingCentral', 'Netlify'],
  },
  {
    label: 'Development',
    items: ['React', 'TypeScript', 'Python', 'Node.js', 'PostgreSQL'],
  },
  {
    label: 'Infrastructure',
    items: ['Raspberry Pi', 'UniFi', 'Home Assistant'],
  },
] as const

const allItems = groups.flatMap((g) => g.items)
const marqueeItems = [...allItems, ...allItems, ...allItems]

export function TechStack() {
  return (
    <section
      id="tech"
      className="border-b border-stone-200/80 bg-gradient-to-br from-white via-stone-50/40 to-amber-50/15 py-16 md:py-24"
      aria-labelledby="tech-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="tech-heading"
          eyebrow="Toolkit"
          title="Technologies I work with"
          description="Labels, not a billboard — the stack changes to fit the problem."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <Reveal key={g.label}>
              <div className="h-full rounded-xl border border-stone-200/90 bg-gradient-to-br from-stone-50 via-white to-amber-50/20 p-6 shadow-sm shadow-stone-300/20 ring-1 ring-white/40 transition-shadow duration-300 hover:shadow-md hover:shadow-navy-900/5">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-navy-900">{g.label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item, j) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: '-5%' }}
                      transition={{ delay: j * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -2, borderColor: 'rgba(212, 145, 59, 0.45)' }}
                      className="rounded-md border border-stone-200 bg-white px-3 py-1 text-sm text-stone-700"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-2xl border border-navy-700/80 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 py-4 shadow-xl shadow-navy-950/40 ring-1 ring-amber-500/15">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-navy-950 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-navy-950 to-transparent" />
            <div className="animate-marquee-slow flex w-max gap-10 px-6">
              {marqueeItems.map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="whitespace-nowrap text-sm font-medium tracking-wide text-stone-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
