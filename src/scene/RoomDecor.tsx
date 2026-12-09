import { useEffect, useMemo } from 'react'
import { DoubleSide, Shape, ShapeGeometry } from 'three'
import { Box, Tube } from './Geometry'
import type { V3 } from './Geometry'
import { artTexture } from './materials'

function Print({position, variant, size}: {position: V3; variant: 'arches' | 'bauhaus' | 'botanical'; size: [number, number]}) {
  const art = useMemo(() => artTexture(variant), [variant])
  useEffect(() => () => art.dispose(), [art])
  return <group position={position} name={`Framed ${variant} print`}>
    <Box size={[size[0] + .08, size[1] + .08, .075]} color="#1b1712" radius={.008} />
    <mesh position={[0, 0, .041]}><planeGeometry args={size} /><meshStandardMaterial map={art} roughness={.88} /></mesh>
  </group>
}

export function WallArt() {
  return <group name="Warm modernist gallery">
    <Print position={[-6.85, 2.2, -2.46]} variant="arches" size={[1.55, 2.3]} />
    <Print position={[-5.15, 2.75, -2.46]} variant="bauhaus" size={[1.3, 1.85]} />
    <Print position={[-7, 4.35, -2.46]} variant="botanical" size={[.85, 1.2]} />
    <pointLight position={[-5.8, 2.3, -.7]} color="#ff9a42" intensity={9} distance={5} />
  </group>
}

function BroadLeaf({length, width}: {length: number; width: number}) {
  const geometry = useMemo(() => {
    const shape = new Shape()
    shape.moveTo(0, 0)
    shape.bezierCurveTo(-width * .65, length * .22, -width * .55, length * .72, 0, length)
    shape.bezierCurveTo(width * .62, length * .68, width * .6, length * .18, 0, 0)
    const result = new ShapeGeometry(shape, 20)
    const position = result.attributes.position
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i)
      position.setZ(i, Math.sin(y / length * Math.PI) * .14 - Math.abs(x) * .25)
    }
    result.computeVertexNormals()
    return result
  }, [length, width])
  useEffect(() => () => geometry.dispose(), [geometry])
  return <group>
    <mesh geometry={geometry} castShadow><meshStandardMaterial color="#263f2a" roughness={.48} side={DoubleSide} /></mesh>
    <Tube points={[[0, 0, .008], [0, length * .5, .14], [0, length, .008]]} radius={.009} color="#65714a" />
    {Array.from({length: 6}, (_, i) => [-1, 1].map(side => <Tube key={`${i}-${side}`} points={[[0, length * (.12 + i * .115), .13], [side * width * .26, length * (.22 + i * .1), .09]]} radius={.0025} color="#415837" />))}
  </group>
}

export function FloorPlant() {
  return <group name="Tall broad leaf plant" position={[-5.65, -3.18, -.2]}>
    <mesh castShadow position={[0, .5, 0]}><cylinderGeometry args={[.57, .43, 1, 48]} /><meshStandardMaterial color="#39352d" roughness={.95} /></mesh>
    <mesh position={[0, 1.01, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[.53, 40]} /><meshStandardMaterial color="#231d16" /></mesh>
    {Array.from({length: 11}, (_, i) => {
      const angle = i * 2.4
      const reach = .45 + (i % 3) * .3
      const height = 2.7 + (i % 5) * .49
      const x = Math.sin(angle) * reach, z = Math.cos(angle) * reach
      return <group key={i}>
        <Tube points={[[0, .8, 0], [x * .3, height * .7, z * .3], [x, height, z]]} radius={.02} color="#4a5731" />
        <group position={[x, height, z]} rotation={[.1 + Math.cos(angle) * .3, angle * .3, -Math.sin(angle) * .55]}>
          <BroadLeaf length={1.2 + i % 3 * .22} width={.56 + i % 2 * .1} />
        </group>
      </group>
    })}
  </group>
}
