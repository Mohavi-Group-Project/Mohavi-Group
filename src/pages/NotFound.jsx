import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Hero from '../components/Hero.jsx'

export default function NotFound() {
  return (
    <Hero height={420}>
      <p className="eyebrow mt-14 text-gold sm:mt-20 lg:mt-24">Page not found</p>
      <h1 className="mt-4 text-[36px] leading-[44px] sm:text-[48px] sm:leading-[56px]">This page doesn’t exist.</h1>
      <p className="mt-5 max-w-[480px] text-[16px] leading-[24px]">
        The link you followed may be broken or the page may have moved. Let’s get you back on track.
      </p>
      <Link to="/" className="btn mt-8 inline-flex h-[44px] w-[190px] items-center justify-center gap-2 px-[22px]">
        <ArrowLeft size={20} strokeWidth={1.5} /> Back to Home
      </Link>
    </Hero>
  )
}
