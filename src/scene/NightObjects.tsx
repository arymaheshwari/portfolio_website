import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DoubleSide } from 'three'
import type { ShaderMaterial } from 'three'
import { Box, Tube } from './Geometry'

function Steam() {
  const material = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  useFrame(({ clock }) => { if (material.current) material.current.uniforms.uTime.value = clock.elapsedTime })
  return <mesh name="Animated steam" position={[0, 1.04, 0]}>
    <planeGeometry args={[0.7, 1.2, 1, 1]} />
    <shaderMaterial ref={material} uniforms={uniforms} transparent depthWrite={false} side={DoubleSide}
      vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`}
      fragmentShader={`varying vec2 vUv; uniform float uTime;
      void main(){
        float y=vUv.y; float t=uTime;
        float sway=.09*sin(y*8.-t*1.2)+.05*sin(y*17.-t*.8);
        float x=vUv.x-.5-sway;
        float a=exp(-pow(x/(.035+y*.14),2.));
        float b=exp(-pow((x+.13*sin(y*12.-t))/(.024+y*.08),2.));
        float flow=.6+.4*sin(y*21.-t*2.7+sin(vUv.x*24.));
        float fade=smoothstep(0.,.12,y)*(1.-smoothstep(.4,1.,y));
        gl_FragColor=vec4(.84,.82,.78,(a*.22+b*.12)*fade*flow);
      }`} />
  </mesh>
}

export function Coffee() {
  return <group name="Coffee with animated steam" position={[2.95, 0.03, -0.35]}>
    <mesh receiveShadow position={[0, 0.018, 0]}><cylinderGeometry args={[0.45, 0.44, 0.035, 64]} /><meshStandardMaterial color="#252729" roughness={0.38} /></mesh>
    <mesh castShadow position={[0, 0.25, 0]}><cylinderGeometry args={[0.29, 0.23, 0.45, 64, 1, true]} /><meshPhysicalMaterial color="#17191b" roughness={0.32} clearcoat={0.4} side={DoubleSide} /></mesh>
    <mesh position={[0, 0.476, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.283, 0.018, 12, 64]} /><meshStandardMaterial color="#27282a" roughness={0.3} /></mesh>
    <mesh position={[0, 0.447, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.267, 64]} /><meshPhysicalMaterial color="#21130c" roughness={0.16} clearcoat={1} /></mesh>
    <mesh position={[0.31, 0.27, 0]} rotation={[0, 0, -.12]} scale={[0.8, 1, 1]}><torusGeometry args={[0.145, 0.04, 12, 40]} /><meshStandardMaterial color="#17191b" roughness={0.32} /></mesh>
    <Steam />
  </group>
}

export function Lantern() {
  return <group name="Amber hanging lantern" position={[3.75, 4.15, -1.55]}>
    <Tube points={[[0, .72, 0], [0, 2.05, 0]]} radius={.012} color="#17191c" />
    <Box position={[0, .7, 0]} size={[.17, .1, .17]} color="#38291e" metal={.75} />
    <mesh><sphereGeometry args={[.7, 64, 48]} /><meshPhysicalMaterial color="#aa3700" emissive="#ff7200" emissiveIntensity={1} roughness={.35} clearcoat={.2} toneMapped={false} /></mesh>
    <pointLight color="#ff8b2d" intensity={22} decay={2} distance={11} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={.03} />
  </group>
}
