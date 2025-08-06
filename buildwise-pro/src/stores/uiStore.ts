import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  description?: string
  duration?: number
}

interface UIState {
  // Sidebar
  sidebarOpen: boolean
  sidebarCollapsed: boolean
  
  // Modals
  activeModal: string | null
  modalData: any
  
  // Toasts
  toasts: Toast[]
  
  // Loading states
  globalLoading: boolean
  loadingTasks: Set<string>
  
  // Actions
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  
  openModal: (modalId: string, data?: any) => void
  closeModal: () => void
  
  showToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
  
  startLoading: (taskId: string) => void
  stopLoading: (taskId: string) => void
  setGlobalLoading: (loading: boolean) => void
}

export const useUIStore = create<UIState>()(
  devtools(
    (set, get) => ({
      // Initial state
      sidebarOpen: false,
      sidebarCollapsed: false,
      activeModal: null,
      modalData: null,
      toasts: [],
      globalLoading: false,
      loadingTasks: new Set(),
      
      // Sidebar actions
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      
      // Modal actions
      openModal: (modalId, data) => set({ 
        activeModal: modalId, 
        modalData: data 
      }),
      closeModal: () => set({ 
        activeModal: null, 
        modalData: null 
      }),
      
      // Toast actions
      showToast: (toast) => {
        const id = Date.now().toString()
        const newToast = { ...toast, id }
        
        set((state) => ({
          toasts: [...state.toasts, newToast],
        }))
        
        // Auto remove after duration
        if (toast.duration !== 0) {
          setTimeout(() => {
            get().removeToast(id)
          }, toast.duration || 5000)
        }
      },
      
      removeToast: (id) => set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      })),
      
      // Loading actions
      startLoading: (taskId) => set((state) => {
        const newTasks = new Set(state.loadingTasks)
        newTasks.add(taskId)
        return { loadingTasks: newTasks }
      }),
      
      stopLoading: (taskId) => set((state) => {
        const newTasks = new Set(state.loadingTasks)
        newTasks.delete(taskId)
        return { loadingTasks: newTasks }
      }),
      
      setGlobalLoading: (loading) => set({ globalLoading: loading }),
    }),
    {
      name: 'ui-store',
    }
  )
)

// Helper hooks
export const useIsLoading = (taskId?: string): boolean => {
  const { globalLoading, loadingTasks } = useUIStore()
  
  if (globalLoading) return true
  if (taskId) return loadingTasks.has(taskId)
  return loadingTasks.size > 0
}

export const useToast = () => {
  const showToast = useUIStore((state) => state.showToast)
  
  return {
    success: (title: string, description?: string) => 
      showToast({ type: 'success', title, description }),
    error: (title: string, description?: string) => 
      showToast({ type: 'error', title, description }),
    info: (title: string, description?: string) => 
      showToast({ type: 'info', title, description }),
    warning: (title: string, description?: string) => 
      showToast({ type: 'warning', title, description }),
  }
}