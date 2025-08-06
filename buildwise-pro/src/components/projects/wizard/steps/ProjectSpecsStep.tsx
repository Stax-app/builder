import { Ruler, Home, Building, Bath, Car, Layers, Info, ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'
import { FloatingInput } from '@/components/common/FloatingInput'
import { ConstructionTypeCard } from '../ConstructionTypeCard'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProjectSpecsStepProps {
  data: {
    constructionType?: 'traditional' | 'modular' | 'steel' | 'timber' | 'concrete' | '3d-printing' | 'sips'
    specs?: {
      squareFootage?: number
      stories?: number
      bedrooms?: number
      bathrooms?: number
      garage?: 'none' | '1-car' | '2-car' | '3-car'
      basement?: boolean
    }
  }
  onChange: (data: any) => void
}

const constructionTypes = [
  {
    value: 'traditional',
    label: 'Traditional',
    description: 'Wood frame construction',
    icon: '🏠',
    benefits: ['Cost-effective', 'Widely available', 'Easy modifications'],
    costRange: '$$',
    timeframe: '4-6 mo',
    sustainability: 3,
  },
  {
    value: 'modular',
    label: 'Modular',
    description: 'Pre-fabricated sections',
    icon: '🏗️',
    benefits: ['Fast construction', 'Quality control', 'Less waste'],
    costRange: '$$$',
    timeframe: '2-4 mo',
    sustainability: 4,
  },
  {
    value: 'steel',
    label: 'Steel Frame',
    description: 'Steel structure',
    icon: '🏢',
    benefits: ['Durable', 'Fire resistant', 'Large spans'],
    costRange: '$$$$',
    timeframe: '5-7 mo',
    sustainability: 4,
  },
  {
    value: 'timber',
    label: 'Timber Frame',
    description: 'Heavy timber construction',
    icon: '🌲',
    benefits: ['Aesthetic appeal', 'Sustainable', 'Natural insulation'],
    costRange: '$$$$',
    timeframe: '6-8 mo',
    sustainability: 5,
  },
  {
    value: 'concrete',
    label: 'Concrete',
    description: 'Reinforced concrete',
    icon: '🏛️',
    benefits: ['Extremely durable', 'Fire proof', 'Low maintenance'],
    costRange: '$$$',
    timeframe: '6-9 mo',
    sustainability: 2,
  },
  {
    value: '3d-printing',
    label: '3D Printing',
    description: 'Additive manufacturing',
    icon: '🖨️',
    benefits: ['Innovative design', 'Minimal waste', 'Automated'],
    costRange: '$$$$',
    timeframe: '1-3 mo',
    sustainability: 5,
  },
  {
    value: 'sips',
    label: 'SIPs',
    description: 'Structural insulated panels',
    icon: '📦',
    benefits: ['Energy efficient', 'Quick assembly', 'Strong'],
    costRange: '$$$',
    timeframe: '3-5 mo',
    sustainability: 4,
  },
]

const garageOptions = [
  { value: 'none', label: 'None' },
  { value: '1-car', label: '1-Car' },
  { value: '2-car', label: '2-Car' },
  { value: '3-car', label: '3-Car+' },
]

export function ProjectSpecsStep({ data, onChange }: ProjectSpecsStepProps) {
  const [scrollPosition, setScrollPosition] = React.useState(0)
  const scrollContainerRef = React.useRef<HTMLDivElement>(null)
  
  const handleSpecChange = (field: string, value: any) => {
    onChange({
      ...data,
      specs: {
        ...data.specs,
        [field]: value,
      },
    })
  }
  
  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return
    
    const scrollAmount = 300
    const container = scrollContainerRef.current
    const newPosition = direction === 'left' 
      ? Math.max(0, scrollPosition - scrollAmount)
      : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount)
    
    container.scrollTo({ left: newPosition, behavior: 'smooth' })
    setScrollPosition(newPosition)
  }
  
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-h3 font-semibold text-primary-charcoal mb-2">Project Specifications</h2>
        <p className="text-neutral-600">Define the technical details and requirements</p>
      </div>
      
      {/* Construction Type */}
      <div className="space-y-6">
        <label className="block text-base font-semibold text-neutral-700">
          Choose Construction Type
        </label>
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={scrollPosition === 0}
          >
            <ChevronLeft size={20} className="text-neutral-700" />
          </button>
          
          {/* Scrollable Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide px-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitScrollbar: { display: 'none' } }}
            onScroll={(e) => setScrollPosition(e.currentTarget.scrollLeft)}
          >
            {constructionTypes.map((type, index) => (
              <motion.div
                key={type.value}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className="flex-shrink-0 w-[280px]"
              >
                <ConstructionTypeCard
                  type={type}
                  isSelected={data.constructionType === type.value}
                  onClick={() => onChange({ ...data, constructionType: type.value })}
                />
              </motion.div>
            ))}
          </div>
          
          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors"
          >
            <ChevronRight size={20} className="text-neutral-700" />
          </button>
        </div>
      </div>
      
      {/* Size and Layout */}
      <div className="space-y-6">
        <h3 className="text-base font-medium text-neutral-700 flex items-center gap-2">
          <Ruler size={18} className="text-neutral-400" />
          Size & Layout
        </h3>
        
        <div className="grid grid-cols-2 gap-6">
          <FloatingInput
            label="Square Footage"
            type="number"
            value={data.specs?.squareFootage || ''}
            onChange={(e) => handleSpecChange('squareFootage', parseInt(e.target.value) || 0)}
            icon={Home}
            min="0"
            required
            variant="outlined"
          />
          
          <FloatingInput
            label="Number of Stories"
            type="number"
            value={data.specs?.stories || ''}
            onChange={(e) => handleSpecChange('stories', parseInt(e.target.value) || 0)}
            icon={Building}
            min="1"
            max="10"
            required
            variant="outlined"
          />
          
          <FloatingInput
            label="Bedrooms"
            type="number"
            value={data.specs?.bedrooms || ''}
            onChange={(e) => handleSpecChange('bedrooms', parseInt(e.target.value) || 0)}
            icon={Home}
            min="0"
            variant="outlined"
          />
          
          <FloatingInput
            label="Bathrooms"
            type="number"
            step="0.5"
            value={data.specs?.bathrooms || ''}
            onChange={(e) => handleSpecChange('bathrooms', parseFloat(e.target.value) || 0)}
            icon={Bath}
            min="0"
            variant="outlined"
          />
        </div>
      </div>
      
      {/* Additional Features */}
      <div className="space-y-6">
        <h3 className="text-base font-medium text-neutral-700 flex items-center gap-2">
          <Layers size={18} className="text-neutral-400" />
          Additional Features
        </h3>
        
        <div className="grid grid-cols-2 gap-6">
          {/* Garage */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-3">
              <Car size={16} className="inline mr-2" />
              Garage
            </label>
            <div className="grid grid-cols-2 gap-3">
              {garageOptions.map((option) => {
                const isSelected = data.specs?.garage === option.value
                
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSpecChange('garage', option.value)}
                    className={cn(
                      'py-3 px-3 rounded-lg border-2 text-sm font-medium transition-all',
                      isSelected
                        ? 'ring-2 ring-offset-1 ring-accent-green border-accent-green bg-green-50 text-accent-green'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white'
                    )}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>
          
          {/* Basement */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-3">
              Basement
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSpecChange('basement', true)}
                className={cn(
                  'py-3 px-3 rounded-lg border-2 text-sm font-medium transition-all',
                  data.specs?.basement === true
                    ? 'ring-2 ring-offset-1 ring-accent-green border-accent-green bg-green-50 text-accent-green'
                    : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white'
                )}
              >
                Yes, Include Basement
              </button>
              <button
                type="button"
                onClick={() => handleSpecChange('basement', false)}
                className={cn(
                  'py-3 px-3 rounded-lg border-2 text-sm font-medium transition-all',
                  data.specs?.basement === false
                    ? 'ring-2 ring-offset-1 ring-accent-green border-accent-green bg-green-50 text-accent-green'
                    : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white'
                )}
              >
                No Basement
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}