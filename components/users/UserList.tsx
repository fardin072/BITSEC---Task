'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { User } from '@/types/user'
import { Pagination } from '@/components/ui/Pagination'
import { UserCardSkeleton } from '@/components/ui/Loader'
import { ANIMATIONS } from '@/lib/constants'
import UserRow from './UserRow'

interface UserListProps {
  users: User[]
  loading: boolean
  error: string | null
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function UserList({
  users,
  loading,
  error,
  currentPage,
  totalPages,
  onPageChange
}: UserListProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: ANIMATIONS.STAGGER_DELAY
      }
    }
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-2">
            Error Loading Users
          </h3>
          <p className="text-red-600 dark:text-red-300">
            {error}
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-8">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <UserCardSkeleton key={index} />
            ))}
          </motion.div>
        ) : users.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-12"
          >
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-8 max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">
                No Users Found
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                Try adjusting your search criteria to find more users.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="table"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="overflow-x-auto"
          >
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
              <thead className="bg-slate-50 dark:bg-slate-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Phone
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Company
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                
                {users.map((user) => (
                  <UserRow key={user.id} user={user} />
                ))}
                
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>

      {totalPages > 1 && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
            className="mt-8"
          />
        </motion.div>
      )}
    </div>
  )
}
