import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Building2, 
  Cpu, 
  Package, 
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Zap,
  Clock,
  Shield
} from 'lucide-react'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { cn } from '@/lib/utils'
import { useCostCodeStore } from '@/stores/costCodeStore'
import { useToast } from '@/stores/uiStore'
import type { ConstructionMethod } from '@/types'

interface CostCodeWizardProps {
  isOpen: boolean
  onClose: () => void
}

const constructionMethods = [
  {
    id: 'traditional',
    name: 'Traditional Construction',
    description: '2x4 framing, standard materials',
    icon: Building2,
    color: 'bg-blue-500',
  },
  {
    id: '3d-printing',
    name: '3D Printing',
    description: 'Automated concrete printing',
    icon: Cpu,
    color: 'bg-purple-500',
  },
  {
    id: 'sips',
    name: 'SIPs Construction',
    description: 'Structural insulated panels',
    icon: Package,
    color: 'bg-green-500',
  },
]

export function CostCodeWizard({ isOpen, onClose }: CostCodeWizardProps) {
  const [step, setStep] = useState(1)
  const [selectedMethod, setSelectedMethod] = useState<ConstructionMethod | null>(null)
  const [isApplying, setIsApplying] = useState(false)
  
  const { templates, applyTemplate, createCustomTemplate } = useCostCodeStore()
  const toast = useToast()
  
  const handleApply = async () => {
    if (!selectedMethod) return
    
    setIsApplying(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Find and apply the template
    const template = templates.find(t => t.constructionType === selectedMethod)
    if (template) {
      applyTemplate(template.id)
      toast.success('Cost codes set up successfully! 🎉')
      onClose()
    }
    
    setIsApplying(false)
  }
  
  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }
  
  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Quick Cost Code Setup"
      size="lg"
    >
      <div className="p-6">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-600">Step {step} of 3</span>
            <span className="text-sm text-slate-600">
              {step === 1 && 'Select Construction Method'}
              {step === 2 && 'AI Configuration'}
              {step === 3 && 'Review & Apply'}
            </span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary-blue"
              initial={{ width: '0%' }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
        
        {/* Step 1: Select Construction Method */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="text-center mb-6">
              <Sparkles className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900">
                What type of construction do you primarily work with?
              </h3>
              <p className="text-sm text-slate-600 mt-2">
                We'll customize your cost codes based on your construction method
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              {constructionMethods.map((method) => {
                const Icon = method.icon
                const isSelected = selectedMethod === method.id
                
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id as ConstructionMethod)}
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-lg border-2 transition-all text-left',
                      isSelected
                        ? 'border-primary-blue bg-primary-blue/5'
                        : 'border-slate-200 hover:border-slate-300'
                    )}
                  >
                    <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center text-white', method.color)}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900">{method.name}</h4>
                      <p className="text-sm text-slate-600">{method.description}</p>
                    </div>
                    {isSelected && (
                      <CheckCircle className="text-primary-blue" size={24} />
                    )}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
        
        {/* Step 2: AI Configuration */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <Zap className="w-12 h-12 text-primary-orange mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900">
                AI is configuring your cost codes
              </h3>
              <p className="text-sm text-slate-600 mt-2">
                Based on {selectedMethod === 'traditional' ? 'Traditional Construction' : 
                         selectedMethod === '3d-printing' ? '3D Printing' : 'SIPs Construction'}
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="text-green-600" size={20} />
                <div className="flex-1">
                  <p className="font-medium text-slate-900">CSI MasterFormat Structure</p>
                  <p className="text-sm text-slate-600">Industry-standard divisions applied</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="text-green-600" size={20} />
                <div className="flex-1">
                  <p className="font-medium text-slate-900">Buildertrend Mapping</p>
                  <p className="text-sm text-slate-600">Automatic field mapping configured</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="text-green-600" size={20} />
                <div className="flex-1">
                  <p className="font-medium text-slate-900">Default Markups</p>
                  <p className="text-sm text-slate-600">Smart markups based on your region</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
              <Clock size={16} />
              <span>This typically saves 4-6 hours of manual setup</span>
            </div>
          </motion.div>
        )}
        
        {/* Step 3: Review & Apply */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900">
                Ready to apply your cost codes!
              </h3>
              <p className="text-sm text-slate-600 mt-2">
                You can always customize these later
              </p>
            </div>
            
            <div className="bg-slate-50 rounded-lg p-6">
              <h4 className="font-medium text-slate-900 mb-4">What you're getting:</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 mt-0.5" size={16} />
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {selectedMethod === 'traditional' ? '47 pre-configured cost codes' :
                       selectedMethod === '3d-printing' ? '23 specialized 3D printing codes' :
                       '31 SIPs-specific cost codes'}
                    </p>
                    <p className="text-xs text-slate-600">Organized in hierarchical structure</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 mt-0.5" size={16} />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Buildertrend integration ready</p>
                    <p className="text-xs text-slate-600">All codes mapped to Buildertrend fields</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 mt-0.5" size={16} />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Smart defaults applied</p>
                    <p className="text-xs text-slate-600">Markups, units, and categories configured</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Pro tip:</strong> After applying, you can drag and drop to reorganize codes
                or add custom codes specific to your business.
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Footer */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
          <Button
            variant="secondary"
            icon={ArrowLeft}
            onClick={step === 1 ? onClose : handleBack}
            disabled={isApplying}
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </Button>
          
          {step < 3 ? (
            <Button
              variant="primary"
              icon={ArrowRight}
              iconPosition="right"
              onClick={handleNext}
              disabled={step === 1 && !selectedMethod}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="primary"
              icon={CheckCircle}
              onClick={handleApply}
              loading={isApplying}
            >
              {isApplying ? 'Applying...' : 'Apply Cost Codes'}
            </Button>
          )}
        </div>
      </div>
    </Modal>
  )
}