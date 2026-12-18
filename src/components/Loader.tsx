import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useState } from 'react'
import { person } from '../content'

export default function Loader({ onDone }: { onDone: () => void }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v).toString().padStart(2, '0'))
  const scale = useTransform(count, [0, 100], [0, 1])
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const controls = animate(count, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setLeaving(true),
    })
    return () => controls.stop()
  }, [count])

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      animate={leaving ? { opacity: 0, filter: 'blur(14px)' } : { opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => leaving && onDone()}
      aria-hidden
    >
      <div className="loader-inner">
        <motion.div className="loader-count">{rounded}</motion.div>
        <div className="loader-bar">
          <motion.div style={{ scaleX: scale }} />
        </div>
        <div className="loader-name">
          {person.firstName} {person.lastName}
        </div>
      </div>
    </motion.div>
  )
}
