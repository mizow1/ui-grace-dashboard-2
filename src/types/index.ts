// Dashboard types
export interface DashboardStats {
  totalUsers: number
  totalUsersChange: number
  monthlyRevenue: number
  monthlyRevenueChange: number
  activeSessions: number
  activeSessionsChange: number
  growthRate: number
  growthRateChange: number
}

export interface SystemHealth {
  cpu: number
  memory: number
  disk: number
}

export interface ActivityFeed {
  id: string
  type: 'user' | 'backup' | 'security' | 'system'
  message: string
  timestamp: Date
}

// Domain types
export interface Domain {
  id: string
  domain: string
  status: 'アクティブ' | '保留中' | '期限切れ'
  type: 'メイン' | 'サブドメイン' | 'テスト'
  registeredDate: string
  expiryDate: string
  monthlyTraffic: number
  autoRenewal: boolean
}

export interface DomainStats {
  totalDomains: number
  activeDomains: number
  totalTraffic: number
  trafficChange: number
  expiringCount: number
  autoRenewalCount: number
}

// Site Analysis types
export interface SiteAnalysis {
  id: string
  url: string
  seoScore: number
  performanceScore: number
  accessibilityScore: number
  dailyVisitors: number
  pageViews: number
  bounceRate: number
  averageTime: string
  keywords: string[]
  suggestions: string[]
}

// Content types
export interface ContentPage {
  id: string
  title: string
  path: string
  hasMetaDescription: boolean
  isDuplicate: boolean
  seoScore: number
  status: '実装予定' | 'ユーザー追加' | '完了'
}

export interface ContentSuggestion {
  id: string
  type: 'ページ作成' | 'SEO最適化' | '既存ページ改善'
  title: string
  description: string
  priority: '高' | '中' | '低'
  estimatedImpact: string
}

// Settings types
export interface SystemSettings {
  siteName: string
  adminEmail: string
  timezone: string
  language: string
  maintenanceMode: boolean
  allowRegistration: boolean
  privateMode: boolean
}

export interface SecuritySettings {
  sessionTimeout: number
  maxLoginAttempts: number
  minPasswordLength: number
  backupInterval: number
  twoFactorRequired: boolean
  ipRestriction: boolean
  loginNotification: boolean
}

export interface NotificationSettings {
  systemAlerts: boolean
  userRegistration: boolean
  maintenanceNotification: boolean
  errorNotification: boolean
  weeklyReport: boolean
  reportEmail: string
}

export interface DatabaseSettings {
  connectionStatus: 'connected' | 'disconnected'
  lastBackup: string
  canBackup: boolean
  canOptimize: boolean
}

// User types
export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  status: 'active' | 'inactive'
  lastLogin: string
  createdAt: string
}

// Chart data types
export interface ChartDataPoint {
  name: string
  value: number
  color?: string
}

export interface TimeSeriesData {
  date: string
  value: number
  label?: string
}