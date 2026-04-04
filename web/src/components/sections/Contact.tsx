import { motion } from 'framer-motion'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ok' | 'error'>('idle')

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('submitting')
    const data = new FormData(form)
    const body = new URLSearchParams()
    data.forEach((value, key) => {
      body.append(key, typeof value === 'string' ? value : value.name)
    })
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    })
      .then((res) => {
        if (res.ok) setStatus('ok')
        else setStatus('error')
      })
      .catch(() => setStatus('error'))
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 py-16 text-stone-100 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-amber-500/[0.07] via-transparent to-navy-800/30" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-gradient-to-br from-amber-400/20 to-amber-600/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-gradient-to-tr from-navy-700/50 to-navy-950/40 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Tell me what you are fixing"
          description="I read every message personally — no chatbots, no outsourced intake."
          tone="dark"
        />
        <Reveal>
          <div className="mx-auto grid max-w-4xl gap-10 lg:grid-cols-2">
            <motion.div
              className="space-y-4 text-stone-300"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>
                <span className="font-medium text-white">Email:</span>{' '}
                <a className="text-amber-500 hover:text-amber-400" href="mailto:hello@yourdomain.com">
                  hello@yourdomain.com
                </a>
              </p>
              <p>
                <span className="font-medium text-white">Location:</span> Stony Plain, Alberta, Canada
              </p>
              <p>
                <span className="font-medium text-white">LinkedIn:</span>{' '}
                <a
                  className="text-amber-500 hover:text-amber-400"
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Add your profile link
                </a>
              </p>
            </motion.div>

            <motion.div
              className="relative overflow-hidden rounded-2xl bg-navy-800/50 p-6 ring-1 ring-amber-500/15 backdrop-blur-sm md:p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{ boxShadow: '0 0 44px -10px rgba(212, 145, 59, 0.22)' }}
                animate={{ opacity: [0.25, 0.55, 0.25] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                className="relative space-y-4"
                onSubmit={onSubmit}
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Do not fill this out: <input name="bot-field" />
                  </label>
                </p>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-200">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-1 w-full rounded-md border border-navy-700 bg-navy-800 px-3 py-2 text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-200">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1 w-full rounded-md border border-navy-700 bg-navy-800 px-3 py-2 text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-stone-200">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    className="mt-1 w-full rounded-md border border-navy-700 bg-navy-800 px-3 py-2 text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-200">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="mt-1 w-full rounded-md border border-navy-700 bg-navy-800 px-3 py-2 text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
                  {status === 'submitting' ? 'Sending…' : 'Send message'}
                </Button>
                {status === 'ok' ? (
                  <p className="text-sm text-amber-400" role="status">
                    Thanks — I will reply personally.
                  </p>
                ) : null}
                {status === 'error' ? (
                  <p className="text-sm text-red-300" role="alert">
                    Something went wrong. Email me directly instead.
                  </p>
                ) : null}
              </form>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
