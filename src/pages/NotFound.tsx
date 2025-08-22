import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
      <h2 className="text-2xl font-semibold">ページが見つかりません</h2>
      <p className="text-muted-foreground text-center max-w-md">
        お探しのページは存在しないか、移動した可能性があります。
      </p>
      <Link 
        to="/dashboard" 
        className="px-6 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
      >
        ダッシュボードに戻る
      </Link>
    </div>
  )
}

export default NotFound