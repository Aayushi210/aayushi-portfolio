import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { featured, moreWork, type Project } from '../content'
import { getLenis } from '../lib/scroll'
import MaskText from './MaskText'
import ProjectArt from './ProjectArt'
import TiltPanel from './TiltPanel'

const ease = [0.16, 1, 0.3, 1] as const

function useCanHover() {
  const [can, setCan] = useState(true)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const set = () => setCan(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])
  return can
}

function Row({ p, onOpen, canHover }: { p: Project; onOpen: (p: Project, el: HTMLElement) => void; canHover: boolean }) {
  const [hot, setHot] = useState(false)
  const open = !canHover || hot
  return (
    <motion.li
      className="work-item"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1, ease }}
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
    >
      <button
        className="work-btn"
        onClick={(e) => onOpen(p, e.currentTarget)}
        onFocus={() => setHot(true)}
        onBlur={() => setHot(false)}
        aria-label={`Open ${p.title}`}
        data-cursor="Open"
      >
        <span className="work-title">{p.title}</span>
        <span className="work-meta">
          {p.kind}
          <br />
          {p.year}
        </span>
        <AnimatePresence initial={false}>
          {open && (
            <motion.span
              className="work-reveal"
              style={{ gridColumn: '1 / -1', display: 'block' }}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <motion.span
                className="work-art"
                style={{ display: 'block' }}
                layoutId={`art-${p.slug}`}
                initial={canHover ? { scale: 0.94, filter: 'blur(10px)' } : false}
                animate={{ scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, ease }}
              >
                <ProjectArt art={p.art} />
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>
        <span className="work-summary">{p.summary}</span>
      </button>
    </motion.li>
  )
}

function Overlay({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const lenis = getLenis()
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`t-${p.slug}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      transition={{ duration: 0.5 }}
      data-lenis-prevent
    >
      <button ref={closeRef} className="btn btn-ghost overlay-close" onClick={onClose}>
        Close
      </button>
      <div className="overlay-inner">
        <motion.div className="overlay-art" layoutId={`art-${p.slug}`} transition={{ duration: 0.9, ease }}>
          <ProjectArt art={p.art} />
        </motion.div>
        <h2 id={`t-${p.slug}`} className="h2">
          <MaskText lines={[p.title]} delay={0.35} />
        </h2>
        <motion.div
          className="overlay-cols"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
        >
          <div>
            {p.detail.map((d, i) => (
              <p key={i}>{d}</p>
            ))}
            {p.draft && <span className="draft-note">Draft write-up, details coming soon</span>}
          </div>
          <dl className="overlay-side">
            <dt>Type</dt>
            <dd>{p.kind}</dd>
            {p.year && (
              <>
                <dt>Year</dt>
                <dd>{p.year}</dd>
              </>
            )}
            <dt>Built with</dt>
            <dd>{p.stack.join(', ')}</dd>
            {p.link && (
              <>
                <dt>Link</dt>
                <dd>
                  <a href={p.link.href} target="_blank" rel="noreferrer">
                    {p.link.label}
                  </a>
                </dd>
              </>
            )}
          </dl>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Work() {
  const [openP, setOpenP] = useState<Project | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const canHover = useCanHover()

  const close = useCallback(() => {
    setOpenP(null)
    setTimeout(() => trigger.current?.focus({ preventScroll: true }), 50)
  }, [])

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="work-head">
          <div>
            <p className="kicker">Selected work</p>
            <h2 id="work-title" className="h2">
              <MaskText inView lines={['Things I have', 'built lately']} />
            </h2>
          </div>
          <p className="lede">Open a project to see what it does, how it was built and what it runs on.</p>
        </div>
        <ul className="work-list">
          {featured.map((p) => (
            <Row
              key={p.slug}
              p={p}
              canHover={canHover}
              onOpen={(proj, el) => {
                trigger.current = el
                setOpenP(proj)
              }}
            />
          ))}
        </ul>

        <div className="more-work">
          <h3>More from work and study</h3>
          <div className="more-grid">
            {moreWork.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 40, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, delay: i * 0.08, ease }}
                style={{ transformPerspective: 1000 }}
              >
                <TiltPanel className="mini">
                  <div className="mini-art">
                    <ProjectArt art={p.art} />
                  </div>
                  <div className="mini-body">
                    <span className="mini-kind">{p.kind}</span>
                    <h4>{p.title}</h4>
                    <p>{p.summary}</p>
                    {p.link && (
                      <a href={p.link.href} target="_blank" rel="noreferrer">
                        {p.link.label}
                      </a>
                    )}
                  </div>
                </TiltPanel>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>{openP && <Overlay key={openP.slug} p={openP} onClose={close} />}</AnimatePresence>
    </section>
  )
}
