import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Progress } from './ui/progress'

interface SystemHealthData {
  cpu: number
  memory: number
  disk: number
}

interface SystemHealthCardProps {
  data: SystemHealthData
  className?: string
}

const SystemHealthCard = ({ data, className }: SystemHealthCardProps) => {
  const getHealthColor = (value: number) => {
    if (value < 50) return 'bg-green-500'
    if (value < 80) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const healthItems = [
    { label: 'CPU使用率', value: data.cpu, suffix: '%' },
    { label: 'メモリ使用率', value: data.memory, suffix: '%' },
    { label: 'ディスク使用率', value: data.disk, suffix: '%' }
  ]

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg">システムヘルス</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {healthItems.map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{item.label}</span>
                <span className="font-medium">{item.value}{item.suffix}</span>
              </div>
              <div className="relative">
                <Progress value={item.value} className="h-2" />
                <div 
                  className={`absolute top-0 left-0 h-2 rounded-full transition-all ${getHealthColor(item.value)}`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default SystemHealthCard