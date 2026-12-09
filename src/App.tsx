import { Component, lazy, Suspense, useEffect, useLayoutEffect, useState, useRef, useCallback } from 'react'
import type { ReactNode } from 'react'
import './App.css'
import { Portfolio } from './portfolio/Portfolio'

const DeskScene = lazy(() => import('./scene/DeskScene'))

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <div className="loading-scene" role="alert"><p>This room needs WebGL.</p><span>Enable hardware acceleration in your browser, then refresh.</span></div>
    return this.props.children
  }
}

function App() {
  const [resetKey, setResetKey] = useState(0)
  const [exportRequest, setExportRequest] = useState(0)
  const [phase, setPhase] = useState<'room' | 'focusing' | 'expanding' | 'full' | 'returning'>('room')
  const monitorFocused = phase !== 'room'
  const screenExpanded = phase === 'expanding' || phase === 'full' || phase === 'returning'
  const [computerPromptDismissed, setComputerPromptDismissed] = useState(false)
  const focusMonitor = () => {
    setComputerPromptDismissed(true)
    if (phase === 'room') setPhase('focusing')
  }
  const monitorElement = useRef<HTMLDivElement>(null)
  const pageSurface = useRef<HTMLDivElement>(null)
  const screenRect = useRef<DOMRect | null>(null)
  const screenViewport = useRef({ width: 1, height: 1 })
  const returnButton = useRef<HTMLButtonElement>(null)
  const monitorReady = useCallback(() => {
    if (phase !== 'focusing' || !monitorElement.current) return
    // Capture once per opening attempt, before the DOM takes ownership of layout.
    // Keeping this outside the animation effect also makes StrictMode replay safe.
    screenRect.current = monitorElement.current.getBoundingClientRect()
    const parent = monitorElement.current.parentElement!.getBoundingClientRect()
    screenViewport.current = { width: parent.width, height: parent.height }
    setPhase('expanding')
  }, [phase])
  const returnToRoom = useCallback(() => {
    setPhase(previous => previous === 'full' || previous === 'expanding' ? 'returning' : previous === 'focusing' ? 'room' : previous)
  }, [])
  useLayoutEffect(() => {
    const overlay = monitorElement.current
    const surface = pageSurface.current
    if (!overlay || !surface) return
    if (phase === 'room') {
      Object.assign(surface.style, { width: '1200px', height: `${1200 * 1.98 / 3.49}px`, transform: 'none' })
      overlay.style.visibility = 'hidden'
      return
    }
    if (phase === 'full') {
      Object.assign(overlay.style, { left: '0px', top: '0px', width: '100%', height: '100%', visibility: 'visible', pointerEvents: 'auto' })
      Object.assign(surface.style, { width: '100%', height: '100%', transform: 'none' })
      return
    }
    if (phase !== 'expanding' && phase !== 'returning') return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rect = screenRect.current
    if (!rect) { setPhase('room'); return }
    const parent = overlay.parentElement!
    const baseWidth = 1200
    const baseHeight = baseWidth * 1.98 / 3.49
    let disposed = false
    let animation: Animation | undefined
    let stage: 'zoom' | 'layout' = 'zoom'
    const frame = () => {
      const style = getComputedStyle(surface)
      return { width: style.width, height: style.height, transform: style.transform }
    }
    const play = (from: Keyframe, to: Keyframe, duration: number, finish: () => void) => {
      animation?.cancel()
      animation = surface.animate([from, to], { duration: reducedMotion ? 0 : duration, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' })
      animation.onfinish = () => { if (!disposed) finish() }
    }
    const finishEntry = () => {
      Object.assign(surface.style, { width: '100%', height: '100%', transform: 'none' })
      animation?.cancel()
      overlay.style.pointerEvents = 'auto'
      setPhase('full')
      surface.querySelector<HTMLElement>('#portfolio-title')?.focus({ preventScroll: true })
    }
    const fitLayout = () => {
      stage = 'layout'
      const from = frame()
      const bounds = parent.getBoundingClientRect()
      play(from, { width: `${bounds.width}px`, height: `${bounds.height}px`, transform: 'none' }, 550, finishEntry)
    }
    Object.assign(overlay.style, { left: '0px', top: '0px', width: '100%', height: '100%', visibility: 'visible', pointerEvents: 'none' })
    if (phase === 'expanding') {
      const bounds = parent.getBoundingClientRect()
      const small = `translate(${rect.left - bounds.left}px, ${rect.top - bounds.top}px) scale(${rect.width / baseWidth})`
      const scale = Math.max(bounds.width / baseWidth, bounds.height / baseHeight)
      const cover = `translate(${(bounds.width - baseWidth * scale) / 2}px, ${(bounds.height - baseHeight * scale) / 2}px) scale(${scale})`
      Object.assign(surface.style, { width: `${baseWidth}px`, height: `${baseHeight}px`, transform: small })
      play({ transform: small }, { transform: cover }, 950, fitLayout)
    } else {
      const from = frame()
      const bounds = parent.getBoundingClientRect()
      const scale = Math.max(bounds.width / baseWidth, bounds.height / baseHeight)
      const cover = `translate(${(bounds.width - baseWidth * scale) / 2}px, ${(bounds.height - baseHeight * scale) / 2}px) scale(${scale})`
      play(from, { width: `${baseWidth}px`, height: `${baseHeight}px`, transform: cover }, 450, () => {
        const viewport = screenViewport.current
        const small = `translate(${rect.left * bounds.width / viewport.width}px, ${rect.top * bounds.height / viewport.height}px) scale(${rect.width * bounds.width / viewport.width / baseWidth})`
        play(frame(), { width: `${baseWidth}px`, height: `${baseHeight}px`, transform: small }, 700, () => {
          overlay.style.visibility = 'hidden'
          setPhase('room')
        })
      })
    }
    const resize = new ResizeObserver(() => {
      // Retarget from the current visual frame, including a resize mid-animation.
      if (phase === 'expanding' && stage === 'layout') fitLayout()
    })
    resize.observe(parent)
    return () => { disposed = true; resize.disconnect(); if (animation) { animation.onfinish = null; animation.cancel() } }
  }, [phase])
  useEffect(() => {
    if (phase === 'room' && screenRect.current) returnButton.current?.focus({ preventScroll: true })
  }, [phase])
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') returnToRoom() }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [returnToRoom])
  return (
    <main className="desk-room" aria-label="Aryan’s interactive portfolio" data-view={phase}>
      <SceneBoundary>
        <Suspense fallback={<div className="loading-scene"><p>Setting the evening mood…</p></div>}>
          <DeskScene resetKey={resetKey} exportRequest={exportRequest} monitorFocused={monitorFocused} onMonitorFocus={focusMonitor} monitorElement={monitorElement} onMonitorReady={monitorReady} screenExpanded={screenExpanded} paused={phase === 'full'} />
        </Suspense>
      </SceneBoundary>
      <div ref={monitorElement} className="monitor-dom-overlay" inert={phase !== 'full'} aria-hidden={phase !== 'full'}>
        <div ref={pageSurface} className="portfolio-surface"><Portfolio onReturn={returnToRoom} /></div>
      </div>
      {!computerPromptDismissed && !monitorFocused && (
        <button className="computer-prompt" type="button" onClick={() => setComputerPromptDismissed(true)} title="Dismiss hint">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" shapeRendering="crispEdges" aria-hidden="true"><path d="M3 3h18v13H3zM12 16v4M7 21h10M6 6h12" /></svg>
          <span>Click to use the computer!</span>
          <span className="computer-prompt-close" aria-hidden="true">×</span>
        </button>
      )}
      <footer className="scene-footer" inert={screenExpanded} aria-hidden={screenExpanded}>
        <p className="scene-hint">{monitorFocused ? <>Monitor view <span>·</span> Esc to return</> : <>Drag to explore <span>·</span> <a href="/portfolio/">Read portfolio</a></>}</p>
        <div className="scene-controls" role="group" aria-label="Scene controls">
          <button ref={returnButton} type="button" onClick={() => monitorFocused ? returnToRoom() : focusMonitor()} aria-label={monitorFocused ? 'Return to desk view' : 'Zoom in on monitor'} aria-pressed={monitorFocused}>
            {monitorFocused ? 'Back to desk' : 'View monitor'}
          </button>
          <button type="button" onClick={() => { setPhase('room'); setResetKey(key => key + 1) }} aria-label="Reset camera view">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>
            Reset view
          </button>
          <button type="button" onClick={() => setExportRequest(value => value + 1)} aria-label="Download 3D models as GLB">3D model</button>
        </div>
      </footer>
    </main>
  )
}

export default App
