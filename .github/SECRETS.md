# GitHub Secrets 設定ガイド

GitHub ActionsでXserverへの自動デプロイを行うため、以下のSecretsを設定してください。

## 必要なSecrets

### FTP接続情報（必須）

1. **FTP_HOST**
   - 値: `your-domain.com` または `sv12345.xserver.jp`
   - 説明: XserverのFTPホスト名

2. **FTP_USERNAME**
   - 値: `your-server-id`
   - 説明: XserverのサーバーID（FTPユーザー名）

3. **FTP_PASSWORD**
   - 値: `your-ftp-password`
   - 説明: XserverのFTPパスワード

### サイト設定（本番環境）

4. **SITE_URL**
   - 値: `https://your-domain.com`
   - 説明: 本番サイトのURL

5. **API_BASE_URL**
   - 値: `https://your-domain.com/api`
   - 説明: APIのベースURL

### サイト設定（プレビュー環境）- オプション

6. **PREVIEW_SITE_URL**
   - 値: `https://your-domain.com/preview`
   - 説明: プレビューサイトのURL

7. **PREVIEW_API_BASE_URL**
   - 値: `https://your-domain.com/preview/api`
   - 説明: プレビューAPIのベースURL

## Secretsの設定手順

### 1. GitHubリポジトリでの設定

1. GitHubのリポジトリページにアクセス
2. **Settings** タブをクリック
3. 左サイドバーの **Secrets and variables** → **Actions** をクリック
4. **New repository secret** ボタンをクリック
5. **Name** フィールドにSecret名を入力（例：`FTP_HOST`）
6. **Secret** フィールドに値を入力
7. **Add secret** ボタンをクリック
8. 上記の手順を全てのSecretsに対して繰り返し

### 2. Xserver FTP情報の確認方法

1. Xserverのサーバーパネルにログイン
2. **FTP** → **FTPアカウント設定** をクリック
3. 以下の情報を確認：
   - **FTPサーバー名**: `sv12345.xserver.jp` 形式
   - **ユーザー名**: サーバーIDと同じ
   - **パスワード**: サーバーパスワード

### 3. セキュリティ設定

#### XserverでのFTP設定確認

1. サーバーパネルで **FTP** → **FTP設定** をクリック
2. **FTP制限設定** で必要に応じてIP制限を設定
3. **FTPS接続** が有効になっていることを確認

#### 推奨セキュリティ設定

- FTPパスワードは複雑なものを使用
- 定期的にパスワードを変更
- 不要なFTPアカウントは削除
- IP制限を適切に設定（GitHub Actionsの場合は動的IPのため通常は制限なし）

## 動作確認

### 自動デプロイのテスト

1. mainブランチに何かしらの変更をpush
2. GitHubの **Actions** タブで実行状況を確認
3. 成功した場合、Xserverサイトで変更が反映されているか確認

### プレビューデプロイのテスト（オプション）

1. featureブランチを作成
2. 変更を行いpull requestを作成
3. GitHub Actionsがプレビュー環境にデプロイ
4. PRコメントにプレビューURLが表示される

## トラブルシューティング

### よくあるエラーと解決方法

#### FTP接続エラー
```
Error: connect ETIMEDOUT
```
- FTP_HOSTの値を確認
- Xserver側でFTPが有効になっているか確認

#### 認証エラー
```
Error: Login incorrect
```
- FTP_USERNAMEとFTP_PASSWORDの値を確認
- Xserverのコントロールパネルでパスワードを再設定

#### パーミッションエラー
```
Error: Permission denied
```
- FTPユーザーに適切な権限があるか確認
- `/public_html/` ディレクトリへの書き込み権限を確認

#### ビルドエラー
```
Error: Build failed
```
- package.jsonの依存関係を確認
- TypeScriptエラーがないか確認
- 環境変数の設定を確認

## セキュリティの注意点

- **重要**: FTP認証情報は絶対にコードに直書きしない
- Secretsの値は暗号化されてGitHub側で保存される
- 必要最小限の権限のみ付与する
- 定期的にアクセスログを確認する
- 不審なアクセスがあった場合は即座にパスワードを変更する

## 補足情報

- デプロイは `main` または `master` ブランチへのpush時に自動実行
- プレビューデプロイはpull request作成時に実行（オプション）
- デプロイ先は `/public_html/` ディレクトリ
- プレビューは `/public_html/preview/` ディレクトリ
- 失敗した場合はGitHub Actionsのログで詳細を確認可能