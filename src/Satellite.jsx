import { useRef } from 'react'
import * as THREE from 'three'

// Satellite component with a simple geometric design
export default function Satellite({ position = [0, 0, 0], scale = 0.05 }) {
  const satelliteRef = useRef()

  return (
    <group ref={satelliteRef} position={position} scale={scale}>
      {/* Main body - box */}
      <mesh>
        <boxGeometry args={[1, 0.8, 0.6]} />
        <meshStandardMaterial color="#cccccc" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Solar panels - left */}
      <mesh position={[-0.8, 0, 0]}>
        <boxGeometry args={[0.6, 1.2, 0.05]} />
        <meshStandardMaterial color="#1a3d6b" metalness={0.5} roughness={0.3} />
      </mesh>
      
      {/* Solar panels - right */}
      <mesh position={[0.8, 0, 0]}>
        <boxGeometry args={[0.6, 1.2, 0.05]} />
        <meshStandardMaterial color="#1a3d6b" metalness={0.5} roughness={0.3} />
      </mesh>
      
      {/* Antenna */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
        <meshStandardMaterial color="#ff8800" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}
