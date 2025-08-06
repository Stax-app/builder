import { type ReactNode, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fadeIn, scaleIn } from '@/animations/variants'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  description?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnOverlayClick?: boolean
  showCloseButton?: boolean
  hideCloseButton?: boolean
  className?: string
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = 'md',
  closeOnOverlayClick = true,
  showCloseButton = true,
  hideCloseButton = false,
  className,
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
    }

    return () => {
      document.body.classList.remove('no-scroll')
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  }

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            variants={fadeIn}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={closeOnOverlayClick ? onClose : undefined}
          />
          
          <motion.div
            className={cn(
              'relative w-full bg-white rounded-lg shadow-xl overflow-hidden',
              sizeStyles[size],
              className
            )}
            variants={scaleIn}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {(title || showCloseButton) && (
              <div className="flex items-start justify-between p-6 border-b border-slate-200">
                <div>
                  {title && (
                    <h2 className="text-h3 font-semibold text-slate-900">
                      {title}
                    </h2>
                  )}
                  {description && (
                    <p className="mt-1 text-small text-slate-500">
                      {description}
                    </p>
                  )}
                </div>
                
                {showCloseButton && !hideCloseButton && (
                  <button
                    onClick={onClose}
                    className="ml-4 p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            )}
            
            <div className="max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )

  return createPortal(modalContent, document.body)
}

export function ModalFooter({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-end gap-3 pt-4 mt-6 border-t border-slate-200',
        className
      )}
    >
      {children}
    </div>
  )
}