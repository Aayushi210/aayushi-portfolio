import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

/** A glass panel that tilts in 3D toward the pointer and lights up where it is touched. */
export default function TiltPanel({ children, className = 'panel' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [9, -9]), { stiffness: 160, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-11, 11]), { stiffness: 160, damping: 18 })

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        const nx = (e.clientX - r.left) / r.width
        const ny = (e.clientY - r.top) / r.height
        px.set(nx)
        py.set(ny)
        ref.current.style.setProperty('--mx', `${nx * 100}%`)
        ref.current.style.setProperty('--my', `${ny * 100}%`)
        ref.current.style.setProperty('--glow', '1')
      }}
      onPointerLeave={() => {
        px.set(0.5)
        py.set(0.5)
        ref.current?.style.setProperty('--glow', '0')
      }}
    >
      {children}
    </motion.div>
  )
}
