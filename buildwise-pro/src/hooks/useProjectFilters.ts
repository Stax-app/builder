import { useMemo, useState } from 'react'
import { type Project } from '@/types'
import { useProjectStore } from '@/stores/projectStore'

export interface ProjectFilters {
  search: string
  status: Project['status'] | 'all'
  type: Project['type'] | 'all'
  dateRange: 'all' | 'week' | 'month' | 'quarter' | 'year'
  budgetRange: 'all' | 'under-100k' | '100k-500k' | '500k-1m' | 'over-1m'
}

export function useProjectFilters() {
  const projects = useProjectStore((state) => state.projects)
  
  const [filters, setFilters] = useState<ProjectFilters>({
    search: '',
    status: 'all',
    type: 'all',
    dateRange: 'all',
    budgetRange: 'all',
  })

  const filteredProjects = useMemo(() => {
    let filtered = [...projects]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(searchLower) ||
          project.client.name.toLowerCase().includes(searchLower) ||
          project.address.city.toLowerCase().includes(searchLower) ||
          project.address.state.toLowerCase().includes(searchLower)
      )
    }

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter((project) => project.status === filters.status)
    }

    // Type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter((project) => project.type === filters.type)
    }

    // Date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date()
      const ranges = {
        week: 7,
        month: 30,
        quarter: 90,
        year: 365,
      }
      
      const daysAgo = ranges[filters.dateRange as keyof typeof ranges]
      const cutoffDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
      
      filtered = filtered.filter(
        (project) => new Date(project.createdAt) >= cutoffDate
      )
    }

    // Budget range filter
    if (filters.budgetRange !== 'all') {
      filtered = filtered.filter((project) => {
        const budget = project.budget.estimated
        switch (filters.budgetRange) {
          case 'under-100k':
            return budget < 100000
          case '100k-500k':
            return budget >= 100000 && budget < 500000
          case '500k-1m':
            return budget >= 500000 && budget < 1000000
          case 'over-1m':
            return budget >= 1000000
          default:
            return true
        }
      })
    }

    // Sort by most recent first
    filtered.sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )

    return filtered
  }, [projects, filters])

  return {
    filters,
    setFilters,
    filteredProjects,
    totalProjects: projects.length,
  }
}