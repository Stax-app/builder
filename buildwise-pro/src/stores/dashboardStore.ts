import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { type DashboardStats, type WeatherData, type ChartData, type Activity } from '@/types'
import { 
  mockDashboardStats, 
  mockWeather, 
  staticRecentActivities
} from '@/data/mockData'
import { generateTimeSeries } from '@/data/generators'
import { useTutorialStore } from './tutorialStore'

interface DashboardState {
  stats: DashboardStats
  weather: WeatherData
  revenueChart: ChartData[]
  recentActivities: Activity[]
  lastUpdated: Date
  
  // Actions
  updateStats: (stats: Partial<DashboardStats>) => void
  updateWeather: (weather: WeatherData) => void
  addActivity: (activity: Activity) => void
  refreshData: () => void
  
  // Real-time simulation
  startRealtimeUpdates: () => void
  stopRealtimeUpdates: () => void
}

let updateInterval: NodeJS.Timeout | null = null

// Enhanced demo stats for demo mode
const getDemoStats = (): DashboardStats => {
  // Always use fixed impressive stats for consistency
  return {
    activeProjects: 47,
    totalRevenue: 8_212_706,  // Match the screenshot value
    monthlyRevenue: 1_834_560,
    estimatesSent: 23,
    winRate: 0.78,
    averageProjectValue: 267_104,
    revenueGrowth: 19.4,
    projectsGrowth: -2.4,
  }
}

export const useDashboardStore = create<DashboardState>()(
  devtools(
    (set, get) => ({
      stats: getDemoStats(),
      weather: mockWeather,
      revenueChart: generateTimeSeries(30, getDemoStats().monthlyRevenue / 30),
      recentActivities: staticRecentActivities,
      lastUpdated: new Date(),
      
      updateStats: (stats) => set((state) => ({
        stats: { ...state.stats, ...stats },
        lastUpdated: new Date(),
      })),
      
      updateWeather: (weather) => set({ weather }),
      
      addActivity: (activity) => set((state) => ({
        recentActivities: [activity, ...state.recentActivities].slice(0, 10),
      })),
      
      refreshData: () => {
        // Keep data stable - no random variations
        set((state) => ({
          stats: getDemoStats(),
          revenueChart: generateTimeSeries(30, getDemoStats().monthlyRevenue / 30),
          lastUpdated: new Date(),
        }))
      },
      
      startRealtimeUpdates: () => {
        // Disabled - keeping activities static
        // Real-time updates are intentionally disabled to maintain consistent data
      },
      
      stopRealtimeUpdates: () => {
        if (updateInterval) {
          clearInterval(updateInterval)
          updateInterval = null
        }
      },
    }),
    {
      name: 'dashboard-store',
    }
  )
)