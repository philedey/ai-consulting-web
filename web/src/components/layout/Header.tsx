import { motion, useScroll, useTransform } from 'framer-motion'
import { useState } from 'react'

const links = [
  { href: '#problem', label: 'Problem' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How I work' },
  { href: '#results', label: 'Results' },
  { href: '#tech', label: 'Tech' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const shadow = useTransform(
    scrollY,
    [0, 72],
    ['0 0 0 0 rgba(0,0,0,0)', '0 12px 40px -14px rgba(26,35,50,0.14)']
  )
  const borderColor = useTransform(
    scrollY,
    [0, 72],
    ['rgba(231, 229, 228, 0.45)', 'rgba(231, 229, 228, 1)']
  )

  return (
    <motion.header
      style={{
        boxShadow: shadow,
        borderBottomColor: borderColor,
      }}
      className="sticky top-0 z-50 border-b border-stone-200/70 bg-gradient-to-b from-white/92 via-amber-50/25 to-white/88 backdrop-blur-md supports-[backdrop-filter]:from-white/88"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <motion.a
          href="#top"
          className="text-sm font-semibold tracking-tight text-navy-900 md:text-base"
          onClick={() => setOpen(false)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Phil Edey
        </motion.a>
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="rounded-md px-3 py-2 text-sm text-stone-600 transition-colors duration-200 hover:bg-stone-100 hover:text-navy-900"
            >
              {label}
            </a>
          ))}
        </nav>
        <motion.button
          type="button"
          className="inline-flex rounded-md p-2 text-navy-900 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          whileTap={{ scale: 0.92 }}
        >
          <span className="sr-only">Menu</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </motion.button>
      </div>
      <motion.div
        id="mobile-nav"
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden border-t border-stone-200 bg-white md:hidden"
      >
        <nav className="flex flex-col px-4 py-3" aria-label="Mobile primary">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="rounded-md px-3 py-3 text-stone-700 hover:bg-stone-50"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </motion.div>
    </motion.header>
  )
}
