import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { useTutorialStore } from '@/stores/tutorialStore'
import { cn } from '@/lib/utils'

export function TutorialTooltip() {
  const {
    showTutorial,
    currentStep,
    tutorialSteps,
    nextStep,
    previousStep,
    setShowTutorial,
  } = useTutorialStore()
  
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 })
  const [highlightBox, setHighlightBox] = useState({ top: 0, left: 0, width: 0, height: 0 })
  
  const currentTutorialStep = tutorialSteps[currentStep]
  
  useEffect(() => {
    if (!showTutorial || !currentTutorialStep?.target) {
      setTargetElement(null)
      return
    }
    
    const updatePosition = () => {
      if (!currentTutorialStep?.target) return
      
      // Find target element
      const element = document.querySelector(currentTutorialStep.target) as HTMLElement
      if (element) {
        setTargetElement(element)
        
        // Get the computed styles to account for any transforms or margins
        const computedStyle = window.getComputedStyle(element)
        const rect = element.getBoundingClientRect()
        
        // For mobile sidebar nav, use the parent nav element
        if (currentTutorialStep.target === '.sidebar-nav' && window.innerWidth < 768) {
          const nav = element.closest('nav')
          if (nav) {
            const navRect = nav.getBoundingClientRect()
            setHighlightBox({
              top: navRect.top,
              left: navRect.left,
              width: navRect.width,
              height: navRect.height,
            })
          } else {
            setHighlightBox({
              top: rect.top,
              left: rect.left,
              width: rect.width,
              height: rect.height,
            })
          }
        } else {
          // Standard highlight box positioning
          setHighlightBox({
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          })
        }
        
        // Calculate tooltip position
        const position = currentTutorialStep.position || 'bottom'
        let tooltipTop = 0
        let tooltipLeft = 0
        
        const spacing = 20 // Space between highlight and tooltip
        
        switch (position) {
          case 'bottom':
            tooltipTop = rect.bottom + spacing
            tooltipLeft = rect.left + rect.width / 2
            break
          case 'top':
            tooltipTop = rect.top - spacing
            tooltipLeft = rect.left + rect.width / 2
            break
          case 'left':
            tooltipTop = rect.top + rect.height / 2
            tooltipLeft = rect.left - spacing
            break
          case 'right':
            tooltipTop = rect.top + rect.height / 2
            tooltipLeft = rect.right + spacing
            break
        }
        
        setTooltipPosition({ top: tooltipTop, left: tooltipLeft })
      }
    }
    
    // Delay initial positioning to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      updatePosition()
      
      // Scroll into view only on step change
      if (currentTutorialStep?.target) {
        const element = document.querySelector(currentTutorialStep.target) as HTMLElement
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' })
          // Update position again after scroll
          setTimeout(updatePosition, 500)
        }
      }
    }, 100)
    
    // Update position on scroll and resize with debounce
    let scrollTimeout: NodeJS.Timeout
    const handleScroll = () => {
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(updatePosition, 10)
    }
    
    window.addEventListener('scroll', handleScroll, true)
    window.addEventListener('resize', updatePosition)
    
    return () => {
      clearTimeout(timeoutId)
      clearTimeout(scrollTimeout)
      window.removeEventListener('scroll', handleScroll, true)
      window.removeEventListener('resize', updatePosition)
    }
  }, [showTutorial, currentStep, currentTutorialStep])
  
  const handleSkip = () => {
    setShowTutorial(false)
  }
  
  if (!showTutorial) return null
  
  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {/* Show simple overlay when no target */}
        {!currentTutorialStep?.target && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9998] bg-black/50"
            onClick={handleSkip}
          />
        )}
        
        {/* Show cutout overlay when target element exists */}
        {targetElement && currentTutorialStep?.target && (
          <>
            {/* Dark overlay with cutout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9998]"
              onClick={handleSkip}
            >
              <svg
                className="absolute inset-0 w-full h-full"
                style={{ pointerEvents: 'none' }}
              >
                <defs>
                  <mask id="spotlight-mask">
                    <rect x="0" y="0" width="100%" height="100%" fill="white" />
                    <rect
                      x={highlightBox.left - 4}
                      y={highlightBox.top - 4}
                      width={highlightBox.width + 8}
                      height={highlightBox.height + 8}
                      rx="8"
                      fill="black"
                    />
                  </mask>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  mask="url(#spotlight-mask)"
                  fill="rgba(0, 0, 0, 0.5)"
                />
              </svg>
            </motion.div>
            
            {/* Highlight border */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1
              }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 30
              }}
              className="fixed border-4 border-primary-blue rounded-lg pointer-events-none"
              style={{
                top: `${highlightBox.top - 4}px`,
                left: `${highlightBox.left - 4}px`,
                width: `${highlightBox.width + 8}px`,
                height: `${highlightBox.height + 8}px`,
                boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.15), 0 0 30px rgba(59, 130, 246, 0.3)',
                zIndex: 9999,
              }}
            />
          </>
        )}
      </AnimatePresence>
      
      {/* Tooltip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -10 }}
          className={cn(
            'fixed z-[10000] bg-white rounded-lg shadow-xl border border-slate-200 p-6 max-w-sm',
            !targetElement && 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
          )}
          style={targetElement ? {
            top: `${tooltipPosition.top}px`,
            left: `${tooltipPosition.left}px`,
            transform: `translate(-50%, ${
              currentTutorialStep.position === 'top' ? '-100%' : 
              currentTutorialStep.position === 'bottom' ? '0%' : '-50%'
            })`,
          } : undefined}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-slate-500">
              Step {currentStep + 1} of {tutorialSteps.length}
            </span>
            <button
              onClick={handleSkip}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
          
          {/* Content */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">
              {currentTutorialStep.title}
            </h3>
            <p className="text-sm text-slate-600">
              {currentTutorialStep.description}
            </p>
          </div>
          
          {/* Progress */}
          <div className="flex gap-1 mt-4 mb-4">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors',
                  index <= currentStep ? 'bg-primary-blue' : 'bg-slate-200'
                )}
              />
            ))}
          </div>
          
          {/* Actions */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              icon={ChevronLeft}
              onClick={previousStep}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            <Button
              variant="primary"
              size="sm"
              icon={currentStep === tutorialSteps.length - 1 ? undefined : ChevronRight}
              iconPosition="right"
              onClick={nextStep}
            >
              {currentStep === tutorialSteps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  )
}