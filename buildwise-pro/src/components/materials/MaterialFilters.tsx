import { useState } from 'react'
import { Search, Filter, X, DollarSign, Package, Grid3X3 } from 'lucide-react'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useMaterialStore } from '@/stores/materialStore'

interface MaterialFiltersProps {
  viewMode: 'grid' | 'list'
  onViewModeChange: (mode: 'grid' | 'list') => void
}

export function MaterialFilters({ viewMode, onViewModeChange }: MaterialFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  const { filters, setFilters, resetFilters, getCategories } = useMaterialStore()
  const categories = getCategories()
  
  const activeFilterCount = [
    filters.categories.length > 0,
    filters.availability !== 'all',
    filters.priceRange.min > 0 || filters.priceRange.max < 10000,
  ].filter(Boolean).length

  return (
    <div className="space-y-4">
      {/* Search Bar and Actions */}
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder="Search materials, SKU, supplier..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
          />
        </div>
        
        <Button
          variant="secondary"
          icon={Filter}
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="relative"
        >
          Filters
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-navy text-white text-xs rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
        
        {/* View Mode Toggle */}
        <div className="hidden md:flex items-center bg-neutral-100 rounded-md p-1">
          <button
            onClick={() => onViewModeChange('grid')}
            className={cn(
              'p-2 rounded transition-colors',
              viewMode === 'grid'
                ? 'bg-white text-primary-charcoal shadow-sm'
                : 'text-neutral-400 hover:text-primary-charcoal'
            )}
          >
            <Grid3X3 size={18} />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={cn(
              'p-2 rounded transition-colors',
              viewMode === 'list'
                ? 'bg-white text-primary-charcoal shadow-sm'
                : 'text-neutral-400 hover:text-primary-charcoal'
            )}
          >
            <Package size={18} />
          </button>
        </div>
      </div>
      
      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilters({ categories: [] })}
          className={cn(
            'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
            filters.categories.length === 0
              ? 'bg-primary-navy text-white shadow-sm'
              : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:shadow-sm'
          )}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => {
              const isSelected = filters.categories.includes(category.id)
              setFilters({
                categories: isSelected
                  ? filters.categories.filter(c => c !== category.id)
                  : [...filters.categories, category.id]
              })
            }}
            className={cn(
              'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
              filters.categories.includes(category.id)
                ? 'bg-primary-navy text-white shadow-sm'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:shadow-sm'
            )}
          >
            {category.name}
          </button>
        ))}
      </div>
      
      {/* Advanced Filters */}
      <AnimatePresence>
        {showAdvanced && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="bg-neutral-50 rounded-lg p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Availability Filter */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Availability
                  </label>
                  <select
                    value={filters.availability}
                    onChange={(e) => setFilters({ availability: e.target.value as any })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy"
                  >
                    <option value="all">All Items</option>
                    <option value="in-stock">In Stock</option>
                    <option value="low-stock">Low Stock</option>
                    <option value="out-of-stock">Out of Stock</option>
                    <option value="special-order">Special Order</option>
                  </select>
                </div>
                
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <DollarSign size={16} className="inline mr-1" />
                    Price Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.priceRange.min || ''}
                      onChange={(e) => setFilters({ 
                        priceRange: { 
                          ...filters.priceRange, 
                          min: Number(e.target.value) || 0 
                        } 
                      })}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.priceRange.max === 10000 ? '' : filters.priceRange.max}
                      onChange={(e) => setFilters({ 
                        priceRange: { 
                          ...filters.priceRange, 
                          max: Number(e.target.value) || 10000 
                        } 
                      })}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy"
                    />
                  </div>
                </div>
                
                {/* Sort By */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters({ sortBy: e.target.value as any })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy"
                  >
                    <option value="name">Name</option>
                    <option value="price">Price: Low to High</option>
                    <option value="popularity">Most Popular</option>
                    <option value="recent">Recently Added</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <p className="text-sm text-neutral-600">
                  Showing <span className="font-medium">{useMaterialStore.getState().getFilteredMaterials().length}</span> materials
                </p>
                
                <Button
                  variant="ghost"
                  size="sm"
                  icon={X}
                  onClick={resetFilters}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}