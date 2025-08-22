# Grace Dashboard

多機能なウェブサイト管理・分析プラットフォーム

## 概要

Grace Dashboard は、ドメイン管理、サイト分析、SEO最適化、コンテンツ管理機能を統合したダッシュボードシステムです。React + TypeScript + Tailwind CSS で構築された現代的なWebアプリケーションです。

## 主な機能

### 📊 ダッシュボード
- システム概要とKPI監視
- リアルタイムシステムヘルス表示
- アクティビティフィード
- クイックアクション

### 🌐 ドメイン管理
- ドメイン一覧と設定管理
- トラフィック統計
- 自動更新設定
- 期限管理

### 📈 サイト分析
- 個別サイトのSEO・パフォーマンス分析
- SEOスコア、パフォーマンス、アクセシビリティの測定
- トラフィック統計
- 改善提案

### 📊 統合サイト分析
- 複数サイトの統合レポート
- 統合キーワード分析
- 総合対策提案

### 💡 サイト提案システム
- AIドリブンサイト改善提案
- 優先対応項目の表示
- カテゴリ別改善提案（デザイン、SEO、技術的、UX）

### 📝 コンテンツ提案
- コンテンツ戦略と新規作成支援
- ページ構成分析
- SEO最適化提案

### ✏️ 記事提案・作成
- SEO対応記事生成と管理
- AI記事生成システム
- 進行中プロジェクトの管理

### ⚙️ システム設定
- 基本設定・セキュリティ・データベース管理
- 通知設定
- ユーザー管理

## 技術スタック

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Build Tool**: Vite
- **Charts**: Recharts
- **Routing**: React Router v6
- **State Management**: TanStack Query
- **Icons**: Lucide React

## 必要な環境

- Node.js 18以上
- npm または yarn

## セットアップ

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd grace-dashboard
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

```bash
cp .env.example .env
```

`.env` ファイルを編集して、必要な環境変数を設定してください。

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` にアクセスしてください。

## 利用可能なスクリプト

| コマンド | 説明 |
|----------|------|
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | プロダクションビルド |
| `npm run build:dev` | 開発モードでビルド |
| `npm run build:prod` | プロダクションビルド（最適化） |
| `npm run preview` | ビルド済みアプリのプレビュー |
| `npm run lint` | ESLintを実行 |
| `npm run type-check` | TypeScriptの型チェック |
| `npm run deploy:xserver` | Xserver用デプロイビルド |
| `npm run clean` | ビルドファイルとキャッシュを削除 |

## ディレクトリ構造

```
src/
├── components/          # 再利用可能なコンポーネント
│   ├── ui/             # shadcn/ui ベースコンポーネント
│   ├── Layout.tsx      # メインレイアウト
│   ├── Sidebar.tsx     # サイドバー
│   └── Header.tsx      # ヘッダー
├── pages/              # ページコンポーネント
│   ├── Dashboard.tsx   # ダッシュボード
│   ├── Domains.tsx     # ドメイン管理
│   ├── SiteAnalytics.tsx # サイト分析
│   └── ...
├── lib/                # ユーティリティ関数
├── types/              # TypeScript型定義
└── hooks/              # カスタムHooks
```

## デプロイ

### 🚀 自動デプロイ（推奨）

GitHub Actionsにより、`main`ブランチへのPush時に自動的にXserverにデプロイされます。

#### 初回セットアップ

1. GitHub SecretsでXserver FTP情報を設定
2. コードをpushすると自動デプロイ実行

```bash
git push origin main  # 自動デプロイが実行される
```

### 📋 手動デプロイ

```bash
npm run deploy:xserver  # ローカルビルド + 手動アップロード
```

詳細なデプロイ手順については、[DEPLOYMENT.md](./DEPLOYMENT.md) をご覧ください。

## 機能の追加と開発

### 新しいページの追加

1. `src/pages/` に新しいコンポーネントを作成
2. `src/App.tsx` にルートを追加
3. `src/components/Sidebar.tsx` にナビゲーション項目を追加

### 新しいUIコンポーネントの追加

shadcn/ui コンポーネントは `src/components/ui/` ディレクトリに配置されています。新しいコンポーネントを追加する場合は、shadcn/ui のドキュメントを参照してください。

## ブラウザサポート

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## パフォーマンス

- バンドルサイズの最適化
- コード分割による初期読み込み時間の短縮
- 画像の最適化と lazy loading
- CSS・JavaScriptの最小化

## セキュリティ

- CSPヘッダーによるXSS防止
- HTTPSの強制
- 認証・認可システム
- セキュリティヘッダーの設定

## 貢献

プロジェクトへの貢献を歓迎します。以下の手順でお願いします：

1. このリポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/AmazingFeature`)
3. 変更をコミット (`git commit -m 'Add some AmazingFeature'`)
4. ブランチにプッシュ (`git push origin feature/AmazingFeature`)
5. プルリクエストを作成

## ライセンス

このプロジェクトは [MIT License](LICENSE) の下で公開されています。

## サポート

質問やサポートが必要な場合は、以下をご利用ください：

- 📧 Email: support@example.com
- 📖 Documentation: [docs.example.com](https://docs.example.com)
- 🐛 Issue Tracker: [GitHub Issues](https://github.com/username/grace-dashboard/issues)

---

**Grace Dashboard** - ウェブサイト管理・分析プラットフォーム