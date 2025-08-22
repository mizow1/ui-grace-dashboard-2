import StatsCard from '@/components/StatsCard'
import SystemHealthCard from '@/components/SystemHealthCard'
import ActivityFeed from '@/components/ActivityFeed'

const Dashboard = () => {
  // Sample data
  const systemHealth = {
    cpu: 23,
    memory: 57,
    disk: 45
  }

  const activities = [
    {
      id: '1',
      type: 'user' as const,
      message: '新しいユーザーが登録されました',
      timestamp: new Date(Date.now() - 5 * 60 * 1000) // 5 minutes ago
    },
    {
      id: '2',
      type: 'backup' as const,
      message: 'データベースバックアップが完了しました',
      timestamp: new Date(Date.now() - 60 * 60 * 1000) // 1 hour ago
    },
    {
      id: '3',
      type: 'security' as const,
      message: 'セキュリティアラート',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: '4',
      type: 'system' as const,
      message: 'システム設定が変更されました',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000) // 3 hours ago
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ダッシュボード</h1>
        <p className="text-muted-foreground">
          システム概要とKPI監視
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="総ユーザー数" 
          value={2847} 
          change={12.5}
          format="number"
        />
        <StatsCard 
          title="月間売上" 
          value={1234567} 
          change={8.2}
          format="currency"
        />
        <StatsCard 
          title="アクティブセッション" 
          value={432} 
          change={-2.1}
          format="number"
        />
        <StatsCard 
          title="成長率" 
          value={24.8} 
          change={4.3}
          format="percentage"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <ActivityFeed activities={activities} />
        </div>
        
        <div className="col-span-3">
          <SystemHealthCard data={systemHealth} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">クイックアクション</h3>
          <div className="space-y-3">
            <button className="w-full px-4 py-2 text-left border rounded hover:bg-accent transition-colors">
              新しいユーザーを追加
            </button>
            <button className="w-full px-4 py-2 text-left border rounded hover:bg-accent transition-colors">
              レポート生成（月次レポート作成）
            </button>
            <button className="w-full px-4 py-2 text-left border rounded hover:bg-accent transition-colors">
              システム設定（基本設定変更）
            </button>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">最近のレポート</h3>
          <div className="space-y-2">
            <div className="text-sm">
              <p className="font-medium">月次パフォーマンスレポート</p>
              <p className="text-muted-foreground text-xs">2024-01-15 生成</p>
            </div>
            <div className="text-sm">
              <p className="font-medium">SEO分析レポート</p>
              <p className="text-muted-foreground text-xs">2024-01-14 生成</p>
            </div>
            <div className="text-sm">
              <p className="font-medium">ユーザー統計レポート</p>
              <p className="text-muted-foreground text-xs">2024-01-13 生成</p>
            </div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">今日の要点</h3>
          <div className="space-y-2">
            <div className="text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2"></span>
              システム稼働率: 99.9%
            </div>
            <div className="text-sm">
              <span className="w-2 h-2 bg-blue-500 rounded-full inline-block mr-2"></span>
              新規登録: 12人
            </div>
            <div className="text-sm">
              <span className="w-2 h-2 bg-yellow-500 rounded-full inline-block mr-2"></span>
              要対応項目: 3件
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard