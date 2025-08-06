import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, FolderOpen, DollarSign, FolderClock, CheckSquare } from 'lucide-react'
import { PageContainer } from '@/components/common/PageContainer'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { EmptyState } from '@/components/common/EmptyState'
import { CardSkeleton } from '@/components/common/Skeleton'
import { StatCard } from '@/components/dashboard/StatCard'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectFilters } from '@/components/projects/ProjectFilters'
import { useProjectFilters } from '@/hooks/useProjectFilters'
import { useProjectStore } from '@/stores/projectStore'
import { useToast } from '@/stores/uiStore'
import { formatCurrency } from '@/utils/formatters'
import { staggerContainer, staggerItem } from '@/animations/variants'

export default function Projects() {
  const navigate = useNavigate()
  const toast = useToast()
  const [isLoading] = useState(false)
  const { filters, setFilters, filteredProjects } = useProjectFilters()
  const { deleteProject } = useProjectStore()

  // Calculate stats
  const stats = {
    total: filteredProjects.length,
    totalValue: filteredProjects.reduce((sum, p) => sum + p.budget.estimated, 0),
    activeCount: filteredProjects.filter(p => p.status === 'in-progress').length,
    completedCount: filteredProjects.filter(p => p.status === 'completed').length,
  }

  const handleCreateProject = () => {
    navigate('/projects/new')
    toast.info('Opening project creation wizard...')
  }

  const handleProjectClick = (projectId: string) => {
    navigate(`/projects/${projectId}`)
  }

  const handleDeleteProject = (projectId: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      deleteProject(projectId)
      toast.success('Project deleted successfully')
    }
  }

  return (
    <PageContainer>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-h1 font-bold text-slate-900">Projects</h1>
            <p className="text-slate-600 mt-2">Manage your construction projects</p>
          </div>
          
          <Button
            variant="primary"
            icon={Plus}
            onClick={handleCreateProject}
            className="shadow-glow"
          >
            New Project
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 grid-rows-[120px]">
          <StatCard
            title="Total Projects"
            value={stats.total}
            icon={FolderOpen}
            color="blue"
          />
          
          <StatCard
            title="Total Value"
            value={stats.totalValue}
            icon={DollarSign}
            color="green"
            prefix="$"
            decimals={0}
          />
          
          <StatCard
            title="Active Projects"
            value={stats.activeCount}
            icon={FolderClock}
            color="orange"
          />
          
          <StatCard
            title="Completed"
            value={stats.completedCount}
            icon={CheckSquare}
            color="purple"
          />
        </div>

        {/* Filters */}
        <ProjectFilters
          filters={filters}
          onFiltersChange={setFilters}
          projectCount={filteredProjects.length}
        />

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {[...Array(6)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <Card className="py-12">
            <EmptyState
              icon={FolderOpen}
              title={filters.search || filters.status !== 'all' ? 'No projects found' : 'No projects yet'}
              description={
                filters.search || filters.status !== 'all'
                  ? 'Try adjusting your filters to find what you\'re looking for'
                  : 'Create your first project to get started'
              }
              action={
                filters.search || filters.status !== 'all'
                  ? {
                      label: 'Clear Filters',
                      onClick: () => setFilters({
                        search: '',
                        status: 'all',
                        type: 'all',
                        dateRange: 'all',
                        budgetRange: 'all',
                      }),
                    }
                  : {
                      label: 'Create Project',
                      onClick: handleCreateProject,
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
          >
            {filteredProjects.map((project) => (
              <motion.div key={project.id} variants={staggerItem}>
                <ProjectCard
                  project={project}
                  onClick={() => handleProjectClick(project.id)}
                  onDelete={() => handleDeleteProject(project.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </PageContainer>
  )
}