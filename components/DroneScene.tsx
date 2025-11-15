'use client'

import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Drone from './Drone'

interface DroneSceneProps {
  onExitComplete?: () => void
  onAnimationComplete?: () => void
}

const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function DroneScene({ 
  onExitComplete,
  onAnimationComplete 
}: DroneSceneProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const { camera } = useThree()
  
  // Animation state refs
  const startTimeRef = useRef<number | null>(null)
  const animationCompleteRef = useRef(false)
  const exitCompleteRef = useRef(false)


  useFrame((state) => {
    if (!groupRef.current) return
    
    const currentTime = state.clock.getElapsedTime()

    // Initialize animation start time
    if (startTimeRef.current === null) {
      startTimeRef.current = currentTime
    }

    const elapsed = currentTime - startTimeRef.current

    // Keep drone in final position after all animations complete with floating effect
    if (exitCompleteRef.current) {
      // Add subtle floating animation to simulate hovering
      const floatAmplitude = 0.3
      const floatSpeed = 1.5
      const floatOffset = Math.sin(currentTime * floatSpeed) * floatAmplitude
      const baseY = -2
      
      groupRef.current.position.set(22, baseY + floatOffset, -8)
      groupRef.current.rotation.set(0, -Math.PI / 2, 0)
      groupRef.current.scale.set(4.0, 4.0, 4.0)
      
      camera.position.set(5, 5, 12)
      camera.lookAt(10, 0, -4)
      return
    }

    // Smooth continuous animation - no position jumps
    // Phase 1: Entry from left (0-2.2s)
    if (elapsed < 2.2) {
      const t = elapsed / 2.2
      const eased = easeInOutCubic(t)

      groupRef.current.position.set(-30 + 30 * eased, 0, 0)
      groupRef.current.rotation.set(-Math.PI / 6 * eased, Math.PI / 2 * (1 - eased), 0)
      groupRef.current.scale.set(4.0, 4.0, 4.0)

      camera.position.set(14 - 10 * eased, 14 + 2 * eased, 21 - 6 * eased)
      camera.lookAt(groupRef.current.position)
    }
    // Phase 2: Straighten rotation (2.2-3.1s)
    else if (elapsed < 3.1) {
      const t = (elapsed - 2.2) / 0.9
      const eased = easeInOutCubic(t)

      groupRef.current.position.set(0, 0, 0)
      groupRef.current.rotation.set(-Math.PI / 6 * (1 - eased), 0, 0)
      groupRef.current.scale.set(4.0, 4.0, 4.0)

      camera.position.set(4 + 10 * eased, 16 - 2 * eased, 15 + 6 * eased)
      camera.lookAt(groupRef.current.position)
    }
    // Phase 3: Rotate to -45° (3.1-4.0s)
    else if (elapsed < 4.0) {
      const t = (elapsed - 3.1) / 0.9
      const eased = easeInOutCubic(t)

      groupRef.current.position.set(0, 0, 0)
      groupRef.current.rotation.set(0, -Math.PI / 4 * eased, 0)
      groupRef.current.scale.set(4.0, 4.0, 4.0)

      camera.position.set(14, 14, 21)
      camera.lookAt(0, 0, 0)
    }
    // Phase 4: Move to right + rotate to -90° (4.0-6.5s) - CONTINUOUS from Phase 3
    else if (elapsed < 6.5) {
      const t = (elapsed - 4.0) / 2.5
      const eased = easeInOutCubic(t)

      // Trigger navbar/hero
      if (!animationCompleteRef.current) {
        animationCompleteRef.current = true
        if (onAnimationComplete) {
          onAnimationComplete()
        }
      }

      // Positions: from (0,0,0) to (22,-2,-8)
      groupRef.current.position.set(0 + 22 * eased, 0 + (-2) * eased, 0 + (-8) * eased)
      // Rotations: from -45° to -90° (from -Math.PI/4 to -Math.PI/2)
      groupRef.current.rotation.set(0, -Math.PI / 4 + (-Math.PI / 4) * eased, 0)
      groupRef.current.scale.set(4.0, 4.0, 4.0)

      // Camera: from (14,14,21) to (5,5,12)
      camera.position.set(14 - 9 * eased, 14 - 9 * eased, 21 - 9 * eased)
      // Camera lookAt: smooth transition from (0,0,0) to (10,0,-4)
      camera.lookAt(0 + 10 * eased, 0, 0 + (-4) * eased)
    }
    // Phase 5: Final floating position
    else {
      groupRef.current.position.set(22, -2, -8)
      groupRef.current.rotation.set(0, -Math.PI / 2, 0)
      groupRef.current.scale.set(4.0, 4.0, 4.0)

      camera.position.set(5, 5, 12)
      camera.lookAt(10, 0, -4)

      if (!exitCompleteRef.current) {
        exitCompleteRef.current = true
        if (onExitComplete) {
          onExitComplete()
        }
      }
    }
  })

  return (
    <group 
      ref={groupRef}
      position={[-30, 0, 0]}
      rotation={[0, Math.PI / 2, 0]}
    >
      <Drone scale={4.0} />
    </group>
  )
}
