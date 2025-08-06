import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { type Project, type Activity } from '@/types'
import { mockProjects, mockActivities } from '@/data/mockData'
import { generateProjectDataset } from '@/data/generators'
import { useTutorialStore } from './tutorialStore'

interface ProjectState {
  projects: Project[]
  currentProject: Project | null
  activities: Activity[]
  isLoading: boolean
  
  // Actions
  setProjects: (projects: Project[]) => void
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  setCurrentProject: (project: Project | null) => void
  
  // Activity actions
  addActivity: (activity: Activity) => void
  getProjectActivities: (projectId: string) => Activity[]
  
  // Computed
  getProjectById: (id: string) => Project | undefined
  getProjectsByStatus: (status: Project['status']) => Project[]
  getActiveProjects: () => Project[]
}

// Enhanced demo projects for demo mode
const getDemoProjects = (): Project[] => {
  const isDemoMode = useTutorialStore.getState().isDemoMode
  
  if (isDemoMode) {
    // Generate a rich dataset with various statuses
    const demoProjects = generateProjectDataset(50)
    
    // Ensure we have a good mix of statuses
    demoProjects.forEach((project, index) => {
      if (index < 10) project.status = 'in-progress'
      else if (index < 20) project.status = 'approved'
      else if (index < 30) project.status = 'sent'
      else if (index < 40) project.status = 'completed'
      else project.status = 'draft'
      
      // Add some 3D printing and SIPs projects
      if (index % 7 === 0) project.constructionType = '3d-printing'
      if (index % 9 === 0) project.constructionType = 'sips'
    })
    
    return demoProjects
  }
  
  return mockProjects
}

export const useProjectStore = create<ProjectState>()(
  devtools(
    persist(
      (set, get) => ({
        projects: getDemoProjects(),
        currentProject: null,
        activities: mockActivities,
        isLoading: false,
        
        setProjects: (projects) => set({ projects }),
        
        addProject: (project) => set((state) => ({
          projects: [project, ...state.projects],
        })),
        
        updateProject: (id, updates) => set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
          ),
          currentProject: state.currentProject?.id === id 
            ? { ...state.currentProject, ...updates, updatedAt: new Date() }
            : state.currentProject,
        })),
        
        deleteProject: (id) => set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          currentProject: state.currentProject?.id === id ? null : state.currentProject,
        })),
        
        setCurrentProject: (project) => set({ currentProject: project }),
        
        addActivity: (activity) => set((state) => ({
          activities: [activity, ...state.activities].slice(0, 100), // Keep last 100
        })),
        
        getProjectActivities: (projectId) => {
          return get().activities.filter(a => a.projectId === projectId)
        },
        
        getProjectById: (id) => {
          return get().projects.find(p => p.id === id)
        },
        
        getProjectsByStatus: (status) => {
          return get().projects.filter(p => p.status === status)
        },
        
        getActiveProjects: () => {
          return get().projects.filter(p => p.status === 'in-progress')
        },
      }),
      {
        name: 'project-storage',
        partialize: (state) => ({
          projects: state.projects,
          activities: state.activities.slice(0, 50), // Only persist last 50 activities
        }),
      }
    )
  )
)