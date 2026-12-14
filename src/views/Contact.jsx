import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import Rise, { item } from '../components/Rise'
import Magnetic from '../components/Magnetic'

const FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  { name: 'message', label: 'Message', multiline: true }
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [opened, setOpened] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  // There is no mail server behind this site, so the message goes out through the visitor's own email app.
  const send = (event) => {
    event.preventDefault()
    const body = `${form.message}\n\nFrom ${form.name}`
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setOpened(false)
  }

  return (
    <div className="contact">
      <h2 className="sr-only">Contact</h2>
      <Rise className="card contact-grid" delay={0.5}>
        <motion.div variants={item}>
          <p className="contact-note serif">Got a role, a project or a question?</p>
          <a className="email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          <div className="actions">
            <Magnetic>
              <button type="button" className="btn btn-solid copy-btn" onClick={copy}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? 'done' : 'copy'} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.18 }}>
                    {copied ? 'Email copied' : 'Copy email'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </Magnetic>
            <a className="btn" href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <p className="quiet"><a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a><br />{personalInfo.location}</p>
        </motion.div>

        <motion.form variants={item} onSubmit={send}>
          {FIELDS.map(({ multiline, label, ...field }) => {
            const Control = multiline ? 'textarea' : 'input'
            return (
              <label key={field.name}>
                <span>{label}</span>
                <Control {...field} rows={multiline ? 4 : undefined} required value={form[field.name]} onChange={change} />
              </label>
            )
          })}
          <button type="submit" className="btn btn-solid">Write email</button>
          <p className="form-status" role="status">
            {opened ? 'Your email app should open with this message. If it doesn’t, copy the address and send it yourself.' : ''}
          </p>
        </motion.form>
      </Rise>
    </div>
  )
}
