import { useCallback, useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import SmoothScroll from './SmoothScroll.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Cursor from './Cursor.jsx'
import Preloader from './Preloader.jsx'
import PageTransition from './PageTransition.jsx'
import { AppContext } from '../lib/app-context.js'
import { ToastProvider } from '../lib/toast.jsx'
import { prefersReducedMotion } from '../lib/gsap.js'
import { navLinks } from '../data/content.js'

const INTRO_KEY = 'portfolio-intro-seen'

export default function Layout() {
  const navigate = useNavigate()
  const [showIntro] = useState(() => !sessionStorage.getItem(INTRO_KEY) && !prefersReducedMotion())
  const [ready, setReady] = useState(!showIntro)
  const [introDone, setIntroDone] = useState(!showIntro)
  const revealPage = useCallback(() => setReady(true), [])

  const finishIntro = useCallback(() => {
    sessionStorage.setItem(INTRO_KEY, '1')
    setReady(true)
    setIntroDone(true)
  }, [])

  // Keyboard shortcuts: press 1–6 to jump between pages (accelerator for expert users).
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target.closest('input, textarea, select, [contenteditable="true"]')) return
      const n = Number.parseInt(e.key, 10)
      if (n >= 1 && n <= navLinks.length) navigate(navLinks[n - 1].to)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <AppContext.Provider value={{ ready }}>
      <ToastProvider>
        <SmoothScroll>
          <a href="#main" className="skip-link">Skip to content</a>
          {!introDone && <Preloader onReveal={revealPage} onDone={finishIntro} />}
          <PageTransition />
          <ScrollToTop />
          <Cursor />
          <Navbar />
          <main id="main" className="main" tabIndex={-1}>
            <Outlet />
          </main>
          <Footer />
        </SmoothScroll>
      </ToastProvider>
    </AppContext.Provider>
  )
}
