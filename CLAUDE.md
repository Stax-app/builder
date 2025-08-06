# CLAUDE.md - BuildWise AI Assistant Guide

This file provides comprehensive guidance to Claude Code (claude.ai/code) and other AI assistants when working with the BuildWise codebase.

## 🚨 CRITICAL: UI/UX CONSISTENCY IS PARAMOUNT
**READ THIS FIRST**: BuildWise has undergone a major UI/UX refactor to achieve enterprise-grade polish. The following principles are NON-NEGOTIABLE:

1. **Layout Precision**: Every component in a grid MUST have equal, fixed heights
2. **Color Discipline**: Use ONLY the defined palette - no rainbow UI
3. **Data Stability**: All data MUST be static - no random generation
4. **Professional Polish**: Pixel-perfect alignment is required

Failure to follow these principles will result in an unprofessional, "vibe coded" appearance that undermines the product's premium positioning.

## 🎯 Project Context & Vision

### What is BuildWise?
BuildWise is a **premium construction estimating SaaS** designed to feel like enterprise software worth $100k+. It's a frontend-only demo that showcases:
- **Enterprise-grade UI/UX** with polished interactions
- **Real-time data visualization** with dynamic updates
- **Professional workflows** for construction professionals
- **Mobile-first design** with desktop enhancements

### Target Audience
- Construction company owners and estimators
- Project managers handling $1M+ projects
- Teams needing professional estimation tools
- Mobile workers on job sites

### Key Differentiators
1. **Speed**: Sub-3s load times, 60fps animations
2. **Polish**: Every interaction feels premium - pixel-perfect alignment, consistent spacing
3. **Intelligence**: Smart defaults and suggestions
4. **Reliability**: Works offline, never loses data, consistent data on every load
5. **Professional Design**: Cohesive color system, no "rainbow" UI, enterprise-grade aesthetics

## 🚀 Quick Start Guide

### Essential Commands
```bash
# Development
npm run dev          # Start dev server (port 5173/5174)
npm run build        # Production build
npm run preview      # Preview production build

# Code Quality (TODO: implement these)
npm run typecheck    # Run TypeScript checks
npm run lint         # Run ESLint
npm run test         # Run tests (when implemented)
```

### Common Workflows

#### Adding a New Feature
1. Create feature branch: `feature/feature-name`
2. Add route in `src/router.tsx` if needed
3. Create page component in `src/pages/`
4. Add feature components in `src/components/feature-name/`
5. Create/update Zustand store in `src/stores/`
6. Update navigation in `AppLayout.tsx`
7. Add animations using existing variants
8. Test on mobile and desktop

#### Fixing UI Issues
1. Check browser console for errors
2. Verify Tailwind classes are applied
3. Ensure fonts are loaded (@fontsource)
4. Check responsive breakpoints
5. Test animations at different speeds

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Styles not applying | Run `npm run dev` restart, check Tailwind config |
| Fonts missing | Verify @fontsource imports in main.tsx |
| State not persisting | Check Zustand persist middleware |
| Build fails | Delete node_modules, run `npm install` |
| Windows rollup error | Install `@rollup/rollup-win32-x64-msvc` |

## 🏗️ Architecture Deep Dive

### Component Hierarchy
```
App
├── Router (React Router v6)
│   └── AppLayout
│       ├── Sidebar (Desktop)
│       ├── TopBar (Search, Notifications)
│       ├── Main Content (Outlet)
│       └── BottomNav (Mobile)
└── Pages
    ├── Dashboard (Stats, Charts, Activity)
    ├── Projects (List, Filters, Cards)
    ├── ProjectWizard (Multi-step Form)
    ├── Materials (Database, Search)
    ├── Estimates (List, Builder, PDF)
    ├── Analytics (Charts, Reports)
    └── Settings (Profile, Preferences)
```

### Data Flow Pattern
```
User Action → Component → Store Action → State Update → Re-render
                              ↓
                        LocalStorage (persist)
```

### State Management Rules
1. **Use Zustand** for all application state
2. **Always persist** important data with middleware
3. **Pre-load mock data** in store initializers - USE STATIC VALUES
4. **Keep stores focused** - one store per domain
5. **Use computed values** via getters
6. **NO RANDOM DATA** - All mock data must be hardcoded and consistent

### Performance Checklist
- [ ] Routes are lazy loaded with React.lazy()
- [ ] Large lists use react-window virtualization
- [ ] Images are optimized and lazy loaded
- [ ] Animations use transform/opacity only
- [ ] Expensive computations are memoized
- [ ] Bundle size < 500KB gzipped

## 📝 Feature Implementation Guide

### Adding a New Page
```tsx
// 1. Create page component
// src/pages/NewFeature.tsx
import { PageContainer } from '@/components/common/PageContainer'
import { motion } from 'framer-motion'
import { fadeInUp } from '@/animations/variants'

export default function NewFeature() {
  return (
    <PageContainer>
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        className="p-6 space-y-6"
      >
        {/* Page content */}
      </motion.div>
    </PageContainer>
  )
}

// 2. Add route in router.tsx
{
  path: 'new-feature',
  element: (
    <Suspense fallback={<PageLoader />}>
      <NewFeature />
    </Suspense>
  ),
}

// 3. Add navigation in AppLayout.tsx
{ label: 'New Feature', path: '/new-feature', icon: IconName }
```

### Creating a Modal
```tsx
// Always use the Modal component with proper animations
import { Modal } from '@/components/common/Modal'

<Modal
  isOpen={isOpen}
  onClose={onClose}
  title="Modal Title"
  size="md" // sm, md, lg, xl
>
  {/* Modal content */}
</Modal>
```

### Adding Animations
```tsx
// Use existing variants from animations/variants.ts
import { staggerContainer, staggerItem } from '@/animations/variants'

<motion.div variants={staggerContainer}>
  {items.map(item => (
    <motion.div key={item.id} variants={staggerItem}>
      {/* Item content */}
    </motion.div>
  ))}
</motion.div>
```

## 🎨 UI/UX Standards

### 🚨 CRITICAL: Layout & Spacing Precision
**THIS IS NON-NEGOTIABLE**: Every component MUST have explicit, fixed dimensions when needed for layout consistency.

#### Layout Rules That MUST Be Followed:
1. **KPI Cards**: ALWAYS use fixed height (e.g., `h-[120px]`) - NEVER rely on content height
2. **Grid Rows**: Use explicit row heights with `grid-rows-[120px]` to ensure uniformity
3. **Container Heights**: Major containers (charts, activity feeds) MUST have matching heights (e.g., both `h-[500px]`)
4. **No Dynamic Heights**: NEVER let content determine container height in grid layouts
5. **Remove Variable Content**: If content (like sparklines) causes height variations, REMOVE IT

### Component Usage Guidelines

| Component | When to Use | Props | CRITICAL NOTES |
|-----------|-------------|-------|----------------|
| Button | All interactive actions | variant, size, icon, loading | Primary CTAs use FAB pattern when appropriate |
| Card | Content containers | hover, clickable, className | MUST specify height when in grids |
| StatCard | Dashboard metrics | Fixed height: `h-[120px]` | NO sparklines if they break uniformity |
| Input | Form fields | icon, error, helperText | Consistent border colors |
| Modal | Overlays & dialogs | isOpen, onClose, size | Center properly on all viewports |
| Skeleton | Loading states | variant, width, height | Match exact component dimensions |
| EmptyState | No data scenarios | icon, title, description, action | Maintain vertical rhythm |

### Design System Colors (Post-Refactor)
**CRITICAL**: We've moved from a rainbow palette to a professional, cohesive system:

```tsx
// PRIMARY COLORS - Use these consistently
primary: {
  navy: '#1D3557',     // Headers, navigation, primary text emphasis
  charcoal: '#212529', // Primary text color
}
accent: {
  green: '#10B981',    // Primary CTAs, success states, icon highlights
}
neutral: {
  50: '#F8F9FA',      // Page backgrounds
  100: '#E9ECEF',     // Borders, dividers
  400: '#6C757D',     // Secondary text
}
```

**DO NOT USE**:
- Random Tailwind colors (bg-blue-500, bg-purple-500)
- Multiple accent colors for different features
- Colored backgrounds for icons (use color on icon itself)

### Animation Principles
1. **Timing**: 200-300ms for all transitions
2. **Easing**: Use `ease-smooth` (cubic-bezier)
3. **Stagger**: 50ms delay between list items
4. **Hover**: Scale 1.02 on interactive elements
5. **Page transitions**: Fade with 20px vertical motion

### Accessibility Requirements
- [ ] All interactive elements have hover/focus states
- [ ] Proper heading hierarchy (h1 → h2 → h3)
- [ ] Images have alt text
- [ ] Forms have proper labels
- [ ] Error messages are announced
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG AA

### Mobile-Specific Rules
1. Touch targets minimum 44x44px
2. Bottom navigation for primary actions
3. Swipe gestures for common actions
4. Avoid hover-only interactions
5. Test on 320px minimum width

## 🐛 Known Issues & Fixes

### Current Bugs
1. **Missing Store Exports**
   - Issue: `estimateStore` and `clientStore` not exported
   - Fix: Add exports to `src/stores/index.ts`

2. **Search Not Implemented**
   - Issue: Search UI exists but doesn't function
   - Fix: Implement search in relevant stores

3. **Notifications Incomplete**
   - Issue: Bell icon has no dropdown
   - Fix: Create NotificationDropdown component

### Common Pitfalls
- Don't use `index` as React key in dynamic lists
- Always handle loading and error states
- Test form validation edge cases
- Ensure modals trap focus
- Check memory leaks in useEffect

### 🚨 CRITICAL UI/UX PITFALLS TO AVOID
1. **Unequal Component Heights in Grids**
   - NEVER add content (sparklines, extra text) that makes cards unequal
   - ALWAYS use fixed heights for grid items
   - Example: ALL KPI cards must be exactly `h-[120px]`

2. **Mismatched Container Heights**
   - Side-by-side components MUST have equal heights
   - Example: Revenue Chart and Recent Activity both need `h-[500px]`
   
3. **Random/Changing Data**
   - NEVER use `Math.random()` or `generateTimeSeries` with random values
   - All demo data MUST be static and consistent
   - Users lose trust when numbers change on refresh

4. **Color Inconsistency**
   - NEVER use multiple accent colors (blue, purple, orange, green)
   - Use `accent-green` for ALL primary actions and highlights
   - Icons should be colored directly, not placed on colored backgrounds

5. **CSS Grid Height Issues**
   - Grid rows expand to tallest content by default
   - MUST use `grid-rows-[120px]` or similar to control heights
   - `h-full` only works with explicitly sized containers

### Performance Bottlenecks
1. Large estimate lists need virtualization
2. Chart re-renders need optimization
3. Image loading needs lazy loading
4. Bundle size needs code splitting

## 🤖 AI Assistant Instructions

### Before Making Changes
1. **Read existing code** in the feature area
2. **Check design patterns** in similar components
3. **Review type definitions** in types/index.ts
4. **Understand state flow** in relevant stores
5. **Test changes** on mobile and desktop

### 🔴 STOP Before Any UI Work
Ask yourself:
- Will this component have consistent height with its siblings?
- Am I using ONLY the approved color palette?
- Will the data remain static on page refresh?
- Have I specified explicit dimensions where needed?
- Am I following the established patterns EXACTLY?

If ANY answer is "no" or "maybe", STOP and reconsider your approach.

### Code Style Rules
```tsx
// ✅ DO: Use existing utilities
import { cn } from '@/lib/utils'
className={cn('base-classes', conditional && 'conditional-class')}

// ✅ DO: Use NEW design system colors
className="text-primary-navy bg-neutral-50" // Updated color system
className="text-accent-green" // For primary actions/highlights

// ❌ DON'T: Use old color system
className="text-primary-blue" // OLD - use text-primary-navy
className="bg-slate-50" // OLD - use bg-neutral-50

// ❌ DON'T: Use arbitrary values
className="text-[#123456]" // Use theme colors instead

// ✅ DO: Specify exact heights for layout components
<Card className="h-[120px]"> // Fixed height for uniformity
<div className="h-[500px]"> // Match heights across grid items

// ❌ DON'T: Let content determine height in grids
<Card className="h-full"> // WRONG without sized container
<div> // WRONG - no height constraint

// ✅ DO: Handle all states
{isLoading ? <Skeleton /> : data ? <Content /> : <EmptyState />}

// ❌ DON'T: Show raw empty states
{data.length === 0 && <div>No data</div>} // Use EmptyState component
```

### Testing Checklist
- [ ] Component renders without errors
- [ ] Responsive design works (320px - 1920px)
- [ ] Animations are smooth (60fps)
- [ ] Form validation shows proper errors
- [ ] Data persists after refresh
- [ ] No console errors or warnings
- [ ] Accessibility requirements met

### Review Before Commit
1. ✅ All TypeScript errors resolved
2. ✅ No commented-out code
3. ✅ Consistent naming conventions
4. ✅ Props have TypeScript interfaces
5. ✅ Complex logic has comments
6. ✅ Performance impact considered
7. ✅ Mobile experience tested

## 🗺️ Feature Roadmap

### UI/UX Polish Priority (MUST DO FIRST)
1. **Layout Consistency Audit** (1 day)
   - Verify ALL components use fixed heights where needed
   - Ensure all grids have explicit row heights
   - Check all side-by-side components match heights

2. **Color System Enforcement** (1 day)
   - Replace ANY remaining old colors (primary-blue, slate-*)
   - Ensure ONLY new palette is used (navy, charcoal, accent-green)
   - Remove ALL rainbow colors from UI

3. **Data Consistency** (1 day)
   - Replace ALL Math.random() calls with static values
   - Hardcode impressive but realistic demo data
   - Ensure zero changes on page refresh

### High Priority (AFTER UI/UX Polish)
1. **Search Implementation** (2-3 days)
   - Global search with filters
   - Recent searches
   - Search suggestions

2. **Notifications System** (3-4 days)
   - Dropdown component
   - Notification types
   - Mark as read/unread
   - Persistence

3. **Dark Mode** (2-3 days)
   - Theme context
   - Component variants
   - System preference detection
   - Smooth transitions

### Medium Priority
4. **Keyboard Shortcuts** (2 days)
   - ⌘K for search
   - Navigation shortcuts
   - Help modal

5. **Advanced Analytics** (4-5 days)
   - More chart types
   - Data export
   - Custom date ranges
   - Comparison views

6. **Collaboration Features** (5-7 days)
   - User mentions
   - Activity feeds
   - Comments system
   - Real-time updates

### Future Enhancements
- Offline mode with service workers
- Progressive Web App (PWA)
- Multi-language support
- Advanced PDF customization
- API integration preparation
- Automated testing suite

## 📚 Resources

### Internal Documentation
- `/Foundation_Docs/` - Original specifications
- Component Storybook (TODO: implement)
- API Documentation (TODO: when backend added)

### External Resources
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Radix UI](https://www.radix-ui.com/)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com/)

---

**Remember**: This is a premium product. Every pixel matters. Every interaction should delight. Every feature should feel thoughtfully crafted.

## 🎯 UI Implementation Checklist
Before ANY UI work is considered complete:

### Layout Precision
- [ ] All grid items have equal, fixed heights
- [ ] Side-by-side containers match heights exactly
- [ ] No content can change component dimensions
- [ ] Explicit dimensions set where needed (not just h-full)

### Visual Consistency  
- [ ] Using ONLY the defined color palette (navy, charcoal, accent-green, neutrals)
- [ ] No rainbow colors or multiple accents
- [ ] Icons colored directly (no background colors)
- [ ] Consistent shadows (shadow-subtle, shadow-medium, shadow-large)

### Data Stability
- [ ] NO random data generation
- [ ] All numbers/content static on refresh
- [ ] Demo data hardcoded and impressive

### Professional Polish
- [ ] Clean alignment - components line up perfectly
- [ ] Consistent spacing - no awkward gaps
- [ ] Smooth animations - no jank
- [ ] Responsive behavior - works on all screens

**If any checkbox is unchecked, the work is NOT complete.**