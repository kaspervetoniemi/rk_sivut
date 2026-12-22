import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import Footer from './components/Footer'
import Header from './components/Header'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import References from './pages/References'
import ServiceDetail from './pages/ServiceDetail'

// Vierittää ankkuriin tai sivun alkuun reitin vaihtuessa.
function useScrollToTarget() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const pageChanged = previousPath.current !== pathname
    previousPath.current = pathname
    // Selaimen edellinen/seuraava palauttaa vierityskohdan itse.
    if (navigationType === 'POP' && key !== 'default') return
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView({ behavior: pageChanged ? 'instant' : 'auto' })
    else if (pageChanged || navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })  }, [pathname, hash, key, navigationType])
}

export default function App() {
  useScrollToTarget()

  return <>
    <a href="#main" className="fixed top-2 left-2 z-70 -translate-y-[150%] rounded-[3px] bg-white px-4 py-3 text-base focus:translate-y-0">Siirry sisältöön</a>
    <Header />
    <main id="main" tabIndex={-1} className="outline-none">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/palvelut/:slug" element={<ServiceDetail />} />
        <Route path="/referenssit" element={<References />} />
        <Route path="/yhteystiedot" element={<Contact />} />
        <Route path="/tietosuoja" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>
}