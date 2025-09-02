'use client'

import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Building2, 
  User as UserIcon,
  Quote
} from 'lucide-react'
import { User } from '@/types/user'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { formatPhone, formatWebsite } from '@/utils/formatters'

interface UserDetailsProps {
  user: User
}

export default function UserDetails({ user }: UserDetailsProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  return (
    <div className="space-y-6">
      {/* Personal Information */}
      <motion.div variants={cardVariants} initial="hidden" animate="visible">
        <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-blue-500" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-500" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                  <p className="font-medium text-slate-900 dark:text-white">{user.email}</p>
                </div>
              </motion.div>
              
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-500" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Phone</p>
                  <p className="font-medium text-slate-900 dark:text-white">{formatPhone(user.phone)}</p>
                </div>
              </motion.div>
              
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-slate-500" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Website</p>
                  <a 
                    href={formatWebsite(user.website)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {user.website}
                  </a>
                </div>
              </motion.div>
              
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3">
                <UserIcon className="w-4 h-4 text-slate-500" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Username</p>
                  <p className="font-medium text-slate-900 dark:text-white">@__{user.username}</p>
                </div>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Company Information */}
      <motion.div 
        variants={cardVariants} 
        initial="hidden" 
        animate="visible"
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-500" />
              Company Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1 text-lg">
                {user.company.name}
              </h3>
              <div className="flex items-start gap-2 text-slate-600 dark:text-slate-400 mb-3">
                <Quote className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p className="italic">"{user.company.catchPhrase}"</p>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                <strong>Business:</strong> {user.company.bs}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Address Information */}
      <motion.div 
        variants={cardVariants} 
        initial="hidden" 
        animate="visible"
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-green-500" />
              Address Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-slate-900 dark:text-white mb-2">Street Address</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  {user.address.street}, {user.address.suite}
                </p>
              </div>
              <div>
                <h4 className="font-medium text-slate-900 dark:text-white mb-2">City & Zipcode</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  {user.address.city}, {user.address.zipcode}
                </p>
              </div>
            </div>
            
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <h4 className="font-medium text-slate-900 dark:text-white mb-2">Coordinates</h4>
              <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span>Lat: {user.address.geo.lat}</span>
                <span>Lng: {user.address.geo.lng}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
