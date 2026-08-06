import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Home from './pages/Home/home'

const ProjectDetails = lazy(() => import('./pages/ProjectDetails/ProjectDetails'))

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  const { t } = useTranslation()

  return (
    <div className="page-transition" key={location.pathname}>
      <Suspense fallback={<div className="route-fallback">{t('common.loading')}</div>}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
        </Routes>
      </Suspense>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}

export default App
