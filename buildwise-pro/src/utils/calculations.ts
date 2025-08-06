import { type EstimateLineItem, type EstimateSection, type Project } from '@/types'

export const calculateSectionSubtotal = (items: EstimateLineItem[]): number => {
  return items.reduce((sum, item) => sum + item.total, 0)
}

export const calculateEstimateSubtotal = (sections: EstimateSection[]): number => {
  return sections.reduce((sum, section) => sum + section.subtotal, 0)
}

export const calculateEstimateTotal = (
  subtotal: number,
  overhead: number,
  profit: number,
  tax: number
): number => {
  const withOverhead = subtotal * (1 + overhead / 100)
  const withProfit = withOverhead * (1 + profit / 100)
  const withTax = withProfit * (1 + tax / 100)
  return withTax
}

export const calculateProfitMargin = (revenue: number, costs: number): number => {
  if (revenue === 0) return 0
  return (revenue - costs) / revenue
}

export const calculateProjectDuration = (startDate: Date, endDate: Date): number => {
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export const calculateProjectProgress = (project: Project): number => {
  if (project.status === 'completed') return 100
  if (project.status === 'draft' || project.status === 'sent') return 0
  
  const phases = project.timeline.phases
  const totalPhases = phases.length
  const completedPhases = phases.filter(p => p.status === 'completed').length
  const activePhase = phases.find(p => p.status === 'active')
  
  const baseProgress = (completedPhases / totalPhases) * 100
  const activeProgress = activePhase ? (activePhase.progress / 100) * (100 / totalPhases) : 0
  
  return Math.round(baseProgress + activeProgress)
}

export const calculateMaterialNeeds = (
  squareFootage: number,
  constructionType: string
): { material: string; quantity: number; unit: string }[] => {
  const multipliers: Record<string, number> = {
    traditional: 1,
    modular: 0.8,
    steel: 0.9,
    timber: 1.1,
    concrete: 1.2,
  }
  
  const multiplier = multipliers[constructionType] || 1
  
  return [
    {
      material: 'Lumber (2x4)',
      quantity: Math.ceil((squareFootage / 16) * multiplier),
      unit: 'pieces',
    },
    {
      material: 'Plywood',
      quantity: Math.ceil((squareFootage / 32) * multiplier),
      unit: 'sheets',
    },
    {
      material: 'Concrete',
      quantity: Math.ceil((squareFootage / 80) * multiplier),
      unit: 'cubic yards',
    },
    {
      material: 'Roofing Material',
      quantity: Math.ceil((squareFootage * 1.15) * multiplier),
      unit: 'sq ft',
    },
    {
      material: 'Insulation',
      quantity: Math.ceil(squareFootage * multiplier),
      unit: 'sq ft',
    },
  ]
}

export const calculateROI = (investment: number, returns: number): number => {
  if (investment === 0) return 0
  return ((returns - investment) / investment) * 100
}

export const calculateBreakEvenPoint = (
  fixedCosts: number,
  variableCostPerUnit: number,
  pricePerUnit: number
): number => {
  const contribution = pricePerUnit - variableCostPerUnit
  if (contribution <= 0) return Infinity
  return Math.ceil(fixedCosts / contribution)
}

export const calculateCompoundGrowth = (
  principal: number,
  rate: number,
  periods: number
): number => {
  return principal * Math.pow(1 + rate, periods)
}