import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Code2, 
  Plus, 
  Download, 
  Upload, 
  Settings, 
  Search,
  Link,
  CheckCircle,
  AlertCircle,
  Sparkles,
  FolderTree,
  Palette,
  ArrowRight,
  Building2,
  Cpu,
  Package,
  Info
} from 'lucide-react'
import { PageContainer } from '@/components/common/PageContainer'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { Card } from '@/components/common/Card'
import { EmptyState } from '@/components/common/EmptyState'
import { CostCodeWizard } from '@/components/costcodes/CostCodeWizard'
import { cn } from '@/lib/utils'
import { useCostCodeStore } from '@/stores/costCodeStore'
import { fadeInUp, staggerContainer, slideInRight } from '@/animations/variants'
import type { ConstructionMethod } from '@/types'

const constructionMethodIcons: Record<ConstructionMethod, any> = {
  traditional: Building2,
  '3d-printing': Cpu,
  sips: Package,
  modular: FolderTree,
  'steel-frame': Building2,
  'timber-frame': Building2,
  concrete: Building2,
  hybrid: Building2,
}

export default function CostCodes() {
  const { 
    costCodes, 
    templates, 
    integrations,
    selectedTemplateId,
    selectedIntegrationId,
    applyTemplate,
    selectTemplate,
    getCostCodeByCode
  } = useCostCodeStore()
  
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState<'structure' | 'templates' | 'integration'>('structure')
  const [showWizard, setShowWizard] = useState(false)
  
  const selectedTemplate = templates.find(t => t.id === selectedTemplateId)
  const selectedIntegration = integrations.find(i => i.id === selectedIntegrationId)
  const buildertrend = integrations.find(i => i.type === 'buildertrend')
  
  // Calculate stats
  const totalCodes = costCodes.length
  const mappedCodes = buildertrend?.mappings.length || 0
  const unmappedCodes = totalCodes - mappedCodes
  
  const tabs = [
    { id: 'structure', label: 'Code Structure', icon: FolderTree },
    { id: 'templates', label: 'Templates', icon: Palette },
    { id: 'integration', label: 'ERP Integration', icon: Link },
  ]
  
  const renderCostCodeTree = (codes: typeof costCodes, level = 0) => {
    return codes.map((code) => (
      <motion.div
        key={code.id}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: level * 0.1 }}
        className={cn('border-l-2 border-slate-200', level > 0 && 'ml-6')}
      >
        <div className="group relative pl-4 -ml-px hover:bg-slate-50 transition-colors">
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white border-2 transition-all group-hover:scale-125"
            style={{ borderColor: code.color }}
          />
          <div className="py-3 pr-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span 
                  className="text-sm font-mono font-semibold px-2 py-1 rounded"
                  style={{ backgroundColor: code.color + '20', color: code.color }}
                >
                  {code.code}
                </span>
                <span className="font-medium text-slate-900">{code.name}</span>
                <span className="text-xs text-slate-500 capitalize bg-slate-100 px-2 py-0.5 rounded-full">
                  {code.category}
                </span>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {code.accountingCode && (
                  <span className="text-xs text-slate-500 font-mono bg-slate-100 px-2 py-1 rounded">
                    {code.accountingCode}
                  </span>
                )}
                {buildertrend?.mappings.some(m => m.localCodeId === code.id) && (
                  <span className="flex items-center gap-1 text-xs text-green-600">
                    <CheckCircle size={14} />
                    Mapped
                  </span>
                )}
              </div>
            </div>
            {code.description && (
              <p className="text-sm text-slate-600 mt-1">{code.description}</p>
            )}
          </div>
        </div>
        {code.children && code.children.length > 0 && (
          <div className="mt-1">
            {renderCostCodeTree(code.children, level + 1)}
          </div>
        )}
      </motion.div>
    ))
  }
  
  return (
    <PageContainer>
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="p-6 space-y-6"
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Cost Code Management</h1>
            <p className="text-slate-600 mt-1">
              Flexible cost code structure that integrates seamlessly with your ERP
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              icon={Upload}
            >
              Import CSV
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={Download}
            >
              Export
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={() => setShowWizard(true)}
            >
              New Code
            </Button>
          </div>
        </motion.div>
        
        {/* Stats Cards */}
        <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Codes</p>
                <p className="text-2xl font-bold text-slate-900">{totalCodes}</p>
              </div>
              <Code2 className="text-primary-blue" size={24} />
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Mapped to ERP</p>
                <p className="text-2xl font-bold text-green-600">{mappedCodes}</p>
              </div>
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Unmapped</p>
                <p className="text-2xl font-bold text-amber-600">{unmappedCodes}</p>
              </div>
              <AlertCircle className="text-amber-600" size={24} />
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Integration</p>
                <p className="text-lg font-bold text-slate-900">Buildertrend</p>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-green-600">Connected</span>
              </div>
            </div>
          </Card>
        </motion.div>
        
        {/* Quick Setup Banner */}
        {costCodes.length === 0 && (
          <motion.div 
            variants={slideInRight}
            className="bg-gradient-to-r from-primary-blue to-primary-orange text-white rounded-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Sparkles size={32} />
                <div>
                  <h3 className="text-lg font-semibold">Quick Setup Available!</h3>
                  <p className="text-white/90">
                    Set up your cost codes in 3 minutes with our intelligent templates
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                className="bg-white text-primary-blue hover:bg-slate-100"
                icon={ArrowRight}
                onClick={() => setShowWizard(true)}
              >
                Start Setup
              </Button>
            </div>
          </motion.div>
        )}
        
        {/* Tabs */}
        <motion.div variants={fadeInUp}>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg w-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-md transition-all',
                    activeTab === tab.id
                      ? 'bg-white text-primary-blue shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  )}
                >
                  <Icon size={18} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>
        
        {/* Tab Content */}
        <motion.div variants={fadeInUp} className="min-h-[400px]">
          {/* Structure Tab */}
          {activeTab === 'structure' && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Input
                  icon={Search}
                  placeholder="Search cost codes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="max-w-md"
                />
                <Button variant="secondary" size="sm" icon={Settings}>
                  Customize View
                </Button>
              </div>
              
              <Card className="p-6">
                {costCodes.length > 0 ? (
                  <div className="space-y-2">
                    {renderCostCodeTree(costCodes)}
                  </div>
                ) : (
                  <EmptyState
                    icon={Code2}
                    title="No cost codes yet"
                    description="Start by selecting a template or creating custom codes"
                    action={{
                      label: 'Browse Templates',
                      onClick: () => setActiveTab('templates'),
                    }}
                  />
                )}
              </Card>
            </div>
          )}
          
          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-slate-600 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
                <Info size={16} />
                <span>Templates are pre-configured cost code structures optimized for different construction methods</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template) => {
                  const Icon = constructionMethodIcons[template.constructionType]
                  const isSelected = template.id === selectedTemplateId
                  
                  return (
                    <Card
                      key={template.id}
                      hover
                      className={cn(
                        'p-6 cursor-pointer transition-all',
                        isSelected && 'ring-2 ring-primary-blue'
                      )}
                      onClick={() => selectTemplate(template.id)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <Icon className="text-primary-blue" size={32} />
                        {isSelected && (
                          <span className="text-xs font-medium text-primary-blue bg-primary-blue/10 px-2 py-1 rounded">
                            Selected
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-2">{template.name}</h3>
                      <p className="text-sm text-slate-600 mb-4">{template.description}</p>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{template.codes.length} codes</span>
                        <span>v{template.version}</span>
                      </div>
                      {!isSelected && (
                        <Button
                          variant="secondary"
                          size="sm"
                          fullWidth
                          className="mt-4"
                          onClick={(e) => {
                            e.stopPropagation()
                            applyTemplate(template.id)
                          }}
                        >
                          Apply Template
                        </Button>
                      )}
                    </Card>
                  )
                })}
              </div>
            </div>
          )}
          
          {/* Integration Tab */}
          {activeTab === 'integration' && (
            <div className="space-y-6">
              {/* Buildertrend Status */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                      BT
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Buildertrend Integration</h3>
                      <p className="text-sm text-slate-600">
                        Real-time sync with your Buildertrend account
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm text-green-600 font-medium">Connected</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Configure
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-600">Last Sync</p>
                    <p className="font-medium text-slate-900">30 minutes ago</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-600">Sync Frequency</p>
                    <p className="font-medium text-slate-900">Real-time</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-600">Company ID</p>
                    <p className="font-medium text-slate-900 font-mono">DEMO-COMPANY</p>
                  </div>
                </div>
              </Card>
              
              {/* Mapping Preview */}
              <Card className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Cost Code Mapping Preview</h3>
                <div className="bg-slate-50 rounded-lg p-4 font-mono text-sm">
                  <div className="text-slate-600 mb-2">// Sample API payload to Buildertrend</div>
                  <pre className="text-slate-800">
{`{
  "costCodes": [
    {
      "code": "06.1.1",
      "name": "Wall Framing",
      "category": "MATERIALS",
      "accountingCode": "MAT-FRAME-WALL",
      "markupPercentage": 35,
      "unit": "LF",
      "isActive": true
    }
  ],
  "jobId": "PROJECT-123",
  "timestamp": "${new Date().toISOString()}"
}`}
                  </pre>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle size={16} />
                  <span>This mapping has been validated and is ready to sync</span>
                </div>
              </Card>
            </div>
          )}
        </motion.div>
      </motion.div>
      
      {/* Cost Code Wizard */}
      <CostCodeWizard 
        isOpen={showWizard} 
        onClose={() => setShowWizard(false)} 
      />
    </PageContainer>
  )
}