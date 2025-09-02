import { useState, useEffect, useMemo } from 'react'
import { User } from '@/types/user'
import { searchUsers } from '@/lib/api'
import { debounce } from '@/utils/helpers'
import { SEARCH } from '@/lib/constants'

export function useSearch(users: User[]) {
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  // Debounce search query
  const debouncedSetQuery = useMemo(
    () => debounce((query: string) => {
      setDebouncedQuery(query)
    }, SEARCH.DEBOUNCE_DELAY),
    []
  )

  useEffect(() => {
    debouncedSetQuery(searchQuery)
  }, [searchQuery, debouncedSetQuery])

  // Filter users based on debounced query
  const filteredUsers = useMemo(() => {
    if (!debouncedQuery.trim() || debouncedQuery.length < SEARCH.MIN_SEARCH_LENGTH) {
      return users
    }
    return searchUsers(users, debouncedQuery)
  }, [users, debouncedQuery])

  const clearSearch = () => {
    setSearchQuery('')
    setDebouncedQuery('')
  }

  return {
    searchQuery,
    setSearchQuery,
    debouncedQuery,
    filteredUsers,
    clearSearch,
    isSearching: searchQuery !== debouncedQuery,
    hasResults: filteredUsers.length > 0,
    resultCount: filteredUsers.length
  }
}
