import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Calendar, 
  DollarSign, 
  MapPin, 
  User, 
  Clock,
  TrendingUp,
  MoreVertical,
  Circle
} from 'lucide-react'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { type Project } from '@/types'
import { formatCurrency, formatDate, formatPercentage } from '@/utils/formatters'
import { calculateProjectProgress } from '@/utils/calculations'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  onClick?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

const statusColors = {
  draft: { bg: 'bg-neutral-100', text: 'text-neutral-700', dot: 'bg-neutral-500' },
  sent: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  approved: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  'in-progress': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  completed: { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-500' },
  cancelled: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const navigate = useNavigate()
  const progress = calculateProjectProgress(project)
  const statusStyle = statusColors[project.status]
  
  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      navigate(`/projects/${project.id}`)
    }
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card hoverable onClick={handleClick} className="h-full min-h-[400px] flex flex-col">
        <div className="p-6 grid grid-rows-[auto_1fr_64px_48px] gap-3 h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-primary-charcoal truncate">
                {project.name}
              </h3>
              <p className="text-sm text-neutral-400 mt-1 flex items-center gap-1">
                <User size={14} />
                {project.client.name}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <span className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium',
                statusStyle.bg,
                statusStyle.text
              )}>
                <Circle size={8} className={cn('fill-current', statusStyle.dot)} />
                {project.status.replace('-', ' ')}
              </span>
              
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={(e) => {
                  e.stopPropagation()
                  // Show dropdown menu
                }}
              >
                <MoreVertical size={16} />
              </Button>
            </div>
          </div>
          
          {/* Project Details */}
          <div className="space-y-2">
            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <MapPin size={16} className="text-neutral-400" />
              <span>{project.address.city}, {project.address.state}</span>
            </div>
            
            {/* Timeline */}
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Calendar size={16} className="text-neutral-400" />
              <span>{formatDate(project.timeline.startDate)} - {formatDate(project.timeline.completionDate)}</span>
            </div>
            
            {/* Budget - Fixed height section */}
            <div className="bg-neutral-50 rounded-lg p-3 flex items-center justify-between h-[56px] border border-neutral-100">
              <div className="flex items-center gap-2">
                <DollarSign size={18} className="text-neutral-400" />
                <span className="text-lg font-semibold text-primary-charcoal tabular-nums">{formatCurrency(project.budget.estimated)}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <TrendingUp size={18} className="text-accent-green" />
                <span className="text-accent-green font-semibold tabular-nums">
                  {formatPercentage(project.profitMargin)}
                </span>
              </div>
            </div>
          </div>
          
          {/* Progress Section - Always rendered for consistent height */}
          <div className="min-h-[40px] flex flex-col justify-center">
            {(project.status === 'in-progress' || project.status === 'approved') ? (
              <>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-neutral-600">Progress</span>
                  <span className="font-medium text-primary-charcoal">{progress}%</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="h-full bg-accent-green rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    whileHover={{ scale: 1.02 }}
                  />
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-400">Status</span>
                <span className="text-neutral-500 capitalize">{project.status.replace('-', ' ')}</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Footer - Outside the grid for proper styling */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-neutral-100 bg-neutral-50">
          <div className="flex items-center gap-4 text-xs text-neutral-500">
            <span>{project.specs.squareFootage.toLocaleString()} sq ft</span>
            <span>•</span>
            <span>{project.type}</span>
          </div>
          
          <div className="flex items-center gap-1 text-xs text-neutral-500">
            <Clock size={12} />
            <span>Updated {formatDate(project.updatedAt)}</span>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}