import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import { useUIStore } from '@/stores/uiStore'
import { cn } from '@/lib/utils'

const toastIcons = {
  success: { icon: CheckCircle, color: 'text-green-600' },
  error: { icon: AlertCircle, color: 'text-red-600' },
  info: { icon: Info, color: 'text-blue-600' },
  warning: { icon: AlertTriangle, color: 'text-amber-600' },
}

const toastStyles = {
  success: 'bg-green-50 border-green-200',
  error: 'bg-red-50 border-red-200',
  info: 'bg-blue-50 border-blue-200',
  warning: 'bg-amber-50 border-amber-200',
}

export function ToastContainer() {
  const { toasts, removeToast } = useUIStore()

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map((toast) => {
          const { icon: Icon, color } = toastIcons[toast.type]
          
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.3 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
              className={cn(
                'flex items-start gap-3 p-4 rounded-lg border shadow-lg min-w-[300px] max-w-md',
                'bg-white',
                toastStyles[toast.type]
              )}
            >
              <Icon className={cn('flex-shrink-0 mt-0.5', color)} size={20} />
              
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-sm text-slate-600 mt-1">
                    {toast.description}
                  </p>
                )}
              </div>
              
              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X size={16} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}