import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  loading?: boolean
  fullWidth?: boolean
}

type MotionButtonProps = ButtonProps & HTMLMotionProps<'button'>

export const Button = forwardRef<HTMLButtonElement, MotionButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      icon: Icon,
      iconPosition = 'left',
      loading = false,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-normal rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variants = {
      primary: 'bg-accent-green text-white hover:bg-opacity-90 focus:ring-accent-green shadow-subtle hover:shadow-medium',
      secondary: 'bg-transparent border border-neutral-100 text-primary-charcoal hover:bg-neutral-50 focus:ring-neutral-400',
      success: 'bg-semantic-success text-white hover:bg-opacity-90 focus:ring-semantic-success shadow-subtle hover:shadow-medium',
      danger: 'bg-semantic-error text-white hover:bg-opacity-90 focus:ring-semantic-error shadow-subtle hover:shadow-medium',
      ghost: 'text-neutral-400 hover:text-primary-charcoal hover:bg-neutral-50 focus:ring-neutral-400',
    }
    
    const sizes = {
      sm: 'px-3 py-1.5 text-sm gap-1.5',
      md: 'px-4 py-2 text-base gap-2',
      lg: 'px-5 sm:px-6 py-2.5 sm:py-3 text-base sm:text-lg gap-2 sm:gap-2.5',
    }
    
    const iconSizes = {
      sm: 16,
      md: 20,
      lg: 24,
    }

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled || loading}
        whileHover={!disabled && !loading ? { scale: 1.02 } : undefined}
        whileTap={!disabled && !loading ? { scale: 0.98 } : undefined}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin"
              width={iconSizes[size]}
              height={iconSizes[size]}
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          <>
            {Icon && iconPosition === 'left' && (
              <Icon size={iconSizes[size]} />
            )}
            {children}
            {Icon && iconPosition === 'right' && (
              <Icon size={iconSizes[size]} />
            )}
          </>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'