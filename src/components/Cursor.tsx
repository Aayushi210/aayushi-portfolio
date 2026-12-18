import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

/** A small coral dot that trails the mouse and grows over things you can open. */
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })
  const [label, setLabel] = useState<string | null>(null)
  const [hoverLink, setHoverLink] = useState(false)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      const cursorEl = t?.closest<HTMLElement>('[data-cursor]')
      setLabel(cursorEl?.dataset.cursor ?? null)
      setHoverLink(Boolean(t?.closest('a, button, input, textarea, label')))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  const size = label ? 76 : hoverLink ? 34 : 12
  return (
    <motion.div
      className="cursor"
      style={{ x: sx, y: sy }}
      animate={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, opacity: hoverLink && !label ? 0.5 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      aria-hidden
    >
      <motion.span animate={{ opacity: label ? 1 : 0 }}>{label}</motion.span>
    </motion.div>
  )
}
