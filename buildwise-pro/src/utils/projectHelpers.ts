import { type ProjectPhase } from '@/types'

export function generateRandomPhases(
  startDate: Date,
  endDate: Date,
  templatePhases: { name: string; duration: number }[]
): ProjectPhase[] {
  const phases: ProjectPhase[] = []
  let currentDate = new Date(startDate)
  
  templatePhases.forEach((template, index) => {
    const phaseStartDate = new Date(currentDate)
    currentDate.setDate(currentDate.getDate() + template.duration)
    const phaseEndDate = new Date(currentDate)
    
    // Ensure we don't exceed the project end date
    if (phaseEndDate > endDate && index === templatePhases.length - 1) {
      phaseEndDate.setTime(endDate.getTime())
    }
    
    phases.push({
      id: crypto.randomUUID(),
      name: template.name,
      startDate: phaseStartDate,
      endDate: phaseEndDate,
      status: 'pending',
      progress: 0,
    })
  })
  
  return phases
}

export function calculateProjectProgress(phases: ProjectPhase[]): number {
  if (phases.length === 0) return 0
  
  const totalProgress = phases.reduce((sum, phase) => {
    // Weight by phase duration
    const duration = phase.endDate.getTime() - phase.startDate.getTime()
    return sum + (phase.progress * duration)
  }, 0)
  
  const totalDuration = phases.reduce((sum, phase) => {
    return sum + (phase.endDate.getTime() - phase.startDate.getTime())
  }, 0)
  
  return totalDuration > 0 ? Math.round(totalProgress / totalDuration) : 0
}

export function getProjectStatus(phases: ProjectPhase[]): 'on-track' | 'delayed' | 'ahead' {
  const now = new Date()
  const activePhase = phases.find(phase => 
    phase.startDate <= now && phase.endDate >= now
  )
  
  if (!activePhase) {
    // Check if project hasn't started or is completed
    const firstPhase = phases[0]
    const lastPhase = phases[phases.length - 1]
    
    if (firstPhase && now < firstPhase.startDate) {
      return 'on-track' // Not started yet
    }
    if (lastPhase && now > lastPhase.endDate) {
      return lastPhase.progress === 100 ? 'on-track' : 'delayed'
    }
  }
  
  if (activePhase) {
    // Calculate expected progress based on time elapsed
    const phaseElapsed = now.getTime() - activePhase.startDate.getTime()
    const phaseDuration = activePhase.endDate.getTime() - activePhase.startDate.getTime()
    const expectedProgress = (phaseElapsed / phaseDuration) * 100
    
    if (activePhase.progress < expectedProgress - 10) {
      return 'delayed'
    } else if (activePhase.progress > expectedProgress + 10) {
      return 'ahead'
    }
  }
  
  return 'on-track'
}

export function formatProjectType(type: string): string {
  const typeMap: Record<string, string> = {
    'new': 'New Construction',
    'renovation': 'Renovation',
    'addition': 'Addition',
    'commercial': 'Commercial',
  }
  
  return typeMap[type] || type
}

export function getProjectTypeIcon(type: string): string {
  const iconMap: Record<string, string> = {
    'new': '🏠',
    'renovation': '🔨',
    'addition': '🏗️',
    'commercial': '🏢',
  }
  
  return iconMap[type] || '🏠'
}