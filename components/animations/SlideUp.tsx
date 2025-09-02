'use client'

import { motion, MotionProps } from 'framer-motion'
import { ReactNode } from 'react'
import { ANIMATIONS } from '@/lib/constants'

interface SlideUpProps {
  children: ReactNode
  delay?: number
  duration?: number
  distance?: number
  className?: string
}

export default function SlideUp({ 
  children, 
  delay = 0, 
  duration = ANIMATIONS.SLIDE_DURATION,
  distance = 20,
  className,
  ...motionProps 
}: SlideUpProps & Omit<MotionProps, 'initial' | 'animate' | 'transition'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      animate={{ opacity: 1, y: 0 }}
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

// Variant with slide from left
export function SlideLeft({ 
  children, 
  delay = 0, 
  duration = ANIMATIONS.SLIDE_DURATION,
  distance = 20,
  className,
  ...motionProps 
}: SlideUpProps & Omit<MotionProps, 'initial' | 'animate' | 'transition'>) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -distance }}
      animate={{ opacity: 1, x: 0 }}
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

// Variant with slide from right
export function SlideRight({ 
  children, 
  delay = 0, 
  duration = ANIMATIONS.SLIDE_DURATION,
  distance = 20,
  className,
  ...motionProps 
}: SlideUpProps & Omit<MotionProps, 'initial' | 'animate' | 'transition'>) {
  return (
    <motion.div
      initial={{ opacity: 0, x: distance }}
      animate={{ opacity: 1, x: 0 }}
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

// Variant with slide down
export function SlideDown({ 
  children, 
  delay = 0, 
  duration = ANIMATIONS.SLIDE_DURATION,
  distance = 20,
  className,
  ...motionProps 
}: SlideUpProps & Omit<MotionProps, 'initial' | 'animate' | 'transition'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -distance }}
      animate={{ opacity: 1, y: 0 }}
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
