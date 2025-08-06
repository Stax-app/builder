import { useState } from 'react'
import { Search, Filter, X, Calendar, DollarSign } from 'lucide-react'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { type EstimateFilters as Filters, type Estimate } from '@/types'

interface EstimateFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Partial<Filters>) => void
  onResetFilters: () => void
  viewMode: 'grid' | 'list'
  onViewModeChange: (mode: 'grid' | 'list') => void
  totalCount: number
  filteredCount: number
}

export function EstimateFilters({ 
  filters, 
  onFiltersChange, 
  onResetFilters,
  viewMode,
  onViewModeChange,
  totalCount,
  filteredCount
}: EstimateFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  
  const activeFilterCount = [
    filters.statuses.length > 0,
    filters.clientIds.length > 0,
    filters.projectIds.length > 0,
    filters.minAmount !== undefined || filters.maxAmount !== undefined,
    filters.startDate !== undefined || filters.endDate !== undefined,
  ].filter(Boolean).length

  const statusOptions = [
    { value: 'draft', label: 'Draft' },
    { value: 'sent', label: 'Sent' },
    { value: 'viewed', label: 'Viewed' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'declined', label: 'Declined' },
    { value: 'expired', label: 'Expired' },
  ]

  return (
    <div className="space-y-4">
      {/* Search Bar and Actions */}
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder="Search estimates by number, client, or project..."
            value={filters.search}
            onChange={(e) => onFiltersChange({ search: e.target.value })}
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
              'px-3 py-1.5 rounded text-sm font-medium transition-colors',
              viewMode === 'grid'
                ? 'bg-white text-primary-charcoal shadow-sm'
                : 'text-neutral-600 hover:text-primary-charcoal'
            )}
          >
            Grid
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={cn(
              'px-3 py-1.5 rounded text-sm font-medium transition-colors',
              viewMode === 'list'
                ? 'bg-white text-primary-charcoal shadow-sm'
                : 'text-neutral-600 hover:text-primary-charcoal'
            )}
          >
            List
          </button>
        </div>
      </div>
      
      {/* Status Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onFiltersChange({ statuses: [] })}
          className={cn(
            'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
            filters.statuses.length === 0
              ? 'bg-primary-navy text-white shadow-sm'
              : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
          )}
        >
          All Status
        </button>
        {statusOptions.map((status) => (
          <button
            key={status.value}
            onClick={() => {
              const isSelected = filters.statuses.includes(status.value as Estimate['status'])
              onFiltersChange({
                statuses: isSelected
                  ? filters.statuses.filter(s => s !== status.value)
                  : [...filters.statuses, status.value as Estimate['status']]
              })
            }}
            className={cn(
              'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
              filters.statuses.includes(status.value as Estimate['status'])
                ? 'bg-primary-navy text-white shadow-sm'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            )}
          >
            {status.label}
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
                {/* Date Range */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Calendar size={16} className="inline mr-1" />
                    Date Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={filters.startDate || ''}
                      onChange={(e) => onFiltersChange({ 
                        startDate: e.target.value || undefined 
                      })}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy text-sm"
                    />
                    <input
                      type="date"
                      value={filters.endDate || ''}
                      onChange={(e) => onFiltersChange({ 
                        endDate: e.target.value || undefined 
                      })}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy text-sm"
                    />
                  </div>
                </div>
                
                {/* Amount Range */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <DollarSign size={16} className="inline mr-1" />
                    Amount Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minAmount || ''}
                      onChange={(e) => onFiltersChange({ 
                        minAmount: e.target.value ? Number(e.target.value) : undefined 
                      })}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxAmount || ''}
                      onChange={(e) => onFiltersChange({ 
                        maxAmount: e.target.value ? Number(e.target.value) : undefined 
                      })}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy text-sm"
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
                    onChange={(e) => onFiltersChange({ sortBy: e.target.value as any })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-navy/20 focus:border-primary-navy"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="amount-high">Amount: High to Low</option>
                    <option value="amount-low">Amount: Low to High</option>
                    <option value="client">Client Name</option>
                    <option value="status">Status</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <p className="text-sm text-neutral-600">
                  Showing <span className="font-medium">{filteredCount}</span> of{' '}
                  <span className="font-medium">{totalCount}</span> estimates
                </p>
                
                <Button
                  variant="ghost"
                  size="sm"
                  icon={X}
                  onClick={onResetFilters}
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