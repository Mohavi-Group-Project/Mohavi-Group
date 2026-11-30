import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import { businesses, contact } from '../data.js'

const empty = { name: '', email: '', phone: '', company: '', business: 'General enquiry', message: '' }

// Paste your Formspree form endpoint here (https://formspree.io/f/XXXXXXX)
// or set VITE_FORMSPREE_ENDPOINT in your environment.
const FORM_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/YOUR_FORM_ID'

function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[14.3px] font-semibold leading-[22px]">{label}{required && ' *'}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-sm text-red-700">{error}</span>}
    </label>
  )
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    if (status !== 'sending') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.message.trim()) next.message = 'Tell us about your enquiry.'
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`Form submit failed: ${res.status}`)
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Hero height={435} position="center top">
        <p className="text-[11px] leading-4 lg:absolute lg:left-[66px] lg:top-[27px]"><Link to="/">Home</Link> &nbsp;/&nbsp; Contact Us</p>
        <p className="eyebrow text-gold lg:absolute lg:left-[66px] lg:top-[86px]">Contact Mohavi Group</p>
        <h1 className="text-[30px] leading-[36px] sm:text-[36px] sm:leading-[42px] lg:absolute lg:left-[66px] lg:top-[116px] lg:text-[44px] lg:leading-[52.5px]">Let’s build lasting<br />value, together.</h1>
        <p className="text-[14px] leading-[21px] sm:text-[15px] lg:absolute lg:left-[66px] lg:top-[244px] lg:leading-6">Have a question, a business enquiry or a partnership in mind?<br />Connect with Mohavi Group.</p>
      </Hero>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 lg:grid-cols-[431.5px_1fr] lg:gap-0 lg:py-0 lg:pb-[45.2px] lg:pl-[66px] lg:pr-[66.5px] lg:pt-[48px]">
          <div>
            <p className="eyebrow mt-[5px]">Let’s connect</p>
            <h2 className="mt-[12px] text-[32px] leading-[40px]">Start a conversation.</h2>
            <p className="mt-[18px] max-w-[470px] text-[16px] leading-[23px]">From business enquiries to partnerships, we’re here to<br />help you take the next step.</p>

            <div className="relative mt-[47px] min-h-[380px] overflow-hidden bg-deep text-white">
              <iframe
                title="Map to Mohavi Group office"
                src="https://maps.google.com/maps?q=6%20Sunninghill%20Office%20Park%2C%201%20Peltier%20Drive%2C%20Sunninghill%2C%20Sandton%2C%20Gauteng%2C%202191&z=15&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                tabIndex={-1}
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-deep/70" />
              <div className="relative z-10 px-7 pb-8 pt-[30px]">
              <div className="flex gap-[19px]"><MapPin className="mt-[2px] shrink-0" size={26} strokeWidth={1.3} /><div><p className="text-[17px] font-semibold leading-5">Visit us</p><p className="mt-[8px] text-[15px] leading-[18.5px]">{contact.address[0]}<br />{contact.address[1]}</p></div></div>
              <div className="mt-[36px] flex gap-[19px]"><Phone className="mt-[2px] shrink-0" size={26} strokeWidth={1.3} /><div><p className="text-[17px] font-semibold leading-5">Call us</p><p className="mt-[8px] text-[15px] leading-[18.5px]">{contact.phone}</p></div></div>
              <div className="mt-[51px] flex gap-[19px]"><Mail className="mt-[2px] shrink-0" size={26} strokeWidth={1.3} /><div><p className="text-[17px] font-semibold leading-5">Email us</p><p className="mt-[8px] text-[17px] leading-[22px]">{contact.email}</p></div></div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=6+Sunninghill+Office+Park,+1+Peltier+Drive,+Sunninghill,+Sandton,+Gauteng,+2191"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[30px] inline-flex items-center gap-2 text-[14px] font-medium text-gold underline-offset-4 hover:underline"
              >
                Get directions <ArrowRight size={16} strokeWidth={1.5} />
              </a>
              </div>
            </div>

            <p className="eyebrow mt-[36.5px] text-[12px]!">Strength &nbsp;|&nbsp; Wisdom &nbsp;|&nbsp; Unity</p>
            <p className="mt-[16px] max-w-[470px] text-[16px] leading-[23px]">Nine business units. One shared commitment to lasting<br />value.</p>
          </div>

          <form onSubmit={submit} noValidate className="bg-white p-8 lg:ml-[72.5px]">
            <h2 className="-mt-[1px] text-[30px] leading-[40px]">Send us an enquiry</h2>
            <p className="mt-[5px] text-[15px] leading-[22px] text-muted">Tell us how we can help. Fields marked * are required.</p>
            {status === 'sent' && <p role="status" className="mt-4 border border-gold bg-gold/10 p-3 text-[15px]">Enquiry sent. We’ll respond as soon as we can.</p>}
            {status === 'error' && <p role="alert" className="mt-4 border border-red-300 bg-red-50 p-3 text-[15px] text-red-700">Something went wrong sending your enquiry. Please try again or email us directly at {contact.email}.</p>}

            <div className="mt-[18px] grid gap-x-5 gap-y-[19.2px] md:grid-cols-2">
              <Field label="Full name" required error={errors.name}><input className="field" placeholder="Your full name" value={form.name} onChange={set('name')} /></Field>
              <Field label="Email address" required error={errors.email}><input type="email" className="field" placeholder="you@company.com" value={form.email} onChange={set('email')} /></Field>
              <Field label="Phone number"><input type="tel" className="field" placeholder="Your phone number" value={form.phone} onChange={set('phone')} /></Field>
              <Field label="Company"><input className="field" placeholder="Your company or organisation" value={form.company} onChange={set('company')} /></Field>
            </div>
            <div className="mt-[18.8px]">
              <Field label="Business of interest">
                <select className="field text-muted" value={form.business} onChange={set('business')}>
                  <option>General enquiry</option>
                  {businesses.map((b) => (<option key={b.key}>{b.name}</option>))}
                </select>
              </Field>
            </div>
            <div className="mt-[19px]">
              <Field label="Message" required error={errors.message}><textarea className="field h-[112px] resize-none py-3 leading-[22px]" placeholder="Tell us about your enquiry..." value={form.message} onChange={set('message')} /></Field>
            </div>

            <p className="mt-[20px] text-[13px] leading-[20px] text-muted">We’ll use your details to respond to your enquiry. Read our <Link to="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link>.</p>
            <button type="submit" disabled={status === 'sending'} className="btn mt-[19px] h-[44px] w-full px-[26px] disabled:cursor-not-allowed disabled:opacity-60 sm:w-[246px]">
              {status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowRight size={22} strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </section>

    </>
  )
}
