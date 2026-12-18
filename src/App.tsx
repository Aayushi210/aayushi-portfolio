import { MotionConfig, useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Credentials from './components/Credentials'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Loader from './components/Loader'
import Marquee from './components/Marquee'
import Nav from './components/Nav'
import Skills from './components/Skills'
import Work from './components/Work'
import { measureAnchors, startScroll } from './lib/scroll'

const Scene = lazy(() => import('./components/Scene'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function App() {
  const reduce = useReducedMotion() ?? false
  const [loaded, setLoaded] = useState(reduce)
  const [webgl] = useState(hasWebGL)
  const [lite] = useState(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const cores = navigator.hardwareConcurrency ?? 8
    return coarse || cores <= 4 || window.innerWidth < 760
  })

  useEffect(() => startScroll(!reduce), [reduce])
  useEffect(() => {
    if (loaded) requestAnimationFrame(measureAnchors)
  }, [loaded])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      {webgl ? (
        <div className="scene">
          <Suspense fallback={<div className="scene-fallback" />}>
            <Scene lite={lite} still={reduce} />
          </Suspense>
        </div>
      ) : (
        <div className="scene-fallback" />
      )}
      <div className="grain" aria-hidden />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Cursor />
      <Nav />
      <main>
        <Hero play={loaded} />
        <About />
        <Skills />
        <Marquee />
        <Work />
        <Credentials />
        <Contact />
      </main>
    </MotionConfig>
  )
}
