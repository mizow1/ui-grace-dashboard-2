# 設計文書

## 概要

Grace Dashboardは、React.js/Vue.jsベースのSPAフロントエンドとNode.js/Express.jsバックエンドで構成される多機能ウェブサイト管理・分析プラットフォームです。マイクロサービス的なアーキテクチャを採用し、各機能モジュールを独立して開発・運用できる設計とします。

## アーキテクチャ

### システム全体構成

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[React.js SPA]
        Chart[Chart.js/D3.js]
        CSS[Tailwind CSS]
    end
    
    subgraph "API Gateway"
        Gateway[Express.js API Gateway]
        Auth[JWT Authentication]
        WS[WebSocket Server]
    end
    
    subgraph "Service Layer"
        DS[Dashboard Service]
        DMS[Domain Management Service]
        AS[Analytics Service]
        CS[Content Service]
        SS[System Service]
    end
    
    subgraph "Data Layer"
        PG[(PostgreSQL)]
        Redis[(Redis Cache)]
        Files[File Storage]
    end
    
    subgraph "External APIs"
        GA[Google Analytics API]
        GSC[Google Search Console API]
        SEO[SEO Analysis APIs]
    end
    
    UI --> Gateway
    Gateway --> DS
    Gateway --> DMS
    Gateway --> AS
    Gateway --> CS
    Gateway --> SS
    
    DS --> PG
    DMS --> PG
    AS --> PG
    CS --> PG
    SS --> PG
    
    Gateway --> Redis
    AS --> GA
    AS --> GSC
    AS --> SEO
```

### フロントエンド構成

```
src/
├── components/           # 再利用可能コンポーネント
│   ├── common/          # 共通コンポーネント
│   ├── charts/          # グラフ・チャートコンポーネント
│   └── forms/           # フォームコンポーネント
├── pages/               # ページコンポーネント
│   ├── Dashboard/       # ダッシュボード
│   ├── DomainManagement/ # ドメイン管理
│   ├── SiteAnalysis/    # サイト分析
│   ├── ContentManagement/ # コンテンツ管理
│   └── SystemSettings/  # システム設定
├── services/            # API通信サービス
├── hooks/               # カスタムフック
├── utils/               # ユーティリティ関数
├── store/               # 状態管理（Redux/Zustand）
└── styles/              # スタイル定義
```

### バックエンド構成

```
src/
├── controllers/         # APIコントローラー
├── services/           # ビジネスロジック
├── models/             # データモデル
├── middleware/         # ミドルウェア
├── routes/             # ルーティング
├── utils/              # ユーティリティ
├── config/             # 設定ファイル
└── migrations/         # データベースマイグレーション
```

## コンポーネントとインターフェース

### 主要コンポーネント

#### 1. ダッシュボードコンポーネント
- **KPIMetrics**: KPI表示コンポーネント
- **SystemHealth**: システムヘルス監視
- **ActivityFeed**: アクティビティフィード
- **QuickActions**: クイックアクション

#### 2. ドメイン管理コンポーネント
- **DomainStats**: ドメイン統計表示
- **DomainTable**: ドメイン一覧テーブル
- **DomainForm**: ドメイン追加・編集フォーム
- **ExpirationAlert**: 期限切れアラート

#### 3. サイト分析コンポーネント
- **SEOScoreCard**: SEOスコア表示
- **TrafficChart**: トラフィック統計グラフ
- **KeywordAnalysis**: キーワード分析
- **ImprovementSuggestions**: 改善提案

#### 4. コンテンツ管理コンポーネント
- **ContentStrategy**: コンテンツ戦略分析
- **AIArticleGenerator**: AI記事生成
- **ContentEditor**: コンテンツエディター
- **PageStructure**: ページ構成表示

#### 5. システム設定コンポーネント
- **BasicSettings**: 基本設定
- **SecuritySettings**: セキュリティ設定
- **NotificationSettings**: 通知設定
- **DatabaseSettings**: データベース設定

### APIインターフェース

#### 認証API
```typescript
interface AuthAPI {
  login(credentials: LoginCredentials): Promise<AuthResponse>
  logout(): Promise<void>
  refreshToken(): Promise<TokenResponse>
  enable2FA(secret: string): Promise<void>
}
```

#### ダッシュボードAPI
```typescript
interface DashboardAPI {
  getKPIMetrics(): Promise<KPIMetrics>
  getSystemHealth(): Promise<SystemHealth>
  getActivityFeed(): Promise<Activity[]>
  executeQuickAction(action: QuickAction): Promise<void>
}
```

#### ドメイン管理API
```typescript
interface DomainAPI {
  getDomains(): Promise<Domain[]>
  getDomainStats(): Promise<DomainStats>
  createDomain(domain: CreateDomainRequest): Promise<Domain>
  updateDomain(id: string, domain: UpdateDomainRequest): Promise<Domain>
  deleteDomain(id: string): Promise<void>
  getDomainAnalytics(id: string): Promise<DomainAnalytics>
}
```

#### サイト分析API
```typescript
interface AnalyticsAPI {
  getSEOAnalysis(siteId: string): Promise<SEOAnalysis>
  getPerformanceAnalysis(siteId: string): Promise<PerformanceAnalysis>
  getTrafficStats(siteId: string): Promise<TrafficStats>
  getIntegratedAnalysis(): Promise<IntegratedAnalysis>
  generateSiteProposals(siteId: string): Promise<SiteProposal[]>
}
```

#### コンテンツ管理API
```typescript
interface ContentAPI {
  getContentStrategy(): Promise<ContentStrategy>
  getContentSuggestions(): Promise<ContentSuggestion[]>
  generateArticle(prompt: ArticlePrompt): Promise<GeneratedArticle>
  updateContent(id: string, content: ContentUpdate): Promise<Content>
  publishContent(id: string): Promise<void>
}
```

## データモデル

### ユーザー管理
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'user',
  two_factor_enabled BOOLEAN DEFAULT FALSE,
  two_factor_secret VARCHAR(255),
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### ドメイン管理
```sql
CREATE TABLE domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  domain_name VARCHAR(255) NOT NULL,
  domain_type VARCHAR(50) NOT NULL, -- 'main', 'subdomain', 'test'
  status VARCHAR(50) NOT NULL DEFAULT 'active', -- 'active', 'pending', 'expired'
  registration_date DATE NOT NULL,
  expiration_date DATE NOT NULL,
  auto_renewal BOOLEAN DEFAULT FALSE,
  monthly_traffic INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### サイト分析
```sql
CREATE TABLE sites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain_id UUID REFERENCES domains(id),
  site_url VARCHAR(255) NOT NULL,
  site_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE site_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id UUID REFERENCES sites(id),
  analysis_date DATE NOT NULL,
  seo_score INTEGER,
  performance_score INTEGER,
  accessibility_score INTEGER,
  daily_visitors INTEGER,
  page_views INTEGER,
  bounce_rate DECIMAL(5,2),
  avg_session_duration INTERVAL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE keywords (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id UUID REFERENCES sites(id),
  keyword VARCHAR(255) NOT NULL,
  ranking INTEGER,
  search_volume INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### コンテンツ管理
```sql
CREATE TABLE content_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id UUID REFERENCES sites(id),
  page_title VARCHAR(255) NOT NULL,
  page_url VARCHAR(255) NOT NULL,
  meta_description TEXT,
  content TEXT,
  status VARCHAR(50) DEFAULT 'draft', -- 'draft', 'published', 'archived'
  seo_score INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE content_suggestions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id UUID REFERENCES sites(id),
  suggestion_type VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  priority VARCHAR(50) DEFAULT 'medium', -- 'low', 'medium', 'high'
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'implemented', 'rejected'
  predicted_impact VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### システム設定
```sql
CREATE TABLE system_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key VARCHAR(255) UNIQUE NOT NULL,
  setting_value TEXT,
  setting_type VARCHAR(50) NOT NULL, -- 'string', 'number', 'boolean', 'json'
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  notification_type VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE system_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  log_level VARCHAR(50) NOT NULL, -- 'info', 'warning', 'error'
  log_message TEXT NOT NULL,
  log_data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## エラーハンドリング

### フロントエンドエラーハンドリング
```typescript
// エラー境界コンポーネント
class ErrorBoundary extends React.Component {
  // エラーキャッチとフォールバックUI表示
}

// APIエラーハンドリング
const apiClient = {
  async request(config: RequestConfig) {
    try {
      const response = await axios(config)
      return response.data
    } catch (error) {
      if (error.response?.status === 401) {
        // 認証エラー処理
        redirectToLogin()
      } else if (error.response?.status >= 500) {
        // サーバーエラー処理
        showErrorNotification('システムエラーが発生しました')
      }
      throw error
    }
  }
}
```

### バックエンドエラーハンドリング
```typescript
// グローバルエラーハンドラー
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error('Unhandled error:', error)
  
  if (error instanceof ValidationError) {
    return res.status(400).json({
      error: 'Validation Error',
      message: error.message,
      details: error.details
    })
  }
  
  if (error instanceof AuthenticationError) {
    return res.status(401).json({
      error: 'Authentication Error',
      message: 'Invalid credentials'
    })
  }
  
  // デフォルトエラーレスポンス
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred'
  })
})
```

## テスト戦略

### フロントエンドテスト
```typescript
// コンポーネントテスト (React Testing Library)
describe('DashboardComponent', () => {
  test('should display KPI metrics correctly', () => {
    render(<Dashboard />)
    expect(screen.getByText('総ユーザー数')).toBeInTheDocument()
  })
})

// APIテスト (MSW)
const handlers = [
  rest.get('/api/dashboard/kpi', (req, res, ctx) => {
    return res(ctx.json(mockKPIData))
  })
]
```

### バックエンドテスト
```typescript
// ユニットテスト (Jest)
describe('DomainService', () => {
  test('should create domain successfully', async () => {
    const domain = await domainService.createDomain(mockDomainData)
    expect(domain.id).toBeDefined()
  })
})

// 統合テスト (Supertest)
describe('Domain API', () => {
  test('GET /api/domains should return domain list', async () => {
    const response = await request(app)
      .get('/api/domains')
      .expect(200)
    
    expect(response.body).toHaveProperty('domains')
  })
})
```

### E2Eテスト
```typescript
// Playwright/Cypress
describe('Dashboard Flow', () => {
  test('should display dashboard after login', async () => {
    await page.goto('/login')
    await page.fill('[data-testid=email]', 'test@example.com')
    await page.fill('[data-testid=password]', 'password')
    await page.click('[data-testid=login-button]')
    
    await expect(page.locator('[data-testid=dashboard]')).toBeVisible()
  })
})
```

## セキュリティ設計

### 認証・認可
- JWT トークンベース認証
- リフレッシュトークンによる自動更新
- 二要素認証 (TOTP)
- ロールベースアクセス制御 (RBAC)

### データ保護
- パスワードハッシュ化 (bcrypt)
- 機密データ暗号化
- HTTPS 強制
- CORS 設定

### セキュリティミドルウェア
```typescript
// レート制限
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15分
  max: 100 // リクエスト数制限
}))

// セキュリティヘッダー
app.use(helmet())

// IP制限
app.use(ipFilter(allowedIPs, { mode: 'allow' }))
```

## パフォーマンス最適化

### フロントエンド最適化
- コード分割 (React.lazy)
- 画像最適化
- キャッシュ戦略
- バンドルサイズ最適化

### バックエンド最適化
- データベースインデックス
- クエリ最適化
- Redis キャッシュ
- 接続プール

### 監視・ログ
- アプリケーション監視 (APM)
- エラー追跡
- パフォーマンス監視
- ログ集約