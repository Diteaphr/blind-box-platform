"use client";

import { useMemo } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PriceChartProps {
  itemId: string;
  officialPrice: number;
}

export function PriceChart({ itemId, officialPrice }: PriceChartProps) {
  // Generate mock prices for 30 days
  const data = useMemo(() => {
    const arr = [];
    const today = new Date();
    for (let i = 30; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const isHidden = itemId === "i2";
      // mock price fluctuation
      const base = isHidden ? officialPrice * 12 : officialPrice * 0.8;
      const noise = (Math.random() - 0.5) * (isHidden ? 150 : 20);
      arr.push({
        date: `${d.getMonth() + 1}/${d.getDate()}`,
        price: Math.max(0, Math.floor(base + noise)),
      });
    }
    return arr;
  }, [itemId, officialPrice]);

  const latestPrice = data[data.length - 1].price;
  const premiumRate = ((latestPrice - officialPrice) / officialPrice) * 100;

  return (
    <Card className="mt-6 border shadow bg-secondary/10">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold flex justify-between items-center">
          <span>歷史行情 (30天)</span>
          <span className="text-2xl text-[#FF4D94] font-mono">¥{latestPrice}</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground flex justify-between">
          <span>官方原價: ¥{officialPrice}</span>
          <span className={`font-semibold ${premiumRate >= 0 ? "text-green-500" : "text-red-500"}`}>
            溢價率: {premiumRate >= 0 ? "+" : ""}{premiumRate.toFixed(2)}%
          </span>
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF4D94" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FF4D94" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `¥${val}`} />
              <RechartsTooltip
                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                labelStyle={{ fontWeight: "bold", color: "#666" }}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#FF4D94"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPrice)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
