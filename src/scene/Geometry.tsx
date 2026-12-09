import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { CatmullRomCurve3, Vector3 } from 'three'
import type { CanvasTexture } from 'three'

export type V3 = [number, number, number]
type BoxProps = { position?: V3; size: V3; color?: string; radius?: number; rotation?: V3; metal?: number; roughness?: number; map?: CanvasTexture }
export function Box({ position, size, color = '#b7b4af', radius = 0.025, rotation, metal = 0, roughness = 0.5, map }: BoxProps) {
  return <RoundedBox args={size} radius={radius} smoothness={3} position={position} rotation={rotation} castShadow receiveShadow>
    <meshStandardMaterial color={color} metalness={metal} roughness={roughness} map={map} bumpMap={map} bumpScale={map ? 0.009 : 0} />
  </RoundedBox>
}
export function Tube({ points, radius, color }: { points: V3[]; radius: number; color: string }) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map(p => new Vector3(...p))), [points])
  return <mesh castShadow><tubeGeometry args={[curve, 40, radius, 10, false]} /><meshStandardMaterial color={color} roughness={0.45} /></mesh>
}
