export default function Hero({ height = 435, position = 'center 11%', children }) {
  return (
    <section
      className="relative overflow-hidden bg-deep bg-cover text-white"
      style={{ minHeight: height, backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.45) 45%, rgba(0, 0, 0, 0.12) 100%), url('/images/hero.jpg')", backgroundPosition: position }}
    >
      <div className="page relative" style={{ minHeight: height }}>{children}</div>
    </section>
  )
}
