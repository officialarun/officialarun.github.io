import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import '@fontsource-variable/manrope'
import './styles.css'
import App from './App.jsx'
import { profile } from './content.js'

document.title = `${profile.firstName} ${profile.lastName} - ${profile.role}`

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </HashRouter>
  </StrictMode>,
)
