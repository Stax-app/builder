import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type Estimate } from '@/types'
import { generateEstimates } from '@/data/generators'

interface EstimateStore {
  estimates: Estimate[]
  isLoading: boolean
  
  // Actions
  addEstimate: (estimate: Estimate) => void
  updateEstimate: (id: string, updates: Partial<Estimate>) => void
  deleteEstimate: (id: string) => void
  duplicateEstimate: (id: string) => Estimate
  getEstimateById: (id: string) => Estimate | undefined
  getEstimatesByProject: (projectId: string) => Estimate[]
  getEstimatesByClient: (clientId: string) => Estimate[]
  getEstimateStats: () => EstimateStats
  
  // Utilities
  generateEstimateNumber: () => string
}

interface EstimateStats {
  total: number
  draft: number
  sent: number
  viewed: number
  accepted: number
  declined: number
  expired: number
  active: number
  conversionRate: number
  totalValue: number
  acceptedValue: number
}

export const useEstimateStore = create<EstimateStore>()(
  persist(
    (set, get) => ({
      estimates: generateEstimates(30),
      isLoading: false,
      
      addEstimate: (estimate) => {
        set((state) => ({
          estimates: [...state.estimates, estimate]
        }))
      },
      
      updateEstimate: (id, updates) => {
        set((state) => ({
          estimates: state.estimates.map((estimate) =>
            estimate.id === id ? { ...estimate, ...updates } : estimate
          )
        }))
      },
      
      deleteEstimate: (id) => {
        set((state) => ({
          estimates: state.estimates.filter((estimate) => estimate.id !== id)
        }))
      },
      
      duplicateEstimate: (id) => {
        const original = get().estimates.find((e) => e.id === id)
        if (!original) throw new Error('Estimate not found')
        
        const duplicate: Estimate = {
          ...original,
          id: crypto.randomUUID(),
          number: get().generateEstimateNumber(),
          status: 'draft',
          createdAt: new Date(),
          updatedAt: new Date(),
          sentAt: undefined,
          viewedAt: undefined,
          version: 1,
        }
        
        get().addEstimate(duplicate)
        return duplicate
      },
      
      getEstimateById: (id) => {
        return get().estimates.find((estimate) => estimate.id === id)
      },
      
      getEstimatesByProject: (projectId) => {
        return get().estimates.filter((estimate) => estimate.projectId === projectId)
      },
      
      getEstimatesByClient: (clientId) => {
        return get().estimates.filter((estimate) => 
          estimate.project.client.id === clientId
        )
      },
      
      getEstimateStats: () => {
        const estimates = get().estimates
        const now = new Date()
        
        const stats = {
          total: estimates.length,
          draft: 0,
          sent: 0,
          viewed: 0,
          accepted: 0,
          declined: 0,
          expired: 0,
          active: 0,
          conversionRate: 0,
          totalValue: 0,
          acceptedValue: 0,
        }
        
        estimates.forEach((estimate) => {
          stats[estimate.status]++
          stats.totalValue += estimate.total
          
          if (estimate.status === 'accepted') {
            stats.acceptedValue += estimate.total
          }
          
          if (['sent', 'viewed'].includes(estimate.status)) {
            const isExpired = estimate.expiresAt && new Date(estimate.expiresAt) < now
            if (!isExpired) {
              stats.active++
            }
          }
        })
        
        const totalSentOrViewed = stats.sent + stats.viewed + stats.accepted + stats.declined
        stats.conversionRate = totalSentOrViewed > 0 
          ? (stats.accepted / totalSentOrViewed) * 100 
          : 0
        
        return stats
      },
      
      generateEstimateNumber: () => {
        const year = new Date().getFullYear()
        const count = get().estimates.filter(e => 
          e.number.startsWith(`EST-${year}`)
        ).length + 1
        return `EST-${year}-${String(count).padStart(4, '0')}`
      },
    }),
    {
      name: 'buildwise-estimates',
    }
  )
)