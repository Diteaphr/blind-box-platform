import Link from "next/link";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function OfflinePage() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle>目前離線</CardTitle>
          <CardDescription>
            你仍可瀏覽已快取過的圖鑑與頁面。連回網路後會自動更新行情資料。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius)] bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90",
            )}
          >
            回首頁
          </Link>
          <Link
            href="/brands"
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius)] border border-input bg-transparent px-5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
            )}
          >
            去圖鑑
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}

