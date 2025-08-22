const ArticleCreation = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">記事提案・作成</h1>
        <p className="text-muted-foreground">
          SEO対応記事生成と管理
        </p>
      </div>

      <div className="dashboard-card">
        <h3 className="font-semibold mb-4">対象ページ一覧</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border rounded">
            <div>
              <h4 className="font-medium">実装予定 (2)</h4>
              <p className="text-sm text-muted-foreground">ブログページの作成、FAQページの追加</p>
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">準備中</span>
          </div>
          <div className="flex items-center justify-between p-3 border rounded">
            <div>
              <h4 className="font-medium">ユーザー追加 (1)</h4>
              <p className="text-sm text-muted-foreground">カスタムページ</p>
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">追加予定</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="font-semibold mb-4">進行中プロジェクト</h3>
        <div className="space-y-4">
          <div className="border rounded p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium">ブログページの作成</h4>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">進行中</span>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              SEO最適化とユーザーengagement向上のため、定期的なブログ投稿を行うページ作成
            </p>
            <div className="w-full bg-secondary rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '70%' }}></div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">進捗: 70%</p>
          </div>

          <div className="border rounded p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium">FAQページの追加</h4>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">計画中</span>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              お客様からよくいただく質問をまとめたページで、サポート負荷軽減とUX向上を図る
            </p>
            <div className="w-full bg-secondary rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '30%' }}></div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">進捗: 30%</p>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="font-semibold mb-4">コンテンツ編集</h3>
        <p className="text-muted-foreground">ページを選択してコンテンツ編集を開始してください</p>
        <div className="mt-4">
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90">
            新規記事作成
          </button>
        </div>
      </div>
    </div>
  )
}

export default ArticleCreation