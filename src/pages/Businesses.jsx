import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import BusinessCard from '../components/BusinessCard.jsx'
import { businesses } from '../data.js'

export default function Businesses() {
  const businessCards = [...businesses]
  const fusionistaIndex = businessCards.findIndex((business) => business.key === 'fusionista')
  const foundationIndex = businessCards.findIndex((business) => business.key === 'foundation')
  const fusionistaCard = businessCards[fusionistaIndex]
  businessCards[fusionistaIndex] = businessCards[foundationIndex]
  businessCards[foundationIndex] = fusionistaCard

  return (
    <>
      <Hero height={380} position="center top">
        <p className="text-[11px] leading-4 sm:text-[12px] lg:absolute lg:left-[66px] lg:top-[27px]"><Link to="/">Home</Link> &nbsp;/&nbsp; Our Businesses</p>
        <p className="eyebrow text-gold lg:absolute lg:left-[66px] lg:top-[80px]">Our Businesses</p>
        <h1 className="text-[32px] leading-[38px] sm:text-[40px] sm:leading-[44px] lg:absolute lg:left-[66px] lg:top-[110px] lg:text-[48px] lg:leading-[56px]">Nine Businesses.<br />One Shared Vision.</h1>
        <p className="max-w-[560px] text-[15px] leading-[22px] sm:text-[16px] lg:absolute lg:left-[66px] lg:top-[280px] lg:text-[16px] lg:leading-[23px]">
          From Technology, Mining, Property and Accounting Services to healthcare, hospitality and community impact,<br className="hidden lg:block" /> our nine business units combine expertise, innovation and a commitment to excellence.
        </p>
      </Hero>

      <section className="bg-mist">
        <div className="mx-auto max-w-[1440px] px-5 pb-[40px] pt-[30px] text-center">
          <ul className="mx-auto grid max-w-[1284px] gap-[14.5px] md:grid-cols-2 lg:grid-cols-3">
            {businessCards.map((b) => (<BusinessCard key={b.key} b={b} />))}
          </ul>
        </div>
      </section>
    </>
  )
}
