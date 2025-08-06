import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  DollarSign,
  Package,
  Download,
  RefreshCw,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Zap
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts'
import { PageContainer } from '@/components/common/PageContainer'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { useProjectStore } from '@/stores/projectStore'
import { useEstimateStore } from '@/stores/estimateStore'
import { useMaterialStore } from '@/stores/materialStore'
import { formatCurrency } from '@/utils/formatters'
import { staggerContainer, staggerItem } from '@/animations/variants'
import CountUp from 'react-countup'

// Time period options
const TIME_PERIODS = [
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
  { value: '1y', label: 'Last Year' },
]

// Chart colors
const COLORS = {
  primary: '#1E40AF',
  secondary: '#8B5CF6',
  success: '#16A34A',
  warning: '#F59E0B',
  danger: '#DC2626',
  info: '#06B6D4',
}

const CHART_COLORS = [
  COLORS.primary,
  COLORS.secondary,
  COLORS.success,
  COLORS.warning,
  COLORS.danger,
  COLORS.info,
]

export default function Analytics() {
  const [timePeriod, setTimePeriod] = useState('30d')
  const [isRefreshing, setIsRefreshing] = useState(false)
  
  const { projects } = useProjectStore()
  const { estimates } = useEstimateStore()
  const { materials } = useMaterialStore()
  
  // Calculate stats
  const stats = {
    totalRevenue: estimates
      .filter(e => e.status === 'accepted')
      .reduce((sum, e) => sum + e.total, 0),
    averageProjectValue: projects.length > 0
      ? projects.reduce((sum, p) => sum + p.budget.estimated, 0) / projects.length
      : 0,
    conversionRate: estimates.length > 0
      ? (estimates.filter(e => e.status === 'accepted').length / estimates.filter(e => ['sent', 'viewed', 'accepted', 'declined'].includes(e.status)).length) * 100
      : 0,
    activeProjects: projects.filter(p => p.status === 'in-progress').length,
  }
  
  // Generate revenue trend data
  const revenueTrendData = Array.from({ length: 12 }, (_, i) => {
    const month = new Date()
    month.setMonth(month.getMonth() - (11 - i))
    return {
      month: month.toLocaleDateString('en', { month: 'short' }),
      revenue: Math.floor(Math.random() * 200000) + 100000,
      estimates: Math.floor(Math.random() * 20) + 10,
    }
  })
  
  // Project type distribution
  const projectTypeData = [
    { name: 'New Construction', value: projects.filter(p => p.type === 'new').length, percentage: 0 },
    { name: 'Renovation', value: projects.filter(p => p.type === 'renovation').length, percentage: 0 },
    { name: 'Addition', value: projects.filter(p => p.type === 'addition').length, percentage: 0 },
    { name: 'Commercial', value: projects.filter(p => p.type === 'commercial').length, percentage: 0 },
  ].map(item => ({
    ...item,
    percentage: projects.length > 0 ? (item.value / projects.length) * 100 : 0,
  }))
  
  // Material cost trends
  const materialCostData = Array.from({ length: 6 }, (_, i) => {
    const month = new Date()
    month.setMonth(month.getMonth() - (5 - i))
    return {
      month: month.toLocaleDateString('en', { month: 'short' }),
      lumber: 100 + Math.random() * 20,
      concrete: 100 + Math.random() * 15,
      steel: 100 + Math.random() * 25,
      electrical: 100 + Math.random() * 10,
    }
  })
  
  // Performance metrics
  const performanceData = [
    { metric: 'Estimates Sent', value: 85, target: 80 },
    { metric: 'Win Rate', value: stats.conversionRate, target: 30 },
    { metric: 'On-Time Delivery', value: 92, target: 90 },
    { metric: 'Client Satisfaction', value: 88, target: 85 },
    { metric: 'Profit Margin', value: 22, target: 20 },
  ]
  
  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }
  
  const handleExport = () => {
    // In a real app, this would export the data
    alert('Export functionality coming soon!')
  }
  
  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
          <p className="text-sm font-medium text-slate-900">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.name.includes('revenue') || entry.name.includes('Revenue') 
                ? formatCurrency(entry.value) 
                : entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }
  
  return (
    <PageContainer>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-h1 font-bold text-slate-900">Analytics Dashboard</h1>
            <p className="text-slate-600 mt-2">Track your business performance and insights</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Time Period Selector */}
            <select
              value={timePeriod}
              onChange={(e) => setTimePeriod(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue/20 focus:border-primary-blue"
            >
              {TIME_PERIODS.map(period => (
                <option key={period.value} value={period.value}>
                  {period.label}
                </option>
              ))}
            </select>
            
            <Button
              variant="secondary"
              icon={RefreshCw}
              onClick={handleRefresh}
              loading={isRefreshing}
            >
              Refresh
            </Button>
            
            <Button
              variant="primary"
              icon={Download}
              onClick={handleExport}
            >
              Export
            </Button>
          </div>
        </div>
        
        {/* Key Metrics */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <motion.div variants={staggerItem}>
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <DollarSign size={24} className="text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-green-600">+12.5%</span>
                </div>
                <p className="text-sm text-slate-600 mb-1">Total Revenue</p>
                <p className="text-2xl font-bold text-slate-900">
                  <CountUp
                    end={stats.totalRevenue}
                    duration={1.5}
                    prefix="$"
                    separator=","
                    decimals={0}
                  />
                </p>
              </div>
            </Card>
          </motion.div>
          
          <motion.div variants={staggerItem}>
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Target size={24} className="text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-blue-600">+8.3%</span>
                </div>
                <p className="text-sm text-slate-600 mb-1">Avg Project Value</p>
                <p className="text-2xl font-bold text-slate-900">
                  <CountUp
                    end={stats.averageProjectValue}
                    duration={1.5}
                    prefix="$"
                    separator=","
                    decimals={0}
                  />
                </p>
              </div>
            </Card>
          </motion.div>
          
          <motion.div variants={staggerItem}>
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <TrendingUp size={24} className="text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-purple-600">+5.2%</span>
                </div>
                <p className="text-sm text-slate-600 mb-1">Conversion Rate</p>
                <p className="text-2xl font-bold text-slate-900">
                  <CountUp
                    end={stats.conversionRate}
                    duration={1.5}
                    suffix="%"
                    decimals={1}
                  />
                </p>
              </div>
            </Card>
          </motion.div>
          
          <motion.div variants={staggerItem}>
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <Activity size={24} className="text-orange-600" />
                  </div>
                  <span className="text-sm font-medium text-orange-600">Active</span>
                </div>
                <p className="text-sm text-slate-600 mb-1">Active Projects</p>
                <p className="text-2xl font-bold text-slate-900">
                  <CountUp end={stats.activeProjects} duration={1.5} />
                </p>
              </div>
            </Card>
          </motion.div>
        </motion.div>
        
        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Trend */}
          <Card className="lg:col-span-2">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <BarChart3 size={20} />
                  Revenue Trend
                </h3>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary-blue rounded-full" />
                    <span className="text-slate-600">Revenue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-accent-orange rounded-full" />
                    <span className="text-slate-600">Estimates</span>
                  </div>
                </div>
              </div>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="revenue"
                      stroke={COLORS.primary}
                      fill={COLORS.primary}
                      fillOpacity={0.1}
                      strokeWidth={2}
                      name="Revenue"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="estimates"
                      stroke={COLORS.warning}
                      strokeWidth={2}
                      dot={{ fill: COLORS.warning }}
                      name="Estimates"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
          
          {/* Project Type Distribution */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-6">
                <PieChart size={20} />
                Project Types
              </h3>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={projectTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {projectTypeData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-2 mt-4">
                {projectTypeData.map((type, index) => (
                  <div key={type.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                      />
                      <span className="text-sm text-slate-600">{type.name}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-900">
                      {type.percentage.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
        
        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Material Cost Trends */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-6">
                <Package size={20} />
                Material Cost Index
              </h3>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={materialCostData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line type="monotone" dataKey="lumber" stroke={COLORS.primary} strokeWidth={2} />
                    <Line type="monotone" dataKey="concrete" stroke={COLORS.secondary} strokeWidth={2} />
                    <Line type="monotone" dataKey="steel" stroke={COLORS.warning} strokeWidth={2} />
                    <Line type="monotone" dataKey="electrical" stroke={COLORS.success} strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
          
          {/* Performance Metrics */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-6">
                <Zap size={20} />
                Performance Metrics
              </h3>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={performanceData}>
                    <PolarGrid stroke="#E5E7EB" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Radar
                      name="Actual"
                      dataKey="value"
                      stroke={COLORS.primary}
                      fill={COLORS.primary}
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <Radar
                      name="Target"
                      dataKey="target"
                      stroke={COLORS.danger}
                      fill={COLORS.danger}
                      fillOpacity={0.1}
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Top Materials Table */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-6">
              <Package size={20} />
              Top Materials by Usage
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">Material</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">Category</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-700">Usage Count</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-700">Total Value</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-700">Avg Price</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.slice(0, 5).map((material) => (
                    <tr key={material.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-slate-900">{material.name}</p>
                          <p className="text-xs text-slate-500">SKU: {material.sku}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {material.category.name}
                      </td>
                      <td className="py-3 px-4 text-sm text-right text-slate-900">
                        {Math.floor(Math.random() * 100) + 20}
                      </td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-slate-900">
                        {formatCurrency(material.price.current * (Math.random() * 100 + 50))}
                      </td>
                      <td className="py-3 px-4 text-sm text-right text-slate-600">
                        {formatCurrency(material.price.current)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  )
}