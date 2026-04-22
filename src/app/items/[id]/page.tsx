"use client";

import mockData from "@/lib/mock.json";
import { ArrowLeft, CheckCircle2, BookmarkPlus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PriceChart } from "@/components/market/PriceChart";
import { use } from "react";

export default function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const item = mockData.items.find((item) => item.id === id);
  const series = mockData.series.find((s) => s.id === item?.series_id);

  if (!item || !series) return <div className="p-4">Item not found</div>;

  return (
    <div className="container mx-auto p-4 space-y-6 pb-24">
      <header className="flex items-center gap-4 mb-4">
        <Link href={`/series/${series.id}`}>
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="flex-1 truncate">
          <h1 className="text-xl font-bold tracking-tight">{item.name}</h1>
          <p className="text-xs text-muted-foreground">{series.name}</p>
        </div>
      </header>

      {/* Main image placeholder */}
      <div className="aspect-[3/4] bg-secondary/30 rounded-2xl flex items-center justify-center relative overflow-hidden border shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 w-full h-full pointer-events-none" />
        <span className="text-muted-foreground z-10 font-medium">Image: {item.image_url}</span>
        {item.type === "hidden" && (
           <div className="absolute top-4 right-4 bg-black/80 text-[#FF4D94] text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest backdrop-blur-md">
             Secret
           </div>
        )}
      </div>

      {/* Item info row */}
      <div className="flex justify-between items-center text-sm bg-secondary/20 p-4 rounded-xl shadow-inner-sm">
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground">稀有度</span>
          <span className="font-semibold text-lg">{item.rarity_rate}</span>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <span className="text-muted-foreground">官方原價</span>
          <span className="font-mono text-lg font-bold">¥{item.official_price}</span>
        </div>
      </div>

      {/* Price Chart */}
      <PriceChart itemId={item.id} officialPrice={item.official_price} />

      {/* Fixed bottom actions */}
      <div className="fixed bottom-[64px] sm:bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t flex gap-4 z-40">
        <Button variant="outline" className="flex-1 border-[#FF4D94] text-[#FF4D94] hover:bg-[#FF4D94]/10">
          <CheckCircle2 className="w-4 h-4 mr-2" />
          我擁有這款
        </Button>
        <Button className="flex-1 bg-[#FF4D94] hover:bg-[#FF4D94]/90 text-white">
           <BookmarkPlus className="w-4 h-4 mr-2" />
          我想買這款
        </Button>
      </div>
    </div>
  );
}
