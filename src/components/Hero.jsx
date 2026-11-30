export default function Hero({ height = 435, position = 'center 11%', children }) {
  return (
    <section
      className="relative overflow-hidden bg-deep bg-cover text-white"
      style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.45) 45%, rgba(0, 0, 0, 0.12) 100%), url('/images/hero.jpg')", backgroundPosition: position }}
    >
      <div
        className="page hero-inner relative flex flex-col gap-7 pb-12 pt-8 sm:gap-9 lg:block lg:pt-0 lg:pb-0"
        style={{ '--hero-h': `${height}px` }}
      >
        {children}
      </div>
    </section>
  )
}
