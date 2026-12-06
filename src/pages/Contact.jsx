import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition.jsx'
import Seo from '../components/ui/Seo.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { MailIcon } from '../components/ui/Icons.jsx'
import { person } from '../data/site.js'

// Formspree form ID from the environment. When empty the form opens the
// visitor's mail app instead (mailto fallback).
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID

const field = 'w-full rounded-xl border border-gold/25 bg-night/60 px-4 py-3 text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message.trim()) {
      setStatus('error'); setError('Please fill in your name, a valid email and a message.'); return
    }
    if (!FORMSPREE_ID) {
      // Fallback: open the mail app with the message filled in
      const subject = encodeURIComponent(`Website message from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
      window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`
      setStatus('success')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
      setError(`Sorry, the message did not go through. You can email ${person.email} directly.`)
    }
  }

  return (
    <PageTransition className="page-wrap">
      <Seo path="/contact" title="Contact" description="Get in touch with Prof. Niteshkumar Yadav about teaching, research or collaboration." />
      <SectionHeading eyebrow="Contact" title="Let us talk" lead="For teaching, research, collaboration or the books, send a note." />

      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="glass p-6 sm:p-8">
          <form onSubmit={onSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-ivory/80">Name</label>
              <input id="name" name="name" autoComplete="name" required value={form.name} onChange={update('name')} className={field} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-ivory/80">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update('email')} className={field} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-ivory/80">Message</label>
              <textarea id="message" name="message" rows={6} required value={form.message} onChange={update('message')} className={field} placeholder="How can I help?" />
            </div>
            <button type="submit" className="btn-gold w-full sm:w-auto" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : FORMSPREE_ID ? 'Send message' : 'Send via email app'}
            </button>
            <div aria-live="polite">
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold-light">
                    {FORMSPREE_ID ? 'Thank you. Your message has been sent.' : 'Your email app should open with the message ready to send.'}
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="err" role="alert" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <div className="glass p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">Email</h2>
            <a href={`mailto:${person.email}`} className="mt-3 inline-flex items-center gap-3 break-all text-gold-light hover:text-gold">
              <MailIcon /> {person.email}
            </a>
          </div>
          <div className="glass p-6 sm:p-8">
            <h2 className="mb-4 text-2xl font-semibold">Elsewhere</h2>
            <SocialLinks withLabels />
          </div>
        </Reveal>
      </div>
    </PageTransition>
  )
}
