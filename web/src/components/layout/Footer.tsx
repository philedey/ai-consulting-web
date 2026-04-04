import { motion } from 'framer-motion'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <motion.footer
      className="border-t border-stone-300/60 bg-gradient-to-b from-stone-100 via-stone-100 to-stone-200/50"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="text-sm text-stone-600">
          <p className="font-medium text-navy-900">Phil Edey</p>
          <p>Stony Plain, Alberta, Canada</p>
          <p className="mt-1">© {year} Phil Edey. All rights reserved.</p>
        </div>
        <p className="text-sm text-stone-500">Built with AI, operated by a human.</p>
        <motion.a
          href="#top"
          className="text-sm font-medium text-amber-600 hover:text-amber-500"
          whileHover={{ x: -3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
          Back to top
        </motion.a>
      </div>
    </motion.footer>
  )
}
