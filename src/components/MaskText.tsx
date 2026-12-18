import { motion, type Variants } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

/** Reveals each line from behind a mask, one after another. */
export default function MaskText({
  lines,
  delay = 0,
  stagger = 0.12,
  play = true,
  inView = false,
  lineClassName,
}: {
  lines: React.ReactNode[]
  delay?: number
  stagger?: number
  play?: boolean
  inView?: boolean
  lineClassName?: (i: number) => string | undefined
}) {
  const line: Variants = {
    hidden: { y: '110%', rotate: 3 },
    shown: (i: number) => ({ y: '0%', rotate: 0, transition: { duration: 1.1, ease, delay: delay + i * stagger } }),
  }
  // The observer sits on the outer wrapper: the lines themselves start
  // hidden behind their masks, so they never count as "in view".
  return (
    <motion.span
      style={{ display: 'block' }}
      initial="hidden"
      {...(inView ? { whileInView: 'shown', viewport: { once: true, amount: 0.5 } } : { animate: play ? 'shown' : 'hidden' })}
    >
      {lines.map((l, i) => (
        <span className={`mask-line ${lineClassName?.(i) ?? ''}`} key={i}>
          <motion.span variants={line} custom={i}>
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
