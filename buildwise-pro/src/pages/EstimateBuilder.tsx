import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Reorder } from 'framer-motion'
import { Plus, Package2 } from 'lucide-react'
import { EstimateHeader } from '@/components/estimates/builder/EstimateHeader'
import { EstimateSection } from '@/components/estimates/builder/EstimateSection'
import { EstimateSummary } from '@/components/estimates/builder/EstimateSummary'
import { MaterialsSidebar } from '@/components/estimates/builder/MaterialsSidebar'
import { Button } from '@/components/common/Button'
import { useEstimateStore } from '@/stores/estimateStore'
import { useMaterialStore } from '@/stores/materialStore'
import { useToast } from '@/stores/uiStore'
import { 
  type EstimateSection as Section, 
  type EstimateLineItem as LineItem,
  type Estimate
} from '@/types'

const DEFAULT_SECTIONS: Partial<Section>[] = [
  { name: 'Site Preparation', color: '#3B82F6' },
  { name: 'Foundation', color: '#8B5CF6' },
  { name: 'Framing', color: '#10B981' },
  { name: 'Roofing', color: '#F59E0B' },
  { name: 'Electrical', color: '#EF4444' },
  { name: 'Plumbing', color: '#06B6D4' },
  { name: 'Interior Finishes', color: '#EC4899' },
  { name: 'Exterior', color: '#84CC16' },
]

export default function EstimateBuilder() {
  const { estimateId } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  
  const { getEstimateById, updateEstimate } = useEstimateStore()
  const { getMaterialById } = useMaterialStore()
  
  const existingEstimate = estimateId !== 'new' ? getEstimateById(estimateId!) : undefined
  
  const [estimate, setEstimate] = useState<Estimate>(() => {
    if (existingEstimate) {
      return existingEstimate
    }
    
    // Create new estimate for 'new' case
    // Get a dummy project for now - in real app, this would be selected
    const dummyProject = {
      id: '1',
      name: 'New Project',
      client: { id: '1', name: 'New Client' } as any,
    } as any
    
    return {
      id: crypto.randomUUID(),
      number: `EST-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
      projectId: dummyProject.id,
      project: dummyProject,
      version: 1,
      status: 'draft' as const,
      sections: DEFAULT_SECTIONS.map((section, index) => ({
        id: crypto.randomUUID(),
        name: section.name!,
        items: [],
        subtotal: 0,
        color: section.color!,
        order: index,
      })),
      lineItems: [],
      subtotal: 0,
      overhead: 10,
      profit: 20,
      tax: 0,
      total: 0,
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Estimate
  })
  
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set())
  const [isMaterialsSidebarOpen, setIsMaterialsSidebarOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  
  // Calculate totals
  const calculateTotals = () => {
    const subtotal = estimate.sections.reduce((sum, section) => sum + section.subtotal, 0)
    const overheadAmount = subtotal * (estimate.overhead / 100)
    const profitAmount = (subtotal + overheadAmount) * (estimate.profit / 100)
    const discountAmount = estimate.discount?.amount || 0
    const taxableAmount = subtotal + overheadAmount + profitAmount - discountAmount
    const taxAmount = taxableAmount * (estimate.tax / 100)
    const total = taxableAmount + taxAmount
    
    return { subtotal, total, taxAmount }
  }
  
  const { subtotal, total } = calculateTotals()
  
  // Update estimate with new totals
  useEffect(() => {
    setEstimate(prev => ({
      ...prev!,
      subtotal,
      total,
      tax: prev!.tax,
    }))
  }, [subtotal, total])
  
  const handleSave = async () => {
    setIsSaving(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      updateEstimate(estimate.id, estimate)
      toast.success('Estimate saved successfully')
    } catch (error) {
      toast.error('Failed to save estimate')
    } finally {
      setIsSaving(false)
    }
  }
  
  const handleSend = () => {
    toast.info('Email integration coming soon!')
  }
  
  const handleExport = () => {
    toast.info('PDF export coming soon!')
  }
  
  const handlePreview = () => {
    toast.info('Preview feature coming soon!')
  }
  
  const handleSettings = () => {
    toast.info('Settings feature coming soon!')
  }
  
  const handleAddSection = () => {
    const newSection: Section = {
      id: crypto.randomUUID(),
      name: `New Section ${estimate.sections.length + 1}`,
      items: [],
      subtotal: 0,
      color: '#6B7280',
      order: estimate.sections.length,
    }
    
    setEstimate(prev => ({
      ...prev!,
      sections: [...prev!.sections, newSection],
    }))
    
    setExpandedSections(prev => new Set(prev).add(newSection.id))
  }
  
  const handleUpdateSection = (sectionId: string, updates: Partial<Section>) => {
    setEstimate(prev => ({
      ...prev!,
      sections: prev!.sections.map(section =>
        section.id === sectionId ? { ...section, ...updates } : section
      ),
    }))
  }
  
  const handleDeleteSection = (sectionId: string) => {
    setEstimate(prev => ({
      ...prev!,
      sections: prev!.sections.filter(section => section.id !== sectionId),
    }))
  }
  
  const handleAddLineItem = (sectionId: string) => {
    const newItem: LineItem = {
      id: crypto.randomUUID(),
      description: '',
      quantity: 1,
      unit: 'piece',
      unitPrice: 0,
      total: 0,
    }
    
    setEstimate(prev => ({
      ...prev!,
      sections: prev!.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              items: [...section.items, newItem],
            }
          : section
      ),
    }))
  }
  
  const handleUpdateLineItem = (sectionId: string, itemId: string, updates: Partial<LineItem>) => {
    setEstimate(prev => ({
      ...prev!,
      sections: prev!.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map(item =>
                item.id === itemId ? { ...item, ...updates } : item
              ),
              subtotal: section.items.reduce((sum, item) =>
                sum + (item.id === itemId ? updates.total || item.total : item.total), 0
              ),
            }
          : section
      ),
    }))
  }
  
  const handleDeleteLineItem = (sectionId: string, itemId: string) => {
    setEstimate(prev => ({
      ...prev!,
      sections: prev!.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.filter(item => item.id !== itemId),
              subtotal: section.items
                .filter(item => item.id !== itemId)
                .reduce((sum, item) => sum + item.total, 0),
            }
          : section
      ),
    }))
  }
  
  const handleReorderSections = (newSections: Section[]) => {
    setEstimate(prev => ({
      ...prev!,
      sections: newSections.map((section, index) => ({
        ...section,
        order: index,
      })),
    }))
  }
  
  const handleReorderItems = (sectionId: string, newItems: LineItem[]) => {
    setEstimate(prev => ({
      ...prev!,
      sections: prev!.sections.map(section =>
        section.id === sectionId
          ? { ...section, items: newItems }
          : section
      ),
    }))
  }
  
  const handleDropMaterial = (sectionId: string, materialId: string) => {
    const material = getMaterialById(materialId)
    if (!material) return
    
    const newItem: LineItem = {
      id: crypto.randomUUID(),
      materialId: material.id,
      description: material.name,
      quantity: 1,
      unit: material.unit,
      unitPrice: material.price.current,
      total: material.price.current * 1.2, // With 20% markup
      markup: 20, // Default 20% markup
    }
    
    // Add the new item to the section
    setEstimate(prev => ({
      ...prev!,
      sections: prev!.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              items: [...section.items, newItem],
              subtotal: section.subtotal + newItem.total,
            }
          : section
      ),
    }))
    
    toast.success(`Added ${material.name} to estimate`)
  }
  
  return (
    <div className="min-h-screen bg-slate-50">
      <EstimateHeader
        estimateNumber={estimate.number}
        projectName={estimate.project?.name || 'New Project'}
        clientName={estimate.project?.client.name || 'No Client'}
        total={total}
        isSaving={isSaving}
        onBack={() => navigate('/estimates')}
        onSave={handleSave}
        onSend={handleSend}
        onExport={handleExport}
        onPreview={handlePreview}
        onSettings={handleSettings}
      />
      
      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Sections */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-900">Estimate Sections</h2>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Plus}
                    onClick={handleAddSection}
                  >
                    Add Section
                  </Button>
                </div>
                
                <Reorder.Group
                  axis="y"
                  values={estimate.sections}
                  onReorder={handleReorderSections}
                  className="space-y-4"
                >
                  {estimate.sections.map((section) => (
                    <Reorder.Item key={section.id} value={section}>
                      <EstimateSection
                        section={section}
                        isExpanded={expandedSections.has(section.id)}
                        onToggleExpand={() => {
                          setExpandedSections(prev => {
                            const next = new Set(prev)
                            if (next.has(section.id)) {
                              next.delete(section.id)
                            } else {
                              next.add(section.id)
                            }
                            return next
                          })
                        }}
                        onUpdateSection={(updates) => handleUpdateSection(section.id, updates)}
                        onDeleteSection={() => handleDeleteSection(section.id)}
                        onAddLineItem={() => handleAddLineItem(section.id)}
                        onUpdateLineItem={(itemId, updates) => 
                          handleUpdateLineItem(section.id, itemId, updates)
                        }
                        onDeleteLineItem={(itemId) => handleDeleteLineItem(section.id, itemId)}
                        onReorderItems={(items) => handleReorderItems(section.id, items)}
                        onDropMaterial={(materialId) => handleDropMaterial(section.id, materialId)}
                      />
                    </Reorder.Item>
                  ))}
                </Reorder.Group>
                
                {estimate.sections.length === 0 && (
                  <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-slate-300">
                    <p className="text-slate-500 mb-4">No sections yet</p>
                    <Button
                      variant="primary"
                      icon={Plus}
                      onClick={handleAddSection}
                    >
                      Add First Section
                    </Button>
                  </div>
                )}
              </div>
              
              {/* Summary */}
              <div className="lg:col-span-1">
                <EstimateSummary
                  subtotal={subtotal}
                  overhead={estimate.overhead}
                  profit={estimate.profit}
                  tax={estimate.tax}
                  discount={estimate.discount}
                  total={total}
                  notes={estimate.notes}
                  onUpdateOverhead={(value) => setEstimate(prev => ({ ...prev!, overhead: value }))}
                  onUpdateProfit={(value) => setEstimate(prev => ({ ...prev!, profit: value }))}
                  onUpdateTax={(value) => setEstimate(prev => ({ ...prev!, tax: value }))}
                  onUpdateDiscount={(discount) => setEstimate(prev => ({ ...prev!, discount }))}
                  onUpdateNotes={(notes) => setEstimate(prev => ({ ...prev!, notes }))}
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Materials Sidebar Toggle */}
        <div className="fixed bottom-6 right-6 z-40">
          <Button
            variant="primary"
            icon={Package2}
            onClick={() => setIsMaterialsSidebarOpen(true)}
            className="shadow-lg shadow-primary-blue/20"
          >
            Materials
          </Button>
        </div>
      </div>
      
      {/* Materials Sidebar */}
      <MaterialsSidebar
        isOpen={isMaterialsSidebarOpen}
        onClose={() => setIsMaterialsSidebarOpen(false)}
      />
    </div>
  )
}