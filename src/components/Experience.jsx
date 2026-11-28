import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { experience, profile } from '../content.js'
import { asset } from '../utils.js'
import { Reveal, SectionHeading } from './Common.jsx'

export default function Experience() {
  const [hovered, setHovered] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 28 })
  const springY = useSpring(y, { stiffness: 220, damping: 28 })

  if (!experience.length) return null

  const follow = (event) => {
    if (event.pointerType !== 'mouse') return
    // Keep the preview inside the window.
    x.set(Math.min(event.clientX + 32, window.innerWidth - 260))
    y.set(event.clientY - 90)
  }

  // Start the preview at the cursor instead of springing in from a corner.
  const enter = (event, index) => {
    if (event.pointerType !== 'mouse') return
    follow(event)
    if (hovered === null) {
      springX.jump(x.get())
      springY.jump(y.get())
    }
    setHovered(index)
  }

  return (
    <section className="section dark-section" id="experience">
      <SectionHeading ghost="EXPERIENCE" title="EXPERIENCE" aside={profile.yearsLabel} />
      <ul className="experience" onPointerMove={follow} onPointerLeave={() => setHovered(null)}>
        {experience.map((job, i) => (
          <li key={job.company + job.period} onPointerEnter={(e) => enter(e, i)}>
            <Reveal delay={i * 0.08}>
              <div className="job">
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </div>
                <p>{job.period}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {hovered !== null && experience[hovered].image && (
          <motion.div
            className="follower"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 8 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <img src={asset(experience[hovered].image)} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
