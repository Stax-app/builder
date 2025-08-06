import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Palette, 
  Zap,
  RotateCcw,
  Sparkles,
  Info
} from 'lucide-react'
import { PageContainer } from '@/components/common/PageContainer'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { useTutorialStore } from '@/stores/tutorialStore'
import { useToast } from '@/stores/uiStore'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'

interface SettingsSection {
  id: string
  title: string
  description: string
  icon: React.ElementType
}

const settingsSections: SettingsSection[] = [
  {
    id: 'profile',
    title: 'Profile',
    description: 'Manage your personal information',
    icon: User,
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Configure alerts and email preferences',
    icon: Bell,
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Password and authentication settings',
    icon: Shield,
  },
  {
    id: 'preferences',
    title: 'Preferences',
    description: 'Language, timezone, and display options',
    icon: Globe,
  },
  {
    id: 'appearance',
    title: 'Appearance',
    description: 'Theme and visual customization',
    icon: Palette,
  },
  {
    id: 'demo',
    title: 'Demo & Tutorial',
    description: 'Demo mode and tutorial settings',
    icon: Sparkles,
  },
]

export default function Settings() {
  const [activeSection, setActiveSection] = useState('demo')
  const { isDemoMode, setDemoMode, resetTutorial, setShowWelcomeModal } = useTutorialStore()
  const toast = useToast()

  const handleDemoModeToggle = () => {
    const newMode = !isDemoMode
    setDemoMode(newMode)
    
    if (newMode) {
      toast.success('Demo mode enabled! Refreshing with sample data...')
      setTimeout(() => window.location.reload(), 1000)
    } else {
      toast.info('Demo mode disabled. Returning to normal data.')
      setTimeout(() => window.location.reload(), 1000)
    }
  }

  const handleResetTutorial = () => {
    resetTutorial()
    setShowWelcomeModal(true)
    toast.success('Tutorial reset! Welcome modal will appear on next visit.')
  }

  return (
    <PageContainer>
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className="p-6"
      >
        <div className="mb-8">
          <h1 className="text-h1 font-bold text-slate-900">Settings</h1>
          <p className="text-slate-600 mt-2">Configure your BuildWise account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-1 space-y-2"
          >
            {settingsSections.map((section) => {
              const Icon = section.icon
              const isActive = activeSection === section.id
              
              return (
                <motion.button
                  key={section.id}
                  variants={staggerItem}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-normal text-left ${
                    isActive
                      ? 'bg-primary-blue text-white shadow-sm'
                      : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <Icon size={20} />
                  <div>
                    <p className="font-medium">{section.title}</p>
                    <p className={`text-xs ${isActive ? 'text-white/80' : 'text-slate-500'}`}>
                      {section.description}
                    </p>
                  </div>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            {activeSection === 'demo' && (
              <motion.div
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                className="space-y-6"
              >
                <Card className="p-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Demo Mode</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-900">Enable Demo Mode</p>
                        <p className="text-sm text-slate-600">
                          Load the app with rich sample data for demonstrations
                        </p>
                      </div>
                      <button
                        onClick={handleDemoModeToggle}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          isDemoMode ? 'bg-primary-blue' : 'bg-slate-200'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            isDemoMode ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {isDemoMode && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex gap-3">
                          <Info size={20} className="text-blue-600 shrink-0 mt-0.5" />
                          <div className="text-sm text-blue-800">
                            <p className="font-medium mb-1">Demo Mode Active</p>
                            <p className="text-blue-700">
                              The app is displaying sample data with 50 projects, enhanced statistics, 
                              and includes 3D printing and SIPs construction types.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>

                <Card className="p-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Tutorial Settings</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-slate-900 mb-2">Reset Tutorial</p>
                      <p className="text-sm text-slate-600 mb-4">
                        Start the tutorial from the beginning and see the welcome modal again
                      </p>
                      <Button
                        variant="secondary"
                        icon={RotateCcw}
                        onClick={handleResetTutorial}
                      >
                        Reset Tutorial
                      </Button>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <p className="font-medium text-slate-900 mb-2">Keyboard Shortcuts</p>
                      <p className="text-sm text-slate-600 mb-4">Quick access to features</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-600">New Project</span>
                          <kbd className="px-2 py-1 bg-slate-100 rounded text-xs">⌘N</kbd>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Quick Estimate</span>
                          <kbd className="px-2 py-1 bg-slate-100 rounded text-xs">⌘E</kbd>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Search</span>
                          <kbd className="px-2 py-1 bg-slate-100 rounded text-xs">⌘K</kbd>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeSection === 'profile' && (
              <motion.div
                variants={fadeInUp}
                initial="initial"
                animate="animate"
              >
                <Card className="p-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-6">Profile Information</h2>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="First Name"
                        defaultValue="John"
                        placeholder="Enter your first name"
                      />
                      <Input
                        label="Last Name"
                        defaultValue="Smith"
                        placeholder="Enter your last name"
                      />
                    </div>
                    <Input
                      label="Email"
                      type="email"
                      defaultValue="john.smith@buildwise.com"
                      placeholder="Enter your email"
                    />
                    <Input
                      label="Company"
                      defaultValue="Smith Construction Co."
                      placeholder="Enter your company name"
                    />
                    <div className="pt-4">
                      <Button variant="primary">Save Changes</Button>
                    </div>
                  </form>
                </Card>
              </motion.div>
            )}

            {/* Add other sections as needed */}
            {!['demo', 'profile'].includes(activeSection) && (
              <motion.div
                variants={fadeInUp}
                initial="initial"
                animate="animate"
              >
                <Card className="p-6 text-center">
                  <div className="py-12">
                    <Zap className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600">
                      {settingsSections.find(s => s.id === activeSection)?.title} settings coming soon!
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </PageContainer>
  )
}