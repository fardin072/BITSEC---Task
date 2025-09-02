'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, User as UserIcon, RefreshCw } from 'lucide-react'
import UserDetails from '@/components/users/UserDetails'
import ThreeScene from '@/components/animations/ThreeScene'
import FadeIn from '@/components/animations/FadeIn'
import { Button } from '@/components/ui/Button'
import { fetchUserById } from '@/lib/api'
import { User } from '@/types/user'

export default function UserDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const userId = params.id as string

  useEffect(() => {
    const loadUser = async () => {
      if (!userId) return

      try {
        setLoading(true)
        setError(null)
        console.log(`Loading user details for ID: ${userId}`)
        const userData = await fetchUserById(parseInt(userId))
        setUser(userData)
        console.log(`Successfully loaded user: ${userData.name}`)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch user'
        setError(errorMessage)
        console.error(`Error loading user ${userId}:`, err)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [userId])

  // Refresh function for manual reload
  const refreshUser = async () => {
    if (!userId) return

    try {
      setLoading(true)
      setError(null)
      const userData = await fetchUserById(parseInt(userId), true) // Force refresh
      setUser(userData)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to refresh user'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <FadeIn>
          <div className="text-center max-w-md mx-auto">
            <UserIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-2">
              {error ? 'Error Loading User' : 'User Not Found'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              {error || 'The user you are looking for does not exist.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {error && (
                <Button onClick={refreshUser} variant="default" disabled={loading}>
                  <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  Try Again
                </Button>
              )}
              <Button onClick={() => router.push('/users')} variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <FadeIn>
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <Button
              variant="outline"
              onClick={() => router.push('/users')}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <Button
              variant="ghost"
              onClick={refreshUser}
              disabled={loading}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 3D Avatar Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-xl rounded-lg p-6">
            <div className="h-64 rounded-lg overflow-hidden mb-6">
              <ThreeScene userName={user.name} />
            </div>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                {user.name}
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mb-3">@{user.username}</p>
            </div>
          </div>
        </motion.div>

        {/* Details Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <UserDetails user={user} />
        </motion.div>
      </div>
    </div>
  )
}
