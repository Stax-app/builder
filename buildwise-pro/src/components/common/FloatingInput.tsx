import { forwardRef, type InputHTMLAttributes, useState, useRef, useEffect } from 'react'
import { type LucideIcon, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  success?: boolean
  hint?: string
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  variant?: 'default' | 'filled' | 'outlined'
}

export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      success,
      hint,
      icon: Icon,
      iconPosition = 'left',
      variant = 'outlined',
      disabled,
      value,
      onChange,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [hasValue, setHasValue] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)
    
    const isPassword = type === 'password'
    const inputType = isPassword && showPassword ? 'text' : type
    const isFloating = isFocused || hasValue || !!value

    useEffect(() => {
      setHasValue(!!value || !!inputRef.current?.value)
    }, [value])

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true)
      onFocus?.(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      setHasValue(!!e.target.value)
      onBlur?.(e)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(!!e.target.value)
      onChange?.(e)
    }

    const baseContainerStyles = 'relative w-full'
    
    const getInputStyles = () => {
      const base = 'w-full px-4 pt-6 pb-2 text-base transition-all duration-200 peer'
      const focus = 'focus:outline-none'
      const disabled = 'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-50'
      
      let variantStyles = ''
      let stateStyles = ''
      
      switch (variant) {
        case 'filled':
          variantStyles = 'bg-slate-50 border-b-2 rounded-t-lg'
          stateStyles = error
            ? 'border-error text-error focus:border-error focus:bg-red-50'
            : success
            ? 'border-success text-primary-charcoal focus:border-success focus:bg-green-50'
            : 'border-neutral-300 text-primary-charcoal focus:border-accent-green focus:bg-green-50'
          break
        case 'outlined':
        default:
          variantStyles = 'bg-transparent border-2 rounded-lg'
          stateStyles = error
            ? 'border-error text-error focus:border-error'
            : success
            ? 'border-success text-primary-charcoal focus:border-success'
            : 'border-neutral-300 text-primary-charcoal focus:border-accent-green hover:border-neutral-400'
          break
      }
      
      const iconPadding = Icon && iconPosition === 'left' ? 'pl-11' : ''
      const passwordPadding = isPassword ? 'pr-11' : ''
      
      return cn(base, focus, disabled, variantStyles, stateStyles, iconPadding, passwordPadding)
    }

    const getLabelStyles = () => {
      const base = 'absolute left-4 transition-all duration-200 pointer-events-none select-none'
      const floating = isFloating
        ? 'top-2 text-xs font-medium'
        : 'top-1/2 -translate-y-1/2 text-base'
      
      const color = error
        ? 'text-error'
        : success
        ? 'text-success'
        : isFocused
        ? 'text-accent-green'
        : 'text-neutral-500'
      
      const iconOffset = Icon && iconPosition === 'left' ? 'left-11' : 'left-4'
      
      return cn(base, floating, color, iconOffset)
    }

    return (
      <div className={cn(baseContainerStyles, className)}>
        <div className="relative">
          {/* Background highlight for focus state */}
          <AnimatePresence>
            {isFocused && variant === 'outlined' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn(
                  'absolute inset-0 rounded-lg -z-10',
                  error ? 'bg-red-50' : success ? 'bg-green-50' : 'bg-green-50'
                )}
              />
            )}
          </AnimatePresence>

          {/* Icon */}
          {Icon && iconPosition === 'left' && (
            <motion.div
              animate={{ 
                color: error ? '#EF4444' : success ? '#10B981' : isFocused ? '#10B981' : '#6C757D'
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10"
            >
              <Icon size={20} />
            </motion.div>
          )}
          
          {/* Input field */}
          <input
            ref={(node) => {
              if (ref) {
                if (typeof ref === 'function') ref(node)
                else ref.current = node
              }
              inputRef.current = node
            }}
            type={inputType}
            className={getInputStyles()}
            disabled={disabled}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder=""
            aria-invalid={!!error}
            aria-describedby={error ? `${props.id}-error` : hint ? `${props.id}-hint` : undefined}
            {...props}
          />
          
          {/* Floating Label */}
          <label
            htmlFor={props.id}
            className={getLabelStyles()}
          >
            {label}
            {props.required && <span className="text-error ml-1">*</span>}
          </label>

          {/* Password toggle */}
          {isPassword && (
            <motion.button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                color: isFocused ? '#10B981' : '#6C757D'
              }}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </motion.button>
          )}

          {/* Success/Error icon */}
          {(error || success) && !isPassword && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {error ? (
                <AlertCircle size={20} className="text-error" />
              ) : (
                <CheckCircle size={20} className="text-success" />
              )}
            </motion.div>
          )}

          {/* Focus line animation for filled variant */}
          {variant === 'filled' && (
            <motion.div
              className={cn(
                'absolute bottom-0 left-0 h-0.5',
                error ? 'bg-error' : success ? 'bg-success' : 'bg-accent-green'
              )}
              initial={{ width: '0%' }}
              animate={{ width: isFocused ? '100%' : '0%' }}
              transition={{ duration: 0.3 }}
            />
          )}
        </div>
        
        {/* Helper text */}
        <AnimatePresence mode="wait">
          {(error || hint) && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              id={error ? `${props.id}-error` : `${props.id}-hint`}
              className={cn(
                'mt-1.5 text-sm flex items-center gap-1',
                error ? 'text-error' : 'text-slate-500'
              )}
            >
              {error && <AlertCircle size={14} />}
              {error || hint}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Character count */}
        {props.maxLength && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isFocused ? 1 : 0 }}
            className="absolute right-2 -bottom-5 text-xs text-slate-400"
          >
            {value?.toString().length || 0}/{props.maxLength}
          </motion.div>
        )}
      </div>
    )
  }
)

FloatingInput.displayName = 'FloatingInput'