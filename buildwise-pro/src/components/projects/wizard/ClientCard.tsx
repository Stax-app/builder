import { motion } from 'framer-motion'
import { User, Building2, Mail, Phone, TrendingUp, DollarSign, Award, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { type Client } from '@/types'
import { formatCurrency } from '@/utils/formatters'

interface ClientCardProps {
  client: Client
  isSelected?: boolean
  onClick: () => void
}

export function ClientCard({ client, isSelected = false, onClick }: ClientCardProps) {
  const getClientTypeColor = (type: Client['type']) => {
    // Using neutral colors for all types to maintain consistency
    return 'bg-neutral-100 text-neutral-700'
  }

  const getClientTypeIcon = (type: Client['type']) => {
    switch (type) {
      case 'residential':
        return '🏠'
      case 'commercial':
        return '🏢'
      case 'industrial':
        return '🏭'
      default:
        return '🏗️'
    }
  }

  // Generate initials for avatar
  const initials = client.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'relative group cursor-pointer',
        isSelected && 'ring-2 ring-offset-1 ring-accent-green'
      )}
    >
      <div className={cn(
        'relative overflow-hidden rounded-xl border transition-all duration-300',
        isSelected
          ? 'border-accent-green bg-green-50 shadow-md'
          : 'border-neutral-200 bg-white hover:border-neutral-300 hover:shadow-md'
      )}>
        {/* Subtle header line */}
        <div className="h-1 bg-neutral-100" />
        
        {/* Selected indicator */}
        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 w-6 h-6 bg-accent-green rounded-full flex items-center justify-center"
          >
            <CheckCircle size={16} className="text-white" />
          </motion.div>
        )}

        <div className="p-5">
          {/* Header with avatar */}
          <div className="flex items-start gap-4 mb-4">
            <div className="relative w-14 h-14 rounded-xl bg-primary-navy flex items-center justify-center text-white font-semibold text-lg shadow-sm">
              {initials}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm border border-neutral-100">
                <span className="text-sm">{getClientTypeIcon(client.type)}</span>
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-primary-charcoal text-lg truncate group-hover:text-primary-navy transition-colors">
                {client.name}
              </h4>
              {client.company && (
                <p className="text-sm text-neutral-600 flex items-center gap-1.5 mt-0.5">
                  <Building2 size={14} className="text-neutral-400" />
                  {client.company}
                </p>
              )}
            </div>
          </div>

          {/* Contact info with better styling */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Mail size={14} className="text-neutral-400" />
              <span className="truncate">{client.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Phone size={14} className="text-neutral-400" />
              <span>{client.phone}</span>
            </div>
          </div>

          {/* Stats section */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-neutral-50 rounded-lg p-2.5 group-hover:bg-neutral-100 transition-colors">
              <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-0.5">
                <TrendingUp size={12} />
                Projects
              </div>
              <p className="font-semibold text-primary-charcoal">{client.previousProjects}</p>
            </div>
            <div className="bg-neutral-50 rounded-lg p-2.5 group-hover:bg-neutral-100 transition-colors">
              <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-0.5">
                <DollarSign size={12} />
                Revenue
              </div>
              <p className="font-semibold text-primary-charcoal">
                {formatCurrency(client.totalRevenue, { abbreviated: true })}
              </p>
            </div>
          </div>

          {/* Bottom section with type badge and rating */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize bg-neutral-100 text-neutral-700">
              {client.type}
            </span>
            
            {/* Premium client indicator */}
            {client.previousProjects > 5 && (
              <div className="flex items-center gap-1 text-xs">
                <Award size={14} className="text-yellow-500" />
                <span className="text-neutral-600">Premium</span>
              </div>
            )}
          </div>
        </div>

        {/* Hover effect overlay */}
        <div className={cn(
          'absolute inset-0 bg-gradient-to-t from-accent-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none',
          isSelected && 'opacity-100'
        )} />
      </div>
    </motion.div>
  )
}