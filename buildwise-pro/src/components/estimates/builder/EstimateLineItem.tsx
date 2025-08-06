import { useState } from 'react'
import { motion } from 'framer-motion'
import { GripVertical, Trash2, Package } from 'lucide-react'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { type EstimateLineItem as LineItem } from '@/types'
import { formatCurrency } from '@/utils/formatters'

interface EstimateLineItemProps {
  item: LineItem
  onUpdate: (updates: Partial<LineItem>) => void
  onDelete: () => void
}

export function EstimateLineItem({ item, onUpdate, onDelete }: EstimateLineItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedItem, setEditedItem] = useState(item)
  
  const handleSave = () => {
    const total = editedItem.quantity * editedItem.unitPrice * (1 + (editedItem.markup || 0) / 100)
    onUpdate({
      ...editedItem,
      total,
    })
    setIsEditing(false)
  }
  
  const handleCancel = () => {
    setEditedItem(item)
    setIsEditing(false)
  }
  
  const handleFieldChange = (field: keyof LineItem, value: any) => {
    const updated = { ...editedItem, [field]: value }
    
    // Recalculate total when quantity, unit price, or markup changes
    if (['quantity', 'unitPrice', 'markup'].includes(field)) {
      updated.total = updated.quantity * updated.unitPrice * (1 + (updated.markup || 0) / 100)
    }
    
    setEditedItem(updated)
  }
  
  if (isEditing) {
    return (
      <motion.div
        layout
        className="bg-white border border-slate-200 rounded-lg p-4 space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="md:col-span-2">
            <Input
              label="Description"
              value={editedItem.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              placeholder="Item description"
              required
            />
          </div>
          
          <Input
            label="Quantity"
            type="number"
            value={editedItem.quantity}
            onChange={(e) => handleFieldChange('quantity', parseFloat(e.target.value) || 0)}
            min="0"
            step="0.01"
            required
          />
          
          <Input
            label="Unit"
            value={editedItem.unit}
            onChange={(e) => handleFieldChange('unit', e.target.value)}
            placeholder="e.g., sqft, piece"
            required
          />
          
          <Input
            label="Unit Price"
            type="number"
            value={editedItem.unitPrice}
            onChange={(e) => handleFieldChange('unitPrice', parseFloat(e.target.value) || 0)}
            min="0"
            step="0.01"
            required
          />
          
          <Input
            label="Markup %"
            type="number"
            value={editedItem.markup || 0}
            onChange={(e) => handleFieldChange('markup', parseFloat(e.target.value) || 0)}
            min="0"
            max="100"
          />
          
          <div className="md:col-span-2">
            <Input
              label="Notes (Optional)"
              value={editedItem.notes || ''}
              onChange={(e) => handleFieldChange('notes', e.target.value)}
              placeholder="Additional notes"
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="text-sm">
            <span className="text-slate-600">Total: </span>
            <span className="font-semibold text-slate-900">
              {formatCurrency(editedItem.total)}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      </motion.div>
    )
  }
  
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.01 }}
      className="group bg-white border border-slate-200 rounded-lg p-3 cursor-pointer"
      onClick={() => setIsEditing(true)}
    >
      <div className="flex items-center gap-3">
        <GripVertical size={16} className="text-slate-400 cursor-move" />
        
        {item.materialId && (
          <Package size={16} className="text-slate-400" />
        )}
        
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-medium text-slate-900 truncate">
              {item.description}
            </span>
            {item.notes && (
              <span className="text-xs text-slate-500 truncate">
                ({item.notes})
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-3 text-sm text-slate-600 mt-0.5">
            <span>{item.quantity} {item.unit}</span>
            <span>× {formatCurrency(item.unitPrice)}</span>
            {item.markup && item.markup > 0 && (
              <span className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                +{item.markup}%
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-900">
            {formatCurrency(item.total)}
          </span>
          
          <Button
            variant="ghost"
            size="sm"
            icon={Trash2}
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700"
          />
        </div>
      </div>
    </motion.div>
  )
}