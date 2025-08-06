import { motion } from 'framer-motion'
import { Check, TrendingUp, Clock, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ConstructionTypeCardProps {
  type: {
    value: string
    label: string
    description: string
    icon: string
    benefits?: string[]
    costRange?: string
    timeframe?: string
    sustainability?: number
  }
  isSelected: boolean
  onClick: () => void
}

export function ConstructionTypeCard({ type, isSelected, onClick }: ConstructionTypeCardProps) {

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'relative w-full text-left rounded-xl transition-all',
        isSelected
          ? 'ring-2 ring-offset-1 ring-accent-green'
          : 'hover:shadow-md'
      )}
    >
      <div className={cn(
        'relative h-full border-2 rounded-xl bg-white transition-all overflow-hidden',
        isSelected ? 'border-accent-green bg-green-50' : 'border-neutral-200 hover:border-neutral-300'
      )}>
        {/* Clean header */}
        <div className="relative p-5 bg-neutral-50 border-b border-neutral-100">
          {/* Icon and selected indicator */}
          <div className="flex justify-between items-start">
            <div className="text-4xl">{type.icon}</div>
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-6 h-6 bg-accent-green rounded-full flex items-center justify-center"
              >
                <Check size={16} strokeWidth={3} className="text-white" />
              </motion.div>
            )}
          </div>
        </div>
        
        {/* Content */}
        <div className="p-5">
          <h4 className="font-bold text-lg text-primary-charcoal mb-1">{type.label}</h4>
          <p className="text-sm text-neutral-600 mb-4">{type.description}</p>
          
          {/* Benefits */}
          {type.benefits && (
            <div className="space-y-1.5 mb-4">
              {type.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-neutral-600">
                  <div className={cn(
                    'w-1.5 h-1.5 rounded-full',
                    isSelected ? 'bg-accent-green' : 'bg-neutral-400'
                  )} />
                  {benefit}
                </div>
              ))}
            </div>
          )}
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-neutral-100">
            {type.costRange && (
              <div className="text-center">
                <TrendingUp size={14} className="mx-auto text-neutral-400 mb-1" />
                <p className="text-xs font-medium text-primary-charcoal">{type.costRange}</p>
                <p className="text-xs text-neutral-500">Cost</p>
              </div>
            )}
            {type.timeframe && (
              <div className="text-center">
                <Clock size={14} className="mx-auto text-neutral-400 mb-1" />
                <p className="text-xs font-medium text-primary-charcoal">{type.timeframe}</p>
                <p className="text-xs text-neutral-500">Timeline</p>
              </div>
            )}
            {type.sustainability !== undefined && (
              <div className="text-center">
                <Leaf size={14} className="mx-auto text-neutral-400 mb-1" />
                <p className="text-xs font-medium text-primary-charcoal">{type.sustainability}/5</p>
                <p className="text-xs text-neutral-500">Eco</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.button>
  )
}