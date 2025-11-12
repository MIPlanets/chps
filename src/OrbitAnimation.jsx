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
      // Start at the point facing the asteroid and spiral up to orbit
      const radius = earthRadius + (earthOrbitRadius - earthRadius) * progress
      // Small angular motion during launch (quarter circle)
      const angle = progress * Math.PI * 0.25
      
      satelliteRef.current.position.x = Math.cos(angle) * radius
      satelliteRef.current.position.y = Math.sin(angle) * radius
      satelliteRef.current.position.z = 0
      
    } else if (totalTime < launchDuration + transferDuration) {
      // Phase 2: Hohmann transfer orbit to asteroid
      setPhase('transfer')
      const progress = (totalTime - launchDuration) / transferDuration
      
      // Proper Hohmann transfer ellipse
      // The periapsis (closest point) is at Earth orbit radius
      // The apoapsis (farthest point) is at asteroid distance
      const periapsis = earthOrbitRadius
      const apoapsis = asteroidDistance
      const semiMajorAxis = (periapsis + apoapsis) / 2
      const eccentricity = (apoapsis - periapsis) / (apoapsis + periapsis)
      
      // Parametric angle for ellipse (0 to π for half orbit)
      const angle = progress * Math.PI
      
      // Polar equation: r = a(1-e²)/(1+e*cos(θ))
      const r = (semiMajorAxis * (1 - eccentricity * eccentricity)) / 
                (1 + eccentricity * Math.cos(angle))
      
      // Convert to Cartesian coordinates
      const ellipseX = r * Math.cos(angle)
      const ellipseY = r * Math.sin(angle)
      
      // Center the ellipse properly (shift to place Earth at periapsis)
      const centerOffset = semiMajorAxis - periapsis
      
      satelliteRef.current.position.x = ellipseX + centerOffset
      satelliteRef.current.position.y = ellipseY
      satelliteRef.current.position.z = 0
      
    } else {
      // Phase 3: Orbit around asteroid
      setPhase('orbit')
      const orbitTime = totalTime - launchDuration - transferDuration
      const angle = (orbitTime / orbitDuration) * Math.PI * 4 // Multiple orbits
      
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
    
    const periapsis = earthOrbitRadius
    const apoapsis = asteroidDistance
    const semiMajorAxis = (periapsis + apoapsis) / 2
    const eccentricity = (apoapsis - periapsis) / (apoapsis + periapsis)
    
    const r = (semiMajorAxis * (1 - eccentricity * eccentricity)) / 
              (1 + eccentricity * Math.cos(angle))
    
    const ellipseX = r * Math.cos(angle)
    const ellipseY = r * Math.sin(angle)
    
    const centerOffset = semiMajorAxis - periapsis
    
    transferPathPoints.push(
      new THREE.Vector3(
        ellipseX + centerOffset,
        ellipseY,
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
