import { motion } from 'framer-motion'
import { contact, contactUrl, profile, socials } from '../content.js'
import Icon from './Icons.jsx'

export const ease = [0.22, 1, 0.36, 1]

// Fades and slides its children in when they enter the viewport.
export function Reveal({ children, delay = 0, x = 0, y = 32, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Section title with the large faint word behind it.
export function SectionHeading({ ghost, title, aside, center = false }) {
  return (
    <Reveal className={`section-heading${center ? ' center' : ''}`}>
      <div className="heading-stack">
        {ghost && (
          <span className="ghost" aria-hidden="true">
            {ghost}
          </span>
        )}
        <h2>/{title}</h2>
      </div>
      {aside && <p>{aside}</p>}
    </Reveal>
  )
}

export function AvailabilityBadge() {
  if (!profile.availability) return null
  return (
    <span className="pill badge">
      <i className="dot" />
      {profile.availability}
    </span>
  )
}

export function SocialLink({ social }) {
  return (
    <a className="pill" href={social.url} target="_blank" rel="noreferrer">
      <Icon name={social.icon} />
      {social.label}
    </a>
  )
}

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <Reveal className="contact-body">
        <AvailabilityBadge />
        <h2>{contact.heading}</h2>
        <p>{contact.text}</p>
        <a className="button" href={contactUrl} target="_blank" rel="noreferrer">
          Contact Me <Icon name="arrow" />
        </a>
      </Reveal>
      <div className="contact-links">
        <span className="pill dark">
          <img src={`${import.meta.env.BASE_URL}${profile.portraitReveal}`} alt="" />
          {profile.firstName} {profile.lastName}
        </span>
        {socials.map((s) => (
          <SocialLink key={s.label} social={s} />
        ))}
      </div>
    </footer>
  )
}
