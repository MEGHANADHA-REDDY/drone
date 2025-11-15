'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Object3D, Mesh, MeshStandardMaterial, TextureLoader } from 'three'
import { useGLTF } from '@react-three/drei'

interface DroneProps {
  position?: [number, number, number]
  scale?: number
}

// Preload the model and textures before component mounts
useGLTF.preload('/drone/scene.gltf')

export default function Drone({ position = [0, 0, 0], scale = 1 }: DroneProps) {
  const groupRef = useRef<Group>(null)
  const propellersRef = useRef<Object3D[]>([])
  
  // Load the GLTF model (will use preloaded data)
  const { scene } = useGLTF('/drone/scene.gltf')

  // Load and apply textures manually
  useEffect(() => {
    const textureLoader = new TextureLoader()
    
    // Load textures with error handling
    let diffuseTexture: any = null
    let normalTexture: any = null
    let occlusionTexture: any = null
    let texturesLoaded = 0
    
    const applyTextures = () => {
      // Traverse the scene to apply textures to materials
      scene.traverse((child) => {
        // Enable shadows on all meshes
        if (child instanceof Mesh) {
          child.castShadow = true
          child.receiveShadow = true
        }
        
        if (child instanceof Mesh && child.material) {
          const material = child.material as any
          
          // Handle array of materials
          const materials = Array.isArray(material) ? material : [material]
          
          materials.forEach((mat: any, index: number) => {
            // Convert to MeshStandardMaterial if needed
            if (!(mat instanceof MeshStandardMaterial)) {
              const newMat = new MeshStandardMaterial()
              if (mat.color) newMat.color.copy(mat.color)
              if (mat.roughness !== undefined) newMat.roughness = mat.roughness
              if (mat.metalness !== undefined) newMat.metalness = mat.metalness
              materials[index] = newMat
              child.material = Array.isArray(material) ? materials : newMat
            }
            
            const standardMat = materials[index] as MeshStandardMaterial
            
            // Apply textures if loaded
            if (diffuseTexture && !standardMat.map) {
              standardMat.map = diffuseTexture
              if (standardMat.map) {
                standardMat.map.needsUpdate = true
              }
            }
            
            if (normalTexture && !standardMat.normalMap) {
              standardMat.normalMap = normalTexture
              if (standardMat.normalMap) {
                standardMat.normalMap.needsUpdate = true
                standardMat.normalScale.set(1, 1)
              }
            }
            
            if (occlusionTexture && !standardMat.aoMap) {
              standardMat.aoMap = occlusionTexture
              if (standardMat.aoMap) {
                standardMat.aoMap.needsUpdate = true
              }
            }
            
            // Set realistic material properties
            standardMat.roughness = 0.3
            standardMat.metalness = 0.8
            standardMat.envMapIntensity = 1.5
            standardMat.flatShading = false
            standardMat.needsUpdate = true
            
            // Enable shadows on mesh
            child.castShadow = true
            child.receiveShadow = true
          })
          
          // Update geometry if needed
          if (child.geometry && 'computeTangents' in child.geometry) {
            (child.geometry as any).computeTangents()
          }
        }
      })
      
      // Force scene update
      scene.updateMatrixWorld(true)
      console.log('Textures applied to materials')
    }
    
    const checkAndApply = () => {
      texturesLoaded++
      if (texturesLoaded >= 3 || (diffuseTexture && texturesLoaded >= 1)) {
        applyTextures()
      }
    }
    
    textureLoader.load(
      '/drone/textures/material_0_diffuse.png',
      (texture) => {
        texture.flipY = false
        diffuseTexture = texture
        checkAndApply()
      },
      undefined,
      (error) => {
        console.error('Error loading diffuse texture:', error)
        checkAndApply()
      }
    )
    
    textureLoader.load(
      '/drone/textures/material_0_normal.png',
      (texture) => {
        texture.flipY = false
        normalTexture = texture
        checkAndApply()
      },
      undefined,
      (error) => {
        console.error('Error loading normal texture:', error)
        checkAndApply()
      }
    )
    
    textureLoader.load(
      '/drone/textures/material_0_occlusion.png',
      (texture) => {
        texture.flipY = false
        occlusionTexture = texture
        checkAndApply()
      },
      undefined,
      (error) => {
        console.error('Error loading occlusion texture:', error)
        checkAndApply()
      }
    )
  }, [scene])

  // Find propellers/wings in the model
  useEffect(() => {
    propellersRef.current = []
    
    // Traverse the scene to find propellers
    // Common names: propeller, prop, wing, blade, rotor
    scene.traverse((child) => {
      const name = child.name.toLowerCase()
      if (
        name.includes('propeller') ||
        name.includes('prop') ||
        name.includes('wing') ||
        name.includes('blade') ||
        name.includes('rotor') ||
        name.includes('fan') ||
        name.includes('motor')
      ) {
        // Avoid duplicates
        if (!propellersRef.current.includes(child)) {
          propellersRef.current.push(child)
        }
      }
    })
    
    // If no propellers found by name, try to find by structure
    // (objects that are likely propellers based on position or hierarchy)
    if (propellersRef.current.length === 0) {
      scene.traverse((child) => {
        // Look for meshes that might be propellers
        if (child.type === 'Mesh' || child.type === 'Group') {
          // Check if it's a child of a likely propeller group
          const parentName = child.parent?.name.toLowerCase() || ''
          if (
            parentName.includes('prop') ||
            parentName.includes('rotor') ||
            parentName.includes('wing') ||
            parentName.includes('motor')
          ) {
            const parent = child.parent as Object3D
            if (parent && !propellersRef.current.includes(parent)) {
              propellersRef.current.push(parent)
            }
          }
        }
      })
    }
    
    // Log found propellers for debugging (remove in production if needed)
    if (propellersRef.current.length > 0) {
      console.log(`Found ${propellersRef.current.length} propellers to animate`)
    } else {
      console.log('No propellers found. Model structure:', scene)
    }
  }, [scene])

  // Rotate only the propellers
  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    propellersRef.current.forEach((propeller, index) => {
      if (propeller) {
        // Alternate rotation direction for visual appeal
        // Rotate on Y axis for circular rotation (like real propellers)
        const direction = index % 2 === 0 ? 1 : -1
        propeller.rotation.y += 0.3 * direction
      }
    })
  })

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <primitive object={scene} />
    </group>
  )
}

// Preload the model for better performance
useGLTF.preload('/drone/scene.gltf')

