import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { TrendingUp, TrendingDown, Minus, type LucideIcon } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { cn } from '@/lib/utils'
import { fadeInUp } from '@/animations/variants'

interface StatCardProps {
  title: string
  value: number | string
  change?: number
  trend?: 'up' | 'down' | 'neutral'
  icon: LucideIcon
  color?: 'blue' | 'green' | 'orange' | 'purple'
  prefix?: string
  suffix?: string
  decimals?: number
  sparklineData?: number[]
}

export function StatCard({
  title,
  value,
  change,
  trend = 'neutral',
  icon: Icon,
  color = 'blue',
  prefix = '',
  suffix = '',
  decimals = 0,
  sparklineData,
}: StatCardProps) {
  const colorStyles = {
    blue: 'text-primary-navy',
    green: 'text-accent-green',
    orange: 'text-semantic-warning',
    purple: 'text-primary-navy',
  }
  
  const trendColors = {
    up: 'text-semantic-success',
    down: 'text-semantic-error',
    neutral: 'text-neutral-400',
  }
  
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  
  // Generate sparkline path
  const generateSparkline = (data: number[]) => {
    if (!data || data.length < 2) return ''
    
    const width = 100
    const height = 30
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1
    
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width
      const y = height - ((value - min) / range) * height
      return `${x},${y}`
    }).join(' ')
    
    return `M ${points}`
  }

  return (
    <motion.div variants={fadeInUp}>
      <Card className="relative overflow-hidden h-[120px]" hoverable>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-400">{title}</p>
            
            <div className="mt-2 flex items-baseline gap-2">
              <h3 className="text-2xl font-bold text-primary-charcoal">
                {typeof value === 'number' ? (
                  <>
                    {prefix}
                    <CountUp
                      end={value}
                      decimals={decimals}
                      duration={1.5}
                      separator=","
                      useEasing
                    />
                    {suffix}
                  </>
                ) : (
                  value
                )}
              </h3>
              
              {change !== undefined && (
                <div className={cn('flex items-center gap-1 text-sm', trendColors[trend])}>
                  <TrendIcon size={16} />
                  <span className="font-medium">
                    {change > 0 ? '+' : ''}{change.toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
            
            {sparklineData && sparklineData.length > 1 && (
              <div className="mt-3">
                <svg
                  width="100"
                  height="30"
                  className="text-neutral-300"
                  preserveAspectRatio="none"
                >
                  <path
                    d={generateSparkline(sparklineData)}
                    fill="none"
                    stroke={trend === 'up' ? '#10B981' : trend === 'down' ? '#DC3545' : '#6C757D'}
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
            )}
          </div>
          
          <div className={cn(colorStyles[color])}>
            <Icon size={28} />
          </div>
        </div>
        
      </Card>
    </motion.div>
  )
}