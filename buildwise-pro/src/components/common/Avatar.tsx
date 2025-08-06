import { cn } from '@/lib/utils'

interface AvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ src, alt, name, size = 'md', className }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  }

  const getInitials = (name: string) => {
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  if (src) {
    return (
      <img
        src={src}
        alt={alt || name || 'Avatar'}
        className={cn(
          'rounded-full object-cover border-2 border-neutral-100',
          sizeClasses[size],
          className
        )}
      />
    )
  }

  // Fallback to initials
  const initials = name ? getInitials(name) : '??'
  
  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-medium bg-primary-navy text-white border-2 border-neutral-100',
        sizeClasses[size],
        className
      )}
    >
      {initials}
    </div>
  )
}