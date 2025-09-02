'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Users, ArrowRight, Sparkles, Zap, Globe } from 'lucide-react'
import Enhanced3DScene, { SimpleEnhanced3DScene } from '@/components/animations/Enhanced3DScene'
import ThreeScene from '@/components/animations/ThreeScene'

export default function HomePage() {
  const router = useRouter()
  const [isLowPerformance, setIsLowPerformance] = useState(false)

  useEffect(() => {
    // Auto-redirect to users page after 4 seconds (increased for 3D experience)
    const timeout = setTimeout(() => {
      router.push('/users')
    }, 10000)

    // Detect performance capabilities
    const checkPerformance = () => {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) {
        setIsLowPerformance(true)
        return
      }

      // Simple performance heuristic
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      const hasLowMemory = (navigator as any).deviceMemory && (navigator as any).deviceMemory < 4

      if (isMobile || hasLowMemory) {
        setIsLowPerformance(true)
      }
    }

    checkPerformance()

    return () => clearTimeout(timeout)
  }, [router])

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 3D Background Scene */}
      <div className="fixed inset-0 z-0">
        {isLowPerformance ? (
          <SimpleEnhanced3DScene className="w-full h-full opacity-60" />
        ) : (
          <Enhanced3DScene className="w-full h-full opacity-70" />
        )}
      </div>

      {/* Animated Background Overlays */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
            x: [0, 100, 0],
            y: [0, -50, 0]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.2, 1],
            x: [0, -80, 0],
            y: [0, 80, 0]
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-indigo-400/10 to-pink-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: 180,
            scale: [1, 0.8, 1],
            x: [0, 60, 0],
            y: [0, -100, 0]
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-emerald-400/8 to-cyan-600/8 rounded-full blur-3xl"
        />
      </div>

      {/* Floating 3D Avatar Scene */}
      <div className="absolute top-10 right-10 w-32 h-32 z-20 hidden lg:block">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-full h-full"
        >
          <ThreeScene userName="Welcome" className="w-full h-full" />
        </motion.div>
      </div>

      {/* Secondary 3D Scene */}
      <div className="absolute bottom-10 left-10 w-40 h-40 z-20 hidden xl:block">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="w-full h-full"
        >
          <ThreeScene userName="Dashboard" className="w-full h-full" />
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-30 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center relative"
        >
          {/* Floating Icons */}
          <div className="absolute -top-20 -left-20 opacity-60">
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 10, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-8 h-8 text-purple-500" />
            </motion.div>
          </div>

          <div className="absolute -top-16 -right-16 opacity-60">
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, -15, 0]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              <Zap className="w-6 h-6 text-blue-500" />
            </motion.div>
          </div>

          <div className="absolute -bottom-10 -left-12 opacity-60">
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 20, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              <Globe className="w-7 h-7 text-emerald-500" />
            </motion.div>
          </div>

          {/* Main Logo */}
          <motion.div
            whileHover={{ scale: 1.1, rotateY: 15 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-3xl mb-8 shadow-2xl shadow-blue-500/25 relative"
          >
            <Users className="w-12 h-12 text-white relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl blur opacity-50 animate-pulse" />
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 dark:from-white dark:via-blue-100 dark:to-purple-100 bg-clip-text text-transparent mb-6 leading-tight"
          >
            Dashboard
          </motion.h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
              Immersive 3D Experience
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Experience next-generation user management with powerful search capabilities,
              seamless pagination, and stunning three-dimensional visualizations that bring
              your data to life.
            </p>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            {[
              { icon: "🚀", text: "Lightning Fast" },
              { icon: "🎯", text: "Precision Search" },
              { icon: "🌟", text: "3D Visualization" },
              { icon: "📱", text: "Responsive Design" }
            ].map((feature, i) => (
              <motion.div
                key={feature.text}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 bg-white/10 dark:bg-slate-800/20 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 dark:border-slate-700/30"
              >
                <span className="text-lg">{feature.icon}</span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {feature.text}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Interactive Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
            className="cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/users')}
          >
            <div className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-[2px] rounded-full shadow-2xl shadow-blue-500/25 hover:shadow-purple-500/30 transition-all duration-300">
              <div className="bg-white dark:bg-slate-900 rounded-full px-8 py-4 group-hover:bg-opacity-90 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Enter Dashboard
                  </span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5 text-purple-600" />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
