import { motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/scroll'

const ITEMS = [
  { id: 'about', label: 'About', opt: true },
  { id: 'skills', label: 'Skills', opt: true },
  { id: 'work', label: 'Work' },
  { id: 'credentials', label: 'Certifications', opt: true },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const els = ITEMS.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const top = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive('')
    }
    window.addEventListener('scroll', top, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', top)
    }
  }, [])

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden />
      <motion.nav
        className="nav"
        aria-label="Main"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      >
        <a
          className="monogram"
          href="#top"
          aria-label="Back to top"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('top')
          }}
        >
          ak
        </a>
        <div className="nav-links">
          {ITEMS.map((it) => (
            <button
              key={it.id}
              className={it.opt ? 'opt' : undefined}
              aria-current={active === it.id}
              onClick={() => scrollToId(it.id)}
            >
              {active === it.id && (
                <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              {it.label}
            </button>
          ))}
        </div>
      </motion.nav>
    </>
  )
}
