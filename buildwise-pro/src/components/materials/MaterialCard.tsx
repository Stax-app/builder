import { motion } from 'framer-motion'
import { 
  Package, 
  TrendingUp, 
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
  Eye
} from 'lucide-react'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { type Material } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface MaterialCardProps {
  material: Material
  onView?: () => void
  onAdd?: () => void
  isDraggable?: boolean
}

const stockStatusConfig = {
  'in-stock': { 
    label: 'In Stock', 
    icon: CheckCircle, 
    color: 'text-green-700 bg-green-50' 
  },
  'low-stock': { 
    label: 'Low Stock', 
    icon: AlertCircle, 
    color: 'text-amber-700 bg-amber-50' 
  },
  'out-of-stock': { 
    label: 'Out of Stock', 
    icon: AlertCircle, 
    color: 'text-red-700 bg-red-50' 
  },
  'special-order': { 
    label: 'Special Order', 
    icon: Clock, 
    color: 'text-purple-700 bg-purple-50' 
  },
}

export function MaterialCard({ material, onView, onAdd, isDraggable = false }: MaterialCardProps) {
  const stockStatus = stockStatusConfig[material.stock.status]
  const StatusIcon = stockStatus.icon
  
  const priceChange = material.price.previous
    ? ((material.price.current - material.price.previous) / material.price.previous) * 100
    : 0
    
  const priceDirection = priceChange > 0 ? 'up' : priceChange < 0 ? 'down' : 'neutral'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      draggable={isDraggable}
      className={cn(isDraggable && "cursor-move")}
    >
      <Card hoverable className="h-full group">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-primary-charcoal line-clamp-1">
                {material.name}
              </h3>
              <p className="text-sm text-neutral-400 mt-0.5">
                SKU: {material.sku}
              </p>
            </div>
            
            <div className="text-neutral-300">
              <Package size={20} />
            </div>
          </div>
          
          {/* Divider */}
          <div className="border-b border-neutral-100 -mx-4 mb-3" />
          
          {/* Body - Two Column Layout */}
          <div className="grid grid-cols-2 gap-4 mb-3">
            {/* Left Column - Financials */}
            <div>
              <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary-charcoal">
                {formatCurrency(material.price.current)}
              </span>
              <span className="text-sm text-neutral-400">
                / {material.unit}
              </span>
            </div>
            
            {priceChange !== 0 && (
              <div className="flex items-center gap-2 mt-1.5">
                <div className={cn(
                  'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border',
                  priceDirection === 'up' 
                    ? 'bg-red-50 text-red-700 border-red-100' 
                    : 'bg-green-50 text-green-700 border-green-100'
                )}>
                  {priceDirection === 'up' ? (
                    <TrendingUp size={12} />
                  ) : (
                    <TrendingDown size={12} />
                  )}
                  {priceDirection === 'up' ? '+' : ''}{priceChange.toFixed(1)}%
                </div>
              </div>
            )}
            </div>
            
            {/* Right Column - Availability */}
            <div className="flex flex-col items-end gap-1">
              <div className={cn(
                'inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium',
                stockStatus.color
              )}>
                <StatusIcon size={14} />
                {stockStatus.label}
              </div>
              
              {material.stock.available > 0 && (
                <span className="text-sm text-neutral-600">
                  {material.stock.available} available
                </span>
              )}
            </div>
          </div>
          
          {/* Footer Section with Supplier & Category */}
          <div className="border-t border-neutral-100 bg-neutral-50 -mx-4 px-4 py-2.5 -mb-4">
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <p className="text-neutral-400">Supplier</p>
                <p className="text-neutral-700 font-medium truncate">{material.supplier}</p>
              </div>
              <div className="text-center">
                <p className="text-neutral-400">Category</p>
                <p className="text-neutral-700 font-medium truncate">{material.category.name}</p>
              </div>
              {material.leadTime && material.leadTime > 0 ? (
                <div className="text-right">
                  <p className="text-neutral-400">Lead Time</p>
                  <p className="text-neutral-700 font-medium">{material.leadTime} days</p>
                </div>
              ) : (
                <div />
              )}
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity mt-3">
            <Button
              variant="secondary"
              size="sm"
              icon={Eye}
              onClick={onView}
              className="flex-1"
            >
              View
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={onAdd}
              className="flex-1"
              disabled={material.stock.status === 'out-of-stock'}
            >
              Add
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}