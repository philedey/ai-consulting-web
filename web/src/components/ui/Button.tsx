import { motion, type HTMLMotionProps } from 'framer-motion'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

const variants: Record<Variant, string> = {
  primary:
    'bg-amber-500 text-navy-950 hover:bg-amber-600 focus-visible:outline-amber-500 shadow-md shadow-amber-600/15',
  secondary:
    'border border-navy-900/20 bg-white text-navy-900 hover:border-navy-900/40 hover:bg-stone-50 focus-visible:outline-amber-500',
  ghost: 'text-navy-900 hover:bg-navy-900/5 focus-visible:outline-amber-500',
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
