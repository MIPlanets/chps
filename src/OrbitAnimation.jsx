import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import Satellite from './Satellite'

// OrbitAnimation component handles the satellite trajectory
export default function OrbitAnimation({ asteroidPosition }) {
  const satelliteRef = useRef()
  const [time, setTime] = useState(0)
  const [phase, setPhase] = useState('launch') // launch, transfer, orbit
  
  // Animation parameters
  const launchDuration = 100 // frames to reach orbit around Earth
  const transferDuration = 300 // frames for transfer orbit
  const orbitDuration = 150 // frames to settle into asteroid orbit
  
  const earthRadius = 2
  const earthOrbitRadius = 2.5 // Low Earth orbit radius
  const asteroidDistance = Math.sqrt(
    asteroidPosition[0] ** 2 + 
    asteroidPosition[1] ** 2 + 
    asteroidPosition[2] ** 2
  )
  const asteroidOrbitRadius = 0.8 // Orbit radius around asteroid

  useFrame(() => {
    if (!satelliteRef.current) return
    
    setTime(t => t + 1)
    
    const totalTime = time
    
    if (totalTime < launchDuration) {
      // Phase 1: Launch from Earth surface to orbit
      setPhase('launch')
      const progress = totalTime / launchDuration
      const angle = progress * Math.PI * 2
      const radius = earthRadius + (earthOrbitRadius - earthRadius) * progress
      
      satelliteRef.current.position.x = Math.cos(angle) * radius
      satelliteRef.current.position.y = Math.sin(angle) * radius
      satelliteRef.current.position.z = 0
      
    } else if (totalTime < launchDuration + transferDuration) {
      // Phase 2: Transfer orbit to asteroid
      setPhase('transfer')
      const progress = (totalTime - launchDuration) / transferDuration
      
      // Elliptical transfer orbit (simplified Hohmann-like transfer)
      const angle = progress * Math.PI // Half ellipse
      const semiMajorAxis = (earthOrbitRadius + asteroidDistance) / 2
      const semiMinorAxis = semiMajorAxis * 0.7
      
      // Position along elliptical path
      const x = semiMajorAxis * Math.cos(angle) - (semiMajorAxis - earthOrbitRadius)
      const y = semiMinorAxis * Math.sin(angle)
      
      // Rotate to align with asteroid position
      const targetAngle = Math.atan2(asteroidPosition[1], asteroidPosition[0])
      const cosRot = Math.cos(targetAngle)
      const sinRot = Math.sin(targetAngle)
      
      satelliteRef.current.position.x = x * cosRot - y * sinRot
      satelliteRef.current.position.y = x * sinRot + y * cosRot
      satelliteRef.current.position.z = 0
      
    } else {
      // Phase 3: Orbit around asteroid
      setPhase('orbit')
      const orbitTime = totalTime - launchDuration - transferDuration
      const orbitProgress = orbitTime / orbitDuration
      const angle = orbitProgress * Math.PI * 4 // Multiple orbits
      
      satelliteRef.current.position.x = asteroidPosition[0] + Math.cos(angle) * asteroidOrbitRadius
      satelliteRef.current.position.y = asteroidPosition[1] + Math.sin(angle) * asteroidOrbitRadius
      satelliteRef.current.position.z = asteroidPosition[2] + Math.sin(angle * 2) * 0.2
    }
  })

  // Generate transfer orbit path for visualization
  const transferPathPoints = []
  const pathSegments = 100
  for (let i = 0; i <= pathSegments; i++) {
    const progress = i / pathSegments
    const angle = progress * Math.PI
    const semiMajorAxis = (earthOrbitRadius + asteroidDistance) / 2
    const semiMinorAxis = semiMajorAxis * 0.7
    
    const x = semiMajorAxis * Math.cos(angle) - (semiMajorAxis - earthOrbitRadius)
    const y = semiMinorAxis * Math.sin(angle)
    
    const targetAngle = Math.atan2(asteroidPosition[1], asteroidPosition[0])
    const cosRot = Math.cos(targetAngle)
    const sinRot = Math.sin(targetAngle)
    
    transferPathPoints.push(
      new THREE.Vector3(
        x * cosRot - y * sinRot,
        x * sinRot + y * cosRot,
        0
      )
    )
  }

  // Generate Earth orbit path
  const earthOrbitPoints = []
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2
    earthOrbitPoints.push(
      new THREE.Vector3(
        Math.cos(angle) * earthOrbitRadius,
        Math.sin(angle) * earthOrbitRadius,
        0
      )
    )
  }

  // Generate asteroid orbit path
  const asteroidOrbitPoints = []
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2
    asteroidOrbitPoints.push(
      new THREE.Vector3(
        asteroidPosition[0] + Math.cos(angle) * asteroidOrbitRadius,
        asteroidPosition[1] + Math.sin(angle) * asteroidOrbitRadius,
        asteroidPosition[2]
      )
    )
  }

  return (
    <group ref={satelliteRef}>
      <Satellite />
      
      {/* Orbit visualization lines */}
      {phase === 'launch' && (
        <Line
          points={earthOrbitPoints}
          color="#00ff00"
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      )}
      
      {phase === 'transfer' && (
        <Line
          points={transferPathPoints}
          color="#ffff00"
          lineWidth={1}
          transparent
          opacity={0.4}
        />
      )}
      
      {phase === 'orbit' && (
        <Line
          points={asteroidOrbitPoints}
          color="#00ffff"
          lineWidth={1}
          transparent
          opacity={0.4}
        />
      )}
    </group>
  )
}
