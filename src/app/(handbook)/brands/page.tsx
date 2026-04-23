import Link from "next/link";
import Image from "next/image";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getBrands, getSeriesByBrand } from "@/lib/data";

export default function BrandsPage() {
  const brands = getBrands();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">品牌</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          先用假資料串起三級導覽；之後接 Supabase（Phase 2/4）。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {brands.map((b) => {
          const seriesCount = getSeriesByBrand(b.id).length;
          return (
          <Link key={b.id} href={`/series/${b.id}`}>
            <Card className="hover:bg-accent">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{b.display_name ?? b.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {b.name}
                  </span>
                </CardTitle>
                <CardDescription>共 {seriesCount} 個系列</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <div className="flex items-center justify-between gap-3">
                  <div>點擊進入系列</div>
                  <div className="relative size-10 overflow-hidden rounded-xl border bg-background">
                    <Image
                      src="/pwa/icon.svg"
                      alt=""
                      fill
                      className="object-contain p-2 opacity-90"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          );
        })}
      </div>
    </div>
  );
}

