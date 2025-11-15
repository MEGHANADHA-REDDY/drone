'use client'

import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei'
import DroneScene from '@/components/DroneScene'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import { ShootingStars } from '@/components/ui/shooting-stars'

// Loading fallback component
function Loader() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ffffff" transparent opacity={0} />
    </mesh>
  )
}

export default function Home() {
  const [droneExiting, setDroneExiting] = useState(false)

  const handleAnimationComplete = () => {
    // Animation is now continuous, but we still need to show navbar/hero
    // This will be called at the hold phase (4.0s)
    setDroneExiting(true)
  }

  const handleExitComplete = () => {
    // Exit complete - hero is now visible
  }

  return (
    <main className="w-full h-screen relative overflow-hidden bg-black">
      {/* Canvas with drone */}
      <div className="absolute inset-0 z-10">
        <Canvas
          gl={{ 
            antialias: true, 
            alpha: true,
            toneMappingExposure: 1.0,
            clearColor: 0x000000,
            clearAlpha: 0
          }}
          dpr={[1, 2]}
          frameloop="always"
        >
          <PerspectiveCamera makeDefault position={[14, 14, 21]} fov={50} />
          
          {/* Lighting setup */}
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 8, 5]} intensity={2} castShadow />
          <directionalLight position={[-5, 3, -5]} intensity={0.8} />
          <directionalLight position={[-8, 6, -8]} intensity={1.2} />
          <pointLight position={[10, 5, 0]} intensity={0.5} color="#FFFFFF" />
          <pointLight position={[-10, 5, 0]} intensity={0.5} color="#FFFFFF" />
          
          {/* Environment for realistic reflections */}
          <Environment preset="studio" />
          
          {/* Ground shadow */}
          <ContactShadows
            position={[0, -2.5, 0]}
            opacity={0.4}
            scale={20}
            blur={2}
            far={4.5}
          />
          
          {/* Suspense boundary for loading 3D content */}
          <Suspense fallback={<Loader />}>
            <DroneScene 
              onExitComplete={handleExitComplete}
              onAnimationComplete={handleAnimationComplete}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Navbar - visible after drone animation */}
      {droneExiting && <Navbar />}

      {/* Hero Section - slides in from right during exit */}
      <HeroSection isVisible={droneExiting} />

      {/* Shooting Stars Background - Above Canvas */}
      <div className="fixed inset-0 z-[5] pointer-events-none transition-all duration-1000">
        {/* Multiple shooting star layers - Blue glow during animation, white after */}
        <ShootingStars
          starColor={droneExiting ? "#FFFFFF" : "#00BFFF"}
          trailColor={droneExiting ? "#FFFFFF" : "#00BFFF"}
          starWidth={20}
          starHeight={3}
          minSpeed={droneExiting ? 25 : 20}
          maxSpeed={droneExiting ? 50 : 40}
          minDelay={300}
          maxDelay={1500}
        />
        <ShootingStars
          starColor={droneExiting ? "#FFFFFF" : "#1E90FF"}
          trailColor={droneExiting ? "#FFFFFF" : "#1E90FF"}
          starWidth={15}
          starHeight={2}
          minSpeed={droneExiting ? 20 : 16}
          maxSpeed={droneExiting ? 40 : 32}
          minDelay={500}
          maxDelay={2000}
        />
        <ShootingStars
          starColor={droneExiting ? "#FFFFFF" : "#4169E1"}
          trailColor={droneExiting ? "#FFFFFF" : "#4169E1"}
          starWidth={25}
          starHeight={4}
          minSpeed={droneExiting ? 30 : 24}
          maxSpeed={droneExiting ? 60 : 48}
          minDelay={400}
          maxDelay={1800}
        />
      </div>
    </main>
  )
}
