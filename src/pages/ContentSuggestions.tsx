const ContentSuggestions = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">コンテンツ提案</h1>
        <p className="text-muted-foreground">
          コンテンツ戦略と新規作成支援
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="dashboard-card text-center">
          <div className="text-2xl font-bold">5</div>
          <p className="text-xs text-muted-foreground">ページ</p>
        </div>
        <div className="dashboard-card text-center">
          <div className="text-2xl font-bold text-red-500">1</div>
          <p className="text-xs text-muted-foreground">メタ情報不足</p>
        </div>
        <div className="dashboard-card text-center">
          <div className="text-2xl font-bold text-green-500">0</div>
          <p className="text-xs text-muted-foreground">重複タイトル</p>
        </div>
        <div className="dashboard-card text-center">
          <div className="text-2xl font-bold">75</div>
          <p className="text-xs text-muted-foreground">SEOスコア</p>
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="font-semibold mb-4">ページ構成</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            <span>/ ホームページ - Example Corp</span>
          </div>
          <div className="ml-4 space-y-1">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              <span>├── サービス情報</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              <span>├── お問い合わせ</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              <span>└── 会社概要</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">新規ページ作成 (要追加)</h3>
          <div className="space-y-3">
            <div className="p-3 border rounded">
              <h4 className="font-medium">ブログページの作成</h4>
              <p className="text-sm text-muted-foreground">SEO最適化とユーザーengagement向上のため、定期的なブログ投稿を行うページ</p>
            </div>
            <div className="p-3 border rounded">
              <h4 className="font-medium">FAQページの追加</h4>
              <p className="text-sm text-muted-foreground">お客様からよくいただく質問をまとめたページで、サポート負荷軽減とUX向上を図る</p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">既存ページ改善</h3>
          <div className="space-y-3">
            <div className="p-3 border rounded">
              <h4 className="font-medium">サービスページの詳細化</h4>
              <p className="text-sm text-muted-foreground">各サービスの詳細情報、料金、実績例、お客様の声を充実</p>
              <p className="text-xs text-green-600">予測効果: 検索流入+30%、ユーザー流出率向上15%</p>
            </div>
            <div className="p-3 border rounded">
              <h4 className="font-medium">SEO最適化</h4>
              <p className="text-sm text-muted-foreground">メタディスクリプションの最適化: 検索エンジンでの表示改善</p>
              <p className="text-xs text-green-600">予測効果: 検索流入+10%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentSuggestions