'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei/core/OrbitControls'
import { Float } from '@react-three/drei/core/Float'
import { Environment } from '@react-three/drei/core/Environment'
import { motion } from 'framer-motion'

// 3D Avatar Component
function Avatar3D({ name }: { name: string }) {
  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial 
            color="#4f46e5" 
            metalness={0.3} 
            roughness={0.4}
            transparent
            opacity={0.8}
          />
        </mesh>
        {/* Central glowing core */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial 
            color="#8b5cf6" 
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>
      
      {/* Orbit rings */}
      <Float speed={1} rotationIntensity={1} floatIntensity={0.2}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <torusGeometry args={[1.5, 0.02, 8, 32]} />
          <meshStandardMaterial color="#8b5cf6" transparent opacity={0.6} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={-1} floatIntensity={0.3}>
        <mesh rotation={[0, Math.PI / 3, Math.PI / 4]} position={[0, 0, 0]}>
          <torusGeometry args={[1.8, 0.015, 8, 32]} />
          <meshStandardMaterial color="#06b6d4" transparent opacity={0.4} />
        </mesh>
      </Float>

      {/* Floating particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Float 
          key={i} 
          speed={2 + Math.random()} 
          rotationIntensity={0.5} 
          floatIntensity={1}
        >
          <mesh 
            position={[
              (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 6
            ]}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial 
              color={Math.random() > 0.5 ? "#8b5cf6" : "#06b6d4"} 
              transparent
              opacity={0.7}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

// Loading component for 3D scene
function Scene3DLoader() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-lg flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full"
      />
    </div>
  )
}

interface ThreeSceneProps {
  userName: string
  className?: string
}

export default function ThreeScene({ userName, className }: ThreeSceneProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Suspense fallback={<Scene3DLoader />}>
        <Canvas 
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <directionalLight position={[-5, 5, 5]} intensity={0.5} />
          
          <Avatar3D name={userName} />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
          />
          
          <Environment preset="sunset" />
        </Canvas>
      </Suspense>
    </div>
  )
}

// Alternative simpler scene for lower-end devices
export function SimpleThreeScene({ userName, className }: ThreeSceneProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Suspense fallback={<Scene3DLoader />}>
        <Canvas 
          camera={{ position: [0, 0, 3], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} intensity={0.8} />
          
          <Float speed={1} rotationIntensity={0.3} floatIntensity={0.3}>
            <mesh>
              <sphereGeometry args={[0.8, 32, 32]} />
              <meshStandardMaterial 
                color="#4f46e5" 
                metalness={0.2} 
                roughness={0.6}
              />
            </mesh>
          </Float>
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </Suspense>
    </div>
  )
}
