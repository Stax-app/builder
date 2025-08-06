import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Plus, TrendingUp, CheckSquare, DollarSign, Send } from 'lucide-react'
import { PageContainer } from '@/components/common/PageContainer'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { StatCard } from '@/components/dashboard/StatCard'
import { EmptyState } from '@/components/common/EmptyState'
import { CardSkeleton } from '@/components/common/Skeleton'
import { EstimateCard } from '@/components/estimates/EstimateCard'
import { EstimateFilters } from '@/components/estimates/EstimateFilters'
import { EstimateDetailModal } from '@/components/estimates/EstimateDetailModal'
import { useEstimateFilters } from '@/hooks/useEstimateFilters'
import { useEstimateStore } from '@/stores/estimateStore'
import { useToast } from '@/stores/uiStore'
import { useNavigate } from 'react-router-dom'
import { type Estimate } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/lib/utils'
import CountUp from 'react-countup'

export default function Estimates() {
  const navigate = useNavigate()
  const toast = useToast()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedEstimate, setSelectedEstimate] = useState<Estimate | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isLoading] = useState(false)
  
  const { 
    filters, 
    setFilters, 
    resetFilters, 
    filteredEstimates,
    totalCount,
    filteredCount 
  } = useEstimateFilters()
  
  const { getEstimateStats, deleteEstimate, duplicateEstimate } = useEstimateStore()
  const stats = getEstimateStats()

  const handleViewEstimate = (estimate: Estimate) => {
    setSelectedEstimate(estimate)
    setIsDetailModalOpen(true)
  }

  const handleEditEstimate = (estimate: Estimate) => {
    if (estimate.status !== 'draft') {
      toast.error('Only draft estimates can be edited')
      return
    }
    navigate(`/estimates/${estimate.id}/edit`)
  }

  const handleDuplicateEstimate = async (estimate: Estimate) => {
    try {
      const newEstimate = duplicateEstimate(estimate.id)
      toast.success(`Created duplicate of estimate ${estimate.number}`)
      navigate(`/estimates/${newEstimate.id}/edit`)
    } catch (error) {
      toast.error('Failed to duplicate estimate')
    }
  }

  const handleDeleteEstimate = async (estimateId: string) => {
    if (window.confirm('Are you sure you want to delete this estimate?')) {
      deleteEstimate(estimateId)
      toast.success('Estimate deleted successfully')
      setIsDetailModalOpen(false)
      setSelectedEstimate(null)
    }
  }

  const handleSendEstimate = () => {
    toast.info('Email integration coming soon!')
  }

  const handleExportEstimate = () => {
    toast.info('PDF export feature coming soon!')
  }

  const handleCreateEstimate = () => {
    navigate('/estimates/new')
  }

  return (
    <PageContainer>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-h1 font-bold text-primary-charcoal">Estimates</h1>
            <p className="text-neutral-400 mt-2">Create and manage project estimates</p>
          </div>
          
          <Button
            variant="primary"
            icon={Plus}
            className="shadow-glow"
            onClick={handleCreateEstimate}
          >
            New Estimate
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 grid-rows-[120px]">
          <StatCard
            title="Total Estimates"
            value={stats.total}
            icon={FileText}
            color="blue"
          />
          
          <StatCard
            title="Active Sent"
            value={stats.active}
            icon={Send}
            color="blue"
          />
          
          <StatCard
            title="Won Deals"
            value={stats.accepted}
            icon={CheckSquare}
            color="green"
          />
          
          <StatCard
            title="Conversion Rate"
            value={stats.conversionRate}
            icon={TrendingUp}
            color="orange"
            suffix="%"
            decimals={1}
          />
          
          <StatCard
            title="Pipeline Value"
            value={formatCurrency(stats.totalValue)}
            icon={DollarSign}
            color="green"
          />
        </div>

        {/* Filters */}
        <EstimateFilters 
          filters={filters}
          onFiltersChange={setFilters}
          onResetFilters={resetFilters}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          totalCount={totalCount}
          filteredCount={filteredCount}
        />

        {/* Estimates Grid/List */}
        {isLoading ? (
          <div className={cn(
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'space-y-4'
          )}>
            {[...Array(6)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : filteredEstimates.length === 0 ? (
          <Card className="py-12">
            <EmptyState
              icon={FileText}
              title={filters.search || filters.statuses.length > 0 ? 'No estimates found' : 'No estimates yet'}
              description={
                filters.search || filters.statuses.length > 0
                  ? 'Try adjusting your filters to find what you\'re looking for'
                  : 'Create your first estimate to get started'
              }
              action={
                filters.search || filters.statuses.length > 0
                  ? {
                      label: 'Clear Filters',
                      onClick: resetFilters,
                    }
                  : {
                      label: 'Create Estimate',
                      onClick: handleCreateEstimate,
                      icon: Plus,
                    }
              }
            />
          </Card>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className={cn(
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                : 'space-y-4'
            )}
          >
            {filteredEstimates.map((estimate) => (
              <motion.div key={estimate.id} variants={staggerItem}>
                <EstimateCard
                  estimate={estimate}
                  viewMode={viewMode}
                  onView={() => handleViewEstimate(estimate)}
                  onEdit={() => handleEditEstimate(estimate)}
                  onDuplicate={() => handleDuplicateEstimate(estimate)}
                  onExport={() => handleExportEstimate()}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Estimate Detail Modal */}
      <EstimateDetailModal
        estimate={selectedEstimate}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false)
          setSelectedEstimate(null)
        }}
        onEdit={() => selectedEstimate && handleEditEstimate(selectedEstimate)}
        onDuplicate={() => selectedEstimate && handleDuplicateEstimate(selectedEstimate)}
        onDelete={() => selectedEstimate && handleDeleteEstimate(selectedEstimate.id)}
        onSend={() => selectedEstimate && handleSendEstimate()}
        onExport={() => selectedEstimate && handleExportEstimate()}
      />
    </PageContainer>
  )
}