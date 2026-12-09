import { useEffect, useMemo, useRef } from 'react'
import type { ComponentRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { MathUtils, Vector3 } from 'three'
import type { PerspectiveCamera } from 'three'

type Pose = { position: Vector3; target: Vector3; fov: number }
type Transition = { from: Pose; to: Pose; elapsed: number; duration: number }
const roomTarget: [number, number, number] = [-.8, 1.3, -.3]

export function CameraRig({ focused, onMonitorReady }: { focused: boolean; onMonitorReady: () => void }) {
  const onReady = useRef(onMonitorReady)
  onReady.current = onMonitorReady
  const camera = useThree(state => state.camera) as PerspectiveCamera
  const size = useThree(state => state.size)
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const transition = useRef<Transition | null>(null)
  const previousFocused = useRef(false)
  const previousPose = useRef<Pose | null>(null)
  const home = useMemo<Pose>(() => {
    const aspect = size.width / size.height
    const distance = aspect < 1.1 ? 10.5 : Math.min(10.7, Math.max(8.4, 8.8 / aspect))
    return { position: new Vector3(-2.1, 3.45, distance), target: new Vector3(...roomTarget), fov: aspect < 1.1 ? 67 : 53 }
  }, [size.width, size.height])

  useEffect(() => {
    const orbit = controls.current
    if (!orbit) return
    const current = { position: camera.position.clone(), target: orbit.target.clone(), fov: camera.fov }
    if (focused) {
      if (!previousFocused.current) previousPose.current = current
      const fov = 42
      const tangent = Math.tan(MathUtils.degToRad(fov / 2))
      // Fit the complete frame with room for the controls on both portrait and landscape screens.
      const distance = Math.max(2.8 / (2 * tangent * .82), 4 / (2 * tangent * (size.width / size.height) * .88))
      transition.current = { from: current, to: { position: new Vector3(0, 1.85, -1.19 + distance), target: new Vector3(0, 1.85, -1.19), fov }, elapsed: 0, duration: .95 }
    } else if (previousFocused.current) {
      transition.current = { from: current, to: previousPose.current ?? home, elapsed: 0, duration: .95 }
    } else {
      transition.current = null
      camera.position.copy(home.position)
      camera.fov = home.fov
      orbit.target.copy(home.target)
      camera.lookAt(home.target)
      camera.updateProjectionMatrix()
      orbit.update()
    }
    previousFocused.current = focused
    if (transition.current && window.matchMedia('(prefers-reduced-motion: reduce)').matches) transition.current.duration = 0
  }, [focused, home, camera, size.width, size.height])

  useFrame((_, delta) => {
    const animation = transition.current
    const orbit = controls.current
    if (!orbit) return
    // Room limits should not crop a portrait close-up or interrupt its return transition.
    const movingToMonitor = focused || !!animation
    orbit.minDistance = movingToMonitor ? .1 : 2.6
    orbit.maxDistance = movingToMonitor ? Infinity : 11.3
    orbit.minPolarAngle = movingToMonitor ? 0 : 1.15
    orbit.maxPolarAngle = movingToMonitor ? Math.PI : 1.57
    orbit.minAzimuthAngle = movingToMonitor ? -Infinity : -.55
    orbit.maxAzimuthAngle = movingToMonitor ? Infinity : .55
    if (!animation) return
    animation.elapsed += Math.min(delta, .1)
    const progress = animation.duration ? Math.min(1, animation.elapsed / animation.duration) : 1
    const eased = progress * progress * (3 - 2 * progress)
    camera.position.lerpVectors(animation.from.position, animation.to.position, eased)
    orbit.target.lerpVectors(animation.from.target, animation.to.target, eased)
    camera.fov = MathUtils.lerp(animation.from.fov, animation.to.fov, eased)
    camera.lookAt(orbit.target)
    camera.updateProjectionMatrix()
    orbit.update()
    if (progress === 1) {
      transition.current = null
      // Finish the whole R3F frame (including screen projection) before React
      // transfers ownership of the overlay to the full-screen animation.
      if (focused) queueMicrotask(() => onReady.current())
    }
  })

  return <OrbitControls ref={controls} makeDefault target={roomTarget} enabled={!focused}
    enablePan screenSpacePanning panSpeed={.5} minDistance={2.6} maxDistance={11.3}
    minPolarAngle={1.15} maxPolarAngle={1.57} minAzimuthAngle={-.55} maxAzimuthAngle={.55}
    enableDamping dampingFactor={.07}
    onStart={() => { transition.current = null }}
    onChange={() => {
      if (focused || transition.current || !controls.current) return
      const target = controls.current.target
      target.x = MathUtils.clamp(target.x, -2.8, .7)
      target.y = MathUtils.clamp(target.y, .75, 2.2)
      target.z = MathUtils.clamp(target.z, -.85, .6)
      camera.position.x = MathUtils.clamp(camera.position.x, -7.8, 4.3)
      camera.position.y = MathUtils.clamp(camera.position.y, .6, 5.6)
      camera.position.z = MathUtils.clamp(camera.position.z, -1.8, 10.8)
    }} />
}
