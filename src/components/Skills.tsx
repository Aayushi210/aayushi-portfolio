import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { capabilities } from '../content'
import TiltPanel from './TiltPanel'

export default function Skills() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [horizontal, setHorizontal] = useState(true)

  useEffect(() => {
    const measure = () => {
      const isH = window.innerWidth > 640
      setHorizontal(isH)
      if (!track.current || !isH) return setDistance(0)
      const overflow = track.current.scrollWidth - window.innerWidth
      setDistance(Math.max(0, overflow))
    }
    measure()
    window.addEventListener('resize', measure)
    const ro = new ResizeObserver(measure)
    if (track.current) ro.observe(track.current)
    return () => {
      window.removeEventListener('resize', measure)
      ro.disconnect()
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance])

  return (
    <section
      className="skills"
      id="skills"
      ref={section}
      aria-labelledby="skills-title"
      style={{ height: horizontal ? `calc(100svh + ${distance}px)` : undefined }}
    >
      <div className="skills-sticky">
        <div className="wrap skills-head">
          <p className="kicker">What I work on</p>
          <h2 id="skills-title" className="h2">
            Four kinds of problem,
            <br />
            one way of working.
          </h2>
        </div>
        <motion.div className="skills-track" ref={track} style={{ x: horizontal ? x : 0 }}>
          {capabilities.map((c) => (
            <TiltPanel key={c.title}>
              <div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
              <ul className="chips" aria-label={`${c.title} tools`}>
                {c.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </TiltPanel>
          ))}
          <div className="panel panel-end">
            <p>Clear code, calm releases, and software people are glad to open on a Monday.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
