import { Box, Tube } from './Geometry'
import { RoundedBox } from '@react-three/drei'

function AirPods() {
  return <group name="Small AirPods case lying flat" position={[4, .045, -1.85]} rotation={[0, -.25, 0]}>
    <RoundedBox args={[.44, .11, .31]} radius={.05} smoothness={6} castShadow receiveShadow>
      <meshPhysicalMaterial color="#f0f1ed" roughness={.22} clearcoat={.75} clearcoatRoughness={.16} />
    </RoundedBox>
    <Box position={[0, .025, .151]} size={[.29, .002, .002]} color="#b2b7b5" radius={.0008} />
    <Box position={[0, .023, -.154]} size={[.13, .015, .006]} color="#b5b8b6" metal={.7} roughness={.35} radius={.002} />
    <mesh position={[0, .014, .155]}><sphereGeometry args={[.0035, 12, 8]} /><meshStandardMaterial color="#8d9a93" /></mesh>
  </group>
}

export function DeskClutter() {
  return <group name="Everyday desk clutter">
    <AirPods />
    <group name="Three loose pens on the desk" position={[2.22, .018, .4]}>
      {['#343a3d', '#8d7860', '#69767b'].map((color, i) => <group key={color} position={[i * .14, 0, i * .11]} rotation={[0, -.22 + i * .18, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[.019,.019,.72,16]} /><meshStandardMaterial color={color} roughness={.4} metalness={.2} /></mesh>
        <mesh position={[0,0,-.4]} rotation={[-Math.PI / 2,0,0]}><coneGeometry args={[.02,.08,16]} /><meshStandardMaterial color="#afb0ac" metalness={.8} roughness={.3} /></mesh>
        <Box position={[.022,.012,.21]} size={[.012,.012,.16]} color="#b0ada4" metal={.7} radius={.004} />
        <mesh position={[0,0,.34]} rotation={[Math.PI / 2,0,0]}><cylinderGeometry args={[.022,.022,.07,16]} /><meshStandardMaterial color={color} roughness={.35} /></mesh>
      </group>)}
    </group>
    <group name="Phone" position={[3.55, .05, 1.15]} rotation={[0, -.2, 0]}>
      <Box size={[.58, .08, 1.04]} color="#767675" radius={.045} metal={.65} />
      <Box position={[0, .044, 0]} size={[.53, .009, .99]} color="#111820" radius={.035} roughness={.15} />
      <Box position={[0, .051, -.4]} size={[.16, .003, .025]} color="#050608" radius={.012} />
    </group>
    <group name="Pen cup" position={[-2.45, .27, -1.45]}>
      <mesh castShadow><cylinderGeometry args={[.21, .18, .54, 32]} /><meshStandardMaterial color="#45423e" roughness={.75} /></mesh>
      <mesh position={[0, .275, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[.184, 32]} /><meshStandardMaterial color="#242322" /></mesh>
      {['#ba9d71','#898f92','#26282b'].map((color, i) => <group key={i} position={[-.1 + i * .1, .32, 0]} rotation={[0, 0, (i - 1) * .14]}><mesh castShadow><cylinderGeometry args={[.018,.018,.65,8]} /><meshStandardMaterial color={color} /></mesh><Box position={[.025,.22,0]} size={[.009,.16,.014]} color="#b6b4ad" radius={.003} metal={.7} /></group>)}
    </group>
    <group name="Loose notes" position={[1.98, .02, -.58]} rotation={[0, .16, 0]}>
      {[0,1,2].map(i => <Box key={i} position={[i * .04, i * .009, 0]} size={[.65,.008,.8]} color={i === 2 ? '#bca87d' : '#d0c7b7'} rotation={[0,i * -.08,0]} radius={.001} />)}
      {[0,1,2,3].map(i => <Box key={i} position={[0,.032,-.22 + i * .11]} size={[.38 - i * .04,.002,.009]} color="#75664e" radius={.001} />)}
    </group>
    <Tube points={[[2.55,.02,1.95],[2.9,.025,2.02],[3.2,.02,1.9],[3.15,.025,1.65],[2.9,.02,1.62]]} radius={.012} color="#a9a49a" />
    <Box position={[2.55,.025,1.95]} size={[.075,.035,.035]} color="#d6d2ca" radius={.008} />
  </group>
}
