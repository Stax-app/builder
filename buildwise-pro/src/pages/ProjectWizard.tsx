import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { WizardContainer } from '@/components/projects/wizard/WizardContainer'
import { ClientDetailsStep } from '@/components/projects/wizard/steps/ClientDetailsStep'
import { ProjectBasicsStep } from '@/components/projects/wizard/steps/ProjectBasicsStep'
import { ProjectSpecsStep } from '@/components/projects/wizard/steps/ProjectSpecsStep'
import { TimelineBudgetStep } from '@/components/projects/wizard/steps/TimelineBudgetStep'
import { ReviewStep } from '@/components/projects/wizard/steps/ReviewStep'
import { useProjectStore } from '@/stores/projectStore'
import { useClientStore } from '@/stores/clientStore'
import { useToast } from '@/stores/uiStore'
import { type Client, type Project } from '@/types'
import { generateRandomPhases } from '@/utils/projectHelpers'
import confetti from 'canvas-confetti'

const WIZARD_STEPS = [
  { 
    title: 'Client Details',
    description: 'Select or create client',
    icon: '👤'
  },
  { 
    title: 'Project Basics',
    description: 'Name and location',
    icon: '📋'
  },
  { 
    title: 'Specifications',
    description: 'Technical details',
    icon: '🔧'
  },
  { 
    title: 'Timeline & Budget',
    description: 'Schedule and costs',
    icon: '📊'
  },
  { 
    title: 'Review',
    description: 'Confirm details',
    icon: '✅'
  },
]

export default function ProjectWizard() {
  const navigate = useNavigate()
  const toast = useToast()
  const { addProject } = useProjectStore()
  const { addClient, clients } = useClientStore()
  
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<any>({})
  
  const updateFormData = (stepData: any) => {
    setFormData((prev: any) => ({ ...prev, ...stepData }))
  }
  
  const isStepValid = () => {
    switch (currentStep) {
      case 0: // Client Details
        // Allow skipping client selection - user can proceed without selecting a client
        return true
      case 1: // Project Basics
        return formData.name && formData.type && 
          formData.address?.street && formData.address?.city && 
          formData.address?.state && formData.address?.zip
      case 2: // Specifications
        return formData.constructionType && formData.specs?.squareFootage && formData.specs?.stories
      case 3: // Timeline & Budget
        return formData.timeline?.startDate && formData.timeline?.completionDate && 
          formData.budget?.estimated && formData.profitMargin !== undefined
      case 4: // Review
        return true
      default:
        return false
    }
  }
  
  const handleNext = async () => {
    if (currentStep === WIZARD_STEPS.length - 1) {
      // Submit the form
      await handleSubmit()
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }
  
  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(0, prev - 1))
  }
  
  const handleEdit = (step: number) => {
    setCurrentStep(step)
  }
  
  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel? All progress will be lost.')) {
      navigate('/projects')
    }
  }
  
  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    try {
      // Create client if needed
      let clientId = formData.clientId
      let client: Client | undefined
      
      if (formData.newClient) {
        const newClient: Client = {
          id: crypto.randomUUID(),
          name: formData.newClient.name,
          email: formData.newClient.email,
          phone: formData.newClient.phone,
          company: formData.newClient.company,
          type: formData.newClient.type,
          previousProjects: 0,
          totalRevenue: 0,
          createdAt: new Date(),
        }
        addClient(newClient)
        clientId = newClient.id
        client = newClient
      } else {
        client = clients.find(c => c.id === clientId)
      }
      
      // If no client selected, create a default placeholder client
      if (!client && !clientId) {
        client = {
          id: 'temp-' + crypto.randomUUID(),
          name: 'TBD',
          email: 'tbd@example.com',
          phone: '000-000-0000',
          type: 'tbd' as any,
          previousProjects: 0,
          totalRevenue: 0,
          createdAt: new Date(),
        }
      } else if (!client) {
        throw new Error('Client not found')
      }
      
      // Generate phases with proper dates
      const phases = generateRandomPhases(
        new Date(formData.timeline.startDate),
        new Date(formData.timeline.completionDate),
        formData.timeline.phases || []
      )
      
      // Create the project
      const newProject: Project = {
        id: crypto.randomUUID(),
        name: formData.name,
        client,
        type: formData.type,
        status: 'draft',
        address: formData.address,
        constructionType: formData.constructionType,
        specs: formData.specs,
        timeline: {
          startDate: new Date(formData.timeline.startDate),
          completionDate: new Date(formData.timeline.completionDate),
          phases,
        },
        budget: {
          estimated: formData.budget.estimated,
          actual: 0,
          breakdown: [],
        },
        profitMargin: formData.profitMargin,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      
      addProject(newProject)
      
      // Celebrate!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      })
      
      toast.success(`Project "${newProject.name}" created successfully!`)
      
      // Navigate to the new project
      setTimeout(() => {
        navigate(`/projects`)
      }, 1500)
      
    } catch (error) {
      console.error('Error creating project:', error)
      toast.error('Failed to create project. Please try again.')
      setIsSubmitting(false)
    }
  }
  
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <ClientDetailsStep
            data={formData}
            onChange={updateFormData}
          />
        )
      case 1:
        return (
          <ProjectBasicsStep
            data={formData}
            onChange={updateFormData}
          />
        )
      case 2:
        return (
          <ProjectSpecsStep
            data={formData}
            onChange={updateFormData}
          />
        )
      case 3:
        return (
          <TimelineBudgetStep
            data={formData}
            onChange={updateFormData}
          />
        )
      case 4:
        return (
          <ReviewStep
            data={formData}
            onEdit={handleEdit}
          />
        )
      default:
        return null
    }
  }
  
  return (
    <WizardContainer
      currentStep={currentStep}
      totalSteps={WIZARD_STEPS.length}
      steps={WIZARD_STEPS}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onCancel={handleCancel}
      isNextDisabled={!isStepValid()}
      isSubmitting={isSubmitting}
    >
      {renderStep()}
    </WizardContainer>
  )
}