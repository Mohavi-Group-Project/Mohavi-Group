import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import BusinessCard from '../components/BusinessCard.jsx'
import { businesses, values } from '../data.js'
import { scrollToElement } from '../utils/scrollToElement.js'

export default function Home() {
  const businessCards = [...businesses]
  const fusionistaIndex = businessCards.findIndex((business) => business.key === 'fusionista')
  const foundationIndex = businessCards.findIndex((business) => business.key === 'foundation')
  const fusionistaCard = businessCards[fusionistaIndex]
  businessCards[fusionistaIndex] = businessCards[foundationIndex]
  businessCards[foundationIndex] = fusionistaCard

  return (
    <>
      {/*HERO SECTION*/}    
      <Hero height={435} position="center top">
        <p className="text-[11px] uppercase leading-4 tracking-[0.227em] sm:text-[12px] lg:absolute lg:left-[66px] lg:top-[62px]">Strength &nbsp;|&nbsp; Wisdom &nbsp;|&nbsp; Unity</p>
        <h1 className="text-[32px] leading-[38px] sm:text-[40px] sm:leading-[44px] lg:absolute lg:left-[66px] lg:top-[88px] lg:text-[48.5px] lg:leading-[52.5px]">Diverse Businesses.<br />One Vision.<br />Lasting Value.</h1>
        <p className="max-w-[540px] text-[15px] leading-[22px] sm:text-[16px] lg:absolute lg:left-[66px] lg:top-[262px] lg:text-[16.4px] lg:leading-6">
          Nine business units, united by strength, wisdom and unity.<br />We bring diverse expertise together to create lasting value<br />for our clients, our people and our communities.
        </p>
        <Link
          to="/businesses"
          className="btn h-[43.5px] w-[246px] px-[22px] lg:absolute lg:left-[66px] lg:top-[357px]"
          onClick={(event) => {
            const section = document.getElementById('business-cards')
            if (!section) return
            event.preventDefault()
            scrollToElement(section)
          }}
        >
          Explore Our Businesses <ArrowRight size={20} strokeWidth={1.5} />
        </Link>
      </Hero>

      {/*ABOUT MOHAVI SECTION*/}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1440px] px-5 pb-[18px] pt-[26px] lg:h-[267.5px] lg:grid-cols-[505.6px_1fr] lg:p-0 lg:pl-[66px]">
          <div className="lg:pt-[25px]">
            <p className="eyebrow tracking-[0.28em]!">About Mohavi Group</p>
            <h2 className="mt-[14px] text-[34px] leading-[40px]">Built on Strength.<br />United by Purpose.</h2>
            <p className="mt-[8px] text-[15.3px] leading-[21px]">Our strength comes from diversity. By sharing knowledge,<br />resources and values across our businesses, we innovate,<br />grow and build a lasting legacy together.</p>
            <Link to="/about" className="btn mt-[7px] h-[36.5px] w-[222px] px-[22px] text-[15px]!">Learn More About Us <ArrowRight size={18} strokeWidth={1.5} /></Link>
          </div>
          <ul className="grid gap-y-8 sm:grid-cols-2 lg:mt-[43.5px] lg:h-[180px] lg:grid-cols-4 lg:gap-x-4 lg:gap-y-0">
            {values.map((v) => (
              <li key={v.title} className="border-l border-[#D5D5D3] px-5 text-center">
                <div className="flex h-[51px] items-end justify-center"><img src={v.img} alt="" style={{ width: v.w }} /></div>
                <h3 className="mt-[17px] font-sans! text-[15.7px] font-semibold leading-[18px]">{v.title}</h3>
                <p className="mt-[9px] text-[14.2px] leading-[19.5px]">{v.text.map((l) => (<span key={l} className="block">{l}</span>))}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/*Business Cards Section*/}      
      <section id="business-cards" className="scroll-mt-[73px] bg-mist">
        <div className="mx-auto max-w-[1440px] px-5 pb-[27px] pt-[20px] text-center">
          <p className="eyebrow tracking-[0.28em]!">Our Businesses</p>
          <h2 className="mt-[6px] text-[35px] leading-[40px]">Nine Businesses. One Shared Vision.</h2>
          <p className="mx-auto mt-[11px] max-w-[880px] text-[16.3px] leading-[22px]">
            From Technology, Mining, Property and Accounting Services to healthcare, hospitality and community impact,<br />our nine business units combine expertise, innovation and a commitment to excellence.
          </p>
          {/*Business Cards List*/}
          <ul className="mx-auto mt-[10.5px] grid max-w-[1284px] gap-[14.5px] md:grid-cols-2 lg:grid-cols-3">
            {businessCards.map((b) => (<BusinessCard key={b.key} b={b} />))}
          </ul>
        </div>
      </section>
    </>
  )
}
