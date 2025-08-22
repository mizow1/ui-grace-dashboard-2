import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Domains from './pages/Domains'
import SiteAnalytics from './pages/SiteAnalytics'
import IntegratedAnalytics from './pages/IntegratedAnalytics'
import SiteSuggestions from './pages/SiteSuggestions'
import ContentSuggestions from './pages/ContentSuggestions'
import ArticleCreation from './pages/ArticleCreation'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/domains" element={<Domains />} />
            <Route path="/site-analytics" element={<SiteAnalytics />} />
            <Route path="/integrated-analytics" element={<IntegratedAnalytics />} />
            <Route path="/site-suggestions" element={<SiteSuggestions />} />
            <Route path="/content-suggestions" element={<ContentSuggestions />} />
            <Route path="/article-creation" element={<ArticleCreation />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </QueryClientProvider>
  )
}

export default App