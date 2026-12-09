import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Shape, CanvasTexture, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three'
import type { Group, Sprite, SpriteMaterial } from 'three'
import { Tube } from './Geometry'
import type { V3 } from './Geometry'

const fur = '#f1efe8'

function Fur({ position, scale, color = fur }: { position: V3; scale: V3; color?: string }) {
  return <mesh position={position} scale={scale} castShadow receiveShadow>
    <sphereGeometry args={[1, 40, 28]} />
    <meshStandardMaterial color={color} roughness={.94} />
  </mesh>
}

function Ear({ x, tilt }: { x: number; tilt: number }) {
  const shape = useMemo(() => {
    const s = new Shape()
    s.moveTo(-.105, -.05)
    s.quadraticCurveTo(-.09, .06, -.045, .19)
    s.quadraticCurveTo(-.025, .23, .005, .19)
    s.lineTo(.105, -.035)
    s.quadraticCurveTo(0, -.075, -.105, -.05)
    return s
  }, [])
  return <group position={[x, .15, -.015]} rotation={[.05, 0, tilt]}>
    <mesh castShadow><extrudeGeometry args={[shape, { depth: .065, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 3, steps: 1 }]} /><meshStandardMaterial color={fur} roughness={.95} /></mesh>
    <mesh position={[0, .025, .094]} scale={[.58, .63, 1]}><shapeGeometry args={[shape]} /><meshStandardMaterial color="#c7a8a3" roughness={1} /></mesh>
  </group>
}

function SleepLetters({reducedMotion}: {reducedMotion: {current: boolean}}) {
  const letters = useRef<Sprite[]>([])
  const map = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const context = canvas.getContext('2d')!
    context.fillStyle = '#e5d7be'; context.font = 'italic 64px Georgia'; context.textAlign = 'center'
    context.fillText('zz', 64, 88)
    return new CanvasTexture(canvas)
  }, [])
  useEffect(() => () => map.dispose(), [map])
  useFrame(({clock}) => {
    letters.current.forEach((letter, i) => {
      const phase = (clock.elapsedTime * .19 + i / 3) % 1
      letter.visible = !reducedMotion.current
      letter.position.set(-.26 + phase * .38 + Math.sin(phase * 5 + i) * .04, .6 + phase * 1.05, .35)
      letter.scale.setScalar(.27 + phase * .1)
      ;(letter.material as SpriteMaterial).opacity = Math.sin(phase * Math.PI) * .75
    })
  })
  return <group name="Animated sleep letters">
    {[0, 1, 2].map(i => <sprite key={i} ref={node => { if (node) letters.current[i] = node }}><spriteMaterial map={map} transparent depthWrite={false} toneMapped={false} /></sprite>)}
  </group>
}

function CurledTail() {
  const geometry = useMemo(() => {
    const curve = new CatmullRomCurve3([new Vector3(.46, .22, -.35), new Vector3(.65, .17, -.08), new Vector3(.58, .145, .23), new Vector3(.34, .14, .47), new Vector3(.08, .145, .5)])
    const result = new TubeGeometry(curve, 48, .063, 12, false)
    const positions = result.attributes.position
    for (let ring = 0; ring <= 48; ring++) {
      const center = curve.getPointAt(ring / 48)
      const taper = 1 - .62 * (ring / 48) ** 1.8
      for (let j = 0; j <= 12; j++) {
        const k = ring * 13 + j
        positions.setXYZ(k, center.x + (positions.getX(k) - center.x) * taper, center.y + (positions.getY(k) - center.y) * taper, center.z + (positions.getZ(k) - center.z) * taper)
      }
    }
    result.computeVertexNormals()
    return result
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  return <group name="Short tucked curled tail">
    <mesh geometry={geometry} castShadow><meshStandardMaterial color={fur} roughness={.95} /></mesh>
  </group>
}

/** A plump, compact sleeping curl with a short tail tucked against the body. */
export function SleepingCat() {
  const breathing = useRef<Group>(null)
  const reducedMotion = useRef(false)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => { reducedMotion.current = preference.matches }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useFrame(({ clock }) => {
    if (breathing.current) breathing.current.scale.y = 1 + (reducedMotion.current ? 0 : Math.sin(clock.elapsedTime * 1.65) * .012)
  })
  return <group name="White cat sleeping on the left desk" position={[-3.35, -.08, 1.3]} scale={1.22}>
    <group ref={breathing} name="Gently breathing sleeping cat">
      <Fur position={[.08, .35, -.09]} scale={[.62, .31, .52]} />
      <Fur position={[.41, .30, .02]} scale={[.35, .26, .39]} />
      <Fur position={[-.29, .31, .12]} scale={[.32, .25, .33]} />
      <Fur position={[-.25, .17, .43]} scale={[.2, .095, .13]} />
      <Fur position={[-.025, .17, .45]} scale={[.16, .09, .13]} />
      <group name="Sleeping face" position={[-.28, .29, .37]} rotation={[-.27, .18, -.16]}>
        <Fur position={[0, 0, 0]} scale={[.28, .225, .245]} />
        <Ear x={-.17} tilt={.18} />
        <Ear x={.17} tilt={-.18} />
        <Fur position={[-.064, -.067, .218]} scale={[.09, .065, .053]} color="#f7f4ee" />
        <Fur position={[.064, -.067, .218]} scale={[.09, .065, .053]} color="#f7f4ee" />
        <mesh position={[0, -.04, .269]} rotation={[0, 0, Math.PI]}><coneGeometry args={[.026, .025, 3]} /><meshStandardMaterial color="#bb9692" roughness={.9} /></mesh>
        <Tube points={[[-.188, .047, .179], [-.135, .018, .219], [-.077, .044, .236]]} radius={.007} color="#665e57" />
        <Tube points={[[.077, .044, .236], [.135, .018, .219], [.188, .047, .179]]} radius={.007} color="#665e57" />
        <Tube points={[[0, -.053, .267], [0, -.085, .271], [-.023, -.096, .264]]} radius={.004} color="#9a8880" />
        {[-1, 1].map(side => [0, 1, 2].map(i => <Tube key={`${side}-${i}`} points={[[side * .11, -.063, .253], [side * .23, -.065 + i * .023, .267], [side * .34, -.09 + i * .05, .23]]} radius={.0025} color="#d5cec1" />))}
      </group>
    </group>
    <CurledTail />
    <SleepLetters reducedMotion={reducedMotion} />
  </group>
}
