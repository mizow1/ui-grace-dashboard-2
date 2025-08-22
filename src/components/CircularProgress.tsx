import { PieChart, Pie, Cell } from 'recharts'
import { ChartContainer } from './ui/chart'

interface CircularProgressProps {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  label: string
  className?: string
}

const CircularProgress = ({ 
  value, 
  max = 100, 
  size = 120, 
  strokeWidth = 8, 
  label,
  className 
}: CircularProgressProps) => {
  const percentage = Math.min((value / max) * 100, 100)
  
  // Color based on score
  const getColor = (score: number) => {
    if (score >= 80) return '#10b981' // green-500
    if (score >= 60) return '#f59e0b' // amber-500
    return '#ef4444' // red-500
  }

  const color = getColor(percentage)
  
  const data = [
    { value: percentage },
    { value: 100 - percentage }
  ]

  const config = {
    value: {
      label: label,
      color: color,
    },
    remaining: {
      label: "Remaining",
      color: "hsl(var(--muted))",
    },
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative">
        <ChartContainer config={config} className="aspect-square" style={{ width: size, height: size }}>
          <PieChart width={size} height={size}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={size / 2 - strokeWidth - 10}
              outerRadius={size / 2 - 10}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
            >
              <Cell fill={color} />
              <Cell fill="hsl(var(--muted))" />
            </Pie>
          </PieChart>
        </ChartContainer>
        
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-2xl font-bold" style={{ color }}>
            {value}
          </div>
          <div className="text-xs text-muted-foreground">
            {max === 100 ? '/100' : `/${max}`}
          </div>
        </div>
      </div>
      
      <div className="mt-2 text-sm font-medium text-center">
        {label}
      </div>
    </div>
  )
}

export default CircularProgress