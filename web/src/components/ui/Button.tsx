import { motion, type HTMLMotionProps } from 'framer-motion'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-b from-amber-400 to-amber-600 text-navy-950 hover:from-amber-500 hover:to-amber-600 focus-visible:outline-amber-500 shadow-md shadow-amber-700/25 ring-1 ring-amber-400/40',
  secondary:
    'border border-navy-900/15 bg-gradient-to-b from-white to-stone-50 text-navy-900 shadow-sm shadow-stone-300/30 hover:border-amber-500/30 hover:from-stone-50 hover:to-white focus-visible:outline-amber-500',
  ghost: 'text-navy-900 hover:bg-gradient-to-r hover:from-navy-900/[0.04] hover:to-amber-500/[0.06] focus-visible:outline-amber-500',
}

type Props = HTMLMotionProps<'button'> & {
  variant?: Variant
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: Props) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -2, transition: { type: 'spring', stiffness: 500, damping: 22 } }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`.trim()}
      {...props}
    />
  )
}
