let activeFrame = null

export function scrollToElement(element) {
  if (activeFrame !== null) {
    cancelAnimationFrame(activeFrame)
    activeFrame = null
  }

  const start = window.scrollY
  const scrollMargin = Number.parseFloat(
    window.getComputedStyle(element).scrollMarginTop,
  ) || 0
  const destination = Math.max(
    0,
    start + element.getBoundingClientRect().top - scrollMargin,
  )

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    Math.abs(destination - start) < 1
  ) {
    window.scrollTo({ top: destination, behavior: "auto" })
    return
  }

  const duration = 1200
  let startTime

  const animate = (time) => {
    startTime ??= time
    const progress = Math.min((time - startTime) / duration, 1)
    const eased =
      progress < 0.5
        ? 4 * progress ** 3
        : 1 - ((-2 * progress + 2) ** 3) / 2

    window.scrollTo(0, start + (destination - start) * eased)

    if (progress < 1) {
      activeFrame = requestAnimationFrame(animate)
    } else {
      activeFrame = null
    }
  }

  activeFrame = requestAnimationFrame(animate)
}
