import { v4 as uuidv4 } from 'uuid'
import { 
  type Client, 
  type Project, 
  type Material, 
  type Activity, 
  type ProjectPhase,
  type MaterialCategory,
  type EstimateSection,
  type EstimateLineItem,
  type Estimate,
  type ChartData,
  type WeatherData
} from '@/types'

// Helper functions
export const randomBetween = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const randomFloat = (min: number, max: number, decimals = 2): number => {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals))
}

export const randomChoice = <T>(choices: T[]): T => {
  return choices[Math.floor(Math.random() * choices.length)]
}

export const weightedRandom = <T>(choices: Array<[T, number]>): T => {
  const total = choices.reduce((sum, [_, weight]) => sum + weight, 0)
  const random = Math.random() * total
  
  let cumulative = 0
  for (const [choice, weight] of choices) {
    cumulative += weight
    if (random <= cumulative) return choice
  }
  
  return choices[0][0]
}

export const normalRandom = (mean: number, stdDev: number): number => {
  const u1 = Math.random()
  const u2 = Math.random()
  const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  return z0 * stdDev + mean
}

// Name generators
const firstNames = ['John', 'Sarah', 'Michael', 'Emma', 'David', 'Lisa', 'Robert', 'Jennifer', 'William', 'Maria', 'James', 'Patricia', 'Richard', 'Elizabeth']
const lastNames = ['Johnson', 'Smith', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Jackson', 'White', 'Harris']
const companyTypes = ['Construction', 'Builders', 'Contracting', 'Development', 'Properties', 'Homes', 'Enterprises']
const projectTypes = ['Residence', 'Estate', 'Home', 'Manor', 'Villa', 'House']

// Material categories
const materialCategories: MaterialCategory[] = [
  { id: 'lumber', name: 'Lumber', icon: 'Package' },
  { id: 'concrete', name: 'Concrete', icon: 'Square' },
  { id: 'roofing', name: 'Roofing', icon: 'Home' },
  { id: 'plumbing', name: 'Plumbing', icon: 'Droplet' },
  { id: 'electrical', name: 'Electrical', icon: 'Zap' },
  { id: 'flooring', name: 'Flooring', icon: 'Grid' },
  { id: 'insulation', name: 'Insulation', icon: 'Shield' },
  { id: 'windows', name: 'Windows & Doors', icon: 'Frame' },
  { id: '3d-printing', name: '3D Printing', icon: 'Printer' },
  { id: 'sips', name: 'SIPs', icon: 'Box' },
]

// Client generator
export const generateClient = (profile?: string): Client => {
  const firstName = randomChoice(firstNames)
  const lastName = randomChoice(lastNames)
  const isCommercial = profile === 'commercial' || Math.random() > 0.7
  
  return {
    id: uuidv4(),
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${randomChoice(['gmail.com', 'outlook.com', 'company.com'])}`,
    phone: `(${randomBetween(200, 999)}) ${randomBetween(200, 999)}-${randomBetween(1000, 9999)}`,
    company: isCommercial ? `${lastName} ${randomChoice(companyTypes)}` : undefined,
    previousProjects: weightedRandom([[0, 40], [1, 30], [2, 20], [3, 10]]),
    totalRevenue: randomBetween(50000, 2000000),
    createdAt: new Date(Date.now() - randomBetween(0, 365) * 24 * 60 * 60 * 1000),
    type: isCommercial ? 'commercial' : 'residential',
  }
}

// Project generator
export const generateProject = (): Project => {
  const type = weightedRandom<Project['type']>([
    ['new', 40],
    ['renovation', 30],
    ['addition', 20],
    ['commercial', 10],
  ])
  
  const status = weightedRandom<Project['status']>([
    ['draft', 15],
    ['sent', 20],
    ['approved', 15],
    ['in-progress', 30],
    ['completed', 15],
    ['cancelled', 5],
  ])
  
  const squareFootage = type === 'commercial' 
    ? randomBetween(5000, 20000)
    : type === 'addition'
    ? randomBetween(500, 2000)
    : randomBetween(1500, 4000)
    
  const budget = squareFootage * randomBetween(150, 350)
  const client = generateClient(type === 'commercial' ? 'commercial' : 'residential')
  
  const startDate = new Date(Date.now() + randomBetween(-90, 180) * 24 * 60 * 60 * 1000)
  const duration = Math.round(normalRandom(120, 30))
  const completionDate = new Date(startDate.getTime() + duration * 24 * 60 * 60 * 1000)
  
  return {
    id: uuidv4(),
    name: `${randomChoice(lastNames)} ${randomChoice(projectTypes)}`,
    client,
    type,
    status,
    address: {
      street: `${randomBetween(100, 9999)} ${randomChoice(['Oak', 'Main', 'Elm', 'Park', 'Washington', 'Lake'])} ${randomChoice(['St', 'Ave', 'Rd', 'Blvd'])}`,
      city: randomChoice(['Springfield', 'Riverside', 'Hillside', 'Lakewood', 'Fairview']),
      state: randomChoice(['CA', 'TX', 'FL', 'NY', 'IL', 'PA']),
      zip: randomBetween(10000, 99999).toString(),
    },
    constructionType: randomChoice(['traditional', 'modular', 'steel', 'timber', 'concrete']),
    specs: {
      squareFootage,
      stories: weightedRandom([[1, 60], [2, 35], [3, 5]]),
      bedrooms: type === 'commercial' ? undefined : randomBetween(2, 5),
      bathrooms: type === 'commercial' ? undefined : randomBetween(1, 4),
      garage: type === 'commercial' ? undefined : randomChoice(['none', '1-car', '2-car', '3-car']),
      basement: Math.random() > 0.6,
    },
    timeline: {
      startDate,
      completionDate,
      phases: generateProjectPhases(startDate, completionDate),
    },
    budget: {
      estimated: budget,
      actual: status === 'completed' ? budget * randomFloat(0.9, 1.1) : undefined,
      breakdown: generateBudgetBreakdown(),
    },
    profitMargin: randomFloat(0.15, 0.35),
    createdAt: new Date(Date.now() - randomBetween(0, 180) * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - randomBetween(0, 30) * 24 * 60 * 60 * 1000),
  }
}

// Project phases generator
export const generateProjectPhases = (startDate: Date, endDate: Date): ProjectPhase[] => {
  const phases = [
    'Foundation',
    'Framing',
    'Roofing',
    'Electrical & Plumbing',
    'Insulation & Drywall',
    'Flooring',
    'Finishing',
  ]
  
  const totalDuration = endDate.getTime() - startDate.getTime()
  const phaseDuration = totalDuration / phases.length
  
  return phases.map((name, index) => ({
    id: uuidv4(),
    name,
    startDate: new Date(startDate.getTime() + phaseDuration * index),
    endDate: new Date(startDate.getTime() + phaseDuration * (index + 1)),
    status: index === 0 ? 'active' : 'pending',
    progress: index === 0 ? randomBetween(20, 80) : 0,
  }))
}

// Budget breakdown generator
export const generateBudgetBreakdown = (): { category: string; amount: number; percentage: number }[] => {
  const categories = [
    { name: 'Materials', range: [30, 40] },
    { name: 'Labor', range: [25, 35] },
    { name: 'Equipment', range: [5, 10] },
    { name: 'Permits', range: [2, 5] },
    { name: 'Subcontractors', range: [10, 20] },
    { name: 'Other', range: [5, 10] },
  ]
  
  const percentages = categories.map(cat => ({
    category: cat.name,
    percentage: randomBetween(cat.range[0], cat.range[1]),
  }))
  
  // Normalize to 100%
  const total = percentages.reduce((sum, item) => sum + item.percentage, 0)
  
  return percentages.map(item => ({
    ...item,
    percentage: Math.round((item.percentage / total) * 100),
    amount: 0, // Will be calculated based on project budget
  }))
}

// Material generator
export const generateMaterial = (category?: MaterialCategory): Material => {
  const cat = category || randomChoice(materialCategories)
  
  const materials: Record<string, { names: string[], units: Material['unit'][], priceRange: [number, number] }> = {
    lumber: {
      names: ['2x4x8 Stud', '2x6x8 Stud', '2x8x10 Joist', '4x4x8 Post', 'Plywood 3/4"', 'OSB 7/16"'],
      units: ['piece', 'piece', 'piece', 'piece', 'sqft', 'sqft'],
      priceRange: [3, 50],
    },
    concrete: {
      names: ['Ready Mix Concrete', 'Rebar #4', 'Wire Mesh', 'Concrete Block', 'Mortar Mix'],
      units: ['cubic yard', 'lf', 'sqft', 'piece', 'bag'],
      priceRange: [100, 200],
    },
    roofing: {
      names: ['Asphalt Shingles', 'Metal Roofing', 'Underlayment', 'Ridge Cap', 'Flashing'],
      units: ['sqft', 'sqft', 'sqft', 'lf', 'lf'],
      priceRange: [1, 10],
    },
    plumbing: {
      names: ['PVC Pipe 2"', 'Copper Pipe 1/2"', 'Shut-off Valve', 'P-Trap', 'Faucet'],
      units: ['lf', 'lf', 'piece', 'piece', 'piece'],
      priceRange: [2, 200],
    },
    electrical: {
      names: ['12 AWG Wire', '14 AWG Wire', 'Outlet Box', 'Circuit Breaker', 'Light Switch', 'GFCI Outlet'],
      units: ['lf', 'lf', 'piece', 'piece', 'piece', 'piece'],
      priceRange: [0.5, 50],
    },
    flooring: {
      names: ['Hardwood Flooring', 'Laminate Flooring', 'Vinyl Plank', 'Ceramic Tile', 'Carpet', 'Underlayment'],
      units: ['sqft', 'sqft', 'sqft', 'sqft', 'sqft', 'sqft'],
      priceRange: [2, 15],
    },
    insulation: {
      names: ['R-13 Fiberglass', 'R-19 Fiberglass', 'Spray Foam', 'Rigid Foam Board', 'Mineral Wool', 'Vapor Barrier'],
      units: ['sqft', 'sqft', 'sqft', 'sqft', 'sqft', 'sqft'],
      priceRange: [0.5, 3],
    },
    windows: {
      names: ['Double Hung Window', 'Casement Window', 'Sliding Glass Door', 'Entry Door', 'French Door', 'Skylight'],
      units: ['piece', 'piece', 'piece', 'piece', 'piece', 'piece'],
      priceRange: [200, 2000],
    },
    '3d-printing': {
      names: ['Concrete Mix (3D)', 'Polymer Filament', 'Steel Reinforcement', 'Nozzle Assembly', 'Print Head', 'Bonding Agent'],
      units: ['cubic yard', 'ton', 'lf', 'piece', 'piece', 'gallon'],
      priceRange: [150, 500],
    },
    sips: {
      names: ['4" SIP Panel', '6" SIP Panel', '8" SIP Panel', '10" SIP Panel', 'SIP Tape', 'SIP Screws', 'Spline Material'],
      units: ['sqft', 'sqft', 'sqft', 'sqft', 'lf', 'piece', 'lf'],
      priceRange: [4, 15],
    },
  }
  
  const categoryData = materials[cat.id] || materials.lumber
  const nameIndex = randomBetween(0, categoryData.names.length - 1)
  const basePrice = randomFloat(...categoryData.priceRange)
  
  // Generate price history
  const priceHistory: { date: Date; price: number }[] = []
  let currentPrice = basePrice
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)
    currentPrice = currentPrice * randomFloat(0.95, 1.05)
    priceHistory.push({ date, price: currentPrice })
  }
  
  return {
    id: uuidv4(),
    name: categoryData.names[nameIndex],
    sku: `${cat.id.toUpperCase()}-${randomBetween(1000, 9999)}`,
    category: cat,
    supplier: randomChoice(['Home Depot Pro', 'Lowes Pro', 'ABC Supply', 'Ferguson', 'Grainger']),
    unit: categoryData.units[nameIndex],
    price: {
      current: currentPrice,
      previous: priceHistory[priceHistory.length - 2]?.price,
      history: priceHistory,
    },
    stock: {
      available: randomBetween(0, 1000),
      status: weightedRandom([['in-stock', 70], ['low-stock', 20], ['out-of-stock', 5], ['special-order', 5]]),
    },
    leadTime: weightedRandom([[0, 60], [1, 20], [3, 10], [7, 10]]),
    tags: [cat.name, 'construction', randomChoice(['popular', 'eco-friendly', 'premium', 'contractor-grade'])],
  }
}

// Activity generator
export const generateActivity = (): Activity => {
  const types: Activity['type'][] = [
    'project_created',
    'estimate_sent', 
    'payment_received',
    'material_ordered',
    'project_completed',
    'client_contacted'
  ]
  
  const type = randomChoice(types)
  const userName = `${randomChoice(firstNames)} ${randomChoice(lastNames)}`
  
  const titles: Record<Activity['type'], string[]> = {
    project_created: ['New project created', 'Project draft started'],
    estimate_sent: ['Estimate sent to client', 'Quote delivered'],
    payment_received: ['Payment received', 'Invoice paid'],
    material_ordered: ['Materials ordered', 'Supply order placed'],
    project_completed: ['Project completed', 'Construction finished'],
    client_contacted: ['Client follow-up', 'Client meeting scheduled'],
  }
  
  return {
    id: uuidv4(),
    type,
    title: randomChoice(titles[type]),
    timestamp: new Date(Date.now() - randomBetween(0, 48) * 60 * 60 * 1000),
    userId: uuidv4(),
    userName,
    projectId: Math.random() > 0.3 ? uuidv4() : undefined,
  }
}

// Weather generator
export const generateWeatherData = (): WeatherData => {
  const conditions: WeatherData['condition'][] = ['sunny', 'partly-cloudy', 'cloudy', 'rainy', 'stormy']
  const currentCondition = randomChoice(conditions)
  const temperature = randomBetween(65, 85)
  
  const forecast = Array.from({ length: 5 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i + 1)
    
    return {
      date,
      high: temperature + randomBetween(-5, 10),
      low: temperature - randomBetween(10, 20),
      condition: randomChoice(conditions),
      precipitation: randomBetween(0, 70),
    }
  })
  
  const alerts = Math.random() > 0.8 
    ? [randomChoice(['High winds expected tomorrow', 'Heavy rain warning', 'Heat advisory in effect'])]
    : []
  
  return {
    temperature,
    condition: currentCondition,
    humidity: randomBetween(40, 80),
    windSpeed: randomBetween(5, 25),
    forecast,
    alerts,
  }
}

// Generate time series data
export const generateTimeSeries = (days: number, baseValue: number = 100000): ChartData[] => {
  const data: ChartData[] = []
  let value = baseValue
  
  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    
    // Trend + seasonality + noise
    const trend = i * (baseValue * 0.001) // 0.1% daily growth
    const seasonality = Math.sin(i / 30) * (baseValue * 0.1) // 10% monthly cycle
    const noise = normalRandom(0, baseValue * 0.05) // 5% daily variation
    
    value = baseValue + trend + seasonality + noise
    
    data.push({
      date,
      value: Math.max(0, Math.round(value)),
    })
  }
  
  return data
}

// Generate complete project dataset
export const generateProjectDataset = (count: number = 20): Project[] => {
  return Array.from({ length: count }, generateProject)
}

// Generate complete material dataset
export const generateMaterialDataset = (count: number = 100): Material[] => {
  const materials: Material[] = []
  
  materialCategories.forEach(category => {
    const categoryCount = Math.floor(count / materialCategories.length)
    for (let i = 0; i < categoryCount; i++) {
      materials.push(generateMaterial(category))
    }
  })
  
  return materials
}

// Generate estimate for a project
export const generateEstimate = (project: Project): Estimate => {
  const sections: EstimateSection[] = [
    { name: 'Foundation', color: '#3B82F6', items: [], subtotal: 0, order: 1 },
    { name: 'Framing', color: '#10B981', items: [], subtotal: 0, order: 2 },
    { name: 'Roofing', color: '#F59E0B', items: [], subtotal: 0, order: 3 },
    { name: 'Electrical', color: '#8B5CF6', items: [], subtotal: 0, order: 4 },
    { name: 'Plumbing', color: '#EF4444', items: [], subtotal: 0, order: 5 },
    { name: 'Finishing', color: '#06B6D4', items: [], subtotal: 0, order: 6 },
  ].map(section => ({
    ...section,
    id: uuidv4(),
  }))
  
  // Generate items for each section
  sections.forEach(section => {
    const itemCount = randomBetween(3, 8)
    
    for (let i = 0; i < itemCount; i++) {
      const quantity = randomBetween(1, 100)
      const unitPrice = randomFloat(10, 500)
      
      const item: EstimateLineItem = {
        id: uuidv4(),
        description: `${section.name} Item ${i + 1}`,
        quantity,
        unit: randomChoice(['piece', 'sqft', 'lf', 'hours']),
        unitPrice,
        total: quantity * unitPrice,
      }
      
      section.items.push(item)
      section.subtotal += item.total
    }
  })
  
  const subtotal = sections.reduce((sum, section) => sum + section.subtotal, 0)
  const overhead = 10 // 10%
  const profit = 20 // 20%
  const tax = 8.5 // 8.5%
  
  const total = subtotal * (1 + overhead / 100) * (1 + profit / 100) * (1 + tax / 100)
  
  const lineItems = sections.flatMap(section => section.items)
  const year = new Date().getFullYear()
  const estimateNumber = `EST-${year}-${String(randomBetween(1, 9999)).padStart(4, '0')}`
  
  const createdAt = new Date(Date.now() - randomBetween(0, 90) * 24 * 60 * 60 * 1000)
  const statuses: Estimate['status'][] = ['draft', 'sent', 'viewed', 'accepted', 'declined', 'expired']
  const status = randomChoice(statuses)
  
  let sentAt: Date | undefined
  let viewedAt: Date | undefined
  
  if (status !== 'draft') {
    sentAt = new Date(createdAt.getTime() + randomBetween(1, 7) * 24 * 60 * 60 * 1000)
    
    if (['viewed', 'accepted', 'declined'].includes(status)) {
      viewedAt = new Date(sentAt.getTime() + randomBetween(1, 5) * 24 * 60 * 60 * 1000)
    }
  }
  
  const discount = Math.random() > 0.7 ? {
    type: randomChoice<'percentage' | 'fixed'>(['percentage', 'fixed']),
    percentage: randomChoice([5, 10, 15]),
    amount: subtotal * (randomChoice([5, 10, 15]) / 100)
  } : undefined
  
  const finalTotal = discount 
    ? total - discount.amount
    : total

  return {
    id: uuidv4(),
    number: estimateNumber,
    projectId: project.id,
    project,
    version: 1,
    status,
    sections,
    lineItems,
    subtotal,
    overhead,
    profit,
    tax: subtotal * (tax / 100),
    discount,
    total: finalTotal,
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    createdAt,
    updatedAt: new Date(),
    sentAt,
    viewedAt,
    notes: 'All materials and labor costs are subject to market conditions.',
  }
}

export const generateEstimates = (count: number): Estimate[] => {
  const projects = generateProjectDataset(count * 2) // Generate more projects than estimates
  const estimates: Estimate[] = []
  
  for (let i = 0; i < count; i++) {
    const project = projects[randomBetween(0, projects.length - 1)]
    estimates.push(generateEstimate(project))
  }
  
  return estimates
}

// Generate multiple clients
export const generateClients = (count: number): Client[] => {
  const clients: Client[] = []
  
  for (let i = 0; i < count; i++) {
    const profile = weightedRandom([
      ['residential', 60],
      ['commercial', 30],
      ['industrial', 10],
    ])
    clients.push(generateClient(profile))
  }
  
  return clients
}