import { useLayoutEffect, useMemo, useRef } from 'react'
import { Color, Object3D } from 'three'
import type { InstancedMesh } from 'three'

type Building = { x: number; z: number; w: number; d: number; h: number; base: number }

/** World-space buildings and windows: every camera movement reveals real parallax. */
export function City() {
  const windows = useRef<InstancedMesh>(null)
  const { buildings, lights } = useMemo(() => {
    let seed = 93
    const random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647 }
    const buildings: Building[] = []
    const lights: { x: number; y: number; z: number; side: boolean; color: string }[] = []
    for (let row = 0; row < 7; row++) for (let col = 0; col < 11; col++) {
      const x = 9 + row * 5.7 + random() * 1.2
      const z = 9 - col * 5.2 + random() * .9
      const w = 1.9 + random() * 1.7
      const d = 1.8 + random() * 1.5
      const h = row === 0 ? 8 + random() * 8 : 11 + random() * 18
      const base = -17 - random() * 3
      buildings.push({x, z, w, d, h, base})
      for (let floor = base + .45; floor < base + h - .3; floor += .54) {
        for (let a = -.5 * d + .23; a < d * .5 - .12; a += .42) {
          if (random() > .43) lights.push({x: x - w / 2 - .015, y: floor, z: z + a, side: true, color: random() > .3 ? '#bd9b64' : '#8babbc'})
        }
        for (let a = -.5 * w + .23; a < w * .5 - .12; a += .42) {
          if (random() > .43) lights.push({x: x + a, y: floor, z: z + d / 2 + .015, side: false, color: random() > .3 ? '#c7ac7a' : '#9db2bc'})
        }
      }
    }
    return {buildings, lights}
  }, [])
  useLayoutEffect(() => {
    if (!windows.current) return
    const object = new Object3D()
    lights.forEach((light, i) => {
      object.position.set(light.x, light.y, light.z)
      object.rotation.set(0, light.side ? -Math.PI / 2 : 0, 0)
      object.updateMatrix()
      windows.current!.setMatrixAt(i, object.matrix)
      windows.current!.setColorAt(i, new Color(light.color))
    })
    windows.current.instanceMatrix.needsUpdate = true
    if (windows.current.instanceColor) windows.current.instanceColor.needsUpdate = true
    windows.current.computeBoundingSphere()
  }, [lights])
  return <group name="Three dimensional Manhattan skyline">
    {buildings.map((b, i) => <group key={i} name={`City tower ${i + 1}`}>
      <mesh position={[b.x, b.base + b.h / 2, b.z]}><boxGeometry args={[b.w, b.h, b.d]} /><meshStandardMaterial color={['#1d2730', '#293039', '#242b30', '#313136'][i % 4]} roughness={.75} metalness={.2} /></mesh>
      <mesh position={[b.x, b.base + b.h + .16, b.z]}><boxGeometry args={[b.w * .6, .32, b.d * .6]} /><meshStandardMaterial color="#20262d" /></mesh>
    </group>)}
    <instancedMesh ref={windows} args={[undefined, undefined, lights.length]} name="Illuminated city windows">
      <planeGeometry args={[.17, .25]} /><meshBasicMaterial toneMapped={false} />
    </instancedMesh>
    <Landmark position={[17, -26, -10]} />
    <Landmark position={[28, -27, -26]} chrysler />
    <mesh position={[35, -17, -47]}><boxGeometry args={[2, 27, 2]} /><meshStandardMaterial color="#354352" metalness={.6} roughness={.35} /></mesh>
    <mesh position={[35, 0, -47]}><cylinderGeometry args={[.025, .025, 7, 8]} /><meshBasicMaterial color="#a2b3c5" /></mesh>
  </group>
}

function Landmark({position, chrysler = false}: {position: [number, number, number]; chrysler?: boolean}) {
  return <group position={position} name={chrysler ? 'Chrysler inspired crown' : 'Empire State inspired tower'}>
    <mesh position={[0, 11, 0]}><boxGeometry args={[2.6, 22, 2.3]} /><meshStandardMaterial color="#535354" roughness={.65} /></mesh>
    {[0, 1, 2, 3].map(i => <mesh key={i} position={[0, 22 + i * .85, 0]}><boxGeometry args={[2.4 - i * .45, .9, 2.1 - i * .4]} /><meshStandardMaterial color={chrysler ? '#8f9b9e' : '#b4a789'} emissive={chrysler ? '#6d8293' : '#ca9a55'} emissiveIntensity={.65} metalness={.5} /></mesh>)}
    {chrysler && <mesh position={[0, 25.8, 0]}><coneGeometry args={[.6, 2.2, 8]} /><meshStandardMaterial color="#b1bdc1" metalness={.65} emissive="#6c8190" emissiveIntensity={.6} /></mesh>}
    <mesh position={[0, 27, 0]}><cylinderGeometry args={[.025, .055, 5, 8]} /><meshBasicMaterial color="#ccc1a5" /></mesh>
    <mesh position={[0, 29.5, 0]}><sphereGeometry args={[.055, 8, 6]} /><meshBasicMaterial color="#ef7156" /></mesh>
    {Array.from({length: 9}, (_, i) => <mesh key={i} position={[-1.31, 12, -.9 + i * .225]}><boxGeometry args={[.012, 18, .035]} /><meshBasicMaterial color="#b5a477" /></mesh>)}
  </group>
}
