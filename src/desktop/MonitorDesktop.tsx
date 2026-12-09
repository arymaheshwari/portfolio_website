import { useMemo } from 'react'
import type { RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'

// Keep the interactive DOM in the main React root. Only its screen alignment is
// driven by the 3D camera, avoiding a second DOM root inside the WebGL renderer.
export function MonitorDesktop({ focused, element, frozen }: {
  frozen: boolean
  focused: boolean
  element: RefObject<HTMLDivElement | null>
}) {
  const points = useMemo(() => ({ topLeft: new Vector3(), bottomRight: new Vector3(), direction: new Vector3() }), [])
  useFrame(({ camera, size }) => {
    if (frozen) return
    const overlay = element?.current
    if (!overlay) return
    // React can commit during a frame. A stale callback from that same frame
    // must never overwrite the full-screen DOM layout after the handoff.
    const phase = overlay.parentElement?.dataset.view
    if (phase !== 'room' && phase !== 'focusing') return
    camera.getWorldDirection(points.direction)
    const ready = focused && Math.abs(points.direction.x) < .001 && Math.abs(points.direction.y) < .001 && points.direction.z < -.99
    overlay.style.visibility = ready ? 'visible' : 'hidden'
    overlay.style.pointerEvents = ready ? 'auto' : 'none'
    if (!ready) return
    camera.updateMatrixWorld()
    points.topLeft.set(-1.745, 3.01, -1.132).project(camera)
    points.bottomRight.set(1.745, 1.03, -1.132).project(camera)
    const left = (points.topLeft.x + 1) * size.width / 2
    const top = (1 - points.topLeft.y) * size.height / 2
    const width = Math.max(1, (points.bottomRight.x - points.topLeft.x) * size.width / 2)
    const height = Math.max(1, (points.topLeft.y - points.bottomRight.y) * size.height / 2)
    overlay.style.left = `${left}px`
    overlay.style.top = `${top}px`
    overlay.style.width = `${width}px`
    overlay.style.height = `${height}px`
    const surface = overlay.firstElementChild as HTMLElement | null
    if (surface) surface.style.transform = `scale(${width / 1200})`
  })
  return null
}
