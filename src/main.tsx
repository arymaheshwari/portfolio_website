import { lazy, StrictMode, Suspense } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './keyboard'
import { StaticPortfolio } from './portfolio/StaticPortfolio'

const App = lazy(() => import('./App'))
const root = document.getElementById('root')!
const staticPage = /^\/portfolio\/?$/.test(window.location.pathname)
const page = <StrictMode>{staticPage ? <StaticPortfolio /> : <Suspense fallback={<div className="room-loading">Loading the room… <a href="/portfolio/">Read the portfolio</a></div>}><App /></Suspense>}</StrictMode>

if (staticPage && root.dataset.prerendered === 'true') {
  hydrateRoot(root, page)
} else {
  createRoot(root).render(page)
}
