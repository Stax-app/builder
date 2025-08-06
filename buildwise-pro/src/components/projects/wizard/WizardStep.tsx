import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WizardStepProps {
  stepNumber: number
  title: string
  description?: string
  icon?: string
  isActive: boolean
  isCompleted: boolean
  isLast?: boolean
}

export function WizardStep({
  stepNumber,
  title,
  description,
  icon,
  isActive,
  isCompleted,
  isLast = false,
}: WizardStepProps) {
  return (
    <motion.div 
      className={cn(
        "relative flex items-start group cursor-pointer rounded-lg p-3 -mx-3 transition-all",
        isActive && "bg-neutral-50"
      )}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={false}
          animate={{
            scale: isActive ? 1.1 : 1,
          }}
          transition={{ duration: 0.3, type: "spring" }}
          className="relative"
        >
          {/* Outer ring for active state */}
          {isActive && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 bg-primary-navy rounded-full blur-sm opacity-20"
            />
          )}
          
          <div
            className={cn(
              'relative w-12 h-12 rounded-full flex items-center justify-center font-semibold shadow-sm transition-all',
              isCompleted && 'bg-accent-green text-white',
              isActive && !isCompleted && 'bg-primary-navy text-white',
              !isCompleted && !isActive && 'bg-white border-2 border-neutral-200 text-neutral-400'
            )}
          >
            {isCompleted ? (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Check size={20} strokeWidth={3} />
              </motion.div>
            ) : icon ? (
              <span className="text-lg">{icon}</span>
            ) : (
              <span className="text-sm font-bold">{stepNumber}</span>
            )}
          </div>
        </motion.div>
        
        {!isLast && (
          <motion.div
            initial={false}
            animate={{
              backgroundColor: isCompleted ? '#10B981' : '#E9ECEF',
            }}
            transition={{ duration: 0.3 }}
            className={cn(
              'w-0.5 h-20 mt-3 relative overflow-hidden'
            )}
          >
            {isCompleted && (
              <motion.div
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-transparent"
              />
            )}
          </motion.div>
        )}
      </div>
      
      <div className="ml-4 flex-1">
        <h3
          className={cn(
            'font-semibold text-base transition-colors',
            isActive ? 'text-primary-charcoal' : isCompleted ? 'text-neutral-700' : 'text-neutral-400',
            'group-hover:text-primary-charcoal'
          )}
        >
          {title}
        </h3>
        {description && (
          <p className={cn(
            "text-sm mt-0.5 transition-colors",
            isActive ? 'text-neutral-600' : 'text-neutral-400'
          )}>
            {description}
          </p>
        )}
      </div>
    </motion.div>
  )
}