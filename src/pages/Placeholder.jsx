import Hero from '../components/Hero.jsx'
export default function Placeholder({ title }) {
  return (
    <Hero>
      <h1 className="mt-14 text-4xl sm:mt-20 sm:text-5xl lg:mt-24">{title}</h1>
      <p className="mt-6 text-lg">This page isn’t designed yet. Send the Figma frame and it will be built here.</p>
    </Hero>
  )
}
