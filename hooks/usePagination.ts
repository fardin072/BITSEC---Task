import { useState, useEffect, useMemo } from 'react'
import { paginateUsers, getTotalPages } from '@/lib/api'
import { PAGINATION } from '@/lib/constants'

export function usePagination<T>(items: T[], pageSize: number = PAGINATION.DEFAULT_PAGE_SIZE) {
  const [currentPage, setCurrentPage] = useState(1)

  // Reset to first page when items change
  useEffect(() => {
    setCurrentPage(1)
  }, [items])

  const totalPages = useMemo(() => {
    return getTotalPages(items.length, pageSize)
  }, [items.length, pageSize])

  const paginatedItems = useMemo(() => {
    if (!Array.isArray(items)) return []
    return paginateUsers(items as any[], currentPage, pageSize) as T[]
  }, [items, currentPage, pageSize])

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      // Scroll to top when changing pages
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const goToFirstPage = () => goToPage(1)
  const goToLastPage = () => goToPage(totalPages)
  const goToNextPage = () => goToPage(currentPage + 1)
  const goToPreviousPage = () => goToPage(currentPage - 1)

  const hasNextPage = currentPage < totalPages
  const hasPreviousPage = currentPage > 1

  const getPageNumbers = () => {
    const pages: number[] = []
    const maxVisiblePages = 5
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      let startPage = Math.max(1, currentPage - 2)
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
      
      if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1)
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
    }
    
    return pages
  }

  const startIndex = (currentPage - 1) * pageSize
  const endIndex = Math.min(startIndex + pageSize, items.length)

  return {
    currentPage,
    totalPages,
    pageSize,
    paginatedItems,
    totalItems: items.length,
    startIndex: startIndex + 1, // 1-based index for display
    endIndex,
    hasNextPage,
    hasPreviousPage,
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToNextPage,
    goToPreviousPage,
    getPageNumbers
  }
}
