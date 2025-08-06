import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AppLayout } from '@/components/layouts/AppLayout'
import { Skeleton } from '@/components/common/Skeleton'

// Lazy load all pages
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Projects = lazy(() => import('@/pages/Projects'))
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'))
const ProjectWizard = lazy(() => import('@/pages/ProjectWizard'))
const Materials = lazy(() => import('@/pages/Materials'))
const Estimates = lazy(() => import('@/pages/Estimates'))
const EstimateBuilder = lazy(() => import('@/pages/EstimateBuilder'))
const Analytics = lazy(() => import('@/pages/Analytics'))
const Settings = lazy(() => import('@/pages/Settings'))
const TutorialDebug = lazy(() => import('@/pages/TutorialDebug'))
const CostCodes = lazy(() => import('@/pages/CostCodes'))

// Loading fallback
function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton variant="text" width="200px" height="32px" />
      <Skeleton variant="text" width="400px" />
      <Skeleton variant="rectangular" height="200px" className="mt-8" />
    </div>
  )
}

// Create router
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Dashboard />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'projects',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Projects />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'projects/:id',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <ProjectDetail />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'projects/new',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <ProjectWizard />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'materials',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Materials />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'estimates',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Estimates />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'estimates/:estimateId/edit',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <EstimateBuilder />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'estimates/new',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <EstimateBuilder />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'cost-codes',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <CostCodes />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'analytics',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Analytics />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'settings',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Settings />
            </Suspense>
          </AnimatePresence>
        ),
      },
      {
        path: 'tutorial-debug',
        element: (
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <TutorialDebug />
            </Suspense>
          </AnimatePresence>
        ),
      },
    ],
  },
])

export function Router() {
  return <RouterProvider router={router} />
}