markdown# Design System Guide

## 🎨 Color Palette

### Primary Colors
```css
/* CRITICAL: Use these exact values for consistency */
--color-primary-blue: #1E40AF;     /* Main brand color - trust/stability */
--color-primary-orange: #EA580C;   /* Accent - energy/construction */

/* Usage */
- Primary buttons, active states, links
- Important CTAs use primary-orange for contrast
Neutral Colors
css--color-slate-900: #0F172A;  /* Primary text, headers */
--color-slate-700: #334155;  /* Secondary text */
--color-slate-500: #64748B;  /* Muted text, placeholders */
--color-slate-300: #CBD5E1;  /* Borders */
--color-slate-100: #F1F5F9;  /* Backgrounds */
--color-slate-50: #F8FAFC;   /* Subtle backgrounds */
Semantic Colors
css--color-success: #10B981;    /* Emerald-500: Profits, success states */
--color-warning: #F59E0B;    /* Amber-500: Warnings, attention */
--color-error: #EF4444;      /* Red-500: Errors, over budget */
--color-info: #3B82F6;       /* Blue-500: Information */
Gradients
css/* Hero sections and premium elements */
--gradient-hero: linear-gradient(135deg, #1E40AF 0%, #3730A3 100%);

/* Subtle card backgrounds */
--gradient-card: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);

/* Success states */
--gradient-success: linear-gradient(135deg, #10B981 0%, #059669 100%);
📐 Typography
Font Stack
css/* IMPORTANT: Load Inter from Google Fonts */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'Roboto Mono', 'Courier New', monospace;
Type Scale
css/* Desktop Sizes */
--text-hero: 4rem;      /* 64px - Landing hero only */
--text-h1: 2.5rem;      /* 40px - Page titles */
--text-h2: 2rem;        /* 32px - Section headers */
--text-h3: 1.5rem;      /* 24px - Card headers */
--text-h4: 1.25rem;     /* 20px - Subsections */
--text-body: 1rem;      /* 16px - Default */
--text-small: 0.875rem; /* 14px - Secondary info */
--text-xs: 0.75rem;     /* 12px - Labels, captions */

/* Mobile: Reduce by ~20% */
@media (max-width: 640px) {
  --text-hero: 3rem;
  --text-h1: 2rem;
  /* ... etc */
}
Font Weights
css--font-normal: 400;   /* Body text */
--font-medium: 500;   /* Emphasized body */
--font-semibold: 600; /* Subheadings */
--font-bold: 700;     /* Headers */
--font-extrabold: 800; /* Hero text */
🎯 Spacing System
Base Unit: 8px
css/* RULE: All spacing must be multiples of 8 */
--space-1: 0.5rem;   /* 8px */
--space-2: 1rem;     /* 16px */
--space-3: 1.5rem;   /* 24px */
--space-4: 2rem;     /* 32px */
--space-5: 2.5rem;   /* 40px */
--space-6: 3rem;     /* 48px */
--space-8: 4rem;     /* 64px */
--space-10: 5rem;    /* 80px */
🔲 Component Styling
Cards
css.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 
              0 1px 2px rgba(0, 0, 0, 0.06);
  transition: all 200ms ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 
              0 2px 4px rgba(0, 0, 0, 0.06);
}
Buttons
css/* Primary Button */
.btn-primary {
  background: var(--color-primary-blue);
  color: white;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 500;
  transition: all 200ms ease;
}

.btn-primary:hover {
  background: #1E3A8A; /* Darker shade */
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(30, 64, 175, 0.25);
}

.btn-primary:active {
  transform: translateY(0);
}

/* Secondary Button */
.btn-secondary {
  background: white;
  color: var(--color-slate-700);
  border: 1px solid var(--color-slate-300);
}

/* Success Button */
.btn-success {
  background: var(--gradient-success);
}
Form Inputs
css.input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-slate-300);
  border-radius: 6px;
  font-size: 16px; /* Prevents zoom on mobile */
  transition: all 200ms ease;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary-blue);
  box-shadow: 0 0 0 3px rgba(30, 64, 175, 0.1);
}
✨ Animation Guidelines
Timing Functions
css--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
Standard Durations
css--duration-fast: 150ms;    /* Hovers, small transitions */
--duration-normal: 200ms;  /* Most transitions */
--duration-slow: 300ms;    /* Page transitions, modals */
Animation Patterns

Hover States: Scale up slightly (1.02) with shadow
Page Transitions: Fade + slide from right
Modal Open: Scale from 0.95 with fade
Loading: Pulse or skeleton screens
Success: Check mark draw + bounce

🎪 Special Effects
Glass Morphism (Premium Feel)
css.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
Glow Effects (CTAs)
css.glow {
  box-shadow: 0 0 20px rgba(30, 64, 175, 0.3);
}
Gradient Borders
css.gradient-border {
  background: linear-gradient(white, white) padding-box,
              var(--gradient-hero) border-box;
  border: 2px solid transparent;
}
📱 Responsive Breakpoints
css/* Mobile First Approach */
--screen-sm: 640px;   /* Small tablets */
--screen-md: 768px;   /* Tablets */
--screen-lg: 1024px;  /* Laptops */
--screen-xl: 1280px;  /* Desktops */
--screen-2xl: 1536px; /* Large screens */
Component Behavior

Mobile: Stack vertically, full width
Tablet: 2 columns where appropriate
Desktop: Full layout with sidebar

🎯 Critical UI Patterns

Loading States: Always show skeletons, never empty
Empty States: Helpful illustrations with CTAs
Error States: Friendly messages with recovery actions
Success Feedback: Subtle but satisfying animations
Hover Reveals: Show actions on hover for desktop