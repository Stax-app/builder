import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Package, Clock } from 'lucide-react'
import { Modal, ModalFooter } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { type Material } from '@/types'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface MaterialDetailModalProps {
  material: Material | null
  isOpen: boolean
  onClose: () => void
  onAddToEstimate?: (material: Material) => void
}

export function MaterialDetailModal({ 
  material, 
  isOpen, 
  onClose, 
  onAddToEstimate 
}: MaterialDetailModalProps) {
  if (!material) return null

  const priceData = material.price.history.map(point => ({
    date: formatDate(point.date),
    price: point.price,
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-neutral-200">
          <p className="text-sm font-medium text-primary-charcoal">{label}</p>
          <p className="text-sm text-primary-navy font-semibold">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      )
    }
    return null
  }

  const stockStatusConfig = {
    'in-stock': { label: 'In Stock', color: 'text-green-700 bg-green-50' },
    'low-stock': { label: 'Low Stock', color: 'text-amber-700 bg-amber-50' },
    'out-of-stock': { label: 'Out of Stock', color: 'text-red-700 bg-red-50' },
    'special-order': { label: 'Special Order', color: 'text-purple-700 bg-purple-50' },
  }

  const stockStatus = stockStatusConfig[material.stock.status]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={material.name}
      size="lg"
    >
      <div className="space-y-6">
        {/* Header Info */}
        <div className="flex items-start gap-4">
          <div className="text-accent-green">
            <Package size={32} />
          </div>
          
          <div className="flex-1">
            <p className="text-sm text-neutral-400 mb-1">SKU: {material.sku}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary-charcoal">
                {formatCurrency(material.price.current)}
              </span>
              <span className="text-lg text-neutral-400">/ {material.unit}</span>
            </div>
            
            {material.description && (
              <p className="text-sm text-neutral-600 mt-2">{material.description}</p>
            )}
          </div>
        </div>
        
        {/* Key Details */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-neutral-50 rounded-lg">
          <div>
            <p className="text-sm text-neutral-400 mb-1">Category</p>
            <p className="font-medium text-primary-charcoal">{material.category.name}</p>
          </div>
          <div>
            <p className="text-sm text-neutral-400 mb-1">Supplier</p>
            <p className="font-medium text-primary-charcoal">{material.supplier}</p>
          </div>
          <div>
            <p className="text-sm text-neutral-400 mb-1">Stock Status</p>
            <span className={cn(
              'inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium',
              stockStatus.color
            )}>
              {stockStatus.label}
            </span>
          </div>
          <div>
            <p className="text-sm text-neutral-400 mb-1">Available Quantity</p>
            <p className="font-medium text-primary-charcoal">{material.stock.available} {material.unit}s</p>
          </div>
          {material.leadTime && material.leadTime > 0 && (
            <div>
              <p className="text-sm text-neutral-400 mb-1">Lead Time</p>
              <p className="font-medium text-primary-charcoal flex items-center gap-1">
                <Clock size={16} />
                {material.leadTime} days
              </p>
            </div>
          )}
        </div>
        
        {/* Price History Chart */}
        {priceData.length > 1 && (
          <div>
            <h3 className="text-lg font-semibold text-primary-charcoal mb-3">Price History</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E9ECEF" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12, fill: '#6C757D' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: '#6C757D' }}
                    tickLine={false}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#1D3557"
                    strokeWidth={2}
                    dot={{ fill: '#1D3557', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        
        {/* Alternative Materials */}
        {material.alternativeIds && material.alternativeIds.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-primary-charcoal mb-2">Alternative Materials</h3>
            <p className="text-sm text-neutral-600">
              Consider these similar materials that might work for your project
            </p>
          </div>
        )}
        
        {/* Tags */}
        {material.tags.length > 0 && (
          <div>
            <p className="text-sm text-neutral-400 mb-2">Tags</p>
            <div className="flex flex-wrap gap-2">
              {material.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <ModalFooter>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        {onAddToEstimate && (
          <Button
            variant="primary"
            onClick={() => onAddToEstimate(material)}
            disabled={material.stock.status === 'out-of-stock'}
          >
            Add to Estimate
          </Button>
        )}
      </ModalFooter>
    </Modal>
  )
}