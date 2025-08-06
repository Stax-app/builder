/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          navy: '#1D3557',     // For primary navigation, headers
          charcoal: '#212529', // For primary text
        },
        accent: {
          green: '#10B981',    // For primary CTAs and highlights
        },
        neutral: {
          50: '#F8F9FA',      // Page background
          100: '#E9ECEF',     // Borders and dividers
          200: '#DEE2E6',
          300: '#CED4DA',
          400: '#6C757D',     // Secondary text
          500: '#495057',
          600: '#343A40',
          700: '#212529',
          800: '#1A1D21',
          900: '#0F1113',     // Primary text
        },
        semantic: {
          success: '#10B981', // Use accent green
          warning: '#FFC107',
          error: '#DC3545',
          info: '#0D6EFD',
        },
        // Keep legacy colors for gradual migration
        slate: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          300: '#CBD5E1',
          500: '#64748B',
          700: '#334155',
          900: '#0F172A',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        mono: ['Roboto Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        'hero': '4rem',
        'h1': '2.5rem',
        'h2': '2rem',
        'h3': '1.5rem',
        'h4': '1.25rem',
        'body': '1rem',
        'small': '0.875rem',
        'xs': '0.75rem',
      },
      animation: {
        'count-up': 'countUp 1s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        countUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'sm': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 20px rgba(30, 64, 175, 0.3)',
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #1E40AF 0%, #3730A3 100%)',
        'gradient-card': 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
        'gradient-success': 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
        'slow': '300ms',
      },
    },
  },
  safelist: [
    'bg-green-500',
    'bg-green-400',
    'bg-blue-600',
    'bg-blue-400',
    'bg-red-500',
    'bg-red-400',
    'bg-neutral-200',
    'bg-neutral-300',
  ],
  plugins: [],
}