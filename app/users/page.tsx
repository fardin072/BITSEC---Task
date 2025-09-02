'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users } from 'lucide-react'
import UserList from '@/components/users/UserList'
import SearchBar from '@/components/users/SearchBar'
import { useUsers } from '@/hooks/useUsers'
import { useSearch } from '@/hooks/useSearch'
import { usePagination } from '@/hooks/usePagination'
import FadeIn from '@/components/animations/FadeIn'
import SlideUp from '@/components/animations/SlideUp'
import CacheManager from '@/components/ui/CacheManager'

export default function UsersPage() {
  const { users, loading, error, refetch, cacheInfo } = useUsers()
  const { searchQuery, setSearchQuery, filteredUsers } = useSearch(users)
  const { currentPage, totalPages, paginatedItems, goToPage } = usePagination(filteredUsers, 5)

  const handleCacheAction = (action: string) => {
    console.log(`Cache action performed: ${action}`)
    // Trigger a refetch when cache is cleared
    if (action.includes('clear') || action === 'force_refresh') {
      refetch()
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-pink-600/20 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <FadeIn>
        <div className="text-center mb-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg"
          >
            <Users className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent mb-4">
            User Dashboard
          </h1>
        </div>
      </FadeIn>

      {/* Search and Stats */}
      <SlideUp delay={0.2}>
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          <SearchBar 
            searchQuery={searchQuery} 
            onSearchChange={setSearchQuery}
          />
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-slate-200 dark:border-slate-700"
          >
            <Users className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {filteredUsers.length} Users Found
            </span>
          </motion.div>
        </div>
      </SlideUp>

      {/* User List */}
      <UserList
        users={paginatedItems}
        loading={loading}
        error={error}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
      />

      {/* Cache Manager */}
      <CacheManager onCacheAction={handleCacheAction} />
    </div>
  )
}
