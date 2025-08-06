import { motion } from 'framer-motion'
import { 
  Area,
  AreaChart,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  ReferenceLine
} from 'recharts'
import { 
  FileText, 
  Send, 
  DollarSign, 
  Package, 
  CheckCircle2, 
  MessageCircle,
  Clock
} from 'lucide-react'
import { Card, CardHeader, CardTitle } from '@/components/common/Card'
import { Skeleton } from '@/components/common/Skeleton'
import { formatCurrency, formatRelativeTime } from '@/utils/formatters'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/lib/utils'
import { type Activity } from '@/types'

interface OverviewTabProps {
  projectId: string
  activities: Activity[]
  budgetChartData: any[]
}

const activityIcons: Record<Activity['type'], { icon: any; color: string }> = {
  project_created: { icon: FileText, color: 'text-blue-600 bg-blue-50' },
  estimate_sent: { icon: Send, color: 'text-purple-600 bg-purple-50' },
  payment_received: { icon: DollarSign, color: 'text-green-600 bg-green-50' },
  material_ordered: { icon: Package, color: 'text-orange-600 bg-orange-50' },
  project_completed: { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
  client_contacted: { icon: MessageCircle, color: 'text-neutral-600 bg-neutral-50' },
}

export function OverviewTab({ projectId, activities, budgetChartData }: OverviewTabProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-subtle border border-neutral-100">
          <p className="text-sm font-medium text-primary-charcoal mb-2">{label}</p>
          {payload[0].value && (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-primary-navy" />
              <span className="text-neutral-600">Actual:</span>
              <span className="font-semibold">{formatCurrency(payload[0].value)}</span>
            </div>
          )}
          {payload[1] && payload[1].value && (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-neutral-400" />
              <span className="text-neutral-600">Projected:</span>
              <span className="font-semibold">{formatCurrency(payload[1].value)}</span>
            </div>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      {/* Recent Activity Timeline */}
      <motion.div variants={fadeInUp}>
        <Card className="h-[600px] flex flex-col">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          
          <div className="flex-1 px-6 pb-6 overflow-y-auto custom-scrollbar">
            {activities.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Clock className="w-12 h-12 text-neutral-300 mb-3" />
                <p className="text-neutral-500">No activity yet</p>
                <p className="text-sm text-neutral-400 mt-1">
                  Project activities will appear here
                </p>
              </div>
            ) : (
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="space-y-4"
              >
                {activities.map((activity, index) => {
                  const { icon: Icon, color } = activityIcons[activity.type]
                  
                  return (
                    <motion.div
                      key={activity.id}
                      variants={staggerItem}
                      className="relative flex gap-3"
                    >
                      {/* Timeline line */}
                      {index < activities.length - 1 && (
                        <div className="absolute left-4 top-10 bottom-0 w-px bg-neutral-200" />
                      )}
                      
                      {/* Icon */}
                      <div className={cn('w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center', color)}>
                        <Icon size={16} />
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-primary-charcoal">
                          {activity.title}
                        </p>
                        {activity.description && (
                          <p className="text-sm text-neutral-600 mt-0.5">
                            {activity.description}
                          </p>
                        )}
                        <p className="text-xs text-neutral-400 mt-1">
                          {activity.userName} • {formatRelativeTime(activity.timestamp)}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Budget Burn-Down Chart */}
      <motion.div variants={fadeInUp}>
        <Card className="h-[600px] flex flex-col">
          <CardHeader>
            <CardTitle>Budget Burn-Down</CardTitle>
            <p className="text-sm text-neutral-400">Actual vs Projected Spending</p>
          </CardHeader>
          
          <div className="flex-1 px-6 pb-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart 
                data={budgetChartData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1D3557" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#1D3557" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6C757D" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6C757D" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="#E9ECEF"
                  vertical={false}
                />
                
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12, fill: '#6C757D' }}
                  tickLine={false}
                  axisLine={{ stroke: '#E9ECEF' }}
                />
                
                <YAxis 
                  tick={{ fontSize: 12, fill: '#6C757D' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                
                <Tooltip content={<CustomTooltip />} />
                
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  iconType="line"
                  formatter={(value) => (
                    <span className="text-sm text-neutral-600">{value}</span>
                  )}
                />
                
                {/* Current month reference line */}
                <ReferenceLine 
                  x="Mar" 
                  stroke="#10B981" 
                  strokeDasharray="5 5"
                  label={{ value: "Current", position: "top", fontSize: 12, fill: '#10B981' }}
                />
                
                <Area
                  type="monotone"
                  dataKey="actual"
                  name="Actual Spending"
                  stroke="#1D3557"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorActual)"
                  animationDuration={1500}
                />
                
                <Area
                  type="monotone"
                  dataKey="projected"
                  name="Projected Spending"
                  stroke="#6C757D"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fillOpacity={1}
                  fill="url(#colorProjected)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}