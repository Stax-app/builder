import { motion } from 'framer-motion'
import { Building2, Play, BookOpen, Sparkles } from 'lucide-react'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { useTutorialStore } from '@/stores/tutorialStore'
import { fadeInScale } from '@/animations/variants'

export function WelcomeModal() {
  const { 
    showWelcomeModal, 
    setShowWelcomeModal, 
    setShowTutorial,
    setDemoMode,
    isFirstVisit,
  } = useTutorialStore()

  const handleStartTutorial = () => {
    setShowWelcomeModal(false)
    setShowTutorial(true)
  }

  const handleSkipTutorial = () => {
    setShowWelcomeModal(false)
  }

  const handleDemoMode = () => {
    setDemoMode(true)
    setShowWelcomeModal(false)
    // Reload to apply demo data
    window.location.reload()
  }

  if (!showWelcomeModal) return null

  return (
    <Modal
      isOpen={showWelcomeModal}
      onClose={handleSkipTutorial}
      size="lg"
      hideCloseButton={isFirstVisit}
      closeOnOverlayClick={!isFirstVisit}
    >
      <motion.div
        variants={fadeInScale}
        initial="initial"
        animate="animate"
        className="text-center py-6 max-w-3xl mx-auto"
      >
        {/* Hero Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-20 h-20 sm:w-24 sm:h-24 bg-primary-navy rounded-full mx-auto mb-6 flex items-center justify-center"
        >
          <Building2 size={40} className="text-white sm:w-12 sm:h-12" />
        </motion.div>

        {/* Welcome Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-primary-charcoal mb-3">
            {isFirstVisit ? 'Welcome to BuildWise!' : 'Welcome Back!'}
          </h1>
          <p className="text-base sm:text-lg text-neutral-400 mb-6 sm:mb-8 max-w-lg mx-auto px-4">
            Your premium construction estimating platform. Create professional estimates in minutes, not hours.
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8 max-w-2xl mx-auto px-4"
        >
          <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-100">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <Sparkles className="text-accent-green" size={20} />
            </div>
            <h3 className="font-medium text-primary-charcoal mb-1">Quick Estimates</h3>
            <p className="text-sm text-neutral-400">Generate detailed BOMs with drag-and-drop simplicity</p>
          </div>
          
          <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-100">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <BookOpen className="text-accent-green" size={20} />
            </div>
            <h3 className="font-medium text-primary-charcoal mb-1">150+ Materials</h3>
            <p className="text-sm text-neutral-400">Pre-loaded database with SKUs and real-time pricing</p>
          </div>
          
          <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-100">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <Play className="text-accent-green" size={20} />
            </div>
            <h3 className="font-medium text-primary-charcoal mb-1">Demo Mode</h3>
            <p className="text-sm text-neutral-400">Explore with sample data and see what's possible</p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap px-4 sm:px-0"
        >
          <Button
            variant="primary"
            size="lg"
            icon={Play}
            onClick={handleStartTutorial}
            className="flex-1 sm:flex-initial sm:min-w-[180px]"
          >
            Start Tutorial
          </Button>
          
          <Button
            variant="secondary"
            size="lg"
            onClick={handleDemoMode}
            className="flex-1 sm:flex-initial sm:min-w-[180px]"
          >
            Enable Demo Mode
          </Button>
          
          {isFirstVisit && (
            <Button
              variant="ghost"
              size="lg"
              onClick={handleSkipTutorial}
              className="flex-1 sm:flex-initial sm:min-w-[180px]"
            >
              Skip for Now
            </Button>
          )}
        </motion.div>

        {!isFirstVisit && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm text-neutral-400 mt-4"
          >
            Press <kbd className="px-2 py-1 bg-neutral-100 rounded text-xs">Esc</kbd> to close
          </motion.p>
        )}
      </motion.div>
    </Modal>
  )
}