import { Card, CardContent } from './ui/card'
import { formatNumber, formatCurrency, formatPercentage } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: number | string
  change?: number
  format?: 'number' | 'currency' | 'percentage' | 'custom'
  suffix?: string
  className?: string
}

const StatsCard = ({ title, value, change, format = 'number', suffix, className }: StatsCardProps) => {
  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val
    
    switch (format) {
      case 'currency':
        return formatCurrency(val)
      case 'percentage':
        return `${val}%`
      case 'number':
        return formatNumber(val)
      default:
        return val.toString()
    }
  }

  const isPositiveChange = change !== undefined && change > 0
  const isNegativeChange = change !== undefined && change < 0

  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-2xl font-bold">
              {formatValue(value)}
              {suffix && <span className="text-lg font-normal">{suffix}</span>}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {title}
            </p>
          </div>
          {change !== undefined && (
            <div className={`flex items-center gap-1 text-xs font-medium ${
              isPositiveChange ? 'text-green-600' : 
              isNegativeChange ? 'text-red-600' : 
              'text-muted-foreground'
            }`}>
              {isPositiveChange && <TrendingUp size={12} />}
              {isNegativeChange && <TrendingDown size={12} />}
              {formatPercentage(change)}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default StatsCard