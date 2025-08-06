import React, { useState } from 'react'
import { Calendar, DollarSign, TrendingUp, AlertCircle, Plus, Trash2 } from 'lucide-react'
import { FloatingInput } from '@/components/common/FloatingInput'
import { Button } from '@/components/common/Button'
import { VisualTimeline } from '../VisualTimeline'
import { motion, AnimatePresence } from 'framer-motion'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface TimelineBudgetStepProps {
  data: {
    timeline?: {
      startDate?: string
      completionDate?: string
      phases?: {
        name: string
        duration: number
      }[]
    }
    budget?: {
      estimated?: number
      contingency?: number
    }
    profitMargin?: number
  }
  onChange: (data: any) => void
}

const defaultPhases = [
  { name: 'Site Preparation', duration: 14 },
  { name: 'Foundation', duration: 21 },
  { name: 'Framing', duration: 28 },
  { name: 'Roofing & Exterior', duration: 21 },
  { name: 'Interior Work', duration: 42 },
  { name: 'Final Inspection', duration: 7 },
]

export function TimelineBudgetStep({ data, onChange }: TimelineBudgetStepProps) {
  const [showPhases, setShowPhases] = useState(false)
  
  // Initialize default values on mount
  React.useEffect(() => {
    if (data.profitMargin === undefined) {
      onChange({ ...data, profitMargin: 20 })
    }
  }, [])
  
  const phases = data.timeline?.phases || defaultPhases
  const totalDuration = phases.reduce((sum, phase) => sum + phase.duration, 0)
  const estimatedWithContingency = (data.budget?.estimated || 0) * (1 + (data.budget?.contingency || 10) / 100)
  const estimatedWithProfit = estimatedWithContingency * (1 + (data.profitMargin || 20) / 100)
  
  const handleTimelineChange = (field: string, value: any) => {
    const updatedTimeline = {
      ...data.timeline,
      [field]: value,
    }
    
    // Auto-calculate completion date when start date is set
    if (field === 'startDate' && value && !data.timeline?.completionDate) {
      const start = new Date(value)
      const completion = new Date(start)
      completion.setDate(completion.getDate() + totalDuration)
      updatedTimeline.completionDate = completion.toISOString().split('T')[0]
    }
    
    onChange({
      ...data,
      timeline: updatedTimeline,
    })
  }
  
  const handleBudgetChange = (field: string, value: any) => {
    onChange({
      ...data,
      budget: {
        ...data.budget,
        [field]: value,
      },
    })
  }
  
  const handlePhaseChange = (index: number, field: string, value: any) => {
    const newPhases = [...phases]
    newPhases[index] = { ...newPhases[index], [field]: value }
    handleTimelineChange('phases', newPhases)
  }
  
  const addPhase = () => {
    handleTimelineChange('phases', [...phases, { name: '', duration: 7 }])
  }
  
  const removePhase = (index: number) => {
    handleTimelineChange('phases', phases.filter((_, i) => i !== index))
  }
  
  // Calculate estimated completion date based on start date and total duration
  const calculateCompletionDate = () => {
    if (data.timeline?.startDate) {
      const start = new Date(data.timeline.startDate)
      const completion = new Date(start)
      completion.setDate(completion.getDate() + totalDuration)
      return completion.toISOString().split('T')[0]
    }
    return ''
  }
  
  return (
    <div className="space-y-16">
      <div>
        <h2 className="text-h3 font-semibold text-primary-charcoal mb-2">Timeline & Budget</h2>
        <p className="text-neutral-600">Set the project schedule and financial parameters</p>
      </div>
      
      {/* Timeline Section */}
      <div className="space-y-6">
        <h3 className="text-base font-medium text-primary-charcoal flex items-center gap-2">
          <Calendar size={20} className="text-neutral-400" />
          Project Timeline
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FloatingInput
            label="Start Date"
            type="date"
            icon={Calendar}
            value={data.timeline?.startDate || ''}
            onChange={(e) => handleTimelineChange('startDate', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
            variant="outlined"
          />
          
          <FloatingInput
            label="Target Completion"
            type="date"
            icon={Calendar}
            value={data.timeline?.completionDate || calculateCompletionDate()}
            onChange={(e) => handleTimelineChange('completionDate', e.target.value)}
            min={data.timeline?.startDate || new Date().toISOString().split('T')[0]}
            required
            variant="outlined"
          />
        </div>
        
        {/* Visual Timeline */}
        {data.timeline?.startDate && (data.timeline?.completionDate || calculateCompletionDate()) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <VisualTimeline
              startDate={data.timeline.startDate}
              completionDate={data.timeline.completionDate || calculateCompletionDate()}
              phases={phases}
            />
          </motion.div>
        )}
        
        {/* Project Phases */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-neutral-700">
              Project Phases ({totalDuration} days total)
            </label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPhases(!showPhases)}
            >
              {showPhases ? 'Hide' : 'Customize'} Phases
            </Button>
          </div>
          
          <AnimatePresence>
            {showPhases && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 overflow-hidden"
              >
                {phases.map((phase, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-3"
                  >
                    <FloatingInput
                      label="Phase name"
                      value={phase.name}
                      onChange={(e) => handlePhaseChange(index, 'name', e.target.value)}
                      className="flex-1"
                      variant="outlined"
                    />
                    <FloatingInput
                      label="Days"
                      type="number"
                      value={phase.duration}
                      onChange={(e) => handlePhaseChange(index, 'duration', parseInt(e.target.value) || 0)}
                      className="w-24"
                      min="1"
                      variant="outlined"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Trash2}
                      onClick={() => removePhase(index)}
                      className="text-red-600 hover:text-red-700"
                    />
                  </motion.div>
                ))}
                
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Plus}
                  onClick={addPhase}
                  className="mt-2"
                >
                  Add Phase
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>
      
      {/* Budget Section */}
      <div className="space-y-6">
        <div className="border-t border-neutral-200 pt-16">
          <h3 className="text-lg font-semibold text-primary-charcoal mb-6">Financials</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <FloatingInput
              label="Estimated Budget"
              type="number"
              value={data.budget?.estimated || ''}
              onChange={(e) => handleBudgetChange('estimated', parseInt(e.target.value) || 0)}
              min="0"
              required
              variant="outlined"
              hint="Base construction cost estimate"
            />
          </div>
          
          <FloatingInput
            label="Profit Margin %"
            type="number"
            value={data.profitMargin ?? 20}
            onChange={(e) => onChange({ ...data, profitMargin: parseInt(e.target.value) || 0 })}
            min="0"
            max="100"
            required
            variant="outlined"
            hint="Your target profit percentage"
          />
          
          <FloatingInput
            label="Contingency %"
            type="number"
            value={data.budget?.contingency || 10}
            onChange={(e) => handleBudgetChange('contingency', parseInt(e.target.value) || 0)}
            min="0"
            max="50"
            variant="outlined"
            hint="Buffer for unexpected costs"
          />
        </div>
        
        {/* Enhanced Budget Summary */}
        {data.budget?.estimated && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-neutral-200 shadow-md p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary-navy rounded-xl flex items-center justify-center shadow-sm">
                <DollarSign size={24} className="text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-primary-charcoal">Budget Summary</h4>
                <p className="text-sm text-neutral-600">Total project financials</p>
              </div>
            </div>
              
              {/* Visual budget breakdown */}
              <div className="space-y-6">
                {/* Base Estimate */}
                <div className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-neutral-700">Base Estimate</span>
                    <span className="font-bold text-primary-charcoal">
                      {formatCurrency(data.budget.estimated)}
                    </span>
                  </div>
                  <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '70%' }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="h-full bg-accent-green"
                    />
                  </div>
                </div>
                
                {/* Contingency */}
                <div className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-neutral-700">
                      + Contingency ({data.budget?.contingency || 10}%)
                    </span>
                    <span className="font-bold text-primary-charcoal">
                      {formatCurrency(data.budget.estimated * ((data.budget?.contingency || 10) / 100))}
                    </span>
                  </div>
                  <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '10%' }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="h-full bg-accent-green"
                    />
                  </div>
                </div>
                
                {/* Profit Margin */}
                <div className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-neutral-700">
                      + Profit Margin ({data.profitMargin || 20}%)
                    </span>
                    <span className="font-bold text-primary-charcoal">
                      {formatCurrency(estimatedWithContingency * ((data.profitMargin || 20) / 100))}
                    </span>
                  </div>
                  <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '20%' }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="h-full bg-accent-green"
                    />
                  </div>
                </div>
                
                {/* Total */}
                <div className="pt-4 mt-4 border-t-2 border-neutral-200">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm text-neutral-600">Total Project Value</p>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Including all costs and margins
                      </p>
                    </div>
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                      className="text-right"
                    >
                      <p className="text-3xl font-bold text-primary-charcoal">
                        {formatCurrency(estimatedWithProfit)}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}