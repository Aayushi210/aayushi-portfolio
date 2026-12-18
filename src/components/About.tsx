import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { person, proof, statement } from '../content'

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [8, 0])
  const color = useTransform(progress, [range[0], range[1]], ['#a9b3d6', '#e9edfb'])
  return (
    <motion.span className="word" style={{ opacity, y, color }}>
      {children}
    </motion.span>
  )
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = statement.split(' ')
  const portraitRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: pp } = useScroll({ target: portraitRef, offset: ['start end', 'end start'] })
  const rotate = useTransform(pp, [0, 1], [-6, 6])
  const py = useTransform(pp, [0, 1], [40, -40])

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <motion.div
          ref={portraitRef}
          className="portrait-wrap"
          style={{ rotate, y: py }}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="portrait"
            variants={{
              hidden: { clipPath: 'inset(100% 0% 0% 0% round 200px 200px 24px 24px)' },
              shown: { clipPath: 'inset(0% 0% 0% 0% round 200px 200px 24px 24px)', transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {person.photo ? (
              <img src={`${import.meta.env.BASE_URL}${person.photo}`} alt={`${person.firstName} ${person.lastName}`} />
            ) : (
              <span className="initials" aria-hidden>
                {person.firstName[0]}
                {person.lastName[0]}
              </span>
            )}
          </motion.div>
        </motion.div>
        <div>
          <h2 id="about-title" className="kicker">
            About
          </h2>
          <p className="statement" ref={ref}>
            {words.map((w, i) => {
              const start = i / words.length
              const end = start + 1 / words.length
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {w}
                </Word>
              )
            })}
          </p>
          <motion.div
            className="proof"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <strong>{proof.problems}</strong>
            <p>{proof.problemsLabel}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
