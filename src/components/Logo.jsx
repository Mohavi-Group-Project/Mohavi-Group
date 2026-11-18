// Placeholder crest. Swap for <img src="/logo.png" /> once you export the logo from Figma.
export default function Logo({ size = 72 }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full border-2 border-white/60 bg-[#12396b] font-serif text-white"
      style={{ width: size, height: size, fontSize: size * 0.32 }}
      aria-hidden="true"
    >
      M
    </span>
  )
}
