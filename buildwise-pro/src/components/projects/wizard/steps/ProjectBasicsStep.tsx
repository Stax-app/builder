import { MapPin, Home, Building, Hammer, Store } from 'lucide-react'
import { FloatingInput } from '@/components/common/FloatingInput'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProjectBasicsStepProps {
  data: {
    name?: string
    type?: 'new' | 'renovation' | 'addition' | 'commercial'
    address?: {
      street?: string
      city?: string
      state?: string
      zip?: string
    }
  }
  onChange: (data: any) => void
}

const projectTypes = [
  {
    value: 'new',
    label: 'New Construction',
    description: 'Build from the ground up',
    icon: Home,
  },
  {
    value: 'renovation',
    label: 'Renovation',
    description: 'Update existing structure',
    icon: Hammer,
  },
  {
    value: 'addition',
    label: 'Addition',
    description: 'Expand current building',
    icon: Building,
  },
  {
    value: 'commercial',
    label: 'Commercial',
    description: 'Business or retail space',
    icon: Store,
  },
]

export function ProjectBasicsStep({ data, onChange }: ProjectBasicsStepProps) {
  const handleAddressChange = (field: string, value: string) => {
    onChange({
      ...data,
      address: {
        ...data.address,
        [field]: value,
      },
    })
  }
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-h3 font-semibold text-primary-charcoal mb-2">Project Basics</h2>
        <p className="text-neutral-600">Let's start with the fundamental project information</p>
      </div>
      
      {/* Project Name */}
      <div>
        <FloatingInput
          label="Project Name"
          value={data.name || ''}
          onChange={(e) => onChange({ ...data, name: e.target.value })}
          required
          className="text-lg"
          variant="outlined"
          hint="Choose a descriptive name that helps identify this project"
        />
      </div>
      
      {/* Project Type */}
      <div className="space-y-4">
        <label className="block text-base font-medium text-neutral-700">
          Project Type
        </label>
        <div className="grid grid-cols-2 gap-6">
          {projectTypes.map((type) => {
            const Icon = type.icon
            const isSelected = data.type === type.value
            
            return (
              <motion.button
                key={type.value}
                type="button"
                onClick={() => onChange({ ...data, type: type.value })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  'relative p-4 rounded-xl border-2 text-left transition-all',
                  isSelected
                    ? 'ring-2 ring-offset-1 ring-accent-green border-accent-green bg-green-50'
                    : 'border-neutral-200 hover:border-neutral-300 hover:shadow-sm bg-white'
                )}
              >
                <div className="relative flex items-start gap-3">
                  <div className={cn(
                    'p-2 rounded-lg',
                    isSelected ? 'bg-accent-green/20' : 'bg-neutral-100'
                  )}>
                    <Icon size={24} className={isSelected ? 'text-accent-green' : 'text-neutral-600'} />
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-primary-charcoal">{type.label}</h4>
                    <p className="text-sm text-neutral-600 mt-0.5">{type.description}</p>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
      
      {/* Project Address */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <MapPin size={20} className="text-neutral-400" />
          <label className="text-base font-medium text-neutral-700">
            Project Location
          </label>
        </div>
        
        <div className="space-y-6">
          <FloatingInput
            label="Street Address"
            icon={MapPin}
            value={data.address?.street || ''}
            onChange={(e) => handleAddressChange('street', e.target.value)}
            required
            variant="outlined"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <FloatingInput
                label="City"
                value={data.address?.city || ''}
                onChange={(e) => handleAddressChange('city', e.target.value)}
                required
                variant="outlined"
              />
            </div>
            
            <div className="md:col-span-1">
              <FloatingInput
                label="State"
                value={data.address?.state || ''}
                onChange={(e) => handleAddressChange('state', e.target.value)}
                maxLength={2}
                required
                variant="outlined"
              />
            </div>
            
            <div className="md:col-span-1">
              <FloatingInput
                label="ZIP Code"
                value={data.address?.zip || ''}
                onChange={(e) => handleAddressChange('zip', e.target.value)}
                maxLength={10}
                required
                variant="outlined"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}