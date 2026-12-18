import { motion, useScroll, useTransform } from 'framer-motion'
import { person } from '../content'
import { scrollToId } from '../lib/scroll'
import MaskText from './MaskText'
import Magnetic from './Magnetic'

export default function Hero({ play }: { play: boolean }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, -140])
  const blur = useTransform(scrollY, [0, 600], ['blur(0px)', 'blur(10px)'])
  const opacity = useTransform(scrollY, [0, 650], [1, 0])

  return (
    <header className="hero" id="top">
      <motion.div className="wrap" style={{ y, filter: blur, opacity }}>
        <h1 className="display hero-name" aria-label={`${person.firstName} ${person.lastName}, ${person.role}`}>
          <MaskText
            play={play}
            delay={0.15}
            stagger={0.14}
            lines={[person.firstName, person.lastName]}
            lineClassName={(i) => (i === 1 ? 'last' : undefined)}
          />
        </h1>
        <motion.p
          className="hero-role"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={play ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {person.role}
        </motion.p>
        <motion.div
          className="hero-row"
          initial={{ opacity: 0, y: 24 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="lede">{person.intro}</p>
          <div className="hero-actions">
            <Magnetic>
              <button className="btn btn-primary" onClick={() => scrollToId('work')}>
                See my work
              </button>
            </Magnetic>
            <Magnetic>
              <button className="btn btn-ghost" onClick={() => scrollToId('contact')}>
                Get in touch
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>
      <motion.div
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : undefined}
        transition={{ delay: 1.4, duration: 1 }}
        aria-hidden
      >
        Scroll
        <span className="track">
          <motion.span
            className="dot"
            animate={{ y: ['-100%', '260%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
          />
        </span>
      </motion.div>
    </header>
  )
}
