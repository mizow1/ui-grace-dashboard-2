const Settings = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">システム設定</h1>
        <p className="text-muted-foreground">
          基本設定・セキュリティ・データベース
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 基本設定 */}
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">基本設定</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">サイト名</label>
              <input 
                type="text" 
                defaultValue="Grace システム" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              />
            </div>
            <div>
              <label className="text-sm font-medium">管理者メール</label>
              <input 
                type="email" 
                defaultValue="admin@example.com" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              />
            </div>
            <div>
              <label className="text-sm font-medium">タイムゾーン</label>
              <select className="w-full mt-1 px-3 py-2 border rounded-md bg-background">
                <option>Asia/Tokyo</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">言語</label>
              <select className="w-full mt-1 px-3 py-2 border rounded-md bg-background">
                <option>日本語</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="maintenance" />
              <label htmlFor="maintenance" className="text-sm">メンテナンスモード</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="registration" defaultChecked />
              <label htmlFor="registration" className="text-sm">新規登録許可</label>
            </div>
          </div>
        </div>

        {/* セキュリティ設定 */}
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">セキュリティ設定</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">セッションタイムアウト（分）</label>
              <input 
                type="number" 
                defaultValue="60" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              />
            </div>
            <div>
              <label className="text-sm font-medium">最大ログイン試行回数</label>
              <input 
                type="number" 
                defaultValue="5" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              />
            </div>
            <div>
              <label className="text-sm font-medium">パスワード最小文字数</label>
              <input 
                type="number" 
                defaultValue="8" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              />
            </div>
            <div>
              <label className="text-sm font-medium">バックアップ間隔（時間）</label>
              <input 
                type="number" 
                defaultValue="24" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              />
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="2fa" defaultChecked />
              <label htmlFor="2fa" className="text-sm">二要素認証を必須</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="ip" />
              <label htmlFor="ip" className="text-sm">IPアドレス制限</label>
            </div>
          </div>
        </div>

        {/* 通知設定 */}
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">通知設定</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="system" defaultChecked />
              <label htmlFor="system" className="text-sm">システムアラート</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="user-reg" defaultChecked />
              <label htmlFor="user-reg" className="text-sm">ユーザー登録通知</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="maintenance-notif" defaultChecked />
              <label htmlFor="maintenance-notif" className="text-sm">メンテナンス通知</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="error" defaultChecked />
              <label htmlFor="error" className="text-sm">エラー通知</label>
            </div>
            <div>
              <label className="text-sm font-medium">週間レポートメールアドレス</label>
              <input 
                type="email" 
                defaultValue="admin@example.com" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              />
            </div>
          </div>
        </div>

        {/* データベース設定 */}
        <div className="dashboard-card">
          <h3 className="font-semibold mb-4">データベース設定</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">データベース接続状況</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">接続中</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">最終バックアップ</span>
              <span className="text-sm text-muted-foreground">2024-01-15 03:00:00</span>
            </div>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90">
                今すぐバックアップ
              </button>
              <button className="px-4 py-2 border rounded hover:bg-accent">
                データベース最適化
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="px-6 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90">
          設定を保存
        </button>
      </div>
    </div>
  )
}

export default Settings