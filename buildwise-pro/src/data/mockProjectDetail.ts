import { type Project, type Activity } from '@/types'

// Static mock data for Project Detail page
export const MOCK_PROJECT_DETAIL: Project & {
  activities: Activity[]
  transactions: Transaction[]
  documents: Document[]
  budgetChartData: ChartPoint[]
} = {
  // Core Project Data
  id: "proj-miller-villa",
  name: "Miller Villa",
  client: {
    id: "client-sarah-miller",
    name: "Sarah Miller",
    email: "sarah.miller@example.com",
    phone: "(555) 123-4567",
    company: "Miller Enterprises",
    previousProjects: 3,
    totalRevenue: 1250000,
    createdAt: new Date("2024-01-15"),
    avatar: undefined, // Will use initials
    type: "residential"
  },
  type: "new",
  status: "in-progress",
  address: {
    street: "1234 Hillside Drive",
    city: "San Francisco",
    state: "CA",
    zip: "94110"
  },
  coordinates: {
    lat: 37.7749,
    lng: -122.4194
  },
  constructionType: "3d-printing",
  specs: {
    squareFootage: 3500,
    stories: 2,
    bedrooms: 4,
    bathrooms: 3,
    garage: "2-car",
    basement: true
  },
  timeline: {
    startDate: new Date("2025-01-01"),
    completionDate: new Date("2025-12-26"),
    phases: [
      {
        id: "phase-1",
        name: "Foundation & Site Prep",
        startDate: new Date("2025-01-01"),
        endDate: new Date("2025-02-15"),
        status: "completed",
        progress: 100
      },
      {
        id: "phase-2",
        name: "3D Printing Structure",
        startDate: new Date("2025-02-16"),
        endDate: new Date("2025-04-01"),
        status: "active",
        progress: 65
      },
      {
        id: "phase-3",
        name: "Roofing & Exterior",
        startDate: new Date("2025-04-02"),
        endDate: new Date("2025-05-15"),
        status: "pending",
        progress: 0
      },
      {
        id: "phase-4",
        name: "Interior Systems",
        startDate: new Date("2025-05-16"),
        endDate: new Date("2025-08-01"),
        status: "pending",
        progress: 0
      },
      {
        id: "phase-5",
        name: "Finishes & Landscaping",
        startDate: new Date("2025-08-02"),
        endDate: new Date("2025-12-26"),
        status: "pending",
        progress: 0
      }
    ]
  },
  budget: {
    estimated: 216910,
    actual: 150500,
    breakdown: [
      { category: "Foundation", amount: 35000, percentage: 16 },
      { category: "3D Printing", amount: 85000, percentage: 39 },
      { category: "Roofing", amount: 25000, percentage: 12 },
      { category: "Interior", amount: 45000, percentage: 21 },
      { category: "Finishes", amount: 26910, percentage: 12 }
    ]
  },
  profitMargin: 32.5,
  createdAt: new Date("2024-12-01"),
  updatedAt: new Date("2025-03-15"),

  // Additional Detail Data
  activities: [
    {
      id: "act-1",
      type: "payment_received",
      title: "Payment received from Sarah Miller",
      description: "Second installment payment of $45,000",
      timestamp: new Date("2025-03-14T10:30:00"),
      userId: "user-1",
      userName: "John Smith",
      projectId: "proj-miller-villa",
      metadata: { amount: 45000 }
    },
    {
      id: "act-2",
      type: "material_ordered",
      title: "3D printing materials ordered",
      description: "Concrete mix and additives for next phase",
      timestamp: new Date("2025-03-13T14:15:00"),
      userId: "user-2",
      userName: "Mike Davis",
      projectId: "proj-miller-villa"
    },
    {
      id: "act-3",
      type: "project_completed",
      title: "Foundation phase completed",
      description: "Foundation inspection passed",
      timestamp: new Date("2025-02-15T16:00:00"),
      userId: "user-1",
      userName: "John Smith",
      projectId: "proj-miller-villa"
    },
    {
      id: "act-4",
      type: "client_contacted",
      title: "Weekly progress update sent",
      description: "Sent photos and progress report to client",
      timestamp: new Date("2025-03-10T09:00:00"),
      userId: "user-3",
      userName: "Sarah Johnson",
      projectId: "proj-miller-villa"
    },
    {
      id: "act-5",
      type: "estimate_sent",
      title: "Change order estimate sent",
      description: "Additional bathroom in basement",
      timestamp: new Date("2025-03-08T11:30:00"),
      userId: "user-1",
      userName: "John Smith",
      projectId: "proj-miller-villa"
    }
  ],

  transactions: [
    {
      id: "trans-1",
      date: new Date("2025-03-15"),
      itemNumber: "INV-2025-001",
      description: "Progress Payment #2",
      type: "invoice",
      amount: 45000
    },
    {
      id: "trans-2",
      date: new Date("2025-03-08"),
      itemNumber: "CHG-001",
      description: "Additional Bathroom - Basement",
      type: "change-order",
      amount: 12500
    },
    {
      id: "trans-3",
      date: new Date("2025-02-15"),
      itemNumber: "INV-2025-002",
      description: "Foundation Completion",
      type: "invoice",
      amount: 35000
    },
    {
      id: "trans-4",
      date: new Date("2025-02-01"),
      itemNumber: "PAY-001",
      description: "Client Payment - Deposit",
      type: "payment",
      amount: -50000
    },
    {
      id: "trans-5",
      date: new Date("2025-01-15"),
      itemNumber: "INV-2025-003",
      description: "Initial Mobilization",
      type: "invoice",
      amount: 15000
    }
  ],

  documents: [
    {
      id: "doc-1",
      name: "Construction Plans v2.pdf",
      type: "pdf",
      size: 2457600, // 2.4MB
      uploadedAt: new Date("2025-03-10"),
      uploadedBy: "John Smith"
    },
    {
      id: "doc-2",
      name: "3D Print Schedule.xlsx",
      type: "spreadsheet",
      size: 524288, // 512KB
      uploadedAt: new Date("2025-03-05"),
      uploadedBy: "Mike Davis"
    },
    {
      id: "doc-3",
      name: "Foundation Inspection Report.pdf",
      type: "pdf",
      size: 1048576, // 1MB
      uploadedAt: new Date("2025-02-16"),
      uploadedBy: "Sarah Johnson"
    },
    {
      id: "doc-4",
      name: "Material Specifications.docx",
      type: "document",
      size: 786432, // 768KB
      uploadedAt: new Date("2025-01-20"),
      uploadedBy: "John Smith"
    },
    {
      id: "doc-5",
      name: "Site Photos - March.zip",
      type: "archive",
      size: 15728640, // 15MB
      uploadedAt: new Date("2025-03-12"),
      uploadedBy: "Mike Davis"
    }
  ],

  budgetChartData: [
    { date: "Jan", projected: 15000, actual: 15000 },
    { date: "Feb", projected: 50000, actual: 52000 },
    { date: "Mar", projected: 95000, actual: 97500 },
    { date: "Apr", projected: 120000, actual: null },
    { date: "May", projected: 140000, actual: null },
    { date: "Jun", projected: 160000, actual: null },
    { date: "Jul", projected: 175000, actual: null },
    { date: "Aug", projected: 190000, actual: null },
    { date: "Sep", projected: 200000, actual: null },
    { date: "Oct", projected: 210000, actual: null },
    { date: "Nov", projected: 215000, actual: null },
    { date: "Dec", projected: 216910, actual: null }
  ]
}

// Type definitions for additional data
interface Transaction {
  id: string
  date: Date
  itemNumber: string
  description: string
  type: 'invoice' | 'payment' | 'change-order'
  amount: number
}

interface Document {
  id: string
  name: string
  type: 'pdf' | 'spreadsheet' | 'document' | 'image' | 'archive'
  size: number
  uploadedAt: Date
  uploadedBy: string
}

interface ChartPoint {
  date: string
  projected: number
  actual: number | null
}

// Helper to calculate current budget status
export const getBudgetStatus = () => {
  const spent = MOCK_PROJECT_DETAIL.budget.actual || 0
  const total = MOCK_PROJECT_DETAIL.budget.estimated
  const percentage = Math.round((spent / total) * 100)
  const remaining = total - spent
  
  return {
    spent,
    total,
    percentage,
    remaining,
    isUnderBudget: spent < total
  }
}

// Helper to calculate schedule status
export const getScheduleStatus = () => {
  const start = new Date("2025-01-01")
  const today = new Date() // Use actual current date
  const end = new Date("2025-12-26")
  
  const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  const currentDay = Math.ceil((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  
  return {
    currentDay,
    totalDays,
    status: "on-track" as const,
    completionDate: end,
    daysRemaining: totalDays - currentDay
  }
}