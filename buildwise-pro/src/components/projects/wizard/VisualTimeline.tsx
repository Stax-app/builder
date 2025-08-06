import { motion, AnimatePresence } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useRef, useEffect } from 'react'

interface Phase {
  name: string
  duration: number
}

interface VisualTimelineProps {
  startDate: string
  completionDate: string
  phases: Phase[]
  className?: string
}

export function VisualTimeline({ startDate, completionDate, phases, className }: VisualTimelineProps) {
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ left: 0, width: 0 })
  const timelineRef = useRef<HTMLDivElement>(null)
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([])
  
  const totalDuration = phases.reduce((sum, phase) => sum + phase.duration, 0)
  
  // Calculate phase dates and percentages
  const phasesWithDates = phases.map((phase, index) => {
    const previousDuration = phases.slice(0, index).reduce((sum, p) => sum + p.duration, 0)
    const phaseStart = new Date(startDate)
    phaseStart.setDate(phaseStart.getDate() + previousDuration)
    
    const phaseEnd = new Date(phaseStart)
    phaseEnd.setDate(phaseEnd.getDate() + phase.duration)
    
    return {
      ...phase,
      startDate: phaseStart,
      endDate: phaseEnd,
      percentage: (phase.duration / totalDuration) * 100,
      cumulativePercentage: (previousDuration / totalDuration) * 100,
    }
  })

  // Monochromatic green gradients - progressive darkness
  const getPhaseGradient = (index: number) => {
    const gradients = [
      'from-green-200 to-green-300',
      'from-green-300 to-green-400',
      'from-green-400 to-green-500',
      'from-green-500 to-green-600',
      'from-green-600 to-green-700',
      'from-green-700 to-green-800',
    ]
    return gradients[Math.min(index, gradients.length - 1)]
  }

  // Calculate tooltip position when phase is hovered
  useEffect(() => {
    if (hoveredPhase !== null && phaseRefs.current[hoveredPhase] && timelineRef.current) {
      const phaseElement = phaseRefs.current[hoveredPhase]
      const timelineRect = timelineRef.current.getBoundingClientRect()
      const phaseRect = phaseElement.getBoundingClientRect()
      
      setTooltipPosition({
        left: phaseRect.left - timelineRect.left + (phaseRect.width / 2),
        width: phaseRect.width
      })
    }
  }, [hoveredPhase])

  return (
    <div className={cn('space-y-6', className)}>
      {/* Timeline Header */}
      <div className="flex items-center gap-2 text-neutral-700">
        <Calendar size={16} className="text-neutral-400" />
        <span className="text-sm font-medium">{totalDuration} days total</span>
      </div>

      {/* Timeline Container with Tooltip */}
      <div className="relative" ref={timelineRef}>
        {/* Visual Timeline Bar */}
        <div className="relative h-12 bg-neutral-100 rounded-lg overflow-hidden">
          {phasesWithDates.map((phase, index) => (
            <motion.div
              key={phase.name}
              ref={el => phaseRefs.current[index] = el}
              initial={{ width: 0, opacity: 0 }}
              animate={{ 
                width: `${phase.percentage}%`,
                opacity: 1
              }}
              transition={{ 
                duration: 0.5,
                delay: index * 0.1,
                ease: 'easeOut'
              }}
              className={cn(
                'absolute h-full bg-gradient-to-r cursor-pointer transition-all',
                getPhaseGradient(index),
                hoveredPhase === index && 'brightness-110'
              )}
              style={{
                left: `${phase.cumulativePercentage}%`,
              }}
              onMouseEnter={() => setHoveredPhase(index)}
              onMouseLeave={() => setHoveredPhase(null)}
            >
              {/* Phase separator */}
              {index < phases.length - 1 && (
                <div className="absolute right-0 top-0 h-full w-px bg-white/40" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Tooltip - Rendered outside overflow container */}
        <AnimatePresence>
          {hoveredPhase !== null && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.15 }}
              className="absolute pointer-events-none"
              style={{
                left: tooltipPosition.left,
                top: -80,
                transform: 'translateX(-50%)',
                zIndex: 100,
              }}
            >
              <div className="bg-primary-charcoal text-white rounded-lg px-4 py-3 shadow-xl whitespace-nowrap">
                <p className="font-medium">{phasesWithDates[hoveredPhase].name}</p>
                <p className="text-sm opacity-90 mt-1">{phasesWithDates[hoveredPhase].duration} days</p>
                <p className="text-xs opacity-75 mt-1">
                  {phasesWithDates[hoveredPhase].startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - 
                  {' '}{phasesWithDates[hoveredPhase].endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
                {/* Tooltip arrow */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-primary-charcoal" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Start and End markers with better spacing */}
      <div className="flex justify-between items-center mt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-accent-green rounded-full" />
          <div className="text-sm">
            <p className="font-medium text-neutral-900">Project Start</p>
            <p className="text-xs text-neutral-600">
              {new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="text-sm text-right">
            <p className="font-medium text-neutral-900">Target Completion</p>
            <p className="text-xs text-neutral-600">
              {new Date(completionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="w-3 h-3 bg-primary-navy rounded-full" />
        </div>
      </div>
    </div>
  )
}