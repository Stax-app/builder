import { motion } from 'framer-motion'
import { 
  Area,
  AreaChart,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'
import { Card, CardHeader, CardTitle } from '@/components/common/Card'
import { useDashboardStore } from '@/stores/dashboardStore'
import { formatCurrencyCompact, formatDate } from '@/utils/formatters'
import { fadeInUp } from '@/animations/variants'

export function RevenueChart() {
  const revenueChart = useDashboardStore((state) => state.revenueChart)
  
  // Format data for recharts
  const chartData = revenueChart.map(point => ({
    date: formatDate(point.date),
    value: point.value,
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-subtle border border-neutral-100">
          <p className="text-sm font-medium text-primary-charcoal">{label}</p>
          <p className="text-sm text-primary-navy font-semibold">
            {formatCurrencyCompact(payload[0].value)}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <motion.div variants={fadeInUp} className="h-[500px]">
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
          <p className="text-sm text-neutral-400">Last 30 days</p>
        </CardHeader>
        
        <div className="flex-1 px-6 pb-6">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart 
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1D3557" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#1D3557" stopOpacity={0}/>
                </linearGradient>
              </defs>
              
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="#E2E8F0"
                vertical={false}
              />
              
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12, fill: '#64748B' }}
                tickLine={false}
                axisLine={{ stroke: '#E2E8F0' }}
                interval="preserveStartEnd"
              />
              
              <YAxis 
                tick={{ fontSize: 12, fill: '#64748B' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCurrencyCompact(value)}
              />
              
              <Tooltip content={<CustomTooltip />} />
              
              <Area
                type="monotone"
                dataKey="value"
                stroke="#1D3557"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  )
}