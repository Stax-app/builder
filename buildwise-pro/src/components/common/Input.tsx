import { forwardRef, type InputHTMLAttributes, useState } from 'react'
import { type LucideIcon, Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      hint,
      icon: Icon,
      iconPosition = 'left',
      disabled,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const isPassword = type === 'password'
    const inputType = isPassword && showPassword ? 'text' : type

    const baseStyles = 'w-full px-4 py-3 text-base border rounded-md transition-all duration-normal focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed'
    
    const stateStyles = error
      ? 'border-error text-error placeholder-error/50 focus:border-error focus:ring-error/20'
      : 'border-slate-300 text-slate-900 placeholder-slate-400 focus:border-primary-blue focus:ring-primary-blue/20'

    const iconPadding = {
      left: Icon ? 'pl-11' : '',
      right: Icon || isPassword ? 'pr-11' : '',
    }

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {label}
          </label>
        )}
        
        <div className="relative">
          {Icon && iconPosition === 'left' && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Icon size={20} />
            </div>
          )}
          
          <input
            ref={ref}
            type={inputType}
            className={cn(
              baseStyles,
              stateStyles,
              iconPadding[iconPosition],
              isPassword && 'pr-11',
              className
            )}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={error ? `${props.id}-error` : undefined}
            {...props}
          />
          
          {Icon && iconPosition === 'right' && !isPassword && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Icon size={20} />
            </div>
          )}
          
          {isPassword && (
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          )}
        </div>
        
        {(error || hint) && (
          <p
            id={error ? `${props.id}-error` : undefined}
            className={cn(
              'mt-1.5 text-sm',
              error ? 'text-error' : 'text-slate-500'
            )}
          >
            {error || hint}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'