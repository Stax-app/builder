import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Tabs from '@radix-ui/react-tabs'
import { 
  PlusCircle, 
  Mail, 
  FileText, 
  TrendingUp,
  Calendar,
  DollarSign,
  ChevronLeft
} from 'lucide-react'
import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { PageContainer } from '@/components/common/PageContainer'
import { MOCK_PROJECT_DETAIL, getBudgetStatus, getScheduleStatus } from '@/data/mockProjectDetail'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { fadeInUp, staggerContainer } from '@/animations/variants'
import { cn } from '@/lib/utils'
import CountUp from 'react-countup'

// Tab components
import { OverviewTab } from '@/components/project-detail/OverviewTab'
import { ScheduleTab } from '@/components/project-detail/ScheduleTab'
import { FinancialsTab } from '@/components/project-detail/FinancialsTab'
import { DocumentsTab } from '@/components/project-detail/DocumentsTab'

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  
  // For now, we'll use mock data
  const project = MOCK_PROJECT_DETAIL
  const budgetStatus = getBudgetStatus()
  const scheduleStatus = getScheduleStatus()

  if (!project) {
    return <div>Project not found</div>
  }

  return (
    <PageContainer>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen"
      >
        {/* Back Button */}
        <div className="px-6 pt-4">
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronLeft}
            onClick={() => navigate('/projects')}
          >
            Back to Projects
          </Button>
        </div>

        {/* Project Header - Always Visible */}
        <div className="sticky top-0 z-10 bg-neutral-50 border-b border-neutral-100">
          <div className="px-6 py-6 space-y-6">
            {/* Top Section: Identity & Actions */}
            <div className="flex items-start justify-between">
              {/* Project Identity */}
              <div>
                <h1 className="text-h1 font-bold text-primary-charcoal">
                  {project.name}
                </h1>
                <div className="flex items-center gap-3 mt-2">
                  <Avatar 
                    name={project.client.name} 
                    size="sm" 
                  />
                  <span className="text-lg text-neutral-400">
                    Project for{' '}
                    <button className="text-primary-navy hover:underline font-medium">
                      {project.client.name}
                    </button>
                  </span>
                </div>
              </div>

              {/* Primary Actions */}
              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  icon={PlusCircle}
                  className="shadow-glow"
                >
                  Create Change Order
                </Button>
                <Button
                  variant="secondary"
                  icon={Mail}
                >
                  Send Client Update
                </Button>
                <Button
                  variant="secondary"
                  icon={FileText}
                >
                  View Master Estimate
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-3 gap-6"
            >
              {/* Budget Tracker */}
              <Card className="p-4">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-neutral-400">Budget</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-semibold text-primary-charcoal">
                        {formatCurrency(budgetStatus.spent)}
                      </span>
                      <span className="text-sm text-neutral-400">
                        / {formatCurrency(budgetStatus.total)}
                      </span>
                    </div>
                    <span className="text-lg font-medium text-primary-charcoal">
                      <CountUp end={budgetStatus.percentage} duration={1.5} />%
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-3 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent-green to-green-400 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${budgetStatus.percentage}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                  <p className={cn(
                    "text-sm",
                    budgetStatus.isUnderBudget ? "text-semantic-success" : "text-semantic-error"
                  )}>
                    {budgetStatus.isUnderBudget 
                      ? `${formatCurrency(budgetStatus.remaining)} remaining`
                      : `${formatCurrency(Math.abs(budgetStatus.remaining))} over budget`
                    }
                  </p>
                </div>
              </Card>

              {/* Schedule Tracker */}
              <Card className="p-4">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-neutral-400">Schedule</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-semibold text-primary-charcoal">
                      Day <CountUp end={scheduleStatus.currentDay} duration={1.5} /> of {scheduleStatus.totalDays}
                    </p>
                  </div>
                  <div className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
                    scheduleStatus.status === 'on-track' 
                      ? "bg-green-50 text-green-700"
                      : scheduleStatus.status === 'at-risk'
                      ? "bg-amber-50 text-amber-700"
                      : "bg-red-50 text-red-700"
                  )}>
                    <span className="w-2 h-2 rounded-full bg-current" />
                    {scheduleStatus.status === 'on-track' ? 'On Track' : 
                     scheduleStatus.status === 'at-risk' ? 'At Risk' : 'Delayed'}
                  </div>
                  <p className="text-sm text-neutral-400">
                    Est. Completion: {formatDate(scheduleStatus.completionDate)}
                  </p>
                </div>
              </Card>

              {/* Profitability Tracker */}
              <Card className="p-4">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-neutral-400">Projected Margin</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-semibold text-semantic-success">
                      <CountUp 
                        end={project.profitMargin} 
                        duration={1.5} 
                        decimals={1}
                        suffix="%"
                      />
                    </p>
                    <TrendingUp size={20} className="text-semantic-success" />
                  </div>
                  <p className="text-sm text-semantic-success">
                    +{formatCurrency(4200)} vs. Estimate
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Main Content - Tabbed Interface */}
        <div className="px-6 py-6">
          <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
            <Tabs.List className="flex border-b border-neutral-200">
              <Tabs.Trigger 
                value="overview"
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-all",
                  "hover:text-primary-charcoal",
                  activeTab === 'overview' 
                    ? "text-primary-charcoal font-bold border-b-2 border-primary-navy"
                    : "text-neutral-400"
                )}
              >
                Overview
              </Tabs.Trigger>
              <Tabs.Trigger 
                value="schedule"
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-all",
                  "hover:text-primary-charcoal",
                  activeTab === 'schedule' 
                    ? "text-primary-charcoal font-bold border-b-2 border-primary-navy"
                    : "text-neutral-400"
                )}
              >
                Schedule
              </Tabs.Trigger>
              <Tabs.Trigger 
                value="financials"
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-all",
                  "hover:text-primary-charcoal",
                  activeTab === 'financials' 
                    ? "text-primary-charcoal font-bold border-b-2 border-primary-navy"
                    : "text-neutral-400"
                )}
              >
                Financials
              </Tabs.Trigger>
              <Tabs.Trigger 
                value="documents"
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-all",
                  "hover:text-primary-charcoal",
                  activeTab === 'documents' 
                    ? "text-primary-charcoal font-bold border-b-2 border-primary-navy"
                    : "text-neutral-400"
                )}
              >
                Documents & Files
              </Tabs.Trigger>
            </Tabs.List>

            {/* Tab Content */}
            <div className="mt-6">
              <Tabs.Content value="overview">
                <OverviewTab
                  projectId={project.id}
                  activities={project.activities}
                  budgetChartData={project.budgetChartData}
                />
              </Tabs.Content>

              <Tabs.Content value="schedule">
                <ScheduleTab
                  phases={project.timeline.phases}
                  projectStart={project.timeline.startDate}
                  projectEnd={project.timeline.completionDate}
                />
              </Tabs.Content>

              <Tabs.Content value="financials">
                <FinancialsTab
                  budget={project.budget}
                  transactions={project.transactions}
                />
              </Tabs.Content>

              <Tabs.Content value="documents">
                <DocumentsTab
                  documents={project.documents}
                />
              </Tabs.Content>
            </div>
          </Tabs.Root>
        </div>
      </motion.div>
    </PageContainer>
  )
}