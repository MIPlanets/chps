import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import * as THREE from 'three'
import Asteroid from './Asteroid'
import OrbitAnimation from './OrbitAnimation'

// Earth Globe Component
function EarthGlobe() {
  const earthRef = useRef()

  // Auto-rotate the Earth slowly
  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.001
    }
  })

  // Create a procedural texture with visible features for rotation visibility
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 1024
    const ctx = canvas.getContext('2d')
    
    // Create ocean base
    ctx.fillStyle = '#1e4d7b'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Add land masses with irregular shapes for visual reference
    ctx.fillStyle = '#2d8659'
    
    // Simplified continent-like shapes for rotation visibility
    // Americas region
    ctx.beginPath()
    ctx.ellipse(400, 512, 180, 400, 0, 0, Math.PI * 2)
    ctx.fill()
    
    // Europe/Africa region
    ctx.beginPath()
    ctx.ellipse(1024, 400, 200, 350, 0.2, 0, Math.PI * 2)
    ctx.fill()
    
    // Asia region
    ctx.beginPath()
    ctx.ellipse(1400, 350, 280, 300, -0.3, 0, Math.PI * 2)
    ctx.fill()
    
    // Australia region
    ctx.beginPath()
    ctx.ellipse(1500, 700, 120, 100, 0, 0, Math.PI * 2)
    ctx.fill()
    
    // Add some additional irregular features for better rotation visibility
    ctx.fillStyle = '#5ca584'
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      const radius = Math.random() * 30 + 10
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }
    
    // Add grid lines for rotation reference
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 2
    ctx.globalAlpha = 0.3
    
    // Latitude lines
    for (let i = 0; i <= 8; i++) {
      const y = (canvas.height / 8) * i
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(canvas.width, y)
      ctx.stroke()
    }
    
    // Longitude lines
    for (let i = 0; i <= 16; i++) {
      const x = (canvas.width / 16) * i
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, canvas.height)
      ctx.stroke()
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    return texture
  }, [])

  return (
    <Sphere ref={earthRef} args={[2, 64, 64]}>
      <meshStandardMaterial
        map={texture}
        roughness={0.7}
        metalness={0.2}
      />
    </Sphere>
  )
}

// Main Earth Scene Component
export default function Earth() {
  const asteroidPosition = [15, 0, 0]
  
  // Create stars for background
  const starsGeometry = useMemo(() => {
    const positions = []
    for (let i = 0; i < 5000; i++) {
      const x = (Math.random() - 0.5) * 200
      const y = (Math.random() - 0.5) * 200
      const z = (Math.random() - 0.5) * 200
      positions.push(x, y, z)
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geometry
  }, [])
  
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000000' }}>
      <Canvas camera={{ position: [0, 8, 20], fov: 50 }}>
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        
        {/* Stars background */}
        <points geometry={starsGeometry}>
          <pointsMaterial
            color="#ffffff"
            size={0.1}
            sizeAttenuation={true}
            transparent={true}
            opacity={0.8}
          />
        </points>
        
        {/* Earth Globe */}
        <EarthGlobe />
        
        {/* Asteroid */}
        <Asteroid position={asteroidPosition} scale={0.5} />
        
        {/* Satellite with orbit animation */}
        <OrbitAnimation asteroidPosition={asteroidPosition} />
        
        {/* Controls for user interaction - rotate, zoom, pan */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          zoomSpeed={0.6}
          panSpeed={0.5}
          rotateSpeed={0.4}
        />
      </Canvas>
    </div>
  )
}
