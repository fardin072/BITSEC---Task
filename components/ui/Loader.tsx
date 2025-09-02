'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/helpers'

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'spinner' | 'dots' | 'pulse'
  className?: string
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8', 
  lg: 'w-12 h-12'
}

const SpinnerLoader = ({ size = 'md', className }: { size: string, className?: string }) => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    className={cn(
      'border-4 border-blue-500 border-t-transparent rounded-full',
      sizeClasses[size as keyof typeof sizeClasses],
      className
    )}
  />
)

const DotsLoader = ({ size = 'md', className }: { size: string, className?: string }) => {
  const dotSize = size === 'sm' ? 'w-2 h-2' : size === 'lg' ? 'w-4 h-4' : 'w-3 h-3'
  
  return (
    <div className={cn('flex space-x-1', className)}>
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: index * 0.2
          }}
          className={cn(
            'bg-blue-500 rounded-full',
            dotSize
          )}
        />
      ))}
    </div>
  )
}

const PulseLoader = ({ size = 'md', className }: { size: string, className?: string }) => (
  <motion.div
    animate={{
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7]
    }}
    transition={{
      duration: 1,
      repeat: Infinity
    }}
    className={cn(
      'bg-blue-500 rounded-full',
      sizeClasses[size as keyof typeof sizeClasses],
      className
    )}
  />
)

export function Loader({ size = 'md', variant = 'spinner', className }: LoaderProps) {
  switch (variant) {
    case 'dots':
      return <DotsLoader size={size} className={className} />
    case 'pulse':
      return <PulseLoader size={size} className={className} />
    default:
      return <SpinnerLoader size={size} className={className} />
  }
}

// Skeleton loader for content placeholders
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-muted', className)}
      {...props}
    />
  )
}

// Card skeleton for user cards
export function UserCardSkeleton() {
  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-lg rounded-lg p-6">
      <div className="flex items-center mb-4">
        <Skeleton className="w-12 h-12 rounded-full" />
        <Skeleton className="ml-auto w-16 h-6 rounded-full" />
      </div>
      <Skeleton className="h-6 mb-2" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  )
}
