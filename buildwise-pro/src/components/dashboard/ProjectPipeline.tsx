import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle } from '@/components/common/Card'
import { useProjectStore } from '@/stores/projectStore'
import { formatCurrencyCompact } from '@/utils/formatters'
import { cn } from '@/lib/utils'
import { fadeInUp } from '@/animations/variants'
import { type Project } from '@/types'

interface PipelineColumn {
  status: Project['status']
  label: string
  color: string
}

const columns: PipelineColumn[] = [
  { status: 'draft', label: 'Draft', color: 'bg-slate-500' },
  { status: 'sent', label: 'Sent', color: 'bg-blue-500' },
  { status: 'approved', label: 'Approved', color: 'bg-green-500' },
  { status: 'in-progress', label: 'In Progress', color: 'bg-orange-500' },
  { status: 'completed', label: 'Completed', color: 'bg-purple-500' },
]

export function ProjectPipeline() {
  const projects = useProjectStore((state) => state.projects)
  
  const getProjectsByStatus = (status: Project['status']) => {
    return projects
      .filter(p => p.status === status && p.status !== 'cancelled')
      .slice(0, 3) // Show max 3 per column
  }
  
  const getColumnTotal = (status: Project['status']) => {
    return projects
      .filter(p => p.status === status)
      .reduce((sum, p) => sum + p.budget.estimated, 0)
  }

  return (
    <motion.div variants={fadeInUp}>
      <Card>
        <CardHeader>
          <CardTitle>Project Pipeline</CardTitle>
        </CardHeader>
        
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {columns.map((column) => {
              const columnProjects = getProjectsByStatus(column.status)
              const total = getColumnTotal(column.status)
              const count = projects.filter(p => p.status === column.status).length
              
              return (
                <div key={column.status} className="space-y-3">
                  {/* Column Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={cn('w-2 h-2 rounded-full', column.color)} />
                      <h4 className="text-sm font-medium text-slate-700">
                        {column.label}
                      </h4>
                    </div>
                    <span className="text-xs text-slate-500">
                      {count}
                    </span>
                  </div>
                  
                  {/* Projects */}
                  <div className="space-y-2">
                    {columnProjects.length === 0 ? (
                      <div className="text-center py-8 text-sm text-slate-400">
                        No projects
                      </div>
                    ) : (
                      <>
                        {columnProjects.map((project) => (
                          <motion.div
                            key={project.id}
                            className="bg-slate-50 rounded-md p-3 cursor-pointer hover:bg-slate-100 transition-colors"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            layoutId={`project-${project.id}`}
                          >
                            <p className="text-sm font-medium text-slate-900 truncate">
                              {project.name}
                            </p>
                            <p className="text-xs text-slate-600 mt-1">
                              {project.client.name}
                            </p>
                            <p className="text-xs font-medium text-slate-700 mt-2">
                              {formatCurrencyCompact(project.budget.estimated)}
                            </p>
                          </motion.div>
                        ))}
                        
                        {count > 3 && (
                          <button className="w-full text-xs text-slate-500 hover:text-slate-700 py-1">
                            +{count - 3} more
                          </button>
                        )}
                      </>
                    )}
                  </div>
                  
                  {/* Column Total */}
                  <div className="pt-2 border-t border-slate-200">
                    <p className="text-xs text-slate-500">Total</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {formatCurrencyCompact(total)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}