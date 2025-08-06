import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Folder,
  Package,
  Calculator,
  BarChart3,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  User,
  Code2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ToastContainer } from '@/components/common/Toast'
import { useIsMobile } from '@/hooks/useBreakpoint'
import { fadeIn, slideInLeft } from '@/animations/variants'

interface NavItem {
  label: string
  path: string
  icon: any
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Projects', path: '/projects', icon: Folder },
  { label: 'Materials', path: '/materials', icon: Package },
  { label: 'Estimates', path: '/estimates', icon: Calculator },
  { label: 'Cost Codes', path: '/cost-codes', icon: Code2 },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const isMobile = useIsMobile()

  const isActive = (path: string) => {
    return path === '/' ? location.pathname === path : location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <motion.aside
          initial={{ x: -240 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="fixed left-0 top-0 h-full w-64 bg-white border-r border-neutral-100 z-40"
        >
          <div className="h-full flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-neutral-100">
              <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                BuildWise Pro
              </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 sidebar-nav">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.path)
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-normal',
                      active
                        ? 'bg-primary-navy text-white shadow-subtle'
                        : 'text-neutral-400 hover:bg-neutral-50 hover:text-primary-charcoal'
                    )}
                    data-tutorial={item.path === '/materials' ? 'materials-link' : undefined}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </motion.aside>
      )}

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobile && sidebarOpen && (
          <>
            <motion.div
              variants={fadeIn}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              variants={slideInLeft}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed left-0 top-0 h-full w-64 bg-white z-50"
            >
              <div className="h-full flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                  <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                    BuildWise Pro
                  </h1>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-1 sidebar-nav">
                  {navItems.map((item) => {
                    const Icon = item.icon
                    const active = isActive(item.path)
                    
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-normal',
                          active
                            ? 'bg-primary-navy text-white shadow-subtle'
                            : 'text-neutral-400 hover:bg-neutral-50 hover:text-primary-charcoal'
                        )}
                        data-tutorial={item.path === '/materials' ? 'materials-link' : undefined}
                      >
                        <Icon size={20} />
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    )
                  })}
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={cn('min-h-screen', !isMobile && 'pl-64')}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-neutral-100">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              {isMobile && (
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-md text-neutral-600 hover:bg-neutral-50 transition-colors"
                >
                  <Menu size={24} />
                </button>
              )}
              
              {!isMobile && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search projects, materials..."
                    className="pl-10 pr-4 py-2 w-80 bg-neutral-50 border border-neutral-100 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-green/20 focus:border-accent-green transition-all"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 rounded-md text-neutral-600 hover:bg-neutral-50 transition-colors relative">
                <Bell size={24} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-semantic-warning rounded-full" />
              </button>
              
              <button className="p-2 rounded-md text-neutral-600 hover:bg-neutral-50 transition-colors">
                <User size={24} />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-73px)]">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        {isMobile && (
          <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-100 z-30">
            <div className="flex items-center justify-around py-2">
              {navItems.slice(0, 4).map((item) => {
                const Icon = item.icon
                const active = isActive(item.path)
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex flex-col items-center gap-1 px-3 py-2 rounded-md transition-all',
                      active
                        ? 'text-accent-green'
                        : 'text-neutral-400'
                    )}
                  >
                    <Icon size={24} />
                    <span className="text-xs font-medium">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </nav>
        )}
      </div>
      
      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  )
}