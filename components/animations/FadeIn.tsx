'use client'

import { motion, MotionProps } from 'framer-motion'
import { ReactNode } from 'react'
import { ANIMATIONS } from '@/lib/constants'

interface FadeInProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

export default function FadeIn({ 
  children, 
  delay = 0, 
  duration = ANIMATIONS.FADE_DURATION,
  className,
  ...motionProps 
}: FadeInProps & Omit<MotionProps, 'initial' | 'animate' | 'transition'>) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ 
        duration, 
        delay,
        ease: "easeOut" 
      }}
      className={className}
      {...motionProps}
    >
      {children}
    </motion.div>
  )
}

// Variant with fade + scale
export function FadeInScale({ 
  children, 
  delay = 0, 
  duration = ANIMATIONS.FADE_DURATION,
  className,
  ...motionProps 
}: FadeInProps & Omit<MotionProps, 'initial' | 'animate' | 'transition'>) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration, 
        delay,
        ease: "easeOut" 
      }}
      className={className}
      {...motionProps}
    >
      {children}
    </motion.div>
  )
}

// Variant with fade + rotation
export function FadeInRotate({ 
  children, 
  delay = 0, 
  duration = ANIMATIONS.FADE_DURATION,
  className,
  rotation = 5,
  ...motionProps 
}: FadeInProps & Omit<MotionProps, 'initial' | 'animate' | 'transition'> & { rotation?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: rotation }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ 
        duration, 
        delay,
        ease: "easeOut" 
      }}
      className={className}
      {...motionProps}
    >
      {children}
    </motion.div>
  )
}
