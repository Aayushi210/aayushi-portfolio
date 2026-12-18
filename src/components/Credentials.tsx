import { motion } from 'framer-motion'
import { useState } from 'react'
import { certifications } from '../content'
import MaskText from './MaskText'

function Coin({ c, i }: { c: (typeof certifications)[number]; i: number }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <motion.button
      className="coin"
      aria-label={`${c.code}: ${c.issuer} ${c.name}`}
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setFlipped(false)}
      initial={{ rotateY: -200, opacity: 0, y: 60 }}
      whileInView={{ rotateY: 0, opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.span
        style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', display: 'block' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      >
        <span className="coin-face coin-front">
          <strong>{c.code}</strong>
        </span>
        <span className="coin-face coin-back">
          <span>
            {c.name}
            <small>{c.issuer} certified</small>
          </span>
        </span>
      </motion.span>
    </motion.button>
  )
}

export default function Credentials() {
  return (
    <section className="credentials" id="credentials" aria-labelledby="cred-title">
      <div className="wrap">
        <div className="cred-intro">
          <div>
            <p className="kicker">Certifications</p>
            <h2 id="cred-title" className="h2">
              <MaskText inView lines={['Certified by', 'Microsoft']} />
            </h2>
          </div>
          <p className="lede">
            Four Microsoft certifications across the Power Platform and Azure, from building apps to designing whole solutions.
          </p>
        </div>
        <div className="coins">
          {certifications.map((c, i) => (
            <Coin key={c.code} c={c} i={i} />
          ))}
        </div>
        <p className="coin-hint">Hover or tap a badge to see the full name.</p>
      </div>
    </section>
  )
}
