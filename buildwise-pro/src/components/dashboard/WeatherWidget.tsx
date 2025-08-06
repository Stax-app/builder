import { motion } from 'framer-motion'
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  CloudSnow, 
  Zap,
  Wind,
  Droplets,
  AlertTriangle
} from 'lucide-react'
import { Card } from '@/components/common/Card'
import { useDashboardStore } from '@/stores/dashboardStore'
import { cn } from '@/lib/utils'
import { fadeInUp } from '@/animations/variants'
import { type WeatherData } from '@/types'

const weatherIcons: Record<WeatherData['condition'], { icon: any; color: string }> = {
  sunny: { icon: Sun, color: 'text-yellow-500' },
  'partly-cloudy': { icon: Cloud, color: 'text-slate-400' },
  cloudy: { icon: Cloud, color: 'text-slate-500' },
  rainy: { icon: CloudRain, color: 'text-blue-500' },
  stormy: { icon: Zap, color: 'text-purple-600' },
  snowy: { icon: CloudSnow, color: 'text-blue-300' },
}

export function WeatherWidget() {
  const weather = useDashboardStore((state) => state.weather)
  const { icon: WeatherIcon, color } = weatherIcons[weather.condition]

  return (
    <motion.div variants={fadeInUp}>
      <Card className="h-full">
        <div className="p-6">
          {/* Current Weather */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Weather</h3>
              <p className="text-sm text-slate-500">Construction conditions</p>
            </div>
            
            <div className={cn('p-3 rounded-lg bg-slate-50', color)}>
              <WeatherIcon size={32} />
            </div>
          </div>
          
          {/* Temperature and Details */}
          <div className="mb-6">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-slate-900">
                {weather.temperature}°
              </span>
              <span className="text-lg text-slate-500">F</span>
            </div>
            
            <div className="flex items-center gap-4 mt-3 text-sm text-slate-600">
              <div className="flex items-center gap-1">
                <Wind size={16} />
                <span>{weather.windSpeed} mph</span>
              </div>
              <div className="flex items-center gap-1">
                <Droplets size={16} />
                <span>{weather.humidity}%</span>
              </div>
            </div>
          </div>
          
          {/* Weather Alerts */}
          {weather.alerts && weather.alerts.length > 0 && (
            <div className="mb-6 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle size={16} className="text-amber-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-900">
                    Weather Alert
                  </p>
                  <p className="text-xs text-amber-700 mt-0.5">
                    {weather.alerts[0]}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* 5-Day Forecast */}
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-3">
              5-Day Forecast
            </h4>
            <div className="space-y-2">
              {weather.forecast.map((day, index) => {
                const dayName = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })
                const { icon: DayIcon } = weatherIcons[day.condition as WeatherData['condition']]
                
                return (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-700 w-12">
                        {dayName}
                      </span>
                      <DayIcon size={16} className="text-slate-400" />
                    </div>
                    
                    <div className="flex items-center gap-3 text-sm">
                      {day.precipitation > 0 && (
                        <span className="text-blue-600">
                          {day.precipitation}%
                        </span>
                      )}
                      <div className="text-slate-600">
                        <span>{day.high}°</span>
                        <span className="text-slate-400 mx-1">/</span>
                        <span className="text-slate-400">{day.low}°</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}