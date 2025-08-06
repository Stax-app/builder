import { useState } from 'react'
import { Calculator, FileText } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { Input } from '@/components/common/Input'
import { motion } from 'framer-motion'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface EstimateSummaryProps {
  subtotal: number
  overhead: number
  profit: number
  tax: number
  discount?: {
    type: 'percentage' | 'fixed'
    percentage?: number
    amount: number
  }
  total: number
  notes?: string
  onUpdateOverhead: (value: number) => void
  onUpdateProfit: (value: number) => void
  onUpdateTax: (value: number) => void
  onUpdateDiscount: (discount: any) => void
  onUpdateNotes: (notes: string) => void
}

export function EstimateSummary({
  subtotal,
  overhead,
  profit,
  tax,
  discount,
  total,
  notes,
  onUpdateOverhead,
  onUpdateProfit,
  onUpdateTax,
  onUpdateDiscount,
  onUpdateNotes,
}: EstimateSummaryProps) {
  const [showDiscount, setShowDiscount] = useState(!!discount)
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>(
    discount?.type || 'percentage'
  )
  const [discountValue, setDiscountValue] = useState(
    discount?.type === 'percentage' ? discount.percentage || 0 : discount?.amount || 0
  )
  
  const handleDiscountChange = (value: number) => {
    setDiscountValue(value)
    
    if (value === 0) {
      onUpdateDiscount(undefined)
    } else if (discountType === 'percentage') {
      onUpdateDiscount({
        type: 'percentage',
        percentage: value,
        amount: subtotal * (value / 100),
      })
    } else {
      onUpdateDiscount({
        type: 'fixed',
        amount: value,
      })
    }
  }
  
  const overheadAmount = subtotal * (overhead / 100)
  const profitAmount = (subtotal + overheadAmount) * (profit / 100)
  const taxableAmount = subtotal + overheadAmount + profitAmount - (discount?.amount || 0)
  const taxAmount = taxableAmount * (tax / 100)
  
  return (
    <Card className="sticky top-20">
      <div className="p-6 space-y-4">
        <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <Calculator size={20} />
          Estimate Summary
        </h3>
        
        {/* Subtotal */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Subtotal</span>
            <span className="font-semibold text-slate-900">
              {formatCurrency(subtotal)}
            </span>
          </div>
          <div className="h-px bg-slate-200" />
        </div>
        
        {/* Overhead */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Overhead
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={overhead}
              onChange={(e) => onUpdateOverhead(parseFloat(e.target.value) || 0)}
              min="0"
              max="100"
              step="0.1"
              className="w-24"
            />
            <span className="text-sm text-slate-600">
              = {formatCurrency(overheadAmount)}
            </span>
          </div>
        </div>
        
        {/* Profit Margin */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Profit Margin
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={profit}
              onChange={(e) => onUpdateProfit(parseFloat(e.target.value) || 0)}
              min="0"
              max="100"
              step="0.1"
              className="w-24"
            />
            <span className="text-sm text-slate-600">
              = {formatCurrency(profitAmount)}
            </span>
          </div>
        </div>
        
        {/* Discount */}
        {!showDiscount ? (
          <button
            onClick={() => setShowDiscount(true)}
            className="text-sm text-primary-blue hover:underline"
          >
            + Add Discount
          </button>
        ) : (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Discount
            </label>
            <div className="flex items-center gap-2">
              <select
                value={discountType}
                onChange={(e) => {
                  setDiscountType(e.target.value as 'percentage' | 'fixed')
                  handleDiscountChange(0)
                }}
                className="px-2 py-1.5 border border-slate-300 rounded-md text-sm"
              >
                <option value="percentage">%</option>
                <option value="fixed">$</option>
              </select>
              
              <Input
                type="number"
                value={discountValue}
                onChange={(e) => handleDiscountChange(parseFloat(e.target.value) || 0)}
                min="0"
                max={discountType === 'percentage' ? 100 : undefined}
                step="0.01"
                className="w-24"
              />
              
              <span className="text-sm text-green-600">
                - {formatCurrency(discount?.amount || 0)}
              </span>
            </div>
          </div>
        )}
        
        {/* Tax */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Tax
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={tax}
              onChange={(e) => onUpdateTax(parseFloat(e.target.value) || 0)}
              min="0"
              max="100"
              step="0.1"
              className="w-24"
            />
            <span className="text-sm text-slate-600">
              = {formatCurrency(taxAmount)}
            </span>
          </div>
        </div>
        
        {/* Total */}
        <div className="pt-4 border-t-2 border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-slate-900">Total</span>
            <motion.span
              key={total}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-2xl font-bold text-primary-blue"
            >
              {formatCurrency(total)}
            </motion.span>
          </div>
        </div>
        
        {/* Notes */}
        <div className="pt-4">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            <FileText size={16} className="inline mr-1" />
            Notes
          </label>
          <textarea
            value={notes || ''}
            onChange={(e) => onUpdateNotes(e.target.value)}
            placeholder="Add any additional notes or terms..."
            rows={4}
            className={cn(
              'w-full px-3 py-2 border border-slate-300 rounded-md',
              'focus:outline-none focus:ring-2 focus:ring-primary-blue/20 focus:border-primary-blue',
              'resize-none text-sm'
            )}
          />
        </div>
      </div>
    </Card>
  )
}