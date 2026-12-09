import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'
import { Box } from './Geometry'

function StickyNote({x, lines, color, tilt}: {x: number; lines: string[]; color: string; tilt: number}) {
  const map = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512; canvas.height = 352
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = color; ctx.fillRect(0, 0, 512, 352)
    ctx.fillStyle = '#ffffff15'; ctx.fillRect(0, 0, 512, 35)
    ctx.fillStyle = '#302a23'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.font = `italic ${lines.length === 1 ? 72 : 64}px Georgia, serif`
    lines.forEach((line, i) => ctx.fillText(line, 256, 178 + (i - (lines.length - 1) / 2) * 82))
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace; texture.anisotropy = 8
    return texture
  }, [lines, color])
  useEffect(() => () => map.dispose(), [map])
  return <group name={`Sticky note: ${lines.join(' ')}`} position={[x, .71, -.591]} rotation={[0, 0, tilt]}>
    <Box size={[.58, .38, .006]} color={color} radius={.002} roughness={1} />
    <mesh position={[0, 0, .0035]}><planeGeometry args={[.58, .38]} /><meshStandardMaterial map={map} roughness={1} /></mesh>
  </group>
}

const callMom = ['call mom']
const replyToBoss = ['reply to', 'my boss']

export function MonitorNotes() {
  return <group name="Monitor frame reminders">
    <StickyNote x={-1.34} lines={callMom} color="#d0bb80" tilt={.055} />
    <StickyNote x={-.63} lines={replyToBoss} color="#beb38d" tilt={-.045} />
  </group>
}
