import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TutorialStep {
  id: string
  title: string
  description: string
  target?: string // CSS selector for highlighting
  position?: 'top' | 'bottom' | 'left' | 'right'
  action?: () => void
}

interface TutorialStore {
  // State
  isFirstVisit: boolean
  showWelcomeModal: boolean
  showTutorial: boolean
  currentStep: number
  completedTutorials: string[]
  isDemoMode: boolean
  
  // Tutorial steps
  tutorialSteps: TutorialStep[]
  
  // Actions
  setFirstVisit: (value: boolean) => void
  setShowWelcomeModal: (value: boolean) => void
  setShowTutorial: (value: boolean) => void
  nextStep: () => void
  previousStep: () => void
  goToStep: (step: number) => void
  completeTutorial: (tutorialId: string) => void
  resetTutorial: () => void
  setDemoMode: (value: boolean) => void
  startDemo: () => void
}

const defaultTutorialSteps: TutorialStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to BuildWise!',
    description: 'Your premium construction estimating platform. Let\'s take a quick tour of the key features.',
  },
  {
    id: 'dashboard',
    title: 'Dashboard Overview',
    description: 'Monitor your business metrics, active projects, and recent activities all in one place.',
    target: '.dashboard-stats',
    position: 'bottom',
  },
  {
    id: 'quick-actions',
    title: 'Quick Actions',
    description: 'Create new projects, estimates, import materials, and generate reports with one click.',
    target: '.quick-actions',
    position: 'top',
  },
  {
    id: 'navigation',
    title: 'Navigation',
    description: 'Access all features from the sidebar. Projects, Materials, Estimates, and more!',
    target: '.sidebar-nav',
    position: 'right',
  },
  {
    id: 'create-project',
    title: 'Create Your First Project',
    description: 'This "New Project" button starts our 5-step wizard. We support traditional, modular, 3D printing, and SIPs construction! (Don\'t click it now - let\'s finish the tour first!)',
    target: '[data-tutorial="new-project"]',
    position: 'bottom',
  },
  {
    id: 'estimate-builder',
    title: 'Powerful Estimate Builder',
    description: 'Drag and drop materials, auto-calculate costs, and generate professional PDFs.',
    target: '[data-tutorial="quick-estimate"]',
    position: 'top',
  },
  {
    id: 'materials',
    title: 'Material Database',
    description: 'Access 150+ materials with real-time pricing, SKUs, and supplier information.',
    target: '[data-tutorial="materials-link"]',
    position: 'right',
  },
  {
    id: 'complete',
    title: 'You\'re All Set!',
    description: 'Start building estimates with confidence. Need help? Check out our demo mode for sample data.',
  },
]

export const useTutorialStore = create<TutorialStore>()(
  persist(
    (set, get) => ({
      // Initial state
      isFirstVisit: true,
      showWelcomeModal: true,
      showTutorial: false,
      currentStep: 0,
      completedTutorials: [],
      isDemoMode: false,
      tutorialSteps: defaultTutorialSteps,
      
      // Actions
      setFirstVisit: (value) => set({ isFirstVisit: value }),
      
      setShowWelcomeModal: (value) => set({ showWelcomeModal: value }),
      
      setShowTutorial: (value) => set({ showTutorial: value, currentStep: 0 }),
      
      nextStep: () => {
        const { currentStep, tutorialSteps } = get()
        if (currentStep < tutorialSteps.length - 1) {
          set({ currentStep: currentStep + 1 })
        } else {
          // Tutorial complete
          get().completeTutorial('main-tutorial')
          set({ showTutorial: false, currentStep: 0 })
        }
      },
      
      previousStep: () => {
        const { currentStep } = get()
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 })
        }
      },
      
      goToStep: (step) => {
        const { tutorialSteps } = get()
        if (step >= 0 && step < tutorialSteps.length) {
          set({ currentStep: step })
        }
      },
      
      completeTutorial: (tutorialId) => {
        set((state) => ({
          completedTutorials: [...state.completedTutorials, tutorialId],
          isFirstVisit: false,
        }))
      },
      
      resetTutorial: () => {
        set({
          showTutorial: false,
          currentStep: 0,
          showWelcomeModal: true,
        })
      },
      
      setDemoMode: (value) => set({ isDemoMode: value }),
      
      startDemo: () => {
        set({
          isDemoMode: true,
          showWelcomeModal: true,
          showTutorial: false,
          currentStep: 0,
        })
      },
    }),
    {
      name: 'buildwise-tutorial',
      partialize: (state) => ({
        isFirstVisit: state.isFirstVisit,
        completedTutorials: state.completedTutorials,
        isDemoMode: state.isDemoMode,
      }),
    }
  )
)