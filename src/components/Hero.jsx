import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { contactUrl, experience, profile, projects, services, socials } from '../content.js'
import { asset, scrollToSection } from '../utils.js'
import { AvailabilityBadge, SocialLink, ease } from './Common.jsx'
import Icon from './Icons.jsx'

const enter = (delay, from = { y: 24 }) => ({
  initial: { opacity: 0, ...from },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

function Nav() {
  const links = [
    ['work', 'Work', projects.length],
    ['services', 'Services', services.length],
    ...(experience.length ? [['experience', 'Experience', experience.length]] : []),
    ['contact', 'Contact'],
  ]
  return (
    <motion.nav className="nav" {...enter(0.1, { y: -16 })}>
      <AvailabilityBadge />
      <ul>
        {links.map(([id, label, count]) => (
          <li key={id}>
            <button type="button" onClick={() => scrollToSection(id)}>
              {label}
              {count ? <sup>[{count}]</sup> : null}
            </button>
          </li>
        ))}
      </ul>
      <a className="button small" href={contactUrl} target="_blank" rel="noreferrer">
        Let&apos;s Talk <Icon name="arrow" />
      </a>
    </motion.nav>
  )
}

// Scales the name so it always spans the full width, whatever its length.
function BigName() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    const fit = () => {
      el.style.fontSize = '100px'
      // clientWidth includes the padding, which the name must not use.
      const { paddingLeft, paddingRight } = getComputedStyle(el.parentElement)
      const space = el.parentElement.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
      const ratio = space / el.offsetWidth
      el.style.fontSize = `${Math.min(100 * ratio * 0.995, window.innerHeight * 0.24)}px`
    }
    fit()
    document.fonts.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <motion.div className="big-name" {...enter(0.2)}>
      <h1 ref={ref}>
        <span className="outline">{profile.firstName}</span> <span>{profile.lastName}</span>
      </h1>
    </motion.div>
  )
}

// A second image is shown through a circular mask that follows the pointer.
function Portrait() {
  const ref = useRef(null)

  const track = (event) => {
    const box = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${event.clientX - box.left}px`)
    ref.current.style.setProperty('--y', `${event.clientY - box.top}px`)
    ref.current.classList.add('revealing')
  }
  const hide = () => ref.current.classList.remove('revealing')

  return (
    <motion.div className="portrait-wrap" {...enter(1.1, { y: 80 })}>
      <div
        className="portrait"
        ref={ref}
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={hide}
        onPointerCancel={hide}
      >
        <img className="base" src={asset(profile.portrait)} alt={`${profile.firstName} ${profile.lastName}`} />
        <img className="over" src={asset(profile.portraitReveal)} alt="" />
      </div>
    </motion.div>
  )
}

function HeroContent() {
  return (
    <header className="hero">
      <Nav />
      <BigName />
      <motion.div className="hero-intro" {...enter(0.45, { x: -32 })}>
        <h2>{profile.role}</h2>
        <p>{profile.intro}</p>
        <button type="button" className="button" onClick={() => scrollToSection('contact')}>
          Let&apos;s collaborate <Icon name="arrow" />
        </button>
      </motion.div>
      <Portrait />
      <motion.ul className="hero-socials" {...enter(0.55, { x: 32 })}>
        {socials.map((s) => (
          <li key={s.label}>
            <SocialLink social={s} />
          </li>
        ))}
      </motion.ul>
    </header>
  )
}

// The intro plays once per page load, not every time you come back from a project.
let introPlayed = false

const zoomOut = { scale: 1.35, opacity: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.8, 1] } }

// On first load the finished hero zooms into white, then builds itself again.
export default function Hero() {
  const reduceMotion = useReducedMotion()
  const [playIntro] = useState(() => !introPlayed && !reduceMotion)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!playIntro) {
      introPlayed = true
      return
    }

    let timer
    let cancelled = false
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll']
    const stopListening = () => events.forEach((name) => window.removeEventListener(name, skip))
    // Anyone who starts using the page right away keeps it still.
    function skip() {
      cancelled = true
      introPlayed = true
      clearTimeout(timer)
      stopListening()
    }
    events.forEach((name) => window.addEventListener(name, skip, { passive: true }))

    // Wait for the font and portrait so the first view is complete before it zooms.
    const portrait = new Image()
    portrait.src = asset(profile.portrait)
    Promise.allSettled([document.fonts.ready, portrait.decode()]).then(() => {
      if (cancelled) return
      timer = setTimeout(() => {
        introPlayed = true
        stopListening()
        setRun(1)
      }, 900)
    })

    return () => {
      cancelled = true
      clearTimeout(timer)
      stopListening()
    }
  }, [playIntro])

  return (
    <div className="hero-stage">
      {/* initial={false} shows the first view already finished. */}
      <AnimatePresence mode="wait" initial={!playIntro}>
        <motion.div key={run} exit={zoomOut}>
          <HeroContent />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
