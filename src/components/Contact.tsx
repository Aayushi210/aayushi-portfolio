import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { contactForm, links, person } from '../content'
import Magnetic from './Magnetic'
import MaskText from './MaskText'

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const ease = [0.16, 1, 0.3, 1] as const

function validate(data: { name: string; email: string; message: string }): Errors {
  const e: Errors = {}
  if (!data.name.trim()) e.name = 'Add your name so Aayushi knows who is writing.'
  if (!data.email.trim()) e.email = 'Add an email address for the reply.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) e.email = 'This email address looks incomplete. Check it and try again.'
  if (data.message.trim().length < 10) e.message = 'Write a little more, at least 10 characters.'
  return e
}

function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const configured = Boolean(contactForm.formspreeEndpoint || contactForm.web3formsKey)

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const form = ev.currentTarget
    const fd = new FormData(form)
    if (fd.get('company_site')) return // spam trap
    const data = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      topic: String(fd.get('topic') ?? ''),
      message: String(fd.get('message') ?? ''),
    }
    const errs = validate(data)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)
      first?.focus()
      return
    }

    if (!configured) {
      if (links.email) {
        const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)
        const subject = encodeURIComponent(data.topic ? `Portfolio enquiry: ${data.topic}` : 'Portfolio enquiry')
        window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
        setStatus('sent')
      } else {
        setStatus('error')
      }
      return
    }

    setStatus('sending')
    try {
      let res: Response
      if (contactForm.web3formsKey) {
        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: contactForm.web3formsKey,
            subject: `New message from ${data.name} via portfolio`,
            ...data,
          }),
        })
      } else {
        res = await fetch(contactForm.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        })
      }
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const field = (name: keyof Errors) => ({
    name,
    id: `f-${name}`,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
    onChange: () => errors[name] && setErrors((e) => ({ ...e, [name]: undefined })),
  })

  return (
    <motion.form
      className="cform"
      noValidate
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease }}
      style={{ transformPerspective: 1200 }}
    >
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="sent"
            className="cform-done"
            initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease }}
            role="status"
          >
            <h3>Message sent</h3>
            <p>Thanks for writing. Aayushi will reply to the email address you gave.</p>
            <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
              Write another message
            </button>
          </motion.div>
        ) : (
          <motion.div key="fields" exit={{ opacity: 0, filter: 'blur(6px)' }} transition={{ duration: 0.3 }}>
            <div className="cform-row">
              <div className="cfield">
                <label htmlFor="f-name">Your name</label>
                <input {...field('name')} type="text" autoComplete="name" />
                {errors.name && <span className="cerr" id="e-name">{errors.name}</span>}
              </div>
              <div className="cfield">
                <label htmlFor="f-email">Email</label>
                <input {...field('email')} type="email" autoComplete="email" inputMode="email" />
                {errors.email && <span className="cerr" id="e-email">{errors.email}</span>}
              </div>
            </div>
            <fieldset className="topics">
              <legend>What is it about?</legend>
              {['A project', 'A job role', 'Something else'].map((t, i) => (
                <label key={t} className="topic">
                  <input type="radio" name="topic" value={t} defaultChecked={i === 0} />
                  <span>{t}</span>
                </label>
              ))}
            </fieldset>
            <div className="cfield">
              <label htmlFor="f-message">Message</label>
              <textarea {...field('message')} rows={5} />
              {errors.message && <span className="cerr" id="e-message">{errors.message}</span>}
            </div>
            <input className="trap" type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden />
            <div className="cform-foot">
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status === 'error' && (
                <p className="cerr" role="alert">
                  {configured || links.email ? (
                    'The message did not go through. Check your connection and send it again.'
                  ) : (
                    <>
                      Messages from this form are not switched on yet. Reach {person.firstName} on{' '}
                      <a href={links.linkedin} target="_blank" rel="noreferrer">
                        LinkedIn
                      </a>{' '}
                      for now.
                    </>
                  )}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  )
}

export default function Contact() {
  const year = new Date().getFullYear()
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display contact-title">
          <MaskText inView lines={["Let's build", <em key="e">something.</em>]} />
        </h2>
        <p className="lede">
          Open to new roles, freelance projects and good conversations about AI and software. Send a message and I will get back to you.
        </p>
        <ContactForm />
        <div className="contact-links">
          <Magnetic>
            <a className="btn btn-ghost" href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn-ghost" href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn-ghost" href={links.leetcode} target="_blank" rel="noreferrer">
              LeetCode
            </a>
          </Magnetic>
          {links.email && (
            <Magnetic>
              <a className="btn btn-ghost" href={`mailto:${links.email}`}>
                Email
              </a>
            </Magnetic>
          )}
        </div>
        <footer className="footer">
          <span>
            © {year} {person.firstName} {person.lastName}
          </span>
          <span>Designed and built with React, Three.js and Framer Motion</span>
        </footer>
      </div>
    </section>
  )
}
