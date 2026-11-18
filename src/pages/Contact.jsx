import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import BusinessStrip from '../components/BusinessStrip.jsx'
import { businesses, contact } from '../data.js'

const empty = { name: '', email: '', phone: '', company: '', business: 'General enquiry', message: '' }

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
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.message.trim()) next.message = 'Tell us about your enquiry.'
    setErrors(next)
    if (Object.keys(next).length) return
    // TODO: send `form` to your backend or a form service here.
    console.log('Enquiry', form)
    setSent(true)
    setForm(empty)
  }

  return (
    <>
      <Hero height={360} position="center 11%">
        <p className="absolute left-5 top-[27px] text-[12px] leading-4 lg:left-[66px]"><Link to="/">Home</Link> &nbsp;/&nbsp; Contact Us</p>
        <p className="eyebrow absolute left-5 top-[86px] text-gold lg:left-[66px]">Contact Mohavi Group</p>
        <h1 className="absolute left-5 top-[116px] text-[44px] leading-[52.5px] lg:left-[66px]">Let’s build lasting<br />value, together.</h1>
        <p className="absolute left-5 top-[244px] text-[15px] leading-6 lg:left-[66px]">Have a question, a business enquiry or a partnership in mind?<br />Connect with Mohavi Group.</p>
      </Hero>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 lg:grid-cols-[431.5px_1fr] lg:gap-0 lg:py-0 lg:pb-[45.2px] lg:pl-[66px] lg:pr-[66.5px] lg:pt-[48px]">
          <div>
            <p className="eyebrow mt-[5px]">Let’s connect</p>
            <h2 className="mt-[12px] text-[32px] leading-[40px]">Start a conversation.</h2>
            <p className="mt-[18px] max-w-[470px] text-[16px] leading-[23px]">From business enquiries to partnerships, we’re here to<br />help you take the next step.</p>

            <div className="mt-[47px] h-[340.5px] bg-deep px-7 pt-[30px] text-white">
              <div className="flex gap-[19px]"><MapPin className="mt-[2px] shrink-0" size={26} strokeWidth={1.3} /><div><p className="text-[17px] font-semibold leading-5">Visit us</p><p className="mt-[8px] text-[15px] leading-[18.5px]">{contact.address[0]}<br />{contact.address[1]}</p></div></div>
              <div className="mt-[36px] flex gap-[19px]"><Phone className="mt-[2px] shrink-0" size={26} strokeWidth={1.3} /><div><p className="text-[17px] font-semibold leading-5">Call us</p><p className="mt-[8px] text-[15px] leading-[18.5px]">{contact.phone}</p></div></div>
              <div className="mt-[51px] flex gap-[19px]"><Mail className="mt-[2px] shrink-0" size={26} strokeWidth={1.3} /><div><p className="text-[17px] font-semibold leading-5">Email us</p><p className="mt-[8px] text-[17px] leading-[22px]">{contact.email}</p></div></div>
            </div>

            <p className="eyebrow mt-[36.5px] text-[12px]!">Strength &nbsp;|&nbsp; Wisdom &nbsp;|&nbsp; Unity</p>
            <p className="mt-[16px] max-w-[470px] text-[16px] leading-[23px]">Nine business units. One shared commitment to lasting<br />value.</p>
          </div>

          <form onSubmit={submit} noValidate className="bg-white p-8 lg:ml-[72.5px]">
            <h2 className="-mt-[1px] text-[30px] leading-[40px]">Send us an enquiry</h2>
            <p className="mt-[5px] text-[15px] leading-[22px] text-muted">Tell us how we can help. Fields marked * are required.</p>
            {sent && <p role="status" className="mt-4 border border-gold bg-gold/10 p-3 text-[15px]">Enquiry sent. We’ll respond as soon as we can.</p>}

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

            <p className="mt-[20px] text-[13px] leading-[20px] text-muted">We’ll use your details to respond to your enquiry. Read our Privacy Policy.</p>
            <button type="submit" className="btn mt-[19px] h-[44px] w-full px-[26px] sm:w-[246px]">Send enquiry <ArrowRight size={22} strokeWidth={1.5} /></button>
          </form>
        </div>
      </section>

      <BusinessStrip
        heading={<>The right expertise.<br />One conversation away.</>}
        text={<>Nine business units, one connected group. Select a business<br />in your enquiry and we’ll help you reach the right team.</>}
      />
    </>
  )
}
