import { ArrowLeft, Save, Send, Download, Eye, Settings } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { motion } from 'framer-motion'
import { formatCurrency } from '@/utils/formatters'

interface EstimateHeaderProps {
  estimateNumber: string
  projectName: string
  clientName: string
  total: number
  isSaving: boolean
  onBack: () => void
  onSave: () => void
  onSend: () => void
  onExport: () => void
  onPreview: () => void
  onSettings: () => void
}

export function EstimateHeader({
  estimateNumber,
  projectName,
  clientName,
  total,
  isSaving,
  onBack,
  onSave,
  onSend,
  onExport,
  onPreview,
  onSettings,
}: EstimateHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-b border-slate-200 sticky top-0 z-30"
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              icon={ArrowLeft}
              onClick={onBack}
            >
              Back
            </Button>
            
            <div className="border-l border-slate-200 pl-4">
              <div className="flex items-baseline gap-2">
                <h1 className="text-xl font-bold text-slate-900">{estimateNumber}</h1>
                {isSaving && (
                  <span className="text-sm text-slate-500 animate-pulse">Saving...</span>
                )}
              </div>
              <p className="text-sm text-slate-600">
                {projectName} • {clientName}
              </p>
            </div>
          </div>
          
          {/* Center - Total */}
          <div className="hidden lg:block">
            <p className="text-sm text-slate-500 text-center">Estimate Total</p>
            <motion.p
              key={total}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-2xl font-bold text-primary-blue text-center"
            >
              {formatCurrency(total)}
            </motion.p>
          </div>
          
          {/* Right Side - Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              icon={Settings}
              onClick={onSettings}
              className="hidden sm:inline-flex"
            />
            <Button
              variant="ghost"
              size="sm"
              icon={Eye}
              onClick={onPreview}
              className="hidden sm:inline-flex"
            >
              Preview
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={Download}
              onClick={onExport}
              className="hidden sm:inline-flex"
            >
              Export
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={Save}
              onClick={onSave}
              loading={isSaving}
            >
              Save
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={Send}
              onClick={onSend}
              className="shadow-glow"
            >
              Send to Client
            </Button>
          </div>
        </div>
        
        {/* Mobile Total */}
        <div className="lg:hidden mt-3 pt-3 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Estimate Total</span>
            <span className="text-lg font-bold text-primary-blue">
              {formatCurrency(total)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}