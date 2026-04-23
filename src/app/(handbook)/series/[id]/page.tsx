import Link from "next/link";
import Image from "next/image";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getItemsBySeries, getSeriesByBrand } from "@/lib/data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function SeriesPage({ params }: PageProps) {
  const { id } = await params;
  const series = getSeriesByBrand(id);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">系列</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          品牌：<span className="font-medium text-foreground">{id}</span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {series.map((s) => {
          const itemsCount = getItemsBySeries(s.id).length;
          return (
          <Link key={s.id} href={`/items/${s.id}`}>
            <Card className="hover:bg-accent">
              <CardHeader className="p-4">
                <div className="relative mb-2 aspect-[5/3] w-full overflow-hidden rounded-xl border bg-background">
                  <Image
                    src={s.cover_image_url ?? "/window.svg"}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
                <CardTitle>{s.name}</CardTitle>
                <CardDescription>{itemsCount} 商品</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          );
        })}
        {series.length === 0 && (
          <div className="col-span-2 rounded-[var(--radius)] border bg-card p-4 text-sm text-muted-foreground">
            目前尚無資料。等 Phase 2/4 接上 Supabase 後會顯示真實系列。
          </div>
        )}
      </div>
    </div>
  );
}

