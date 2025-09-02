import axios from 'axios'
import { User } from '@/types/user'
import { API_ENDPOINTS } from './constants'

// Create axios instance with default config
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`Making API request to: ${config.url}`)
    return config
  },
  (error) => {
    console.error('API request error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API response received from: ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('API response error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

// Cache configuration
const CACHE_KEYS = {
  USERS: 'dashboard_users',
  USER_PREFIX: 'dashboard_user_',
  SEARCH_RESULTS: 'dashboard_search_',
  LAST_FETCH: 'dashboard_last_fetch'
}

const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes
const SEARCH_CACHE_DURATION = 2 * 60 * 1000 // 2 minutes

// LocalStorage utilities
const localStorage = {
  get: (key: string) => {
    if (typeof window === 'undefined') return null
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error reading from localStorage (${key}):`, error)
      return null
    }
  },
  
  set: (key: string, value: any) => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error writing to localStorage (${key}):`, error)
    }
  },
  
  remove: (key: string) => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.error(`Error removing from localStorage (${key}):`, error)
    }
  },
  
  clear: () => {
    if (typeof window === 'undefined') return
    try {
      // Only clear dashboard-related keys
      Object.values(CACHE_KEYS).forEach(key => {
        window.localStorage.removeItem(key)
      })
      // Clear search results
      Object.keys(window.localStorage).forEach(key => {
        if (key.startsWith(CACHE_KEYS.SEARCH_RESULTS) || key.startsWith(CACHE_KEYS.USER_PREFIX)) {
          window.localStorage.removeItem(key)
        }
      })
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  }
}

// Cache validation
const isCacheValid = (timestamp: number, duration: number = CACHE_DURATION): boolean => {
  return Date.now() - timestamp < duration
}

// Enhanced user data with avatar
const enhanceUser = (user: User): User => ({
  ...user,
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`
})

export async function fetchUsers(forceRefresh: boolean = false): Promise<User[]> {
  try {
    // Check cache first
    if (!forceRefresh) {
      const cachedUsers = localStorage.get(CACHE_KEYS.USERS)
      const lastFetch = localStorage.get(CACHE_KEYS.LAST_FETCH)
      
      if (cachedUsers && lastFetch && isCacheValid(lastFetch)) {
        console.log('Returning cached users')
        return cachedUsers.map(enhanceUser)
      }
    }

    console.log('Fetching users from API...')
    const response = await api.get<User[]>('/users')
    
    const users = response.data.map(enhanceUser)
    
    // Cache the results
    localStorage.set(CACHE_KEYS.USERS, users)
    localStorage.set(CACHE_KEYS.LAST_FETCH, Date.now())
    
    console.log(`Fetched and cached ${users.length} users`)
    return users
  } catch (error) {
    console.error('Error fetching users:', error)
    
    // Try to return cached data as fallback
    const cachedUsers = localStorage.get(CACHE_KEYS.USERS)
    if (cachedUsers) {
      console.log('API failed, returning cached users as fallback')
      return cachedUsers.map(enhanceUser)
    }
    
    throw new Error(`Failed to fetch users: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export async function fetchUserById(id: number, forceRefresh: boolean = false): Promise<User> {
  try {
    const cacheKey = `${CACHE_KEYS.USER_PREFIX}${id}`
    
    // Check cache first
    if (!forceRefresh) {
      const cachedUser = localStorage.get(cacheKey)
      if (cachedUser && isCacheValid(cachedUser.timestamp)) {
        console.log(`Returning cached user ${id}`)
        return enhanceUser(cachedUser.data)
      }
    }

    console.log(`Fetching user ${id} from API...`)
    
    try {
      // Try direct user endpoint first
      const response = await api.get<User>(`/users/${id}`)
      const user = enhanceUser(response.data)
      
      // Cache the result
      localStorage.set(cacheKey, {
        data: user,
        timestamp: Date.now()
      })
      
      return user
    } catch (directFetchError) {
      // Fallback: fetch all users and find the specific one
      console.log('Direct fetch failed, trying to find user in users list...')
      const users = await fetchUsers(forceRefresh)
      const user = users.find(u => u.id === id)
      
      if (!user) {
        throw new Error(`User with ID ${id} not found`)
      }
      
      // Cache the result
      localStorage.set(cacheKey, {
        data: user,
        timestamp: Date.now()
      })
      
      return user
    }
  } catch (error) {
    console.error(`Error fetching user ${id}:`, error)
    
    // Try to return cached data as fallback
    const cacheKey = `${CACHE_KEYS.USER_PREFIX}${id}`
    const cachedUser = localStorage.get(cacheKey)
    if (cachedUser) {
      console.log(`API failed, returning cached user ${id} as fallback`)
      return enhanceUser(cachedUser.data)
    }
    
    throw new Error(`Failed to fetch user ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export function searchUsers(users: User[], query: string): User[] {
  if (!query.trim()) {
    return users
  }
  
  const searchTerm = query.toLowerCase().trim()
  const cacheKey = `${CACHE_KEYS.SEARCH_RESULTS}${searchTerm}`
  
  // Check cache for search results
  const cachedResults = localStorage.get(cacheKey)
  if (cachedResults && isCacheValid(cachedResults.timestamp, SEARCH_CACHE_DURATION)) {
    console.log(`Returning cached search results for: "${searchTerm}"`)
    return cachedResults.data
  }
  
  console.log(`Searching users for: "${searchTerm}"`)
  const results = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm) ||
    user.email.toLowerCase().includes(searchTerm) ||
    user.username.toLowerCase().includes(searchTerm) ||
    user.company.name.toLowerCase().includes(searchTerm) ||
    user.address.city.toLowerCase().includes(searchTerm) ||
    user.phone.includes(searchTerm) ||
    user.website.toLowerCase().includes(searchTerm)
  )
  
  // Cache search results
  localStorage.set(cacheKey, {
    data: results,
    timestamp: Date.now()
  })
  
  return results
}

export function paginateUsers(users: User[], page: number, pageSize: number): User[] {
  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  return users.slice(startIndex, endIndex)
}

export function getTotalPages(totalItems: number, pageSize: number): number {
  return Math.ceil(totalItems / pageSize)
}

// Cache management utilities
export const cacheUtils = {
  clear: localStorage.clear,
  
  clearUsers: () => {
    localStorage.remove(CACHE_KEYS.USERS)
    localStorage.remove(CACHE_KEYS.LAST_FETCH)
  },
  
  clearUser: (id: number) => {
    localStorage.remove(`${CACHE_KEYS.USER_PREFIX}${id}`)
  },
  
  clearSearchResults: () => {
    if (typeof window === 'undefined') return
    Object.keys(window.localStorage).forEach(key => {
      if (key.startsWith(CACHE_KEYS.SEARCH_RESULTS)) {
        window.localStorage.removeItem(key)
      }
    })
  },
  
  getCacheInfo: () => {
    const usersCache = localStorage.get(CACHE_KEYS.USERS)
    const lastFetch = localStorage.get(CACHE_KEYS.LAST_FETCH)
    
    return {
      hasUsersCache: !!usersCache,
      usersCacheSize: usersCache?.length || 0,
      lastFetch: lastFetch ? new Date(lastFetch).toISOString() : null,
      isCacheValid: lastFetch ? isCacheValid(lastFetch) : false
    }
  }
}

// Development utilities
export const devUtils = {
  logCacheInfo: () => {
    console.log('Cache Info:', cacheUtils.getCacheInfo())
  },
  
  forceRefresh: async () => {
    console.log('Forcing data refresh...')
    localStorage.clear()
    return await fetchUsers(true)
  }
}
