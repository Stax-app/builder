import { useState } from 'react'
import { Search, Filter, X, Calendar, DollarSign } from 'lucide-react'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { type Project } from '@/types'
import { cn } from '@/lib/utils'

interface ProjectFilters {
  search: string
  status: Project['status'] | 'all'
  type: Project['type'] | 'all'
  dateRange: 'all' | 'week' | 'month' | 'quarter' | 'year'
  budgetRange: 'all' | 'under-100k' | '100k-500k' | '500k-1m' | 'over-1m'
}

interface ProjectFiltersProps {
  filters: ProjectFilters
  onFiltersChange: (filters: ProjectFilters) => void
  projectCount: number
}

const statusOptions: Array<{ value: Project['status'] | 'all'; label: string }> = [
  { value: 'all', label: 'All Status' },
  { value: 'draft', label: 'Draft' },
  { value: 'sent', label: 'Sent' },
  { value: 'approved', label: 'Approved' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

const typeOptions: Array<{ value: Project['type'] | 'all'; label: string }> = [
  { value: 'all', label: 'All Types' },
  { value: 'new', label: 'New Construction' },
  { value: 'renovation', label: 'Renovation' },
  { value: 'addition', label: 'Addition' },
  { value: 'commercial', label: 'Commercial' },
]

const dateRangeOptions = [
  { value: 'all', label: 'All Time' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'quarter', label: 'This Quarter' },
  { value: 'year', label: 'This Year' },
]

const budgetRangeOptions = [
  { value: 'all', label: 'All Budgets' },
  { value: 'under-100k', label: 'Under $100k' },
  { value: '100k-500k', label: '$100k - $500k' },
  { value: '500k-1m', label: '$500k - $1M' },
  { value: 'over-1m', label: 'Over $1M' },
]

export function ProjectFilters({ filters, onFiltersChange, projectCount }: ProjectFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  
  const activeFilterCount = [
    filters.status !== 'all',
    filters.type !== 'all',
    filters.dateRange !== 'all',
    filters.budgetRange !== 'all',
  ].filter(Boolean).length

  const handleReset = () => {
    onFiltersChange({
      search: '',
      status: 'all',
      type: 'all',
      dateRange: 'all',
      budgetRange: 'all',
    })
    setShowAdvanced(false)
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder="Search projects, clients..."
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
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
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-green text-white text-xs rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>
      
      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2">
        {statusOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onFiltersChange({ ...filters, status: option.value })}
            className={cn(
              'px-3 py-1.5 rounded-full text-sm font-medium transition-all transform hover:scale-105',
              filters.status === option.value
                ? 'bg-accent-green text-white shadow-sm'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            )}
          >
            {option.label}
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
                {/* Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Project Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) => onFiltersChange({ ...filters, type: e.target.value as any })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-green/20 focus:border-accent-green"
                  >
                    {typeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Date Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Calendar size={16} className="inline mr-1" />
                    Date Range
                  </label>
                  <select
                    value={filters.dateRange}
                    onChange={(e) => onFiltersChange({ ...filters, dateRange: e.target.value as any })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-green/20 focus:border-accent-green"
                  >
                    {dateRangeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Budget Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <DollarSign size={16} className="inline mr-1" />
                    Budget Range
                  </label>
                  <select
                    value={filters.budgetRange}
                    onChange={(e) => onFiltersChange({ ...filters, budgetRange: e.target.value as any })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-green/20 focus:border-accent-green"
                  >
                    {budgetRangeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <p className="text-sm text-neutral-600">
                  Showing <span className="font-medium">{projectCount}</span> projects
                </p>
                
                <Button
                  variant="ghost"
                  size="sm"
                  icon={X}
                  onClick={handleReset}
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