import { motion } from 'framer-motion'
import { Calendar, Clock, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle } from '@/components/common/Card'
import { Tooltip } from '@/components/common/Tooltip'
import { formatDate } from '@/utils/formatters'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/lib/utils'
import { type ProjectPhase } from '@/types'
import { useState } from 'react'

interface ScheduleTabProps {
  phases: ProjectPhase[]
  projectStart: Date
  projectEnd: Date
}

export function ScheduleTab({ phases, projectStart, projectEnd }: ScheduleTabProps) {
  const [hoveredPhase, setHoveredPhase] = useState<string | null>(null)
  const today = new Date()
  
  // Calculate project duration in days
  const projectDuration = Math.ceil(
    (projectEnd.getTime() - projectStart.getTime()) / (1000 * 60 * 60 * 24)
  )

  // Helper to calculate phase position and width
  const getPhasePosition = (phase: ProjectPhase) => {
    const phaseStart = new Date(phase.startDate)
    const phaseEnd = new Date(phase.endDate)
    
    const startOffset = Math.ceil(
      (phaseStart.getTime() - projectStart.getTime()) / (1000 * 60 * 60 * 24)
    )
    const duration = Math.ceil(
      (phaseEnd.getTime() - phaseStart.getTime()) / (1000 * 60 * 60 * 24)
    )
    
    const leftPercentage = (startOffset / projectDuration) * 100
    const widthPercentage = (duration / projectDuration) * 100
    
    return { left: leftPercentage, width: widthPercentage }
  }

  // Generate month labels for timeline
  const getMonthLabels = () => {
    const labels = []
    const current = new Date(projectStart)
    
    while (current <= projectEnd) {
      labels.push({
        month: current.toLocaleDateString('en-US', { month: 'short' }),
        position: ((current.getTime() - projectStart.getTime()) / (projectEnd.getTime() - projectStart.getTime())) * 100
      })
      current.setMonth(current.getMonth() + 1)
    }
    
    return labels
  }

  const monthLabels = getMonthLabels()
  
  // Calculate today's position on the timeline
  const todayPosition = (() => {
    if (today < projectStart) return 0
    if (today > projectEnd) return 100
    return ((today.getTime() - projectStart.getTime()) / (projectEnd.getTime() - projectStart.getTime())) * 100
  })()

  const getStatusColor = (status: ProjectPhase['status']) => {
    switch (status) {
      case 'completed':
        return '#10B981' // accent-green
      case 'active':
        return '#1D3557' // primary-navy
      case 'delayed':
        return '#DC3545' // semantic-error
      default:
        return '#E9ECEF' // neutral-100
    }
  }

  const getProgressFillColor = (status: ProjectPhase['status']) => {
    switch (status) {
      case 'completed':
        return '#059669' // darker green
      case 'active':
        return '#60A5FA' // blue-400 for visible fill
      case 'delayed':
        return '#EF4444' // red-500
      default:
        return '#CED4DA' // neutral-300
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-50">
              <Clock className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-400">On Schedule</p>
              <p className="text-xl font-semibold text-primary-charcoal">
                {phases.filter(p => p.status === 'completed' || p.status === 'active').length} phases
              </p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-50">
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-400">At Risk</p>
              <p className="text-xl font-semibold text-primary-charcoal">
                {phases.filter(p => p.status === 'delayed').length} phases
              </p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-400">Days Remaining</p>
              <p className="text-xl font-semibold text-primary-charcoal">
                {Math.max(0, Math.ceil((projectEnd.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)))}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Gantt Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Project Timeline</CardTitle>
          <p className="text-sm text-neutral-400">
            {formatDate(projectStart)} - {formatDate(projectEnd)}
          </p>
        </CardHeader>
        
        <div className="p-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-4"
          >
            {/* Timeline Header */}
            <div className="relative h-8 mb-4">
              <div className="absolute inset-0 border-b border-neutral-200" />
              {monthLabels.map((label, index) => (
                <div key={index}>
                  <div
                    className="absolute text-xs text-neutral-600 transform -translate-x-1/2"
                    style={{ left: `${label.position}%` }}
                  >
                    {label.month}
                  </div>
                  {/* Vertical grid line for each month */}
                  <div
                    className="absolute top-8 h-full border-l border-neutral-100"
                    style={{ left: `${label.position}%`, height: `${phases.length * 60}px` }}
                  />
                </div>
              ))}
            </div>

            {/* Phases */}
            {phases.map((phase, index) => {
              const position = getPhasePosition(phase)
              const isDelayed = phase.status === 'delayed'
              const isHovered = hoveredPhase === phase.id
              
              // Debug logging
              console.log(`Phase: ${phase.name}`, {
                status: phase.status,
                progress: phase.progress,
                position: position,
                color: phase.status === 'completed' ? '#10B981' :
                       phase.status === 'active' ? '#1D3557' :
                       phase.status === 'delayed' ? '#DC3545' :
                       '#E9ECEF'
              })
              
              return (
                <motion.div
                  key={phase.id}
                  variants={staggerItem}
                  className={cn(
                    "relative p-2 -mx-2 rounded-lg transition-colors",
                    isHovered && "bg-neutral-50"
                  )}
                  onMouseEnter={() => setHoveredPhase(phase.id)}
                  onMouseLeave={() => setHoveredPhase(null)}
                >
                  {/* Phase Name */}
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-primary-charcoal">
                      {phase.name}
                    </h4>
                    <span className={cn(
                      "text-xs font-medium",
                      phase.status === 'completed' ? "text-accent-green" :
                      phase.status === 'active' ? "text-primary-navy" :
                      phase.status === 'delayed' ? "text-semantic-error" :
                      "text-neutral-400"
                    )}>
                      {phase.progress}% complete
                    </span>
                  </div>
                  
                  {/* Phase Bar Container */}
                  <div className="relative h-10 border-b border-neutral-100 bg-neutral-50">
                    {/* Phase Bar */}
                    <Tooltip
                      content={
                        <div className="space-y-1">
                          <p className="font-medium">{phase.name}</p>
                          <p>Start: {formatDate(phase.startDate)}</p>
                          <p>End: {formatDate(phase.endDate)}</p>
                          <p>Progress: {phase.progress}%</p>
                          <p className="capitalize">Status: {phase.status}</p>
                        </div>
                      }
                      position="top"
                    >
                      <motion.div
                        className="absolute h-full rounded-md cursor-pointer transition-all overflow-hidden hover:shadow-lg hover:scale-[1.02]"
                        style={{
                          left: `${position.left}%`,
                          width: `${position.width}%`,
                          transformOrigin: 'left center',
                          backgroundColor: phase.status === 'completed' ? '#10B981' :
                                         phase.status === 'active' ? '#1D3557' :
                                         phase.status === 'delayed' ? '#DC3545' :
                                         '#E9ECEF'
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.1,
                          ease: "easeOut"
                        }}
                      >
                        {/* Progress Fill - Shows completion within the phase bar */}
                        {phase.progress > 0 && (
                          <div
                            className="absolute inset-y-0 left-0 rounded-l-md transition-all"
                            style={{
                              width: `${phase.progress}%`,
                              backgroundColor: phase.status === 'completed' ? '#10B981' :
                                             phase.status === 'active' ? '#93C5FD' :
                                             phase.status === 'delayed' ? '#FCA5A5' :
                                             '#D1D5DB',
                              opacity: phase.status === 'completed' ? 1 : 0.8
                            }}
                          />
                        )}
                        
                        {/* Phase Label */}
                        <div className="absolute inset-0 flex items-center px-3 pointer-events-none">
                          <span className="text-xs font-medium text-white truncate z-10 relative">
                            {phase.name}
                          </span>
                        </div>
                        
                        {/* Delay Indicator */}
                        {isDelayed && (
                          <div className="absolute -right-1 -top-1">
                            <AlertCircle className="w-4 h-4 text-semantic-error" />
                          </div>
                        )}
                      </motion.div>
                    </Tooltip>
                  </div>
                </motion.div>
              )
            })}

            {/* Current Date Indicator */}
            <Tooltip
              content={`Today: ${formatDate(today)}`}
              position="top"
            >
              <div 
                className="absolute top-8 bottom-0 border-l-2 border-dashed border-red-500 cursor-pointer"
                style={{ 
                  left: `${todayPosition}%` 
                }}
              >
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap font-medium">
                    Today
                  </div>
                </div>
              </div>
            </Tooltip>
          </motion.div>
        </div>
      </Card>

      {/* Phase Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {phases.map((phase) => (
          <Card key={phase.id} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-medium text-primary-charcoal">{phase.name}</h4>
                <p className="text-sm text-neutral-400 mt-1">
                  {formatDate(phase.startDate)} - {formatDate(phase.endDate)}
                </p>
              </div>
              <span className={cn(
                "px-2 py-1 text-xs font-medium rounded-full capitalize",
                phase.status === 'completed' ? "bg-green-50 text-green-700" :
                phase.status === 'active' ? "bg-blue-50 text-blue-700" :
                phase.status === 'delayed' ? "bg-red-50 text-red-700" :
                "bg-neutral-100 text-neutral-700"
              )}>
                {phase.status}
              </span>
            </div>
            
            <div className="mt-3">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-600">Progress</span>
                <span className="font-medium">{phase.progress}%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    backgroundColor: getProgressFillColor(phase.status)
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${phase.progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}