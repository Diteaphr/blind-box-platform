import Image from "next/image";
import Link from "next/link";

import { PriceChart, type PricePoint } from "@/components/market/PriceChart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getItemById, getItemsBySeries } from "@/lib/data";

type PageProps = {
  params: Promise<{ id: string }>;
};

function hashToSeed(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function lcg(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

function makeMockPoints(seedKey: string): PricePoint[] {
  const today = new Date();
  const points: PricePoint[] = [];
  let price = 420;
  const rnd = lcg(hashToSeed(seedKey));
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    price = Math.max(120, price + Math.round((rnd() - 0.48) * 22));
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    points.push({ date: `${yyyy}-${mm}-${dd}`, price });
  }
  return points;
}

export default async function ItemPage({ params }: PageProps) {
  const { id } = await params;
  const item = getItemById(id);
  const asSeries = item ? null : id;
  const list = asSeries ? getItemsBySeries(asSeries) : [];

  const selected = item ?? list[0] ?? null;
  const points = makeMockPoints(selected?.id ?? id);
  const officialPrice = selected?.official_price ?? 330;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <div className="relative size-20 overflow-hidden rounded-[var(--radius)] border bg-card">
          <Image
            src={selected?.image_url ?? "/window.svg"}
            alt="示意圖"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="flex-1">
          <h1 className="text-xl font-semibold tracking-tight">
            {selected?.name ?? id}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {selected?.rarity ? `稀有度：${selected.rarity}` : "系列 / 稀有度 / 編號（之後接資料庫）"}
          </p>
        </div>
      </div>

      {asSeries && (
        <Card>
          <CardHeader>
            <CardTitle>本系列角色</CardTitle>
            <CardDescription>點擊切換角色（目前以 mock.json）</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {list.map((it) => (
              <Link
                key={it.id}
                href={`/items/${it.id}`}
                className="rounded-[var(--radius)] border bg-background px-3 py-3 text-sm font-medium hover:bg-accent"
              >
                {it.name}
                <div className="mt-1 text-xs font-normal text-muted-foreground">
                  {it.rarity ?? "regular"}
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>快速動作</CardTitle>
          <CardDescription>
            採延後登入策略：點擊後才會觸發 Supabase Auth（Phase 7）。
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3">
          <Button>我擁有這款</Button>
          <Button variant="outline">我想買這款</Button>
        </CardContent>
      </Card>

      <PriceChart points={points} officialPrice={officialPrice} />
    </div>
  );
}

