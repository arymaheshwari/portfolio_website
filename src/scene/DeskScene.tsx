import { useEffect, useMemo, useState } from 'react'
import type { RefObject } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, useCursor } from '@react-three/drei'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { woodTexture, screenTexture, recordTexture, keyTexture } from './materials'
import { Box, Tube } from './Geometry'
import { Coffee, Lantern } from './NightObjects'
import { WallArt, FloorPlant } from './RoomDecor'
import { City } from './City'
import { SleepingCat } from './SleepingCat'
import { DeskClutter } from './DeskClutter'
import { MonitorNotes } from './MonitorNotes'
import { CameraRig } from './CameraRig'
import { MonitorDesktop } from '../desktop/MonitorDesktop'

function Computer({onFocus, focused}: {onFocus: () => void; focused: boolean}) {
  const [hovered, setHovered] = useState(false)
  useCursor(hovered && !focused)
  const screen = useMemo(screenTexture, [])
  useEffect(() => () => screen.dispose(), [screen])
  return <group name="Clickable monitor" position={[0, 0, -0.6]}
    onPointerOver={event => { event.stopPropagation(); setHovered(true) }}
    onPointerOut={() => setHovered(false)}
    onClick={event => { event.stopPropagation(); if (event.delta <= 5 && event.button === 0 && !focused) onFocus() }}>

    <Box position={[0, 0.075, -0.45]} size={[1.36, 0.1, 1.1]} color="#bcc0c6" metal={0.8} roughness={0.29} radius={0.05} />
    <Box position={[0, 0.47, -0.85]} size={[0.54, 0.78, 0.13]} rotation={[-0.18, 0, 0]} color="#aab0b9" metal={0.8} roughness={0.3} />
    <Box position={[0, 1.85, -0.7]} size={[3.85, 2.65, 0.19]} color="#c0c3c9" metal={0.72} roughness={0.26} radius={0.1} />
    <Box position={[0, 2.02, -0.59]} size={[3.76, 2.25, 0.055]} color="#3b3e42" radius={0.085} />
    <Box position={[0, 2.02, -0.552]} size={[3.54, 2.02, 0.018]} color="#272332" radius={0.045} />
    <mesh position={[0, 2.02, -0.54]}>
      <planeGeometry args={[3.49, 1.98]} />
      <meshBasicMaterial map={screen} toneMapped={false} />
    </mesh>
    <mesh position={[0, 3.087, -0.548]}><sphereGeometry args={[0.018, 16, 12]} /><meshStandardMaterial color="#262830" roughness={0.18} metalness={0.3} /></mesh>
    <MonitorNotes />
    <Tube points={[[0, 0.1, -0.6], [0.15, 0.03, -1.1], [0.4, 0.03, -1.5], [0.9, 0.02, -1.6]]} radius={0.018} color="#e8e4df" />
  </group>
}

const rows = ['1234567890−=', 'QWERTYUIOP[]', 'ASDFGHJKL;\'', 'ZXCVBNM,./']
function Key({ x, z, label, color = '#92867a', width = 0.205 }: { x: number; z: number; label?: string; color?: string; width?: number }) {
  const labelMap = useMemo(() => label ? keyTexture(label) : null, [label])
  useEffect(() => () => labelMap?.dispose(), [labelMap])
  return <group position={[x, 0.175, z]}>
    <Box size={[width, 0.115, 0.215]} radius={0.026} color={color} roughness={0.38} />
    {labelMap && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.059, 0]}><planeGeometry args={[0.13, 0.13]} /><meshBasicMaterial map={labelMap} transparent depthWrite={false} /></mesh>}
  </group>
}

function Keyboard() {
  return <group position={[0, 0.02, 0.85]} rotation={[0.035, -0.025, 0]}>
    <Box size={[3.56, 0.17, 1.68]} color="#626466" radius={0.07} metal={0.25} roughness={0.36} />
    <Box size={[3.4, 0.035, 1.55]} position={[0, 0.085, 0]} color="#2f3235" radius={0.04} />
    {Array.from({ length: 15 }, (_, i) => <Key key={`f${i}`} x={-1.55 + i * 0.222} z={-0.65} label={i === 0 ? 'esc' : i < 13 ? `F${i}` : '•'} color={i === 0 ? '#7c7368' : '#9a8c7a'} />)}
    {rows.map((row, r) => <group key={row}>
      <Key x={-1.47} z={-0.39 + r * 0.26} width={0.33} label={['tab', '⇥', '⇧', 'ctrl'][r]} color={r > 1 ? '#7d8083' : '#9a8c7a'} />
      {[...row].map((label, i) => <Key key={i} x={-1.15 + i * 0.218 + (r === 2 ? 0.07 : 0)} z={-0.39 + r * 0.26} label={label} />)}
      <Key x={1.48} z={-0.39 + r * 0.26} label={r === 2 ? '↵' : '•'} width={0.29} color={r === 2 ? '#7b8584' : '#85817b'} />
    </group>)}
    <Key x={-0.05} z={0.65} width={1.65} color="#9b8b72" />
    {[-1.48, -1.15, 1.05, 1.42].map((x, i) => <Key key={x} x={x} z={0.65} width={0.3} label={['fn', 'alt', '←', '→'][i]} color={i > 1 ? '#7c7368' : '#7d8083'} />)}
  </group>
}

function Vinyl() {
  const cover = useMemo(recordTexture, [])
  useEffect(() => () => cover.dispose(), [cover])
  return <group name="Arctic Monkeys album" position={[-3.5, .59, -2.42]} rotation={[-.14, 0, 0]} scale={0.74}>
    <Box size={[1.62, 1.62, 0.045]} color="#191b1d" radius={0.012} />
    <mesh position={[0, 0, 0.025]}><planeGeometry args={[1.59, 1.59]} /><meshStandardMaterial map={cover} roughness={0.78} /></mesh>

  </group>
}

function Room() {
  const wood = useMemo(woodTexture, [])
  useEffect(() => () => wood.dispose(), [wood])
  return <>
    <Box position={[0, -0.16, 0]} size={[9.5, 0.3, 4.9]} color="#ffffff" map={wood} radius={0.065} roughness={0.43} />
    {[-4, 4].map(x => <Box key={x} position={[x, -1.7, 0]} size={[0.16, 3, 3.8]} color="#68625b" metal={0.55} />)}
    <Box position={[-1.75, 1.6, -2.6]} size={[13.4, 10, 0.18]} color="#665449" radius={0.01} roughness={1} />
    <Box position={[-8.4, 1.5, 4.5]} size={[0.18, 9.5, 14.4]} color="#55483e" radius={0.01} roughness={1} />
    <Box position={[4.85, 1.5, 8.3]} size={[0.2, 9.5, 11]} color="#474644" radius={0.01} roughness={1} />
    <Box position={[-1.75, 6.25, 4.5]} size={[13.4, .15, 15]} color="#33302c" radius={0.01} roughness={1} />
    <Box position={[-1.75, 1.5, 12]} size={[13.4, 9.5, .2]} color="#47413a" radius={0.01} roughness={1} />
    <Box position={[4.85, -1.15, 0]} size={[0.2, 4.3, 5.4]} color="#4c4b49" radius={0.01} roughness={1} />
    <Box position={[4.85, 5.6, 0]} size={[0.2, 2.3, 5.4]} color="#4c4b49" radius={0.01} roughness={1} />
    <Box position={[4.85, 2.8, -2]} size={[0.2, 3.8, 1.4]} color="#4c4b49" radius={0.01} />
    <Box position={[4.85, 2.8, 2.5]} size={[0.2, 3.8, .6]} color="#4c4b49" radius={0.01} />
    <group position={[4.7, 2.8, .45]}>
      <mesh rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[3.5, 3.55]} /><meshPhysicalMaterial color="#aab6c5" transparent opacity={.045} roughness={.06} metalness={.1} depthWrite={false} /></mesh>
      {[-1.8, 1.8].map(y => <Box key={y} position={[-0.08, y, 0]} size={[0.21, 0.12, 3.6]} color="#575c61" />)}
      {[-1.75, 0, 1.75].map(z => <Box key={z} position={[-0.1, 0, z]} size={[0.2, 3.6, 0.1]} color="#62666a" />)}
      <Box position={[-0.1, 0.25, 0]} size={[0.2, 0.09, 3.5]} color="#62666a" />
      <Box position={[-0.12, -1.85, 0]} size={[0.62, 0.13, 3.85]} color="#565b60" radius={0.03} />
    </group>
    <WallArt />
    <FloorPlant />
    <Box position={[0, -3.3, 0]} size={[20, 0.2, 30]} color="#453b35" radius={0.01} />
  </>
}

function ModelExport({ request }: { request: number }) {
  const { scene } = useThree()
  useEffect(() => {
    if (!request) return
    let cancelled = false
    const model = scene.getObjectByName('Desk room')
    if (!model) return
    const snapshot = model.clone(true)
    snapshot.getObjectByName('Animated steam')?.removeFromParent()
    snapshot.getObjectByName('Animated sleep letters')?.removeFromParent()
    new GLTFExporter().parseAsync(snapshot, { binary: true }).then(result => {
      if (cancelled) return
      const url = URL.createObjectURL(new Blob([result as ArrayBuffer], { type: 'model/gltf-binary' }))
      const link = document.createElement('a')
      link.href = url
      link.download = 'studio-desk-album.glb'
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 10000)
    }).catch(error => console.error('Model export failed:', error))
    return () => { cancelled = true }
  }, [request, scene])
  return null
}

const cameraOptions = { position: [-2.1, 3.45, 10.5] as [number, number, number], fov: 67, near: .1, far: 160 }

export default function DeskScene({ resetKey, exportRequest, monitorFocused, onMonitorFocus, monitorElement, onMonitorReady, screenExpanded, paused }: {
  screenExpanded: boolean; paused: boolean
  resetKey: number; exportRequest: number; monitorFocused: boolean; onMonitorFocus: () => void
  monitorElement: RefObject<HTMLDivElement | null>; onMonitorReady: () => void
}) {
  return <Canvas frameloop={paused ? 'never' : 'always'} camera={cameraOptions} shadows dpr={[1, 1.7]} gl={{ antialias: true }}>
    <color attach="background" args={['#090f1b']} />
    <fog attach="fog" args={['#0e1723', 24, 100]} />
    <ambientLight intensity={.5} color="#c8b9a4" />
    <hemisphereLight args={['#a7b5cc', '#775236', .6]} />
    <directionalLight position={[4.4, 6, 2]} intensity={.5} color="#92b5e9" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-5} shadow-normalBias={0.025} shadow-bias={-0.0001} shadow-radius={3} />
    <pointLight position={[0, 2.2, -.35]} intensity={2.5} distance={6} color="#c4d0e2" />
    <pointLight position={[-3.4, 3.5, 3]} intensity={10} distance={11} color="#d5b999" />
    <pointLight position={[-3.3, 3.3, -1.2]} intensity={2.5} distance={3} color="#d6cabb" />
    <Environment resolution={128}>
      <Lightformer position={[4, 4, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[4, 4, 1]} intensity={.8} color="#a1b4d1" />
      <Lightformer position={[-4, 3, 2]} rotation={[0, Math.PI / 2, 0]} scale={[3, 4, 1]} intensity={.55} color="#d2b698" />
    </Environment>
    <group name="Desk room">
      <Room />
      <Computer onFocus={onMonitorFocus} focused={monitorFocused} />
      <Keyboard />
      <Vinyl />
      <Coffee />
      <SleepingCat />
      <DeskClutter />
      <Lantern />
      <City />
    </group>
    <ContactShadows position={[0, 0.004, 0]} opacity={0.35} scale={11} blur={2} far={4} resolution={512} frames={1} />
    <CameraRig key={resetKey} focused={monitorFocused} onMonitorReady={onMonitorReady} />
    <MonitorDesktop focused={monitorFocused} element={monitorElement} frozen={screenExpanded} />
    <ModelExport request={exportRequest} />
  </Canvas>
}
