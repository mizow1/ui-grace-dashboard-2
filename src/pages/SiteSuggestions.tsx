const SiteSuggestions = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">サイト提案</h1>
        <p className="text-muted-foreground">
          AIドリブンサイト改善提案
        </p>
      </div>

      <div className="dashboard-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">優先対応項目</h3>
          <span className="text-2xl font-bold">72/100</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-2 border rounded">
            <span>モバイル対応の完全実装</span>
            <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">重要度: 高</span>
          </div>
          <div className="flex justify-between items-center p-2 border rounded">
            <span>ページ読み込み速度の最適化</span>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">重要度: 中</span>
          </div>
          <div className="flex justify-between items-center p-2 border rounded">
            <span>メインCTAの改善と最適化</span>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">重要度: 中</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">デザイン改善提案</h3>
          <div className="space-y-2">
            <p className="text-sm">• ヘッダーデザインをより現代的でクリーンなスタイルに変更</p>
            <p className="text-sm">• カラーパレットを統一し、ブランディングガイドを遵守</p>
            <p className="text-sm">• フォントサイズをスクリーンに依存せず、適切なサイズで表示</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">SEO改善提案</h3>
          <div className="space-y-2">
            <p className="text-sm">• タイトルタグとメタディスクリプションを各ページで最適化</p>
            <p className="text-sm">• 内部リンクを適切に配置し、サイト構造のSEOレベル向上</p>
            <p className="text-sm">• キーワード調査を実施し、自然でSEO効果の高いキーワードに配置</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">技術的改善提案</h3>
          <div className="space-y-2">
            <p className="text-sm">• ページ読み込み速度を高速化、画像の圧縮とキャッシュ設定の改善</p>
            <p className="text-sm">• HTTPSの完全実装、セキュリティバックアップの定期実行</p>
            <p className="text-sm">• JavaScript・CSSの最小化、バンドルサイズの削減</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">ユーザー体験改善提案</h3>
          <div className="space-y-2">
            <p className="text-sm">• ブラウザー・プラットフォームによる表示で特別バグがないか確認</p>
            <p className="text-sm">• 検索機能を追加し、ユーザーが求める情報を素早く検索</p>
            <p className="text-sm">• ページ遷移はナビゲーション性能による、よりスムーズな体験</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SiteSuggestions