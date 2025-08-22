const IntegratedAnalytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">統合サイト分析</h1>
        <p className="text-muted-foreground">
          複数サイトの統合レポート
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="dashboard-card text-center">
          <div className="text-4xl font-bold text-blue-500 mb-2">78</div>
          <p className="text-sm">統合SEOスコア</p>
          <p className="text-xs text-muted-foreground">良好</p>
        </div>
        <div className="dashboard-card text-center">
          <div className="text-4xl font-bold text-green-500 mb-2">85</div>
          <p className="text-sm">統合パフォーマンス</p>
          <p className="text-xs text-muted-foreground">優秀</p>
        </div>
        <div className="dashboard-card text-center">
          <div className="text-4xl font-bold text-green-500 mb-2">88</div>
          <p className="text-sm">統合アクセシビリティ</p>
          <p className="text-xs text-muted-foreground">優秀</p>
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="font-semibold mb-4">統合キーワード</h3>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">販売</span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">サービス</span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">製品</span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">企業情報</span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">採用</span>
        </div>
      </div>

      <div className="dashboard-card">
        <h3 className="font-semibold mb-4">統合対策提案</h3>
        <div className="space-y-3">
          <div className="p-3 border rounded">
            <h4 className="font-medium">コンテンツの質を向上しSEOで高順位を上げる</h4>
            <p className="text-sm text-muted-foreground">検索エンジンでの可視性を向上させるため、高品質なコンテンツの作成に注力</p>
          </div>
          <div className="p-3 border rounded">
            <h4 className="font-medium">ページ読み込み速度で構造化データ形での表示速度化</h4>
            <p className="text-sm text-muted-foreground">構造化データの実装により検索結果での表示を最適化</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IntegratedAnalytics