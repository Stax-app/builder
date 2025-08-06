import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { type Material, type MaterialCategory } from '@/types'
import { mockMaterials } from '@/data/mockData'

interface MaterialFilters {
  search: string
  categories: string[]
  priceRange: { min: number; max: number }
  availability: 'all' | 'in-stock' | 'low-stock' | 'out-of-stock' | 'special-order'
  sortBy: 'name' | 'price' | 'popularity' | 'recent'
}

interface MaterialState {
  materials: Material[]
  filters: MaterialFilters
  isLoading: boolean
  
  // Actions
  setMaterials: (materials: Material[]) => void
  addMaterial: (material: Material) => void
  updateMaterial: (id: string, updates: Partial<Material>) => void
  deleteMaterial: (id: string) => void
  updateMaterialPrice: (id: string, newPrice: number) => void
  
  // Filter actions
  setFilters: (filters: Partial<MaterialFilters>) => void
  resetFilters: () => void
  
  // Computed
  getFilteredMaterials: () => Material[]
  getMaterialById: (id: string) => Material | undefined
  getMaterialsByCategory: (categoryId: string) => Material[]
  getCategories: () => MaterialCategory[]
}

const defaultFilters: MaterialFilters = {
  search: '',
  categories: [],
  priceRange: { min: 0, max: 10000 },
  availability: 'all',
  sortBy: 'name',
}

export const useMaterialStore = create<MaterialState>()(
  devtools(
    persist(
      (set, get) => ({
        materials: mockMaterials,
        filters: defaultFilters,
        isLoading: false,
        
        setMaterials: (materials) => set({ materials }),
        
        addMaterial: (material) => set((state) => ({
          materials: [material, ...state.materials],
        })),
        
        updateMaterial: (id, updates) => set((state) => ({
          materials: state.materials.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),
        
        deleteMaterial: (id) => set((state) => ({
          materials: state.materials.filter((m) => m.id !== id),
        })),
        
        updateMaterialPrice: (id, newPrice) => set((state) => ({
          materials: state.materials.map((m) =>
            m.id === id 
              ? { 
                  ...m, 
                  price: {
                    ...m.price,
                    previous: m.price.current,
                    current: newPrice,
                    history: [...m.price.history, { date: new Date(), price: newPrice }].slice(-30),
                  }
                } 
              : m
          ),
        })),
        
        setFilters: (filters) => set((state) => ({
          filters: { ...state.filters, ...filters },
        })),
        
        resetFilters: () => set({ filters: defaultFilters }),
        
        getFilteredMaterials: () => {
          const { materials, filters } = get()
          
          let filtered = [...materials]
          
          // Search filter
          if (filters.search) {
            const searchLower = filters.search.toLowerCase()
            filtered = filtered.filter(m => 
              m.name.toLowerCase().includes(searchLower) ||
              m.sku.toLowerCase().includes(searchLower) ||
              m.supplier.toLowerCase().includes(searchLower)
            )
          }
          
          // Category filter
          if (filters.categories.length > 0) {
            filtered = filtered.filter(m => 
              filters.categories.includes(m.category.id)
            )
          }
          
          // Price range filter
          filtered = filtered.filter(m => 
            m.price.current >= filters.priceRange.min &&
            m.price.current <= filters.priceRange.max
          )
          
          // Availability filter
          if (filters.availability !== 'all') {
            filtered = filtered.filter(m => m.stock.status === filters.availability)
          }
          
          // Sorting
          switch (filters.sortBy) {
            case 'price':
              filtered.sort((a, b) => a.price.current - b.price.current)
              break
            case 'popularity':
              // Mock popularity based on stock levels
              filtered.sort((a, b) => b.stock.available - a.stock.available)
              break
            case 'recent':
              // Sort by ID in descending order (assuming higher IDs are more recent)
              filtered.sort((a, b) => b.id.localeCompare(a.id))
              break
            default: // name
              filtered.sort((a, b) => a.name.localeCompare(b.name))
          }
          
          return filtered
        },
        
        getMaterialById: (id) => {
          return get().materials.find(m => m.id === id)
        },
        
        getMaterialsByCategory: (categoryId) => {
          return get().materials.filter(m => m.category.id === categoryId)
        },
        
        getCategories: () => {
          const materials = get().materials
          const categoriesMap = new Map<string, MaterialCategory>()
          
          materials.forEach(m => {
            if (!categoriesMap.has(m.category.id)) {
              categoriesMap.set(m.category.id, m.category)
            }
          })
          
          return Array.from(categoriesMap.values())
        },
      }),
      {
        name: 'material-storage',
        partialize: (state) => ({
          materials: state.materials,
          filters: state.filters,
        }),
      }
    )
  )
)