import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">我的</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          之後會接 Supabase Auth 與個人資料（Phase 7）。
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>開發中</CardTitle>
          <CardDescription>目前先完成底部導覽與 PWA / 離線基礎。</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          下一步會加入圖鑑資料結構、搜尋/篩選、行情圖表與延後登入。
        </CardContent>
      </Card>
    </div>
  );
}

