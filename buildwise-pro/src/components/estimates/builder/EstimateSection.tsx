import { useState } from 'react'
import { motion, Reorder, useDragControls } from 'framer-motion'
import { 
  GripVertical, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  Edit2,
  Check,
  X
} from 'lucide-react'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { EstimateLineItem } from './EstimateLineItem'
import { type EstimateSection as Section, type EstimateLineItem as LineItem } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface EstimateSectionProps {
  section: Section
  isExpanded: boolean
  onToggleExpand: () => void
  onUpdateSection: (updates: Partial<Section>) => void
  onDeleteSection: () => void
  onAddLineItem: () => void
  onUpdateLineItem: (itemId: string, updates: Partial<LineItem>) => void
  onDeleteLineItem: (itemId: string) => void
  onReorderItems: (newItems: LineItem[]) => void
  onDropMaterial: (materialId: string) => void
}

export function EstimateSection({
  section,
  isExpanded,
  onToggleExpand,
  onUpdateSection,
  onDeleteSection,
  onAddLineItem,
  onUpdateLineItem,
  onDeleteLineItem,
  onReorderItems,
  onDropMaterial,
}: EstimateSectionProps) {
  const [isEditingName, setIsEditingName] = useState(false)
  const [editedName, setEditedName] = useState(section.name)
  const dragControls = useDragControls()
  
  const handleSaveName = () => {
    if (editedName.trim()) {
      onUpdateSection({ name: editedName.trim() })
      setIsEditingName(false)
    }
  }
  
  const handleCancelEdit = () => {
    setEditedName(section.name)
    setIsEditingName(false)
  }
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    const materialId = e.dataTransfer.getData('materialId')
    if (materialId) {
      onDropMaterial(materialId)
    }
  }
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className="relative"
    >
      <Card className={cn(
        'overflow-hidden transition-all',
        isExpanded && 'ring-2 ring-primary-blue/20'
      )}>
        {/* Section Header */}
        <div 
          className="p-4 cursor-move"
          onPointerDown={(e) => dragControls.start(e)}
        >
          <div className="flex items-center gap-3">
            <GripVertical size={20} className="text-slate-400" />
            
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: section.color }}
            />
            
            <div className="flex-1">
              {isEditingName ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveName()
                      if (e.key === 'Escape') handleCancelEdit()
                    }}
                    className="h-8 text-base font-semibold"
                    autoFocus
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Check}
                    onClick={handleSaveName}
                    className="text-green-600"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={X}
                    onClick={handleCancelEdit}
                    className="text-red-600"
                  />
                </div>
              ) : (
                <div 
                  className="flex items-center gap-2 group cursor-pointer"
                  onClick={() => setIsEditingName(true)}
                >
                  <h3 className="font-semibold text-slate-900">{section.name}</h3>
                  <Edit2 size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              )}
              
              <div className="flex items-center gap-4 text-sm text-slate-600 mt-1">
                <span>{section.items.length} items</span>
                <span className="font-medium text-slate-900">
                  {formatCurrency(section.subtotal)}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                icon={isExpanded ? ChevronUp : ChevronDown}
                onClick={onToggleExpand}
              />
              <Button
                variant="ghost"
                size="sm"
                icon={Trash2}
                onClick={onDeleteSection}
                className="text-red-600 hover:text-red-700"
              />
            </div>
          </div>
        </div>
        
        {/* Section Content */}
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-200"
          >
            <div 
              className="p-4 space-y-2"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              {section.items.length === 0 ? (
                <div className="py-8 text-center border-2 border-dashed border-slate-300 rounded-lg">
                  <p className="text-slate-500 mb-3">
                    No items in this section yet
                  </p>
                  <p className="text-sm text-slate-400 mb-4">
                    Drag materials here or click to add an item
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Plus}
                    onClick={onAddLineItem}
                  >
                    Add Item
                  </Button>
                </div>
              ) : (
                <>
                  <Reorder.Group
                    axis="y"
                    values={section.items}
                    onReorder={onReorderItems}
                    className="space-y-2"
                  >
                    {section.items.map((item) => (
                      <Reorder.Item key={item.id} value={item}>
                        <EstimateLineItem
                          item={item}
                          onUpdate={(updates) => onUpdateLineItem(item.id, updates)}
                          onDelete={() => onDeleteLineItem(item.id)}
                        />
                      </Reorder.Item>
                    ))}
                  </Reorder.Group>
                  
                  <div className="pt-3 border-t">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Plus}
                      onClick={onAddLineItem}
                      className="w-full"
                    >
                      Add Line Item
                    </Button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </Card>
    </motion.div>
  )
}