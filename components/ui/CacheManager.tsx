'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Database, 
  Trash2, 
  RefreshCw, 
  Info, 
  Clock,
  Users,
  Search,
  Eye,
  EyeOff
} from 'lucide-react'
import { Button } from './Button'
import { Card } from './Card'
import { Badge } from './Badge'
import { cacheUtils, devUtils } from '@/lib/api'

interface CacheManagerProps {
  onCacheAction?: (action: string) => void
}

export default function CacheManager({ onCacheAction }: CacheManagerProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [cacheInfo, setCacheInfo] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  const updateCacheInfo = () => {
    const info = cacheUtils.getCacheInfo()
    setCacheInfo(info)
  }

  useEffect(() => {
    updateCacheInfo()
    
    // Update cache info every 5 seconds
    const interval = setInterval(updateCacheInfo, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleClearAll = async () => {
    setIsLoading(true)
    try {
      cacheUtils.clear()
      onCacheAction?.('clear_all')
      updateCacheInfo()
      console.log('All cache cleared')
    } finally {
      setIsLoading(false)
    }
  }

  const handleClearUsers = async () => {
    setIsLoading(true)
    try {
      cacheUtils.clearUsers()
      onCacheAction?.('clear_users')
      updateCacheInfo()
      console.log('Users cache cleared')
    } finally {
      setIsLoading(false)
    }
  }

  const handleClearSearchResults = async () => {
    setIsLoading(true)
    try {
      cacheUtils.clearSearchResults()
      onCacheAction?.('clear_search')
      updateCacheInfo()
      console.log('Search results cache cleared')
    } finally {
      setIsLoading(false)
    }
  }

  const handleForceRefresh = async () => {
    setIsLoading(true)
    try {
      await devUtils.forceRefresh()
      onCacheAction?.('force_refresh')
      updateCacheInfo()
      console.log('Data force refreshed')
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (timestamp: string | null) => {
    if (!timestamp) return 'Never'
    return new Date(timestamp).toLocaleString()
  }

  const getCacheStatus = () => {
    if (!cacheInfo?.hasUsersCache) return 'empty'
    if (cacheInfo?.isCacheValid) return 'valid'
    return 'expired'
  }

  const getCacheStatusColor = () => {
    const status = getCacheStatus()
    switch (status) {
      case 'valid': return 'text-green-600'
      case 'expired': return 'text-yellow-600'
      default: return 'text-slate-500'
    }
  }

  const getCacheStatusBadge = () => {
    const status = getCacheStatus()
    switch (status) {
      case 'valid': return <Badge className="bg-green-100 text-green-800">Valid</Badge>
      case 'expired': return <Badge className="bg-yellow-100 text-yellow-800">Expired</Badge>
      default: return <Badge className="bg-slate-100 text-slate-800">Empty</Badge>
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-50 max-w-sm"
    >
      <Card className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-xl">
        {/* Toggle Button */}
        <div className="p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full justify-between"
          >
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              <span>Cache Manager</span>
            </div>
            {isExpanded ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
        </div>

        {/* Expanded Content */}
        <motion.div
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="px-4 pb-4 space-y-4">
            {/* Cache Status */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Cache Status
                </span>
                {getCacheStatusBadge()}
              </div>
              
              {cacheInfo && (
                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Users className="w-3 h-3" />
                    <span>{cacheInfo.usersCacheSize} users cached</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    <span>Last fetch: {formatDate(cacheInfo.lastFetch)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleForceRefresh}
                disabled={isLoading}
                className="text-xs"
              >
                <RefreshCw className={`w-3 h-3 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearUsers}
                disabled={isLoading}
                className="text-xs"
              >
                <Users className="w-3 h-3 mr-1" />
                Clear Users
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearSearchResults}
                disabled={isLoading}
                className="text-xs"
              >
                <Search className="w-3 h-3 mr-1" />
                Clear Search
              </Button>
              
              <Button
                variant="destructive"
                size="sm"
                onClick={handleClearAll}
                disabled={isLoading}
                className="text-xs"
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Clear All
              </Button>
            </div>

            {/* Info */}
            <div className="flex items-start gap-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Info className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-blue-700 dark:text-blue-300">
                <p className="font-medium mb-1">localStorage Cache</p>
                <p>Data is cached for smooth user experience. Cache expires after 5 minutes.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </Card>
    </motion.div>
  )
}

// Simplified version for mobile
export function SimpleCacheManager({ onCacheAction }: CacheManagerProps) {
  const [cacheInfo, setCacheInfo] = useState<any>(null)

  useEffect(() => {
    const updateCacheInfo = () => {
      const info = cacheUtils.getCacheInfo()
      setCacheInfo(info)
    }
    
    updateCacheInfo()
    const interval = setInterval(updateCacheInfo, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-4 left-4 z-50"
    >
      <Button
        variant="outline"
        size="sm"
        onClick={() => devUtils.logCacheInfo()}
        className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-lg"
      >
        <Database className="w-4 h-4 mr-2" />
        <span className="text-xs">
          {cacheInfo?.usersCacheSize || 0} cached
        </span>
      </Button>
    </motion.div>
  )
}
