import { useEffect, useState } from 'react'
import { Button } from '@/components/common/Button'
import { useTutorialStore } from '@/stores/tutorialStore'

export default function TutorialDebug() {
  const { tutorialSteps } = useTutorialStore()
  const [elementInfo, setElementInfo] = useState<any[]>([])

  useEffect(() => {
    const checkElements = () => {
      const info = tutorialSteps.map(step => {
        if (!step.target) return { ...step, found: false }
        
        const element = document.querySelector(step.target) as HTMLElement
        if (!element) return { ...step, found: false }
        
        const rect = element.getBoundingClientRect()
        return {
          ...step,
          found: true,
          selector: step.target,
          tagName: element.tagName,
          className: element.className,
          rect: {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          },
          computedStyle: {
            display: getComputedStyle(element).display,
            position: getComputedStyle(element).position,
            margin: getComputedStyle(element).margin,
            padding: getComputedStyle(element).padding,
          }
        }
      })
      setElementInfo(info)
    }

    // Check after a delay to ensure DOM is ready
    setTimeout(checkElements, 1000)
  }, [tutorialSteps])

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Tutorial Debug</h1>
      
      <div className="space-y-4">
        {elementInfo.map((info, index) => (
          <div key={index} className="bg-white p-4 rounded-lg border">
            <h3 className="font-semibold">{info.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{info.description}</p>
            
            {info.target && (
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">Selector:</span> {info.selector}
                </div>
                <div>
                  <span className="font-medium">Found:</span> {info.found ? '✅ Yes' : '❌ No'}
                </div>
                
                {info.found && (
                  <>
                    <div>
                      <span className="font-medium">Element:</span> {info.tagName}
                    </div>
                    <div>
                      <span className="font-medium">Classes:</span> {info.className}
                    </div>
                    <div>
                      <span className="font-medium">Position:</span> 
                      top: {info.rect.top}px, 
                      left: {info.rect.left}px, 
                      width: {info.rect.width}px, 
                      height: {info.rect.height}px
                    </div>
                    <div>
                      <span className="font-medium">Display:</span> {info.computedStyle.display}
                    </div>
                    <div>
                      <span className="font-medium">Position Type:</span> {info.computedStyle.position}
                    </div>
                    <div>
                      <span className="font-medium">Margin:</span> {info.computedStyle.margin}
                    </div>
                    <div>
                      <span className="font-medium">Padding:</span> {info.computedStyle.padding}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Test Elements</h2>
        
        <div className="dashboard-stats bg-gray-100 p-4 mb-4">
          <p>Dashboard Stats Container</p>
        </div>

        <div className="quick-actions bg-gray-100 p-4 mb-4">
          <p>Quick Actions Container</p>
        </div>

        <div className="sidebar-nav bg-gray-100 p-4 mb-4">
          <p>Sidebar Nav Container</p>
        </div>

        <button data-tutorial="new-project" className="bg-blue-500 text-white px-4 py-2 rounded mr-2">
          New Project Button
        </button>

        <button data-tutorial="quick-estimate" className="bg-purple-500 text-white px-4 py-2 rounded">
          Quick Estimate Button
        </button>
      </div>
    </div>
  )
}