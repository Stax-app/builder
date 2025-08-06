## 📄 File 5: `MOCK_DATA_SYSTEM.md`

```markdown
# Mock Data System

## 🎯 Purpose
Create believable, dynamic-feeling data that makes the demo feel like a real, active business application.

## 📊 Data Generation Rules

### 1. Realistic Patterns
```typescript
// Price variations follow real patterns
const generatePrice = (basePrice: number): number => {
  const seasonalMultiplier = getSeason() === 'summer' ? 1.15 : 1.0;
  const randomVariation = 0.9 + Math.random() * 0.2; // ±10%
  return basePrice * seasonalMultiplier * randomVariation;
};

// Dates cluster around business days
const generateProjectDate = (): Date => {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * 90));
  
  // Skip weekends
  while (date.getDay() === 0 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }
  
  return date;
};
2. Coherent Relationships
typescript// Project size affects timeline
const estimateTimeline = (sqft: number): number => {
  const baseDays = 90;
  const sizeMultiplier = sqft / 2000;
  return Math.round(baseDays * sizeMultiplier);
};

// Client history affects win rate
const calculateWinProbability = (client: Client): number => {
  if (client.previousProjects > 3) return 0.85;
  if (client.previousProjects > 0) return 0.70;
  return 0.45;
};
🏗️ Core Data Models
Projects Dataset
typescriptconst projectTemplates = [
  {
    type: 'luxury-home',
    sqftRange: [3500, 5000],
    budgetMultiplier: 250, // per sqft
    typicalRooms: { bedrooms: [4, 5], bathrooms: [3, 4] },
    clientProfile: 'high-net-worth',
  },
  {
    type: 'starter-home',
    sqftRange: [1200, 1800],
    budgetMultiplier: 150,
    typicalRooms: { bedrooms: [2, 3], bathrooms: [1, 2] },
    clientProfile: 'young-family',
  },
  // ... more templates
];

// Generate coherent project
const generateProject = (): Project => {
  const template = randomChoice(projectTemplates);
  const sqft = randomBetween(...template.sqftRange);
  
  return {
    id: generateId(),
    name: `${randomChoice(lastNames)} ${randomChoice(['Residence', 'Estate', 'Home'])}`,
    type: template.type,
    sqft,
    budget: sqft * template.budgetMultiplier * randomBetween(0.9, 1.1),
    rooms: generateRooms(template.typicalRooms),
    client: generateClient(template.clientProfile),
    // ... more fields
  };
};
Materials Database
typescriptconst materialCategories = {
  lumber: {
    baseItems: [
      { name: '2x4x8 Stud', basePricePerUnit: 3.97, unit: 'piece' },
      { name: '2x6x8 Stud', basePricePerUnit: 5.47, unit: 'piece' },
      // ... more
    ],
    priceVolatility: 0.15, // 15% price swings
    seasonalPattern: 'higher-summer',
  },
  concrete: {
    baseItems: [
      { name: 'Ready Mix Concrete', basePricePerUnit: 150, unit: 'cubic yard' },
      // ... more
    ],
    priceVolatility: 0.08,
    seasonalPattern: 'stable',
  },
  // ... more categories
};
Client Profiles
typescriptconst clientProfiles = {
  'high-net-worth': {
    names: ['Wellington', 'Ashford', 'Sterling', 'Blackwood'],
    emailDomains: ['company.com', 'investments.com'],
    projectFrequency: 'multiple',
    budgetSensitivity: 'low',
    qualityExpectation: 'premium',
  },
  'young-family': {
    names: ['Johnson', 'Smith', 'Davis', 'Miller'],
    emailDomains: ['gmail.com', 'yahoo.com'],
    projectFrequency: 'single',
    budgetSensitivity: 'high',
    qualityExpectation: 'value',
  },
  // ... more profiles
};
📈 Dynamic Data Behaviors
Time-Based Changes
typescript// Prices change daily
const getDynamicPrice = (material: Material): number => {
  const daysSinceEpoch = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  const priceWave = Math.sin(daysSinceEpoch * 0.1) * material.priceVolatility;
  return material.basePrice * (1 + priceWave);
};

// Activity varies by time of day
const generateRecentActivity = (): Activity[] => {
  const hour = new Date().getHours();
  const activityLevel = hour >= 9 && hour <= 17 ? 'high' : 'low';
  const count = activityLevel === 'high' ? randomBetween(5, 10) : randomBetween(1, 3);
  
  return Array.from({ length: count }, generateActivity);
};
Intelligent Relationships
typescript// Materials relate to project type
const getMaterialsForProject = (project: Project): Material[] => {
  const materials = [];
  
  // Base materials everyone needs
  materials.push(...getBaseMaterials());
  
  // Type-specific materials
  switch (project.constructionType) {
    case 'luxury':
      materials.push(...getLuxuryMaterials());
      break;
    case 'eco-friendly':
      materials.push(...getEcoMaterials());
      break;
  }
  
  // Size-based quantities
  materials.forEach(m => {
    m.quantity = calculateQuantity(m, project.sqft);
  });
  
  return materials;
};
🎲 Randomization Strategies
Weighted Random Selection
typescriptconst weightedRandom = <T>(choices: Array<[T, number]>): T => {
  const total = choices.reduce((sum, [_, weight]) => sum + weight, 0);
  const random = Math.random() * total;
  
  let cumulative = 0;
  for (const [choice, weight] of choices) {
    cumulative += weight;
    if (random <= cumulative) return choice;
  }
  
  return choices[0][0];
};

// Usage
const projectStatus = weightedRandom([
  ['draft', 30],
  ['sent', 25],
  ['approved', 20],
  ['in-progress', 15],
  ['completed', 10],
]);
Realistic Distributions
typescript// Normal distribution for natural variation
const normalRandom = (mean: number, stdDev: number): number => {
  const u1 = Math.random();
  const u2 = Math.random();
  const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return z0 * stdDev + mean;
};

// Project durations cluster around typical values
const projectDuration = Math.round(normalRandom(120, 30)); // 120 days ± 30
🎭 Demo Scenarios
Preset Scenarios
typescriptconst demoScenarios = {
  'busy-contractor': {
    projects: 25,
    activeProjects: 8,
    recentActivity: 'high',
    winRate: 0.75,
    averageMargin: 0.22,
  },
  'new-business': {
    projects: 5,
    activeProjects: 2,
    recentActivity: 'low',
    winRate: 0.40,
    averageMargin: 0.15,
  },
  'specialized-builder': {
    projects: 15,
    activeProjects: 4,
    recentActivity: 'medium',
    winRate: 0.85,
    averageMargin: 0.30,
  },
};
Story-Driven Data
typescript// Create narrative through data
const generateProjectStory = (): ProjectStory => {
  const story = randomChoice(['success', 'challenge', 'growth']);
  
  switch (story) {
    case 'success':
      return {
        timeline: 'ahead-of-schedule',
        budget: 'under-budget',
        clientSatisfaction: 'excellent',
        profitMargin: 0.28,
      };
    case 'challenge':
      return {
        timeline: 'delayed',
        budget: 'over-budget',
        clientSatisfaction: 'concerned',
        profitMargin: 0.08,
        issues: ['weather delays', 'material shortage'],
      };
  }
};
🔄 Data Persistence
Local Storage Strategy
typescript// Save generated data for consistency
const dataCache = {
  save: (key: string, data: any) => {
    localStorage.setItem(`buildwise_${key}`, JSON.stringify({
      data,
      timestamp: Date.now(),
    }));
  },
  
  load: (key: string, maxAge = 3600000) => { // 1 hour default
    const cached = localStorage.getItem(`buildwise_${key}`);
    if (!cached) return null;
    
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp > maxAge) return null;
    
    return data;
  },
};
Session Continuity
typescript// Maintain state across refreshes
const getOrGenerateProjects = (): Project[] => {
  const cached = dataCache.load('projects');
  if (cached) return cached;
  
  const projects = generateProjectSet();
  dataCache.save('projects', projects);
  return projects;
};
📊 Analytics Data
Metric Generation
typescriptconst generateAnalytics = (projects: Project[]): Analytics => {
  return {
    revenue: {
      current: sumProjectValues(currentMonthProjects),
      previous: sumProjectValues(previousMonthProjects),
      trend: calculateTrend(current, previous),
      forecast: generateForecast(historicalData),
    },
    profitability: {
      byProjectType: groupByType(projects).map(calculateMargin),
      byClient: groupByClient(projects).map(calculateMargin),
      overall: calculateOverallMargin(projects),
    },
    efficiency: {
      estimateAccuracy: normalRandom(0.92, 0.05), // 92% ± 5%
      winRate: calculateWinRate(projects),
      averageDuration: calculateAverageDuration(projects),
    },
  };
};
Chart Data Patterns
typescript// Realistic time series
const generateTimeSeries = (days: number): ChartData[] => {
  const data = [];
  let value = 100000; // Starting value
  
  for (let i = 0; i < days; i++) {
    // Trend + seasonality + noise
    const trend = i * 500; // Growth
    const seasonality = Math.sin(i / 30) * 10000; // Monthly cycle
    const noise = normalRandom(0, 5000); // Daily variation
    
    value = 100000 + trend + seasonality + noise;
    
    data.push({
      date: subDays(new Date(), days - i),
      value: Math.max(0, value),
    });
  }
  
  return data;
};
🎨 Visual Data Hints
Status Indicators
typescriptconst getStatusColor = (status: string): string => {
  const colors = {
    'draft': 'slate',
    'sent': 'blue',
    'approved': 'green',
    'in-progress': 'orange',
    'completed': 'purple',
    'cancelled': 'red',
  };
  return colors[status] || 'gray';
};

const getHealthIndicator = (margin: number): HealthStatus => {
  if (margin > 0.25) return { color: 'green', icon: 'trending-up' };
  if (margin > 0.15) return { color: 'yellow', icon: 'minus' };
  return { color: 'red', icon: 'trending-down' };
};
Fake Real-Time Updates
typescript// Simulate live data
const useRealtimeActivity = () => {
  const [activities, setActivities] = useState(generateRecentActivity());
  
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add new activity
      if (Math.random() > 0.7) {
        setActivities(prev => [
          generateActivity(),
          ...prev.slice(0, 9), // Keep last 10
        ]);
      }
    }, 5000); // Every 5 seconds
    
    return () => clearInterval(interval);
  }, []);
  
  return activities;
};
🎯 Demo Data Best Practices

Consistency: Related data should make sense together
Variety: Don't repeat patterns too obviously
Realism: Use actual construction terms and prices
Performance: Pre-generate expensive calculations
Persistence: Save state to survive refreshes
Dynamism: Change data subtly over time

Remember: The goal is to make users forget it's fake data!