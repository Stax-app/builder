import { useState, useMemo } from 'react'
import { type EstimateFilters } from '@/types'
import { useEstimateStore } from '@/stores/estimateStore'

export function useEstimateFilters() {
  const estimates = useEstimateStore((state) => state.estimates)
  
  const [filters, setFilters] = useState<EstimateFilters>({
    search: '',
    statuses: [],
    clientIds: [],
    projectIds: [],
    startDate: undefined,
    endDate: undefined,
    minAmount: undefined,
    maxAmount: undefined,
    sortBy: 'recent',
  })

  const updateFilters = (newFilters: Partial<EstimateFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  const resetFilters = () => {
    setFilters({
      search: '',
      statuses: [],
      clientIds: [],
      projectIds: [],
      startDate: undefined,
      endDate: undefined,
      minAmount: undefined,
      maxAmount: undefined,
      sortBy: 'recent',
    })
  }

  const filteredEstimates = useMemo(() => {
    let result = [...estimates]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(estimate =>
        estimate.number.toLowerCase().includes(searchLower) ||
        estimate.project.name.toLowerCase().includes(searchLower) ||
        estimate.project.client.name.toLowerCase().includes(searchLower)
      )
    }

    // Status filter
    if (filters.statuses.length > 0) {
      result = result.filter(estimate => 
        filters.statuses.includes(estimate.status)
      )
    }

    // Client filter
    if (filters.clientIds.length > 0) {
      result = result.filter(estimate => 
        filters.clientIds.includes(estimate.project.client.id)
      )
    }

    // Project filter
    if (filters.projectIds.length > 0) {
      result = result.filter(estimate => 
        filters.projectIds.includes(estimate.project.id)
      )
    }

    // Date range filter
    if (filters.startDate) {
      const startDate = new Date(filters.startDate)
      result = result.filter(estimate => 
        new Date(estimate.createdAt) >= startDate
      )
    }

    if (filters.endDate) {
      const endDate = new Date(filters.endDate)
      endDate.setHours(23, 59, 59, 999)
      result = result.filter(estimate => 
        new Date(estimate.createdAt) <= endDate
      )
    }

    // Amount range filter
    if (filters.minAmount !== undefined) {
      result = result.filter(estimate => 
        estimate.total >= filters.minAmount!
      )
    }

    if (filters.maxAmount !== undefined) {
      result = result.filter(estimate => 
        estimate.total <= filters.maxAmount!
      )
    }

    // Sorting
    switch (filters.sortBy) {
      case 'recent':
        result.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        break
      case 'amount-high':
        result.sort((a, b) => b.total - a.total)
        break
      case 'amount-low':
        result.sort((a, b) => a.total - b.total)
        break
      case 'client':
        result.sort((a, b) => 
          a.project.client.name.localeCompare(b.project.client.name)
        )
        break
      case 'status':
        const statusOrder = ['draft', 'sent', 'viewed', 'accepted', 'declined', 'expired']
        result.sort((a, b) => 
          statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status)
        )
        break
    }

    return result
  }, [estimates, filters])

  return {
    filters,
    setFilters: updateFilters,
    resetFilters,
    filteredEstimates,
    totalCount: estimates.length,
    filteredCount: filteredEstimates.length,
  }
}