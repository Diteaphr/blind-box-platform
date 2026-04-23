import Link from "next/link";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMockData } from "@/lib/data";

export default function ItemsIndexPage() {
  const { series } = getMockData();
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">角色</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          請先從 <Link className="text-primary hover:underline" href="/brands">品牌</Link> → 系列 進入。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {series.map((s) => (
          <Link key={s.id} href={`/items/${s.id}`}>
            <Card className="hover:bg-accent">
              <CardHeader className="p-4">
                <CardTitle>{s.name}</CardTitle>
                <CardDescription>進入系列</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

