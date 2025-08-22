# GitHub Actions Workflows

このディレクトリには、Grace Dashboard の CI/CD パイプラインを管理する GitHub Actions ワークフローが含まれています。

## ワークフロー一覧

### 1. `deploy.yml` - 本番デプロイ
- **トリガー**: `main`/`master` ブランチへのpush、またはマージされたPR
- **処理内容**:
  - 依存関係のインストール
  - TypeScript型チェック
  - ESLintによるコード品質チェック
  - プロダクションビルド
  - XserverへのFTPデプロイ

### 2. `preview-deploy.yml` - プレビューデプロイ
- **トリガー**: Pull Request の作成・更新
- **処理内容**:
  - 開発ビルドの実行
  - プレビュー環境へのデプロイ
  - PRコメントにプレビューURL追加

### 3. `test.yml` - テスト・品質チェック
- **トリガー**: 全ブランチへのpush、PRの作成
- **処理内容**:
  - TypeScript型チェック
  - ESLintによるコード品質チェック
  - ビルドテスト
  - バンドルサイズチェック

## セットアップ

### 必要なSecrets

以下のSecretをGitHubリポジトリに設定してください：

#### 本番環境（必須）
- `FTP_HOST`: XserverのFTPホスト
- `FTP_USERNAME`: FTPユーザー名
- `FTP_PASSWORD`: FTPパスワード
- `SITE_URL`: 本番サイトURL
- `API_BASE_URL`: 本番API URL

#### プレビュー環境（オプション）
- `PREVIEW_SITE_URL`: プレビューサイトURL
- `PREVIEW_API_BASE_URL`: プレビューAPI URL

詳細な設定手順は [SECRETS.md](./SECRETS.md) を参照してください。

## ワークフローの動作

### 自動デプロイフロー

```mermaid
graph LR
    A[Push to main] --> B[Test & Quality Check]
    B --> C[Build Production]
    C --> D[Deploy to Xserver]
    D --> E[Notify Success/Failure]
```

### プレビューデプロイフロー

```mermaid
graph LR
    A[Create PR] --> B[Test & Quality Check] 
    B --> C[Build Preview]
    C --> D[Deploy to Preview]
    D --> E[Comment PR with Preview URL]
```

## 環境変数

### 本番環境
- `VITE_ENABLE_ANALYTICS=true`
- `VITE_ENABLE_DEBUG=false`
- `VITE_BUILD_TARGET=production`

### プレビュー/開発環境
- `VITE_ENABLE_ANALYTICS=false`
- `VITE_ENABLE_DEBUG=true`
- `VITE_BUILD_TARGET=development`

## トラブルシューティング

### よくある問題

#### デプロイ失敗
1. GitHub Secretsの値を確認
2. XserverのFTP設定を確認
3. アクションログで詳細エラーを確認

#### ビルド失敗
1. TypeScriptエラーの修正
2. ESLint警告の解消
3. 依存関係の問題確認

#### FTP接続エラー
1. FTPホスト名の確認
2. 認証情報の確認
3. Xserver側の設定確認

### ログの確認方法

1. GitHubリポジトリの **Actions** タブを開く
2. 失敗したワークフローを選択
3. 各ステップの詳細ログを確認

## カスタマイズ

### デプロイ先の変更

`deploy.yml` の `server-dir` を変更：

```yaml
server-dir: /public_html/subdirectory/  # サブディレクトリにデプロイ
```

### 追加のビルドステップ

新しいステップを追加する場合は、既存のワークフローを参考に：

```yaml
- name: Additional Step
  run: |
    echo "追加の処理"
    # カスタムコマンドを実行
```

### 通知設定

Slack、Discord、メール等への通知を追加可能です。詳細は GitHub Actions のドキュメントを参照してください。

## セキュリティ

- Secretsは暗号化されて保存
- ワークフロー実行時のみ復号化
- ログにSecretの値は出力されない
- 定期的にSecretの更新を推奨

## 監視とメンテナンス

- 定期的にワークフローの実行状況を確認
- 依存関係の脆弱性をチェック
- GitHub Actions の利用時間を監視
- 必要に応じてワークフローを最適化