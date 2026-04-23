"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type PricePoint = {
  date: string; // YYYY-MM-DD
  price: number;
};

function formatPct(v: number) {
  const sign = v > 0 ? "+" : "";
  return `${sign}${(v * 100).toFixed(1)}%`;
}

function calcStats(points: PricePoint[], officialPrice?: number) {
  const prices = points.map((p) => p.price).filter((n) => Number.isFinite(n));
  const last = prices.at(-1) ?? 0;
  const first = prices.at(0) ?? last;
  const avg = prices.length ? prices.reduce((a, b) => a + b, 0) / prices.length : 0;
  const change30d = first ? (last - first) / first : 0;
  const premium = officialPrice ? (last - officialPrice) / officialPrice : 0;
  return { last, avg, change30d, premium };
}

export function PriceChart({
  points,
  officialPrice,
  title = "近 30 天行情",
}: {
  points: PricePoint[];
  officialPrice?: number;
  title?: string;
}) {
  const stats = calcStats(points, officialPrice);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <span className="text-xs font-normal text-muted-foreground">
            最新：${stats.last.toFixed(0)}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-[var(--radius)] border bg-background p-2">
            <div className="text-xs text-muted-foreground">平均</div>
            <div className="text-sm font-semibold">${stats.avg.toFixed(0)}</div>
          </div>
          <div className="rounded-[var(--radius)] border bg-background p-2">
            <div className="text-xs text-muted-foreground">30 天變動</div>
            <div className="text-sm font-semibold">{formatPct(stats.change30d)}</div>
          </div>
          <div className="rounded-[var(--radius)] border bg-background p-2">
            <div className="text-xs text-muted-foreground">溢價率</div>
            <div className="text-sm font-semibold">
              {officialPrice ? formatPct(stats.premium) : "—"}
            </div>
          </div>
        </div>

        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{ left: 8, right: 8, top: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => String(v).slice(5)}
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fontSize: 11 }} width={36} />
              <Tooltip
                formatter={(value) => [`$${Number(value).toFixed(0)}`, "成交價"]}
                labelFormatter={(label) => `日期：${label}`}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

