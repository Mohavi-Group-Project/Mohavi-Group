import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { businesses } from '../data.js'

const breaks = {
  accounting: <>Mohavi Accounting<br />Practice</>,
  fusionista: <>Fusionista<br />Restaurant &amp; Spa</>,
  codfather: <>The Codfather<br />@ Mohavi</>,
}

export default function BusinessStrip({ heading, text }) {
  return (
    <section className="bg-mist">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-[13.5px] pt-10 lg:grid-cols-[670px_1fr] lg:gap-0 lg:pl-[66px] lg:pr-0">
        <div>
          <p className="eyebrow">Our Businesses</p>
          <h2 className="mt-[13px] text-[34px] leading-[40.5px]">{heading}</h2>
          <p className="mt-[14px] max-w-[520px] text-[16px] leading-[23px]">{text}</p>
          <Link to="/businesses" className="btn mt-[15px] h-[44px] w-[246px] px-[22px]">Explore Our Businesses <ArrowRight size={20} strokeWidth={1.5} /></Link>
        </div>
        <ul className="grid grid-cols-2 content-start gap-y-[53px] sm:grid-cols-3 lg:mt-[13.5px] lg:auto-rows-[22px] lg:grid-cols-[repeat(3,217.8px)] lg:justify-start">
          {businesses.map((b) => (
            <li key={b.key} className="h-[22px] w-[155px] border-l-[3px] border-gold pl-3 text-[15.2px] leading-[22px]"><span className="block w-[200px]">{breaks[b.key] || b.name}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
