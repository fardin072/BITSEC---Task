import { useState, useEffect, useCallback } from 'react'
import { User } from '@/types/user'
import { fetchUsers, cacheUtils } from '@/lib/api'

export function useUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const loadUsers = useCallback(async (forceRefresh: boolean = false) => {
    try {
      if (forceRefresh) {
        setIsRefreshing(true)
      } else {
        setLoading(true)
      }
      setError(null)

      const data = await fetchUsers(forceRefresh)
      setUsers(data)

      console.log(`Loaded ${data.length} users`)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load users'
      setError(errorMessage)
      console.error('Error loading users:', err)
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }, [])

  // Enhanced refresh function for manual refresh
  const refetch = useCallback(() => {
    loadUsers(true)
  }, [loadUsers])

  // Clear cache and reload
  const clearCacheAndReload = useCallback(() => {
    cacheUtils.clearUsers()
    loadUsers(true)
  }, [loadUsers])

  useEffect(() => {
    loadUsers(false)
  }, [loadUsers])

  // Cache info for debugging
  const cacheInfo = cacheUtils.getCacheInfo()

  return {
    users,
    loading,
    error,
    isRefreshing,
    refetch,
    clearCacheAndReload,
    cacheInfo
  }
}
