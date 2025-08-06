import { useState } from 'react'
import { Search, Package, X } from 'lucide-react'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { type Material } from '@/types'
import { useMaterialStore } from '@/stores/materialStore'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface MaterialsSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function MaterialsSidebar({ isOpen, onClose }: MaterialsSidebarProps) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const { materials, getCategories } = useMaterialStore()
  const categories = getCategories()
  
  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.name.toLowerCase().includes(search.toLowerCase()) ||
      material.sku.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !selectedCategory || material.category.id === selectedCategory
    return matchesSearch && matchesCategory
  })
  
  const handleDragStart = (e: React.DragEvent, material: Material) => {
    e.dataTransfer.setData('materialId', material.id)
    e.dataTransfer.setData('material', JSON.stringify(material))
    e.dataTransfer.effectAllowed = 'copy'
  }
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 overflow-hidden"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-900">Materials Library</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={X}
                    onClick={onClose}
                  />
                </div>
                
                <Input
                  icon={Search}
                  placeholder="Search materials..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              
              {/* Categories */}
              <div className="p-4 border-b border-slate-200">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                      !selectedCategory
                        ? 'bg-primary-blue text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    )}
                  >
                    All
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                        selectedCategory === category.id
                          ? 'bg-primary-blue text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      )}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Materials List */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-2">
                  {filteredMaterials.length === 0 ? (
                    <div className="text-center py-8">
                      <Package size={48} className="text-slate-300 mx-auto mb-3" />
                      <p className="text-slate-500">No materials found</p>
                    </div>
                  ) : (
                    filteredMaterials.map((material) => (
                      <motion.div
                        key={material.id}
                        draggable
                        onDragStart={(e: any) => handleDragStart(e, material)}
                        whileHover={{ scale: 1.02 }}
                        whileDrag={{ scale: 1.05, opacity: 0.8 }}
                        className="bg-white border border-slate-200 rounded-lg p-3 cursor-move hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-slate-100 rounded shrink-0">
                            <Package size={16} className="text-slate-600" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-slate-900 text-sm truncate">
                              {material.name}
                            </h4>
                            <p className="text-xs text-slate-500">
                              SKU: {material.sku}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-sm font-semibold text-slate-900">
                                {formatCurrency(material.price.current)}
                              </span>
                              <span className="text-xs text-slate-500">
                                / {material.unit}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-2 text-xs text-slate-500">
                          <div className="flex items-center justify-between">
                            <span>{material.category.name}</span>
                            <span className={cn(
                              'px-2 py-0.5 rounded-full',
                              material.stock.status === 'in-stock' && 'bg-green-100 text-green-700',
                              material.stock.status === 'low-stock' && 'bg-amber-100 text-amber-700',
                              material.stock.status === 'out-of-stock' && 'bg-red-100 text-red-700',
                              material.stock.status === 'special-order' && 'bg-purple-100 text-purple-700'
                            )}>
                              {material.stock.status === 'in-stock' && 'In Stock'}
                              {material.stock.status === 'low-stock' && 'Low Stock'}
                              {material.stock.status === 'out-of-stock' && 'Out of Stock'}
                              {material.stock.status === 'special-order' && 'Special Order'}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
              
              {/* Footer Help */}
              <div className="p-4 border-t border-slate-200 bg-slate-50">
                <p className="text-sm text-slate-600">
                  <span className="font-medium">Tip:</span> Drag materials to sections to quickly add them to your estimate
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}