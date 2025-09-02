'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei/core/OrbitControls'
import { Float } from '@react-three/drei/core/Float'
import { Environment } from '@react-three/drei/core/Environment'
import { Stars } from '@react-three/drei/core/Stars'
import { motion } from 'framer-motion'
import * as THREE from 'three'

// Floating Crystal Formation
function CrystalFormation() {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[-4, 2, -2]}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={0.7}
            distort={0.3}
            speed={2}
            roughness={0.4}
            metalness={0.8}
          />
        </mesh>
      </Float>
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        <mesh position={[1.5, 0.5, 0.5]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#06b6d4"
            transparent
            opacity={0.6}
            distort={0.2}
            speed={1.5}
            roughness={0.3}
            metalness={0.9}
          />
        </mesh>
      </Float>
      
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.4}>
        <mesh position={[-1.2, -0.8, 0.3]}>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial
            color="#f59e0b"
            transparent
            opacity={0.5}
            distort={0.4}
            speed={1.8}
            roughness={0.2}
            metalness={0.7}
          />
        </mesh>
      </Float>
    </group>
  )
}

// Geometric Constellation
function GeometricConstellation() {
  const points = useMemo(() => {
    const temp = []
    for (let i = 0; i < 50; i++) {
      const x = (Math.random() - 0.5) * 15
      const y = (Math.random() - 0.5) * 15
      const z = (Math.random() - 0.5) * 15
      temp.push(x, y, z)
    }
    return new Float32Array(temp)
  }, [])

  return (
    <group position={[4, -2, -3]}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length / 3}
            array={points}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#8b5cf6"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      
      {/* Connecting lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <Float key={i} speed={1 + Math.random()} rotationIntensity={0.2} floatIntensity={0.3}>
          <mesh
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10
            ]}
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
          >
            <capsuleGeometry args={[0.02, Math.random() * 2 + 1]} />
            <meshBasicMaterial
              color={Math.random() > 0.5 ? "#06b6d4" : "#8b5cf6"}
              transparent
              opacity={0.4}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

// Animated Torus Ring System
function TorusRingSystem() {
  const group1Ref = useRef<THREE.Group>(null)
  const group2Ref = useRef<THREE.Group>(null)
  const group3Ref = useRef<THREE.Group>(null)

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (group1Ref.current) {
      group1Ref.current.rotation.x = time * 0.3
      group1Ref.current.rotation.y = time * 0.2
    }
    if (group2Ref.current) {
      group2Ref.current.rotation.x = time * -0.4
      group2Ref.current.rotation.z = time * 0.1
    }
    if (group3Ref.current) {
      group3Ref.current.rotation.y = time * -0.2
      group3Ref.current.rotation.z = time * 0.3
    }
  })

  return (
    <group position={[0, 3, -4]}>
      <group ref={group1Ref}>
        <mesh>
          <torusGeometry args={[2, 0.1, 8, 32]} />
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={0.6}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
      
      <group ref={group2Ref}>
        <mesh>
          <torusGeometry args={[2.5, 0.08, 8, 32]} />
          <meshStandardMaterial
            color="#06b6d4"
            transparent
            opacity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>
      
      <group ref={group3Ref}>
        <mesh>
          <torusGeometry args={[3, 0.06, 8, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            transparent
            opacity={0.4}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  )
}

// Floating Spheres with Dynamic Materials
function FloatingSpheres() {
  return (
    <group>
      {Array.from({ length: 12 }).map((_, i) => (
        <Float
          key={i}
          speed={1 + Math.random() * 2}
          rotationIntensity={0.3 + Math.random() * 0.4}
          floatIntensity={0.5 + Math.random() * 0.5}
        >
          <mesh
            position={[
              (Math.random() - 0.5) * 20,
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 10
            ]}
          >
            <sphereGeometry args={[0.2 + Math.random() * 0.3, 32, 32]} />
            <meshStandardMaterial
              color={
                i % 3 === 0 ? "#8b5cf6" :
                i % 3 === 1 ? "#06b6d4" : "#f59e0b"
              }
              transparent
              opacity={0.6 + Math.random() * 0.3}
              distort={0.2 + Math.random() * 0.3}
              speed={1 + Math.random()}
              roughness={Math.random() * 0.5}
              metalness={0.5 + Math.random() * 0.5}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

// Main Enhanced 3D Scene
function Enhanced3DSceneContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06b6d4" />
      <directionalLight position={[0, 5, 5]} intensity={0.4} />
      
      <Stars 
        radius={100} 
        depth={50} 
        count={5000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={1}
      />
      
      <CrystalFormation />
      <GeometricConstellation />
      <TorusRingSystem />
      <FloatingSpheres />
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI - Math.PI / 6}
      />
      
      <Environment preset="night" />
    </>
  )
}

// Loading Component
function Scene3DLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
      />
    </div>
  )
}

interface Enhanced3DSceneProps {
  className?: string
}

export default function Enhanced3DScene({ className }: Enhanced3DSceneProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Suspense fallback={<Scene3DLoader />}>
        <Canvas 
          camera={{ position: [0, 0, 8], fov: 60 }}
          style={{ background: 'transparent' }}
          gl={{ antialias: true, alpha: true }}
        >
          <Enhanced3DSceneContent />
        </Canvas>
      </Suspense>
    </div>
  )
}

// Simplified version for performance
export function SimpleEnhanced3DScene({ className }: Enhanced3DSceneProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Suspense fallback={<Scene3DLoader />}>
        <Canvas 
          camera={{ position: [0, 0, 6], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={0.8} />
          
          <Float speed={1} rotationIntensity={0.3} floatIntensity={0.4}>
            <mesh>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#8b5cf6"
                transparent
                opacity={0.7}
                metalness={0.6}
                roughness={0.4}
              />
            </mesh>
          </Float>
          
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
            <mesh position={[0, 0, -2]}>
              <torusGeometry args={[2, 0.1, 8, 32]} />
              <meshStandardMaterial
                color="#06b6d4"
                transparent
                opacity={0.5}
              />
            </mesh>
          </Float>
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.3}
          />
        </Canvas>
      </Suspense>
    </div>
  )
}
