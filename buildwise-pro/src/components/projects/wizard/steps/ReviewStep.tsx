import { CheckCircle, User, MapPin, Ruler, Calendar, DollarSign, Edit } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { motion } from 'framer-motion'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { cn } from '@/lib/utils'
import { type Client } from '@/types'
import { useClientStore } from '@/stores/clientStore'

interface ReviewStepProps {
  data: {
    clientId?: string
    newClient?: Partial<Client>
    name?: string
    type?: string
    address?: {
      street?: string
      city?: string
      state?: string
      zip?: string
    }
    constructionType?: string
    specs?: {
      squareFootage?: number
      stories?: number
      bedrooms?: number
      bathrooms?: number
      garage?: string
      basement?: boolean
    }
    timeline?: {
      startDate?: string
      completionDate?: string
      phases?: {
        name: string
        duration: number
      }[]
    }
    budget?: {
      estimated?: number
      contingency?: number
    }
    profitMargin?: number
  }
  onEdit: (step: number) => void
}

export function ReviewStep({ data, onEdit }: ReviewStepProps) {
  const { clients } = useClientStore()
  const client = data.clientId ? clients.find(c => c.id === data.clientId) : null
  
  const totalDuration = data.timeline?.phases?.reduce((sum, phase) => sum + phase.duration, 0) || 0
  const estimatedWithContingency = (data.budget?.estimated || 0) * (1 + (data.budget?.contingency || 10) / 100)
  const totalProjectValue = estimatedWithContingency * (1 + (data.profitMargin || 20) / 100)
  
  const sections = [
    {
      title: 'Client Information',
      icon: User,
      step: 0,
      content: (
        <div className="space-y-3">
          <div>
            <p className="text-sm text-neutral-500">Name</p>
            <p className="font-medium text-primary-charcoal">
              {client?.name || data.newClient?.name || 'Not specified'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-neutral-500">Email</p>
              <p className="text-sm text-primary-charcoal">
                {client?.email || data.newClient?.email || 'Not specified'}
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Phone</p>
              <p className="text-sm text-primary-charcoal">
                {client?.phone || data.newClient?.phone || 'Not specified'}
              </p>
            </div>
          </div>
          {(client?.company || data.newClient?.company) && (
            <div>
              <p className="text-sm text-neutral-500">Company</p>
              <p className="text-sm text-primary-charcoal">
                {client?.company || data.newClient?.company}
              </p>
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Project Basics',
      icon: MapPin,
      step: 1,
      content: (
        <div className="space-y-3">
          <div>
            <p className="text-sm text-neutral-500">Project Name</p>
            <p className="font-medium text-primary-charcoal">{data.name || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm text-neutral-500">Type</p>
            <p className="text-sm text-primary-charcoal capitalize">{data.type || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm text-neutral-500">Address</p>
            <p className="text-sm text-primary-charcoal">
              {data.address?.street || 'Not specified'}<br />
              {data.address?.city && `${data.address.city}, ${data.address.state} ${data.address.zip}`}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Specifications',
      icon: Ruler,
      step: 2,
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-neutral-500">Construction Type</p>
              <p className="text-sm text-primary-charcoal capitalize">
                {data.constructionType || 'Not specified'}
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Square Footage</p>
              <p className="text-sm text-primary-charcoal">
                {data.specs?.squareFootage?.toLocaleString() || '0'} sq ft
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Stories</p>
              <p className="text-sm text-primary-charcoal">{data.specs?.stories || '0'}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Bedrooms/Bathrooms</p>
              <p className="text-sm text-primary-charcoal">
                {data.specs?.bedrooms || '0'} bed / {data.specs?.bathrooms || '0'} bath
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Garage</p>
              <p className="text-sm text-primary-charcoal capitalize">
                {data.specs?.garage || 'None'}
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Basement</p>
              <p className="text-sm text-primary-charcoal">
                {data.specs?.basement ? 'Yes' : 'No'}
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Timeline',
      icon: Calendar,
      step: 3,
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-neutral-500">Start Date</p>
              <p className="text-sm text-primary-charcoal">
                {data.timeline?.startDate ? formatDate(new Date(data.timeline.startDate)) : 'Not set'}
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Completion Date</p>
              <p className="text-sm text-primary-charcoal">
                {data.timeline?.completionDate ? formatDate(new Date(data.timeline.completionDate)) : 'Not set'}
              </p>
            </div>
          </div>
          <div>
            <p className="text-sm text-neutral-500">Duration</p>
            <p className="text-sm text-primary-charcoal">{totalDuration} days</p>
          </div>
          <div>
            <p className="text-sm text-neutral-500">Phases</p>
            <p className="text-sm text-primary-charcoal">
              {data.timeline?.phases?.length || 0} phases planned
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Budget',
      icon: DollarSign,
      step: 3,
      content: (
        <div className="space-y-3">
          <div>
            <p className="text-sm text-neutral-500">Base Estimate</p>
            <p className="font-medium text-primary-charcoal">
              {formatCurrency(data.budget?.estimated || 0)}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-neutral-500">Contingency</p>
              <p className="text-sm text-primary-charcoal">{data.budget?.contingency || 10}%</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500">Profit Margin</p>
              <p className="text-sm text-primary-charcoal">{data.profitMargin || 20}%</p>
            </div>
          </div>
          <div className="pt-2 border-t">
            <p className="text-sm text-neutral-500">Total Project Value</p>
            <p className="text-lg font-bold text-accent-green">
              {formatCurrency(totalProjectValue)}
            </p>
          </div>
        </div>
      ),
    },
  ]
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-h3 font-semibold text-primary-charcoal mb-2">Review & Confirm</h2>
        <p className="text-neutral-600">Please review all project details before creating</p>
      </div>
      
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="flex justify-center py-4"
      >
        <div className="relative">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center"
          >
            <CheckCircle size={48} className="text-accent-green" />
          </motion.div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            className="absolute -inset-2 border-2 border-accent-green/30 rounded-full"
          />
        </div>
      </motion.div>
      
      {/* Review Sections */}
      <div className="space-y-6">
        {sections.map((section, index) => {
          const Icon = section.icon
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg',
                        index === 0 && 'bg-neutral-50 text-neutral-600',
                        index === 1 && 'bg-neutral-50 text-neutral-600',
                        index === 2 && 'bg-green-50 text-accent-green',
                        index === 3 && 'bg-neutral-50 text-neutral-600',
                        index === 4 && 'bg-neutral-50 text-neutral-600'
                      )}>
                        <Icon size={20} />
                      </div>
                      <h3 className="font-medium text-primary-charcoal">{section.title}</h3>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Edit}
                      onClick={() => onEdit(section.step)}
                    >
                      Edit
                    </Button>
                  </div>
                  
                  {section.content}
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
      
      {/* Ready Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-accent-green/10 to-accent-green/20 rounded-lg p-8 text-center"
      >
        <h3 className="text-lg font-semibold text-primary-charcoal mb-2">
          Everything looks great!
        </h3>
        <p className="text-neutral-600">
          Click "Create Project" to finalize and start working on this project.
        </p>
      </motion.div>
    </div>
  )
}