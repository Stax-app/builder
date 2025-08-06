import { useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Plus, TrendingUp, DollarSign, AlertCircle, CheckCircle } from 'lucide-react'
import { PageContainer } from '@/components/common/PageContainer'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { EmptyState } from '@/components/common/EmptyState'
import { CardSkeleton } from '@/components/common/Skeleton'
import { StatCard } from '@/components/dashboard/StatCard'
import { MaterialCard } from '@/components/materials/MaterialCard'
import { MaterialFilters } from '@/components/materials/MaterialFilters'
import { MaterialDetailModal } from '@/components/materials/MaterialDetailModal'
import { useMaterialStore } from '@/stores/materialStore'
import { useToast } from '@/stores/uiStore'
import { type Material } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/lib/utils'

export default function Materials() {
  const toast = useToast()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isLoading] = useState(false)
  
  const { getFilteredMaterials, filters } = useMaterialStore()
  const materials = getFilteredMaterials()
  
  // Calculate stats
  const stats = {
    total: materials.length,
    inStock: materials.filter(m => m.stock.status === 'in-stock').length,
    lowStock: materials.filter(m => m.stock.status === 'low-stock').length,
    avgPrice: materials.length > 0 
      ? materials.reduce((sum, m) => sum + m.price.current, 0) / materials.length 
      : 0,
  }

  const handleViewMaterial = (material: Material) => {
    setSelectedMaterial(material)
    setIsDetailModalOpen(true)
  }

  const handleAddMaterial = (material: Material) => {
    toast.success(`Added ${material.name} to current estimate`)
  }

  const handleImportMaterials = () => {
    toast.info('Material import feature coming soon!')
  }

  return (
    <PageContainer>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-h1 font-bold text-primary-charcoal">Materials</h1>
            <p className="text-neutral-600 mt-2">Browse and manage construction materials</p>
          </div>
          
          <div className="flex gap-3">
            <Button
              variant="secondary"
              icon={Plus}
              onClick={handleImportMaterials}
            >
              Import
            </Button>
            <Button
              variant="primary"
              icon={Plus}
              className="shadow-glow"
              onClick={() => toast.info('Add material feature coming soon!')}
            >
              Add Material
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total SKUs"
            value={stats.total}
            icon={Package}
            color="blue"
          />
          
          <StatCard
            title="SKUs In Stock"
            value={stats.inStock}
            icon={CheckCircle}
            color="green"
            change={stats.total > 0 ? (stats.inStock / stats.total * 100) : 0}
            trend="up"
          />
          
          <StatCard
            title="Low Stock Warnings"
            value={stats.lowStock}
            icon={AlertCircle}
            color="orange"
            change={stats.total > 0 ? (stats.lowStock / stats.total * 100) : 0}
            trend={stats.lowStock > 0 ? "down" : "neutral"}
          />
          
          <StatCard
            title="Average Price"
            value={stats.avgPrice}
            icon={DollarSign}
            color="blue"
            prefix="$"
            decimals={2}
          />
        </div>

        {/* Filters */}
        <MaterialFilters 
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Materials Grid/List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : materials.length === 0 ? (
          <Card className="py-12">
            <EmptyState
              icon={Package}
              title={filters.search || filters.categories.length > 0 ? 'No materials found' : 'No materials yet'}
              description={
                filters.search || filters.categories.length > 0
                  ? 'Try adjusting your filters to find what you\'re looking for'
                  : 'Add materials to your database to get started'
              }
              action={
                filters.search || filters.categories.length > 0
                  ? {
                      label: 'Clear Filters',
                      onClick: () => useMaterialStore.getState().resetFilters(),
                    }
                  : {
                      label: 'Import Materials',
                      onClick: handleImportMaterials,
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
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
                : 'space-y-4'
            )}
          >
            {materials.map((material) => (
              <motion.div key={material.id} variants={staggerItem}>
                <MaterialCard
                  material={material}
                  onView={() => handleViewMaterial(material)}
                  onAdd={() => handleAddMaterial(material)}
                  isDraggable={false}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Material Detail Modal */}
      <MaterialDetailModal
        material={selectedMaterial}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false)
          setSelectedMaterial(null)
        }}
        onAddToEstimate={handleAddMaterial}
      />
    </PageContainer>
  )
}