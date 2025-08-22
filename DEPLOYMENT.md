# Grace Dashboard - Xserver デプロイガイド

## 概要

このドキュメントでは、Grace DashboardをXserver共用サーバーにデプロイする手順を説明します。自動デプロイ（GitHub Actions）と手動デプロイの両方の方法をサポートしています。

## 🚀 自動デプロイ（推奨）

GitHub ActionsによりmainブランチへのPushで自動的にXserverにデプロイされます。

### 初回セットアップ

1. **GitHub Secretsの設定**
   
   GitHubリポジトリの Settings → Secrets and variables → Actions で以下を設定：

   ```
   FTP_HOST: your-xserver-host.com
   FTP_USERNAME: your-server-id  
   FTP_PASSWORD: your-ftp-password
   SITE_URL: https://your-domain.com
   API_BASE_URL: https://your-domain.com/api
   ```

   詳細は [.github/SECRETS.md](./.github/SECRETS.md) を参照。

2. **自動デプロイの実行**
   ```bash
   git add .
   git commit -m "feat: setup auto-deployment"
   git push origin main
   ```

   GitHub Actionsが自動的に：
   - 依存関係をインストール
   - TypeScript型チェック実行
   - ESLintでコード品質チェック
   - プロダクションビルド実行  
   - XserverにFTPデプロイ

### プレビューデプロイ

Pull Request作成時に自動的にプレビュー環境にデプロイされます（オプション）。

## 📋 手動デプロイ

## 必要な環境

- Node.js 18以上
- npm または yarn
- Xserverアカウント
- FTPクライアント（FileZilla等）またはファイルマネージャー

## デプロイ手順

### 1. プロジェクトのビルド

```bash
# 依存関係をインストール
npm install

# プロダクションビルドを実行
npm run deploy:xserver
```

### 2. ビルドファイルの確認

ビルドが完了すると、`dist/` フォルダに以下のファイルが生成されます：

```
dist/
├── assets/
│   ├── index-[hash].js    # メインJavaScriptファイル
│   ├── index-[hash].css   # CSSファイル
│   ├── vendor-[hash].js   # ベンダーライブラリ
│   └── ...
├── index.html             # メインHTMLファイル
└── .htaccess             # Apache設定ファイル
```

### 3. Xserverへのアップロード

#### 方法1: ファイルマネージャー使用

1. Xserverのサーバーパネルにログイン
2. 「ファイル管理」→「ファイルマネージャー」を選択
3. `public_html` フォルダを開く
4. `dist/` フォルダ内の全てのファイルを `public_html` にアップロード

#### 方法2: FTPクライアント使用

1. FTPクライアント（FileZilla等）でXserverに接続
   - ホスト: [あなたのドメイン]
   - ユーザー名: [サーバーID]
   - パスワード: [サーバーパスワード]
   - ポート: 21
2. リモートディレクトリで `public_html` を開く
3. `dist/` フォルダ内の全てのファイルをアップロード

### 4. 設定の調整

#### 環境変数の設定

本番環境用の環境変数を設定してください：

```bash
# .env.production を作成
VITE_APP_TITLE=Grace Dashboard
VITE_API_BASE_URL=https://yourdomain.com/api
VITE_SITE_URL=https://yourdomain.com
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DEBUG=false
```

#### .htaccess の確認

アップロードした `.htaccess` ファイルが正しく配置されていることを確認してください。このファイルにより：

- SPAルーティングが正しく動作
- セキュリティヘッダーが設定
- ファイル圧縮とキャッシュが有効

## パフォーマンス最適化

### 1. CDN の活用

可能であれば、XserverのCDN機能を有効にしてください：

1. サーバーパネルで「高速化」→「Xアクセラレータ」を有効化
2. 「サイト高速化設定」でCSS・JavaScript高速化を有効化

### 2. 画像最適化

- 画像ファイルは WebP 形式を使用することを推奨
- 画像ファイルサイズを適切に圧縮

### 3. キャッシュ設定

`.htaccess` で以下のキャッシュ設定が有効になります：

- HTML: キャッシュなし（動的コンテンツ）
- CSS/JS: 1年間キャッシュ
- 画像/フォント: 1年間キャッシュ

## SSL設定

### Xserver無料SSL

1. サーバーパネルで「SSL設定」を選択
2. 対象ドメインで「独自SSL設定追加」
3. 「無料独自SSL」を選択して追加
4. 設定完了後、HTTPSでアクセス可能

## トラブルシューティング

### 1. ページが表示されない

- `.htaccess` が正しくアップロードされているか確認
- ファイルのパーミッションを確認（644推奨）

### 2. JavaScriptエラーが発生

- ブラウザの開発者ツールでエラーを確認
- ビルド時にエラーがないか確認

### 3. CSSが適用されない

- CSSファイルが正しくアップロードされているか確認
- キャッシュを削除してリロード

### 4. ルーティングが動作しない

- `.htaccess` のRewriteルールを確認
- Apacheの mod_rewrite が有効か確認（通常Xserverでは有効）

## セキュリティ設定

### 1. 重要ファイルの保護

`.htaccess` により以下のファイルへのアクセスが制限されます：

- `.env` ファイル
- 隠しファイル（`.` で始まるファイル）

### 2. HTTPSの強制

必要に応じて、以下を `.htaccess` に追加してHTTPS接続を強制：

```apache
# HTTPS強制リダイレクト
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
```

## 更新手順

### 1. 新しいバージョンのデプロイ

```bash
# 最新のコードでビルド
npm run deploy:xserver

# バックアップ（オプション）
# 既存のファイルをbackup_YYYYMMDD フォルダにバックアップ

# 新しいファイルをアップロード
```

### 2. ロールバック

問題が発生した場合は、バックアップしたファイルを復元してください。

## 監視とメンテナンス

### 1. アクセス解析

- Xserverのアクセス解析機能を活用
- Google Analyticsの設定（環境変数で設定）

### 2. 定期的なメンテナンス

- 依存関係の定期更新
- セキュリティパッチの適用
- パフォーマンス監視

## サポート

デプロイに関する問題やご質問がございましたら、以下をご確認ください：

1. このドキュメントのトラブルシューティング
2. Xserverのサポートドキュメント
3. プロジェクトのREADME.md

---

**注意**: 本番環境での作業は十分注意して行い、重要なデータは必ずバックアップを取ってから作業してください。