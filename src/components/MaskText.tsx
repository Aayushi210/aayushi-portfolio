import { motion } from 'framer-motion'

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
  return (
    <>
      {lines.map((line, i) => {
        const anim = { y: '0%', rotate: 0 }
        const init = { y: '110%', rotate: 3 }
        const transition = { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const, delay: delay + i * stagger }
        return (
          <span className={`mask-line ${lineClassName?.(i) ?? ''}`} key={i}>
            {inView ? (
              <motion.span initial={init} whileInView={anim} viewport={{ once: true, amount: 0.6 }} transition={transition}>
                {line}
              </motion.span>
            ) : (
              <motion.span initial={init} animate={play ? anim : init} transition={transition}>
                {line}
              </motion.span>
            )}
          </span>
        )
      })}
    </>
  )
}
