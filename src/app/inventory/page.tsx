import Link from "next/link";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InventoryPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">我的清單</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          這裡會呈現「我擁有 / 我想買」的收藏清單（Phase 7）。
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>尚未登入</CardTitle>
          <CardDescription>
            我們採用延後登入策略：點擊「我擁有/我想買」才會觸發登入。
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          你可以先逛{" "}
          <Link className="text-primary hover:underline" href="/brands">
            圖鑑
          </Link>{" "}
          或在{" "}
          <Link className="text-primary hover:underline" href="/items/demo">
            角色詳情
          </Link>{" "}
          看行情。
        </CardContent>
      </Card>
    </div>
  );
}

