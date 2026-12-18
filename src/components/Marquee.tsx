import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useRef } from 'react'
import { tools } from '../content'

/** An endless line of tools that speeds up and reverses with the scroll. */
export default function Marquee() {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(vel, [-1500, 0, 1500], [-4, 0, 4], { clamp: false })
  const dir = useRef(1)
  const x = useTransform(base, (v) => `${((v % 50) + 50) % 50 - 50}%`)
  const skew = useTransform(vel, [-2000, 2000], [8, -8])

  useAnimationFrame((_, delta) => {
    if (reduce) return
    let move = dir.current * -2.2 * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += move * Math.abs(f)
    base.set(base.get() + move)
  })

  const row = [...tools, ...tools]
  return (
    <div className="marquee" aria-label="Tools I use">
      <motion.div className="marquee-row" style={{ x, skewX: skew }}>
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= tools.length}>
            {t}
            <span className="sep" aria-hidden>
              {' '}
              ✦
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
