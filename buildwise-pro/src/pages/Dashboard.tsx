import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  DollarSign, 
  FileText, 
  TrendingUp,
  Plus 
} from 'lucide-react'
import { staggerContainer } from '@/animations/variants'
import { StatCard } from '@/components/dashboard/StatCard'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { QuickActions } from '@/components/dashboard/QuickActions'
import { ProjectPipeline } from '@/components/dashboard/ProjectPipeline'
import { WeatherWidget } from '@/components/dashboard/WeatherWidget'
import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { Button } from '@/components/common/Button'
import { useDashboardStore } from '@/stores/dashboardStore'
import { formatPercentage } from '@/utils/formatters'

export default function Dashboard() {
  const navigate = useNavigate()
  const { stats, stopRealtimeUpdates } = useDashboardStore()
  
  useEffect(() => {
    // Initialize real-time updates for dashboard
    const activities = Array.from({ length: 10 }, () => {
      const activity = {
        id: Math.random().toString(36).substr(2, 9),
        type: ['project_created', 'estimate_sent', 'payment_received', 'material_ordered'][Math.floor(Math.random() * 4)] as any,
        title: ['New project created', 'Estimate sent to client', 'Payment received', 'Materials ordered'][Math.floor(Math.random() * 4)],
        timestamp: new Date(Date.now() - Math.random() * 86400000),
        userId: '1',
        userName: ['John Smith', 'Sarah Johnson', 'Mike Davis'][Math.floor(Math.random() * 3)],
      }
      return activity
    })
    
    activities.forEach(activity => {
      useDashboardStore.getState().addActivity(activity)
    })
    
    return () => {
      stopRealtimeUpdates()
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-h1 font-bold text-primary-charcoal">Dashboard</h1>
        <p className="text-neutral-400 mt-2">Welcome back! Here's what's happening with your projects.</p>
      </div>

      {/* Stats Grid */}
      <motion.div 
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 dashboard-stats grid-rows-[120px]"
      >
        <StatCard
          title="Active Projects"
          value={10}
          change={3.5}
          trend="up"
          icon={LayoutDashboard}
          color="blue"
        />
        
        <StatCard
          title="Quarterly Revenue"
          value={stats.totalRevenue}
          change={stats.revenueGrowth}
          trend={stats.revenueGrowth > 0 ? 'up' : stats.revenueGrowth < 0 ? 'down' : 'neutral'}
          icon={DollarSign}
          color="green"
          prefix="$"
        />
        
        <StatCard
          title="Estimates Sent"
          value={3}
          change={12.5}
          trend="up"
          icon={FileText}
          color="purple"
          suffix=" this month"
        />
        
        <StatCard
          title="Win Rate"
          value="59%"
          change={3.2}
          trend="up"
          icon={TrendingUp}
          color="orange"
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-h3 font-semibold text-primary-charcoal mb-4">Quick Actions</h2>
        <QuickActions />
      </motion.section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart - Takes 2 columns */}
        <div className="lg:col-span-2 lg:order-1">
          <RevenueChart />
        </div>
        
        {/* Recent Activity - Takes 1 column */}
        <div className="lg:col-span-1 lg:order-2">
          <RecentActivity />
        </div>
      </div>

      {/* Project Pipeline */}
      <ProjectPipeline />

      {/* Weather Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <WeatherWidget />
        </div>
        
        {/* Additional space for future widgets */}
        <div className="lg:col-span-2">
          {/* Placeholder for additional dashboard content */}
        </div>
      </div>

      {/* Floating Action Button */}
      <Button
        variant="primary"
        size="lg"
        className="fixed bottom-8 right-8 z-40 rounded-full w-14 h-14 shadow-large hover:shadow-xl p-0"
        onClick={() => navigate('/projects?action=new')}
        data-tutorial="new-project"
      >
        <Plus size={24} />
      </Button>
    </motion.div>
  )
}