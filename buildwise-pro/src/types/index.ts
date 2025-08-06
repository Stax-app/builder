// Core Types

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  company?: string
  previousProjects: number
  totalRevenue: number
  createdAt: Date
  avatar?: string
  type: 'residential' | 'commercial' | 'industrial'
}

export interface Project {
  id: string
  name: string
  client: Client
  type: 'new' | 'renovation' | 'addition' | 'commercial'
  status: 'draft' | 'sent' | 'approved' | 'in-progress' | 'completed' | 'cancelled'
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  coordinates?: {
    lat: number
    lng: number
  }
  constructionType: 'traditional' | 'modular' | 'steel' | 'timber' | 'concrete' | '3d-printing' | 'sips'
  specs: {
    squareFootage: number
    stories: number
    bedrooms?: number
    bathrooms?: number
    garage?: 'none' | '1-car' | '2-car' | '3-car'
    basement?: boolean
  }
  timeline: {
    startDate: Date
    completionDate: Date
    phases: ProjectPhase[]
  }
  budget: {
    estimated: number
    actual?: number
    breakdown: BudgetBreakdown[]
  }
  profitMargin: number
  createdAt: Date
  updatedAt: Date
}

export interface ProjectPhase {
  id: string
  name: string
  startDate: Date
  endDate: Date
  status: 'pending' | 'active' | 'completed' | 'delayed'
  progress: number // 0-100
}

export interface BudgetBreakdown {
  category: string
  amount: number
  percentage: number
}

export interface Material {
  id: string
  name: string
  sku: string
  category: MaterialCategory
  supplier: string
  description?: string
  unit: 'piece' | 'sqft' | 'lf' | 'cubic yard' | 'gallon' | 'bag' | 'ton'
  price: {
    current: number
    previous?: number
    history: PricePoint[]
  }
  stock: {
    available: number
    status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'special-order'
  }
  leadTime?: number // days
  image?: string
  tags: string[]
  alternativeIds?: string[] // IDs of alternative materials
}

export interface PricePoint {
  date: Date
  price: number
}

export interface MaterialCategory {
  id: string
  name: string
  parent?: string
  icon?: string
}

export interface EstimateLineItem {
  id: string
  materialId?: string
  description: string
  quantity: number
  unit: string
  unitPrice: number
  total: number
  markup?: number
  notes?: string
}

export interface EstimateSection {
  id: string
  name: string
  items: EstimateLineItem[]
  subtotal: number
  color: string
  order: number
}

export interface Estimate {
  id: string
  number: string
  projectId: string
  project: Project
  version: number
  status: 'draft' | 'sent' | 'viewed' | 'accepted' | 'declined' | 'expired'
  sections: EstimateSection[]
  lineItems: EstimateLineItem[]
  subtotal: number
  overhead: number // percentage
  profit: number // percentage
  tax: number
  discount?: {
    type: 'percentage' | 'fixed'
    percentage?: number
    amount: number
  }
  total: number
  validUntil: Date
  expiresAt?: Date
  createdAt: Date
  updatedAt: Date
  sentAt?: Date
  viewedAt?: Date
  notes?: string
  customTerms?: string
}

export interface EstimateFilters {
  search: string
  statuses: Estimate['status'][]
  clientIds: string[]
  projectIds: string[]
  startDate?: string
  endDate?: string
  minAmount?: number
  maxAmount?: number
  sortBy: 'recent' | 'amount-high' | 'amount-low' | 'client' | 'status'
}

export interface Activity {
  id: string
  type: 'project_created' | 'estimate_sent' | 'payment_received' | 'material_ordered' | 'project_completed' | 'client_contacted'
  title: string
  description?: string
  timestamp: Date
  userId: string
  userName: string
  projectId?: string
  metadata?: Record<string, any>
}

export interface DashboardStats {
  activeProjects: number
  totalRevenue: number
  monthlyRevenue: number
  estimatesSent: number
  winRate: number
  averageProjectValue: number
  revenueGrowth: number
  projectsGrowth: number
}

export interface WeatherData {
  temperature: number
  condition: 'sunny' | 'partly-cloudy' | 'cloudy' | 'rainy' | 'stormy' | 'snowy'
  humidity: number
  windSpeed: number
  forecast: {
    date: Date
    high: number
    low: number
    condition: string
    precipitation: number
  }[]
  alerts?: string[]
}

export interface ChartData {
  date: Date | string
  value: number
  label?: string
}

export interface AnalyticsData {
  revenue: {
    current: number
    previous: number
    trend: number
    chartData: ChartData[]
  }
  projects: {
    byType: { type: string; count: number; value: number }[]
    byStatus: { status: string; count: number }[]
    timeline: ChartData[]
  }
  profitability: {
    overall: number
    byProject: { projectId: string; name: string; margin: number }[]
    trend: ChartData[]
  }
  materials: {
    topUsed: { materialId: string; name: string; quantity: number; cost: number }[]
    priceChanges: { materialId: string; name: string; change: number }[]
  }
}

// Cost Code System Types
export interface CostCode {
  id: string
  code: string // e.g., "01.1.1"
  name: string // e.g., "Wall Framing Labor"
  description?: string
  category: 'labor' | 'materials' | 'equipment' | 'subcontractor' | 'other'
  parentId?: string // For hierarchical structure
  children?: CostCode[]
  level: number // 0 for root, 1 for first level, etc.
  color: string // For visual identification
  defaultMarkup?: number // Default markup percentage
  unitType?: 'hour' | 'sqft' | 'lf' | 'piece' | 'lump' | 'cubic yard'
  accountingCode?: string // Maps to accounting system
  isActive: boolean
  order: number // For sorting
  createdAt: Date
  updatedAt: Date
}

export interface CostCodeTemplate {
  id: string
  name: string // e.g., "3D Printing Construction Template"
  description: string
  constructionType: ConstructionMethod
  codes: CostCode[]
  industry: 'residential' | 'commercial' | 'industrial'
  version: string
  isDefault: boolean
}

export type ConstructionMethod = 
  | 'traditional' 
  | '3d-printing' 
  | 'sips' 
  | 'modular' 
  | 'steel-frame' 
  | 'timber-frame' 
  | 'concrete'
  | 'hybrid'

export interface ERPIntegration {
  id: string
  name: string // e.g., "Buildertrend"
  type: 'buildertrend' | 'quickbooks' | 'sage' | 'procore' | 'custom'
  status: 'connected' | 'disconnected' | 'pending' | 'error'
  config: {
    apiKey?: string
    apiUrl?: string
    companyId?: string
    lastSync?: Date
    syncFrequency?: 'realtime' | 'hourly' | 'daily' | 'manual'
  }
  mappings: CostCodeMapping[]
  capabilities: ERPCapability[]
}

export interface CostCodeMapping {
  id: string
  localCodeId: string // Our cost code ID
  externalCode: string // ERP system's code
  externalName: string // ERP system's name
  fieldMappings: {
    field: string
    localPath: string
    externalPath: string
    transform?: 'none' | 'uppercase' | 'lowercase' | 'number' | 'currency'
  }[]
  isValid: boolean
  validationErrors?: string[]
}

export type ERPCapability = 
  | 'cost-codes'
  | 'estimates'
  | 'invoices'
  | 'purchase-orders'
  | 'change-orders'
  | 'schedules'
  | 'bom'
  | 'job-costing'
  | 'budgets'

export interface CostCodeAssignment {
  id: string
  estimateLineItemId: string
  costCodeId: string
  quantity: number
  unit: string
  laborHours?: number
  materialCost?: number
  laborCost?: number
  equipmentCost?: number
  subcontractorCost?: number
  totalCost: number
  notes?: string
}