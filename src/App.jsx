import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Header from './components/Header.jsx'
import Modal from './components/Modal.jsx'
import SideMenu from './components/SideMenu.jsx'
import Toast from './components/Toast.jsx'
import Bag from './pages/Bag.jsx'
import Categories from './pages/Categories.jsx'
import GameDetail from './pages/GameDetail.jsx'
import Home from './pages/Home.jsx'
import Library from './pages/Library.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const mainRef = useRef(null)
  const previousPath = useRef(null)
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  // New page: start at the top and move focus to the content, as a full page load would. Back keeps its scroll position.
  useEffect(() => {
    if (previousPath.current !== null && previousPath.current !== pathname) {
      mainRef.current.focus({ preventScroll: true })
      if (navigationType !== 'POP') window.scrollTo(0, 0)
    }
    previousPath.current = pathname
  }, [pathname, navigationType])

  // A drawer left open while the window grows would block the desktop page behind it.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => setIsDrawerOpen(false)
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  return (
    <div className="flex min-h-dvh">
      <a href="#main" className="sr-only rounded-lg bg-primary px-4 py-3 font-semibold text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50">
        Skip to content
      </a>

      <aside className={`sticky top-0 hidden h-dvh shrink-0 border-r border-raised bg-surface transition-[width] duration-200 lg:block ${isCollapsed ? 'w-20' : 'w-64'}`}>
        <SideMenu isCollapsed={isCollapsed} />
      </aside>

      {isDrawerOpen && (
        <Modal label="Menu" onClose={() => setIsDrawerOpen(false)} className="m-0 h-dvh max-h-none w-72 animate-drawer border-r">
          <SideMenu onNavigate={() => setIsDrawerOpen(false)} />
        </Modal>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header isCollapsed={isCollapsed} onToggleCollapsed={() => setIsCollapsed(!isCollapsed)} onOpenDrawer={() => setIsDrawerOpen(true)} />

        <main id="main" ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 outline-hidden sm:px-6 lg:px-8 lg:py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/library" element={<Library />} />
            <Route path="/bag" element={<Bag />} />
            <Route path="/games/:slug" element={<GameDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="border-t border-raised px-4 py-5 text-center text-sm text-muted">
          GameVerse is a demo store. Games are fictional and checkout is simulated.
        </footer>
      </div>

      <Toast />
    </div>
  )
}
