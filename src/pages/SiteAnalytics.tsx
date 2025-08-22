import CircularProgress from '@/components/CircularProgress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const SiteAnalytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">サイト分析</h1>
        <p className="text-muted-foreground">
          個別サイトのSEO・パフォーマンス分析
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6 flex justify-center">
            <CircularProgress value={85} label="SEOスコア" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex justify-center">
            <CircularProgress value={78} label="パフォーマンス" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex justify-center">
            <CircularProgress value={92} label="アクセシビリティ" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">トラフィック統計</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>日間訪問者</span>
              <span className="font-semibold">1,250人</span>
            </div>
            <div className="flex justify-between">
              <span>ページビュー</span>
              <span className="font-semibold">3,400PV</span>
            </div>
            <div className="flex justify-between">
              <span>直帰率</span>
              <span className="font-semibold">45%</span>
            </div>
            <div className="flex justify-between">
              <span>平均滞在時間</span>
              <span className="font-semibold">2:34分</span>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">主要キーワード</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">企業</span>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">サービス</span>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">お問い合わせ</span>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">会社情報</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="font-semibold mb-4">改善提案</h3>
        <div className="space-y-2">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
            <p className="text-sm">画像サイズを軽量化してページ読み込み速度を向上</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
            <p className="text-sm">メタディスクリプションを追加してSEO効果を改善</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-sm">モバイル表示の最適化</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <p className="text-sm">内部リンク構造の見直し</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SiteAnalytics