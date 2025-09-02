'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Globe, Phone, Building2 } from 'lucide-react'
import { User } from '@/types/user'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ROUTES } from '@/lib/constants'

interface UserRowProps {
  user: User
}

export default function UserRow({ user }: UserRowProps) {
  const router = useRouter()

  const rowVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    hover: {
      scale: 1.02,
      backgroundColor: 'rgba(59,130,246,0.1)', // subtle hover bg
      transition: { duration: 0.2, ease: 'easeInOut' }
    }
  }

  const handleUserClick = () => {
    router.push(ROUTES.USER_DETAILS(user.id))
  }

  return (
     <motion.tr
      variants={rowVariants}
      whileHover="hover"
      className="cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      onClick={handleUserClick}
    >
      <TableCell className="font-semibold text-slate-900 dark:text-white">
        {user.name}
      </TableCell>
      <TableCell className="text-slate-600 dark:text-slate-400">
        {user.email}
      </TableCell>
      <TableCell>
        <div  className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <span><Phone className="w-3 h-3" /></span>
          <span>{user.phone}</span>
        </div>
      </TableCell>
      <TableCell>
        <div  className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <span><Building2 className="w-3 h-3" /></span>
          <span className="truncate">{user.company.name}</span>
        </div>
      </TableCell>
    </motion.tr>
   
  )
}
