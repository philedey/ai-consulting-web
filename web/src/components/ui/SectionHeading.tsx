import { motion } from 'framer-motion'

type Props = {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  /** Use on dark sections (e.g. contact band). */
  tone?: 'light' | 'dark'
}

export function SectionHeading({ id, eyebrow, title, description, tone = 'light' }: Props) {
  const dark = tone === 'dark'
  const words = title.split(' ')

  return (
    <header id={id} className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow ? (
        <motion.p
          className={`mb-2 text-xs font-semibold uppercase tracking-wider ${dark ? 'text-amber-400' : 'bg-gradient-to-r from-amber-700 to-amber-500 bg-clip-text text-transparent'}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.p>
      ) : null}
      <h2
        className={`font-display text-3xl font-semibold tracking-tight md:text-4xl ${dark ? 'text-white' : 'text-navy-900'}`}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block pr-[0.28em] last:pr-0"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-12%' }}
            transition={{
              duration: 0.42,
              delay: i * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        ))}
      </h2>
      {description ? (
        <motion.p
          className={`mt-4 md:text-lg ${dark ? 'text-stone-300' : 'text-stone-600'}`}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          {description}
        </motion.p>
      ) : null}
    </header>
  )
}
