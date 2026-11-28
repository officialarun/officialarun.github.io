import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services } from '../content.js'
import { asset } from '../utils.js'
import { Reveal, SectionHeading, ease } from './Common.jsx'
import Icon from './Icons.jsx'

export default function Services() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section" id="services">
      <SectionHeading ghost="SERVICES" title="SERVICES" />
      <ul className="services">
        {services.map((service, i) => {
          const isOpen = open === i
          return (
            <li key={service.name} className={isOpen ? 'open' : ''}>
              <Reveal x={-48} y={0} delay={i * 0.08}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="service-name">{service.name}</span>
                  <Icon name={isOpen ? 'close' : 'arrow'} size={28} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="service-detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                    >
                      <p>{service.text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {isOpen && (
                    <motion.img
                      className="service-preview"
                      src={asset(service.image)}
                      alt=""
                      initial={{ opacity: 0, y: 30, rotate: 0 }}
                      animate={{ opacity: 1, y: 0, rotate: 8 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.45, ease }}
                    />
                  )}
                </AnimatePresence>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
