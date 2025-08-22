import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Globe,
  BarChart3,
  TrendingUp,
  Lightbulb,
  FileText,
  PenTool,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  currentPath: string
}

const navigationItems = [
  {
    title: 'ダッシュボード',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'ドメイン管理',
    href: '/domains',
    icon: Globe,
  },
  {
    title: 'サイト分析',
    href: '/site-analytics',
    icon: BarChart3,
  },
  {
    title: '統合サイト分析',
    href: '/integrated-analytics',
    icon: TrendingUp,
  },
  {
    title: 'サイト提案',
    href: '/site-suggestions',
    icon: Lightbulb,
  },
  {
    title: 'コンテンツ提案',
    href: '/content-suggestions',
    icon: FileText,
  },
  {
    title: '記事提案・作成',
    href: '/article-creation',
    icon: PenTool,
  },
  {
    title: 'システム設定',
    href: '/settings',
    icon: Settings,
  },
]

const Sidebar = ({ collapsed, onToggle, currentPath }: SidebarProps) => {
  return (
    <div className="fixed top-0 left-0 h-full bg-card border-r border-border z-40">
      <div className={cn(
        'flex flex-col h-full transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}>
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!collapsed && (
            <h1 className="text-xl font-bold text-foreground">
              Grace Dashboard
            </h1>
          )}
          <button
            onClick={onToggle}
            className="p-1 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {collapsed ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPath === item.href || 
                (item.href === '/dashboard' && currentPath === '/')
              
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                      'hover:bg-accent hover:text-accent-foreground',
                      isActive && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                      collapsed && 'justify-center'
                    )}
                    title={collapsed ? item.title : undefined}
                  >
                    <Icon size={20} className="flex-shrink-0" />
                    {!collapsed && (
                      <span className="truncate">{item.title}</span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Grace Dashboard v1.0.0
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar