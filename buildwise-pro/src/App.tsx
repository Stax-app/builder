import { Router } from '@/router'
import { WelcomeModal } from '@/components/tutorial/WelcomeModal'
import { TutorialTooltip } from '@/components/tutorial/TutorialTooltip'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <>
      <Router />
      <WelcomeModal />
      <TutorialTooltip />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </>
  )
}

export default App
