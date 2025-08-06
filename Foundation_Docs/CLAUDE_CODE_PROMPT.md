## 📄 File 6: `CLAUDE_CODE_PROMPT.md`

```markdown
# Claude Code Prompt - BuildWise Pro

## 🎯 Your Mission

Create "BuildWise Pro" - a stunning, professional construction estimating web application that looks and feels like a $100k+ enterprise solution. This is a DEMO app with no backend - all data is mocked but must feel completely real and dynamic.

## 🏗️ Technical Requirements

### Stack
- React 18 + TypeScript (strict mode)
- Vite for build tool
- Tailwind CSS for styling
- Framer Motion for animations
- Zustand for state management
- React Router for navigation
- Recharts for data visualization
- All other dependencies listed in IMPLEMENTATION_GUIDE.md

### Performance Targets
- First load < 3 seconds
- All interactions < 100ms response
- 60fps animations throughout
- Lighthouse score 95+

## 🎨 Design Implementation

Follow DESIGN_SYSTEM.md exactly for:
- Color palette (primary blue #1E40AF, orange #EA580C)
- Typography (Inter font, specific size scale)
- Spacing (8px grid system)
- Component styling (cards, buttons, inputs)
- Animation patterns (200-300ms smooth transitions)

## ✨ Required Features

Implement all features from FEATURES_SPECIFICATION.md:

1. **Dashboard**
   - Animated stat cards with trends
   - Recent activity timeline
   - Quick actions grid
   - Project pipeline kanban
   - Weather widget

2. **Project Creation Wizard**
   - 5-step process with progress bar
   - Smart validations
   - 3D construction type preview
   - Confetti on completion

3. **Material Database**
   - Search with filters
   - Drag-drop to estimates
   - Price history charts
   - Smart recommendations

4. **Estimate Builder**
   - Visual drag-drop interface
   - Real-time calculations
   - Profit margin slider
   - PDF export

5. **Analytics Dashboard**
   - Revenue trends
   - Project profitability
   - Interactive charts
   - Heatmaps

## 🎭 Special Effects & Polish

### Required Animations
- Number count-up on dashboard
- Card hover lifts
- Smooth page transitions
- Loading skeletons (never empty)
- Success confetti
- Drag-drop visual feedback

### Micro-interactions
- Button press effects
- Input focus states
- Tooltip reveals
- Progress animations
- Chart draw-in effects

### Mobile Responsive
- Sidebar → bottom nav
- Tables → cards
- Touch-optimized

## 📊 Mock Data Requirements

Follow MOCK_DATA_SYSTEM.md for:
- Realistic project names and clients
- Price variations with patterns
- Time-based data changes
- Coherent relationships
- Demo scenarios (busy contractor, new business, etc.)

## 🚀 Implementation Order

1. **Setup & Foundation**
   - Project setup with all dependencies
   - Design system implementation
   - Common components
   - Layout structure

2. **Core Features**
   - Dashboard with all widgets
   - Project list and creation
   - Material database
   - Basic estimate builder

3. **Polish & Effects**
   - All animations
   - Loading states
   - Error boundaries
   - Mobile optimization

4. **Advanced Features**
   - Analytics dashboard
   - PDF export
   - AI suggestions (simulated)
   - Settings/customization

## 🎯 Quality Checklist

Before considering complete:
- [ ] Feels like real enterprise software
- [ ] Zero console errors
- [ ] All animations smooth (60fps)
- [ ] Mobile responsive perfect
- [ ] Loading states everywhere
- [ ] Empty states designed
- [ ] Mock data feels real
- [ ] PDF export works
- [ ] No rough edges
- [ ] "Wow factor" achieved

## 💡 Remember

- This is a DEMO - no real backend needed
- Make it feel alive with subtle animations
- Professional polish on every detail
- The goal is to impress within 30 seconds
- Follow the design system exactly
- Use mock data that tells a story

## 🔥 Make it exceptional!

The user should think this is production software worth $50k+. Every interaction should feel premium. Make them say "Wow!"