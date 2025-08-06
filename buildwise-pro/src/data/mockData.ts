import { 
  generateProjectDataset, 
  generateMaterialDataset,
  generateActivity,
  generateWeatherData,
  generateTimeSeries,
  generateEstimate,
  randomBetween,
  randomFloat,
} from './generators'
import { type DashboardStats, type AnalyticsData } from '@/types'

// Generate datasets
export const mockProjects = generateProjectDataset(25)
export const mockMaterials = generateMaterialDataset(150)
export const mockActivities = Array.from({ length: 20 }, generateActivity)
export const mockWeather = generateWeatherData()

// Generate estimates for some projects
export const mockEstimates = mockProjects
  .filter(p => ['sent', 'approved', 'in-progress', 'completed'].includes(p.status))
  .slice(0, 10)
  .map(project => generateEstimate(project))

// Static activities for dashboard - always show the same data
export const staticRecentActivities = [
  {
    id: 'static-1',
    type: 'payment_received' as const,
    title: 'Payment received',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    userId: 'user-1',
    userName: 'Sarah Johnson',
    projectId: 'proj-1',
  },
  {
    id: 'static-2',
    type: 'estimate_sent' as const,
    title: 'Estimate sent to client',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    userId: 'user-2',
    userName: 'Mike Chen',
    projectId: 'proj-2',
  },
  {
    id: 'static-3',
    type: 'project_created' as const,
    title: 'New project created',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    userId: 'user-3',
    userName: 'Emily Davis',
    projectId: 'proj-3',
  },
  {
    id: 'static-4',
    type: 'material_ordered' as const,
    title: 'Materials ordered',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    userId: 'user-4',
    userName: 'Robert Wilson',
    projectId: 'proj-4',
  },
  {
    id: 'static-5',
    type: 'client_contacted' as const,
    title: 'Client meeting scheduled',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    userId: 'user-5',
    userName: 'Jennifer Taylor',
    projectId: 'proj-5',
  },
  {
    id: 'static-6',
    type: 'project_completed' as const,
    title: 'Project completed',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    userId: 'user-6',
    userName: 'David Martinez',
    projectId: 'proj-6',
  },
  {
    id: 'static-7',
    type: 'estimate_sent' as const,
    title: 'Quote delivered',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    userId: 'user-7',
    userName: 'Lisa Anderson',
    projectId: 'proj-7',
  },
  {
    id: 'static-8',
    type: 'payment_received' as const,
    title: 'Invoice paid',
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    userId: 'user-8',
    userName: 'James Thompson',
    projectId: 'proj-8',
  },
]

// Calculate dashboard stats from mock data
export const mockDashboardStats: DashboardStats = {
  activeProjects: mockProjects.filter(p => p.status === 'in-progress').length,
  totalRevenue: mockProjects
    .filter(p => ['in-progress', 'completed'].includes(p.status))
    .reduce((sum, p) => sum + p.budget.estimated, 0),
  monthlyRevenue: mockProjects
    .filter(p => {
      const oneMonthAgo = new Date()
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
      return p.createdAt >= oneMonthAgo && ['in-progress', 'completed'].includes(p.status)
    })
    .reduce((sum, p) => sum + p.budget.estimated, 0),
  estimatesSent: mockEstimates.filter(e => {
    const oneMonthAgo = new Date()
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
    return e.createdAt >= oneMonthAgo
  }).length,
  winRate: mockProjects.filter(p => p.status === 'approved' || p.status === 'in-progress' || p.status === 'completed').length / 
           mockProjects.filter(p => p.status !== 'draft').length,
  averageProjectValue: mockProjects
    .filter(p => p.status !== 'cancelled')
    .reduce((sum, p) => sum + p.budget.estimated, 0) / mockProjects.length,
  revenueGrowth: randomFloat(5, 25),
  projectsGrowth: randomFloat(-5, 15),
}

// Generate analytics data
export const mockAnalyticsData: AnalyticsData = {
  revenue: {
    current: mockDashboardStats.monthlyRevenue,
    previous: mockDashboardStats.monthlyRevenue * 0.85,
    trend: ((mockDashboardStats.monthlyRevenue - mockDashboardStats.monthlyRevenue * 0.85) / (mockDashboardStats.monthlyRevenue * 0.85)) * 100,
    chartData: generateTimeSeries(30, 25000),
  },
  projects: {
    byType: [
      { type: 'New Construction', count: mockProjects.filter(p => p.type === 'new').length, value: randomBetween(2000000, 5000000) },
      { type: 'Renovation', count: mockProjects.filter(p => p.type === 'renovation').length, value: randomBetween(1000000, 3000000) },
      { type: 'Addition', count: mockProjects.filter(p => p.type === 'addition').length, value: randomBetween(500000, 1500000) },
      { type: 'Commercial', count: mockProjects.filter(p => p.type === 'commercial').length, value: randomBetween(3000000, 8000000) },
    ],
    byStatus: [
      { status: 'Draft', count: mockProjects.filter(p => p.status === 'draft').length },
      { status: 'Sent', count: mockProjects.filter(p => p.status === 'sent').length },
      { status: 'Approved', count: mockProjects.filter(p => p.status === 'approved').length },
      { status: 'In Progress', count: mockProjects.filter(p => p.status === 'in-progress').length },
      { status: 'Completed', count: mockProjects.filter(p => p.status === 'completed').length },
    ],
    timeline: generateTimeSeries(90, 3),
  },
  profitability: {
    overall: mockProjects.reduce((sum, p) => sum + p.profitMargin, 0) / mockProjects.length,
    byProject: mockProjects
      .filter(p => p.status === 'completed')
      .slice(0, 10)
      .map(p => ({
        projectId: p.id,
        name: p.name,
        margin: p.profitMargin,
      }))
      .sort((a, b) => b.margin - a.margin),
    trend: generateTimeSeries(30, 0.22).map(point => ({
      ...point,
      value: randomFloat(0.18, 0.26),
    })),
  },
  materials: {
    topUsed: mockMaterials
      .slice(0, 10)
      .map(m => ({
        materialId: m.id,
        name: m.name,
        quantity: randomBetween(100, 1000),
        cost: randomBetween(5000, 50000),
      }))
      .sort((a, b) => b.cost - a.cost),
    priceChanges: mockMaterials
      .slice(0, 8)
      .map(m => {
        const change = ((m.price.current - (m.price.previous || m.price.current)) / (m.price.previous || m.price.current)) * 100
        return {
          materialId: m.id,
          name: m.name,
          change,
        }
      })
      .sort((a, b) => Math.abs(b.change) - Math.abs(a.change)),
  },
}

// Function to simulate real-time activity
export const generateRealtimeActivity = () => {
  const activity = generateActivity()
  mockActivities.unshift(activity)
  if (mockActivities.length > 50) {
    mockActivities.pop()
  }
  return activity
}

// Function to update prices (simulates daily price changes)
export const updateMaterialPrices = () => {
  mockMaterials.forEach(material => {
    const change = randomFloat(-0.02, 0.02) // ±2% daily change
    material.price.previous = material.price.current
    material.price.current = material.price.current * (1 + change)
    
    // Add to history
    material.price.history.push({
      date: new Date(),
      price: material.price.current,
    })
    
    // Keep only last 30 days
    if (material.price.history.length > 30) {
      material.price.history.shift()
    }
  })
}

// Export a function to get fresh mock data
export const getMockData = () => ({
  projects: mockProjects,
  materials: mockMaterials,
  activities: mockActivities,
  estimates: mockEstimates,
  weather: mockWeather,
  stats: mockDashboardStats,
  analytics: mockAnalyticsData,
})