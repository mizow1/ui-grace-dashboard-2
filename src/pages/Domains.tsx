import StatsCard from '@/components/StatsCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

const Domains = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ドメイン管理</h1>
        <p className="text-muted-foreground">
          ドメイン一覧と設定管理
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="総ドメイン数" value={4} format="number" />
        <StatsCard title="アクティブ" value={2} format="number" />
        <StatsCard title="今月の総トラフィック" value="24.4K" change={12} />
        <StatsCard title="期限切れ予定" value={1} format="number" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ドメイン一覧</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ドメイン</TableHead>
                <TableHead>ステータス</TableHead>
                <TableHead>タイプ</TableHead>
                <TableHead>登録日</TableHead>
                <TableHead>有効期限</TableHead>
                <TableHead>月間トラフィック</TableHead>
                <TableHead>自動更新</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">example.com</TableCell>
                <TableCell><Badge variant="secondary" className="bg-green-100 text-green-800">アクティブ</Badge></TableCell>
                <TableCell>メイン</TableCell>
                <TableCell>2023-01-15</TableCell>
                <TableCell>2024-01-15</TableCell>
                <TableCell>12.5K</TableCell>
                <TableCell>有効</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">blog.example.com</TableCell>
                <TableCell><Badge variant="secondary" className="bg-green-100 text-green-800">アクティブ</Badge></TableCell>
                <TableCell>サブドメイン</TableCell>
                <TableCell>2023-03-20</TableCell>
                <TableCell>2024-03-20</TableCell>
                <TableCell>3.2K</TableCell>
                <TableCell>有効</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">shop.example.com</TableCell>
                <TableCell><Badge variant="secondary" className="bg-yellow-100 text-yellow-800">保留中</Badge></TableCell>
                <TableCell>サブドメイン</TableCell>
                <TableCell>2023-11-10</TableCell>
                <TableCell>2024-11-10</TableCell>
                <TableCell>8.7K</TableCell>
                <TableCell>無効</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">test-site.net</TableCell>
                <TableCell><Badge variant="destructive">期限切れ</Badge></TableCell>
                <TableCell>テスト</TableCell>
                <TableCell>2022-06-05</TableCell>
                <TableCell>2023-06-05</TableCell>
                <TableCell>--</TableCell>
                <TableCell>無効</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default Domains