import { useEffect } from 'react'
import { motion } from 'framer-motion'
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
import { Button } from '@/components/common/Button'
import { useDashboardStore } from '@/stores/dashboardStore'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'
import { type Activity } from '@/types'

const activityIcons: Record<Activity['type'], { icon: any; color: string }> = {
  project_created: { icon: FileText, color: 'text-blue-600 bg-blue-50' },
  estimate_sent: { icon: Send, color: 'text-purple-600 bg-purple-50' },
  payment_received: { icon: DollarSign, color: 'text-green-600 bg-green-50' },
  material_ordered: { icon: Package, color: 'text-orange-600 bg-orange-50' },
  project_completed: { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
  client_contacted: { icon: MessageCircle, color: 'text-slate-600 bg-slate-50' },
}

// Static time strings for each activity
const staticTimeStrings: Record<string, string> = {
  'static-1': '2 hours ago',
  'static-2': '4 hours ago',
  'static-3': '6 hours ago',
  'static-4': '8 hours ago',
  'static-5': 'Yesterday',
  'static-6': '2 days ago',
  'static-7': '3 days ago',
  'static-8': '4 days ago',
}

const getStaticTimeString = (activityId: string): string => {
  return staticTimeStrings[activityId] || '1 day ago'
}

export function RecentActivity() {
  const { recentActivities, startRealtimeUpdates, stopRealtimeUpdates } = useDashboardStore()

  useEffect(() => {
    startRealtimeUpdates()
    return () => stopRealtimeUpdates()
  }, [startRealtimeUpdates, stopRealtimeUpdates])

  return (
    <motion.div variants={fadeInUp} className="h-[500px]">
      <Card className="h-full flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Activity</CardTitle>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </CardHeader>
        
        <div className="flex-1 px-6 pb-6 overflow-y-auto custom-scrollbar">
          {recentActivities.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Clock className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-slate-500">No recent activity</p>
              <p className="text-sm text-slate-400 mt-1">
                Activities will appear here as they happen
              </p>
            </div>
          ) : (
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="space-y-4"
            >
              {recentActivities.map((activity, index) => {
                const { icon: Icon, color } = activityIcons[activity.type]
                const isNew = false // Disabled for static display
                
                return (
                  <motion.div
                    key={activity.id}
                    variants={staggerItem}
                    className="relative flex gap-3"
                  >
                    {/* Timeline line */}
                    {index < recentActivities.length - 1 && (
                      <div className="absolute left-4 top-10 bottom-0 w-px bg-slate-200" />
                    )}
                    
                    {/* Icon */}
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${color}`}>
                      <Icon size={16} />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900">
                        {activity.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        by {activity.userName}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {getStaticTimeString(activity.id)}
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
  )
}