import { motion } from 'framer-motion'
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Send,
  Calendar,
  User,
  ChevronRight,
  Download,
  Edit,
  Copy
} from 'lucide-react'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { FinancialTooltip } from './FinancialTooltip'
import { type Estimate } from '@/types'
import { formatCurrency, formatDate, formatRelativeTime } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface EstimateCardProps {
  estimate: Estimate
  onView?: () => void
  onEdit?: () => void
  onDuplicate?: () => void
  onExport?: () => void
  viewMode?: 'grid' | 'list'
}

const statusConfig = {
  draft: { 
    label: 'Draft', 
    icon: FileText, 
    color: 'text-neutral-600 bg-neutral-100',
    borderColor: 'border-neutral-300'
  },
  sent: { 
    label: 'Sent', 
    icon: Send, 
    color: 'text-blue-700 bg-blue-50',
    borderColor: 'border-blue-300'
  },
  viewed: { 
    label: 'Viewed', 
    icon: Clock, 
    color: 'text-purple-700 bg-purple-50',
    borderColor: 'border-purple-300'
  },
  accepted: { 
    label: 'Accepted', 
    icon: CheckCircle, 
    color: 'text-green-700 bg-green-50',
    borderColor: 'border-green-300'
  },
  declined: { 
    label: 'Declined', 
    icon: XCircle, 
    color: 'text-red-700 bg-red-50',
    borderColor: 'border-red-300'
  },
  expired: { 
    label: 'Expired', 
    icon: AlertCircle, 
    color: 'text-amber-700 bg-amber-50',
    borderColor: 'border-amber-300'
  },
}

export function EstimateCard({ 
  estimate, 
  onView, 
  onEdit, 
  onDuplicate, 
  onExport,
  viewMode = 'grid' 
}: EstimateCardProps) {
  const status = statusConfig[estimate.status]
  const StatusIcon = status.icon
  
  const daysUntilExpiry = estimate.expiresAt 
    ? Math.floor((new Date(estimate.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null
    
  const isExpiringSoon = daysUntilExpiry !== null && daysUntilExpiry <= 3 && daysUntilExpiry >= 0

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: 2 }}
        transition={{ duration: 0.2 }}
      >
        <Card hoverable className={cn('border-l-4', status.borderColor)}>
          <div className="p-4">
            <div className="flex items-center gap-4">
              {/* Status Icon */}
              <div className={cn('p-2 rounded-lg shrink-0', status.color)}>
                <StatusIcon size={20} />
              </div>
              
              {/* Main Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-primary-charcoal truncate">
                      {estimate.number}
                    </h3>
                    <p className="text-sm text-neutral-400 flex items-center gap-2 mt-0.5">
                      <User size={14} />
                      {estimate.project.client.name} - {estimate.project.name}
                    </p>
                  </div>
                  
                  <div className="text-right shrink-0">
                    <p className="text-xl font-bold text-primary-charcoal">
                      {formatCurrency(estimate.total)}
                    </p>
                    <p className="text-xs text-neutral-400">
                      {formatRelativeTime(estimate.createdAt)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm">
                  <span className={cn(
                    'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium',
                    status.color
                  )}>
                    {status.label}
                  </span>
                  
                  {isExpiringSoon && (
                    <span className="text-amber-600 flex items-center gap-1">
                      <AlertCircle size={14} />
                      Expires in {daysUntilExpiry} days
                    </span>
                  )}
                  
                  <span className="text-neutral-400 flex items-center gap-1">
                    <Calendar size={14} />
                    {formatDate(estimate.createdAt)}
                  </span>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Download}
                  onClick={onExport}
                  className="hidden sm:inline-flex"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Copy}
                  onClick={onDuplicate}
                  className="hidden sm:inline-flex"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Edit}
                  onClick={onEdit}
                  disabled={estimate.status !== 'draft'}
                />
                <Button
                  variant="primary"
                  size="sm"
                  icon={ChevronRight}
                  onClick={onView}
                >
                  View
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card hoverable className="h-[280px] group overflow-hidden flex flex-col">
        {/* Zone 1: Header */}
        <div className="p-4 pb-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-primary-charcoal text-lg">
              {estimate.number}
            </h3>
            <span className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium',
              status.color
            )}>
              <StatusIcon size={14} />
              {status.label}
            </span>
          </div>
        </div>
        
        {/* Zone 2: Body - The Financial Core */}
        <div className="px-4 pb-4 flex-grow">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-primary-charcoal truncate">
                {estimate.project.client.name}
              </p>
              <p className="text-sm text-neutral-400 truncate">
                {estimate.project.name}
              </p>
            </div>
            <div className="text-right">
              <FinancialTooltip estimate={estimate}>
                <div className="inline-flex items-center cursor-help">
                  <p className="text-3xl font-bold text-primary-charcoal tracking-tight">
                    {formatCurrency(estimate.total)}
                  </p>
                </div>
              </FinancialTooltip>
              {isExpiringSoon && (
                <p className="text-xs text-amber-600 flex items-center gap-1 mt-1 justify-end">
                  <AlertCircle size={12} />
                  Expires in {daysUntilExpiry}d
                </p>
              )}
            </div>
          </div>
        </div>
        
        {/* Zone 3: Footer */}
        <div className="border-t border-neutral-100 bg-neutral-50 p-3">
          <div className="flex items-start justify-between mb-3">
            {/* Dates only */}
            <div className="space-y-0.5 text-xs">
              <p className="text-neutral-400">
                Created {formatDate(estimate.createdAt)}
              </p>
              {estimate.sentAt && (
                <p className="text-neutral-400">
                  Sent {formatDate(estimate.sentAt)}
                </p>
              )}
              {estimate.viewedAt && (
                <p className="text-neutral-400">
                  Viewed {formatDate(estimate.viewedAt)}
                </p>
              )}
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              icon={Edit}
              onClick={onEdit}
              className="flex-1"
              disabled={estimate.status !== 'draft'}
            >
              Edit
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={ChevronRight}
              onClick={onView}
              className="flex-1"
            >
              View
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}