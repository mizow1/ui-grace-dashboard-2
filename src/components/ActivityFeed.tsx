import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { formatDateTime } from '@/lib/utils'

interface ActivityItem {
  id: string
  type: 'user' | 'backup' | 'security' | 'system'
  message: string
  timestamp: Date | string
}

interface ActivityFeedProps {
  activities: ActivityItem[]
  className?: string
}

const ActivityFeed = ({ activities, className }: ActivityFeedProps) => {
  const getActivityColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'user':
        return 'bg-green-500'
      case 'backup':
        return 'bg-blue-500'
      case 'security':
        return 'bg-red-500'
      case 'system':
        return 'bg-yellow-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getRelativeTime = (timestamp: Date | string) => {
    const now = new Date()
    const time = new Date(timestamp)
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return '今'
    if (diffInMinutes < 60) return `${diffInMinutes}分前`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}時間前`
    return `${Math.floor(diffInMinutes / 1440)}日前`
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg">アクティビティフィード</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div 
                className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${getActivityColor(activity.type)}`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  {activity.message}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {getRelativeTime(activity.timestamp)}
                </p>
              </div>
            </div>
          ))}
          {activities.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              アクティビティがありません
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default ActivityFeed