import { motion } from 'framer-motion'
import { PlusCircle, FileText, Upload, FileBarChart, type LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useToast } from '@/stores/uiStore'

interface QuickAction {
  icon: LucideIcon
  label: string
  shortcut?: string
  color: string
  dataAttr?: string
  onClick: () => void
}

export function QuickActions() {
  const navigate = useNavigate()
  const toast = useToast()

  const actions: QuickAction[] = [
    {
      icon: PlusCircle,
      label: 'New Project',
      shortcut: '⌘N',
      color: 'text-accent-green',
      dataAttr: 'new-project',
      onClick: () => {
        navigate('/projects?action=new')
        toast.info('Opening project creation wizard...')
      },
    },
    {
      icon: FileText,
      label: 'Quick Estimate',
      shortcut: '⌘E',
      color: 'text-accent-green',
      dataAttr: 'quick-estimate',
      onClick: () => {
        navigate('/estimates?action=new')
        toast.info('Starting quick estimate...')
      },
    },
    {
      icon: Upload,
      label: 'Import Materials',
      shortcut: '⌘I',
      color: 'text-accent-green',
      onClick: () => {
        navigate('/materials?action=import')
        toast.info('Opening material import...')
      },
    },
    {
      icon: FileBarChart,
      label: 'Generate Report',
      shortcut: '⌘R',
      color: 'text-accent-green',
      onClick: () => {
        navigate('/analytics?action=report')
        toast.info('Generating report...')
      },
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 quick-actions">
      {actions.map((action, index) => {
        const Icon = action.icon
        
        return (
          <motion.button
            key={action.label}
            className="group relative bg-white rounded-lg border border-neutral-100 p-4 shadow-subtle hover:shadow-medium transition-all duration-normal"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={action.onClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            data-tutorial={action.dataAttr}
          >
            <div className="flex flex-col items-center text-center space-y-3">
              <div className={cn(
                'w-12 h-12 rounded-lg flex items-center justify-center',
                action.color
              )}>
                <Icon size={28} />
              </div>
              
              <div>
                <p className="text-sm font-medium text-primary-charcoal">
                  {action.label}
                </p>
                {action.shortcut && (
                  <p className="text-xs text-neutral-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {action.shortcut}
                  </p>
                )}
              </div>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}