import Image from "next/image";
import Link from "next/link";

import { Skeleton } from "@/components/ui/skeleton";
import { getMockData } from "@/lib/data";

export default function SearchPage() {
  const { items } = getMockData();
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">搜尋</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          後續會加入 Autocomplete 與縮圖預覽（Phase 5）。
        </p>
      </div>

      <div className="rounded-[var(--radius)] border bg-card p-4">
        <Skeleton className="h-10 w-full" />
        <div className="mt-4 grid grid-cols-2 gap-3">
          {items.slice(0, 4).map((it) => (
            <Link
              key={it.id}
              href={`/items/${it.id}`}
              className="flex items-center gap-3 rounded-[var(--radius)] border bg-background p-3 hover:bg-accent"
            >
              <div className="relative size-12 overflow-hidden rounded-xl border bg-card">
                <Image
                  src={it.image_url ?? "/window.svg"}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{it.name}</div>
                <div className="text-xs text-muted-foreground">{it.rarity ?? "regular"}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

