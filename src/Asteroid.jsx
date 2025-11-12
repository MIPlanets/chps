import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Asteroid component
export default function Asteroid({ position = [15, 0, 0], scale = 0.5 }) {
  const asteroidRef = useRef()

  // Slow rotation for the asteroid
  useFrame(() => {
    if (asteroidRef.current) {
      asteroidRef.current.rotation.x += 0.002
      asteroidRef.current.rotation.y += 0.003
    }
  })

  // Create an irregular asteroid shape using icosahedron geometry
  return (
    <mesh ref={asteroidRef} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#888888"
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  )
}
