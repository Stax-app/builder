import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { WizardStep } from './WizardStep'
import { cn } from '@/lib/utils'

interface WizardContainerProps {
  currentStep: number
  totalSteps: number
  steps: {
    title: string
    description?: string
    icon?: string
  }[]
  onNext: () => void
  onPrevious: () => void
  onCancel: () => void
  isNextDisabled?: boolean
  isSubmitting?: boolean
  children: React.ReactNode
}

export function WizardContainer({
  currentStep,
  totalSteps,
  steps,
  onNext,
  onPrevious,
  onCancel,
  isNextDisabled = false,
  isSubmitting = false,
  children,
}: WizardContainerProps) {
  const isLastStep = currentStep === totalSteps - 1
  
  return (
    <div className="h-screen bg-neutral-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary-charcoal">Create New Project</h1>
            <p className="text-sm text-neutral-600 mt-0.5">Fill in the details to create a new construction project</p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            icon={X}
            onClick={onCancel}
            className="text-neutral-400 hover:text-neutral-600"
          >
            Cancel
          </Button>
        </div>
      </div>
      
      {/* Main content area - fills remaining height */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-12 gap-6 h-full">
            {/* Sidebar - Steps */}
            <div className="col-span-4 h-full">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-xl p-6 shadow-md border border-neutral-100 h-full flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-primary-charcoal">
                    Project Setup
                  </h2>
                  <div className="w-10 h-10 bg-primary-navy rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-sm">
                    {currentStep + 1}
                  </div>
                </div>
                
                <div className="space-y-0 flex-1">
                  {steps.map((step, index) => (
                    <WizardStep
                      key={index}
                      stepNumber={index + 1}
                      title={step.title}
                      description={step.description}
                      icon={step.icon}
                      isActive={currentStep === index}
                      isCompleted={currentStep > index}
                      isLast={index === steps.length - 1}
                    />
                  ))}
                </div>
                
                {/* Progress Bar */}
                <div className="mt-auto pt-6">
                  <div className="p-4 bg-neutral-50 rounded-lg">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-neutral-600">Overall Progress</span>
                      <motion.span 
                        key={currentStep}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="font-bold text-primary-navy"
                      >
                        {Math.round(((currentStep + 1) / totalSteps) * 100)}%
                      </motion.span>
                    </div>
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-accent-green"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                        transition={{ duration: 0.5, type: "spring" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Main Content */}
            <div className="col-span-8 h-full relative">
              {/* Content area with fixed height - accounting for header (80px), padding (48px), and footer (96px) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-xl shadow-md border border-neutral-100 overflow-hidden"
                style={{ height: 'calc(100vh - 280px)' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-neutral-100"
                  >
                    <div className="p-10">
                      {children}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
              
              {/* Footer Actions - Absolutely positioned at bottom */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute bottom-0 left-0 right-0 bg-white rounded-xl shadow-lg border border-neutral-100 px-8 py-6"
                style={{ height: '80px' }}
              >
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    icon={ArrowLeft}
                    onClick={onPrevious}
                    disabled={currentStep === 0}
                  >
                    Previous
                  </Button>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-neutral-400">
                      Step {currentStep + 1} of {totalSteps}
                    </span>
                  </div>
                  
                  <Button
                    variant="primary"
                    icon={isLastStep ? undefined : ArrowRight}
                    iconPosition="right"
                    onClick={onNext}
                    disabled={isNextDisabled}
                    loading={isSubmitting}
                  >
                    {isLastStep ? 'Create Project' : 'Next'}
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}