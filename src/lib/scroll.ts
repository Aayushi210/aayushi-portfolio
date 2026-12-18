import Lenis from 'lenis'

/** Shared, mutable scroll state read by the 3D scene every frame. */
export const scrollState = {
  y: 0,
  velocity: 0,
  /** Continuous section index, e.g. 1.5 = halfway between section 1 and 2. */
  section: 0,
  pointerX: 0,
  pointerY: 0,
}

export const SECTION_IDS = ['top', 'about', 'skills', 'work', 'credentials', 'contact'] as const

let anchors: number[] = []

export function measureAnchors() {
  anchors = SECTION_IDS.map((id) => {
    const el = document.getElementById(id)
    if (!el) return 0
    return el.getBoundingClientRect().top + window.scrollY
  })
}

function computeSection(y: number) {
  if (anchors.length === 0) return 0
  // Shift the reference point down so a section "arrives" as it fills the view.
  const probe = y + window.innerHeight * 0.45
  for (let i = anchors.length - 1; i >= 0; i--) {
    if (probe >= anchors[i]) {
      const next = anchors[i + 1]
      if (next === undefined) return i
      const t = (probe - anchors[i]) / Math.max(1, next - anchors[i])
      return i + Math.min(1, Math.max(0, t))
    }
  }
  return 0
}

let lenis: Lenis | null = null

export function getLenis() {
  return lenis
}

export function startScroll(smooth: boolean) {
  measureAnchors()
  const onResize = () => measureAnchors()
  window.addEventListener('resize', onResize)
  const ro = new ResizeObserver(onResize)
  ro.observe(document.body)

  const onPointer = (e: PointerEvent) => {
    scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1
    scrollState.pointerY = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  let raf = 0
  if (smooth) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true })
    lenis.on('scroll', (l: Lenis) => {
      scrollState.y = l.scroll
      scrollState.velocity = l.velocity
      scrollState.section = computeSection(l.scroll)
    })
    const loop = (t: number) => {
      lenis?.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
  } else {
    const onScroll = () => {
      scrollState.y = window.scrollY
      scrollState.section = computeSection(window.scrollY)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }

  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
    ro.disconnect()
    window.removeEventListener('resize', onResize)
    window.removeEventListener('pointermove', onPointer)
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
