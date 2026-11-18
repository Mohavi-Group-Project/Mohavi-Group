export default function Hero({ height = 360, position = 'center 11%', children }) {
  return (
    <section
      className="relative overflow-hidden bg-deep bg-cover text-white"
      style={{ minHeight: height, backgroundImage: "url('/images/hero.jpg')", backgroundPosition: position }}
    >
      <div className="page relative" style={{ minHeight: height }}>{children}</div>
    </section>
  )
}
