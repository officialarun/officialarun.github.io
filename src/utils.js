export const asset = (path) => import.meta.env.BASE_URL + path

// The URL hash belongs to the router, so sections are scrolled to by hand.
export function scrollToSection(id) {
  // The contact footer is sticky, so scrollIntoView can't be used for it.
  if (id === 'contact') {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
