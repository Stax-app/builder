import { formatCurrency } from '@/utils/formatters'
import { Tooltip } from '@/components/common/Tooltip'
import { type Estimate } from '@/types'

interface FinancialTooltipProps {
  estimate: Estimate
  children: React.ReactNode
}

export function FinancialTooltip({ estimate, children }: FinancialTooltipProps) {
  // Only show tooltip if there's a breakdown to display
  if (estimate.subtotal === estimate.total) {
    return <>{children}</>
  }

  const tooltipContent = (
    <div className="space-y-1 min-w-[180px]">
      <div className="flex justify-between items-baseline gap-4">
        <span className="text-neutral-300 text-xs">Subtotal</span>
        <span className="font-semibold">{formatCurrency(estimate.subtotal)}</span>
      </div>
      
      {estimate.tax > 0 && (
        <div className="flex justify-between items-baseline gap-4">
          <span className="text-neutral-300 text-xs">Tax</span>
          <span className="font-semibold">{formatCurrency(estimate.tax)}</span>
        </div>
      )}
      
      {estimate.discount && estimate.discount.amount > 0 && (
        <div className="flex justify-between items-baseline gap-4">
          <span className="text-neutral-300 text-xs">Discount</span>
          <span className="font-semibold text-green-400">-{formatCurrency(estimate.discount.amount)}</span>
        </div>
      )}
      
      <div className="flex justify-between items-baseline gap-4 pt-1 border-t border-neutral-700">
        <span className="text-neutral-300 text-xs">Total</span>
        <span className="font-bold text-base">{formatCurrency(estimate.total)}</span>
      </div>
    </div>
  )

  return (
    <Tooltip content={tooltipContent} position="left" className="min-w-[200px]">
      {children}
    </Tooltip>
  )
}