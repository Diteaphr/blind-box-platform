import mockData from "@/lib/mock.json";
import Link from "next/link";
import { Search, ChevronLeft, Share, MoreHorizontal } from "lucide-react";

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const series = mockData.series.find((s) => s.id === id);
  const items = mockData.items.filter((item) => item.series_id === id);
  const products = mockData.products.filter((p) => items.map(i => i.id).includes(p.item_id || ""));

  if (!series) return <div className="p-4 text-white">Series not found</div>;

  return (
    <div className="bg-[#121212] min-h-screen text-white pb-20">
      {/* Head Navigation */}
      <header className="flex items-center gap-3 px-2 py-3 bg-[#121212] sticky top-0 z-20">
        <Link href={`/brands/${series.brand_id}`} className="p-2 -ml-1 text-white">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <div className="bg-red-600 text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter">POP MART</div>
        
        {/* Search */}
        <div className="flex-1 flex items-center gap-2 bg-[#1e1e1e] rounded-full px-3 py-1.5">
          <Search className="w-4 h-4 text-muted-foreground opacity-70" />
          <input 
            type="text" 
            placeholder={`在 ${series.name} 中搜尋`} 
            className="bg-transparent border-none outline-none w-full text-xs text-white placeholder:text-muted-foreground opacity-70"
          />
        </div>
        <button className="text-white/80 p-1"><Share className="w-5 h-5" /></button>
      </header>

      {/* Tabs */}
      <div className="flex items-center justify-between px-5 font-bold text-lg mb-4 mt-2">
        <div className="flex gap-6 relative">
          <div className="relative pb-1 cursor-pointer">
            圖鑑
            <div className="absolute -bottom-1 left-1/2 -transform-x-1/2 w-6 h-[4px] bg-[#FF4D94] rounded-full ml-[-12px]"></div>
          </div>
          <div className="text-gray-400 cursor-pointer pb-1">
            商品
          </div>
        </div>
        <button className="text-xs bg-[#2a2a2a] px-3 py-1.5 rounded-full text-gray-300 flex items-center gap-1">
          選取...
        </button>
      </div>

      {/* Sub Categories & Labels */}
      <div className="px-4 mb-4">
        {/* Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
           <div className="shrink-0 bg-[#222] border border-[#333] px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2">
             扭蛋/盒玩 <span className="text-gray-500 font-normal">1872</span> 
             <img src={series.cover_image} className="w-4 h-4 rounded" />
           </div>
           <div className="shrink-0 bg-[#1e1e1e] border border-transparent px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2 text-gray-400">
             文創小物 <span className="font-normal opacity-50">47</span>
           </div>
           <div className="shrink-0 bg-[#1e1e1e] border border-transparent px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2 text-gray-400">
             周邊 <span className="font-normal opacity-50">361</span>
           </div>
        </div>

        {/* IP Horizontal Scroll */}
        <div className="flex items-center gap-3 mt-2 overflow-x-auto no-scrollbar text-xs font-bold text-gray-400">
          <div className="font-medium text-gray-500 shrink-0 mr-1">IP</div>
          <div className="shrink-0">MOLLY</div>
          <div className="text-white shrink-0 bg-[#2a2a2a] px-2 py-0.5 rounded">DIMOO</div>
          <div className="shrink-0">LABUBU</div>
          <div className="shrink-0">SKULLPANDA</div>
          <div className="shrink-0">CRYBABY</div>
        </div>
      </div>

      {/* Sort Options */}
      <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-400 mb-2 border-t border-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <span className="text-[#c065f2] font-medium">依系列</span>
          <span>依建立時間</span>
          <span>最多人想要</span>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1 cursor-pointer"><input type="checkbox" className="accent-[#FF4D94] w-3.5 h-3.5 bg-transparent border-gray-600 rounded" /> 無系列</label>
          <label className="flex items-center gap-1 cursor-pointer"><input type="checkbox" className="accent-[#FF4D94] w-3.5 h-3.5 bg-transparent border-gray-600 rounded" /> 在售</label>
        </div>
      </div>

      {/* Grid: 2 Columns */}
      <div className="px-3 grid grid-cols-2 gap-2.5">
        {items.map((item) => (
          <Link key={item.id} href={`/items/${item.id}`} className="bg-transparent flex flex-col items-center">
            {/* Image Box */}
            <div className="w-full aspect-square bg-[#1a1a1a] rounded-xl overflow-hidden relative border border-[#2a2a2a]">
               <div className="absolute top-1 left-1 bg-red-600 text-white text-[8px] font-black px-1 py-0.5 rounded sm:px-1.5 uppercase">POP MART</div>
               <img src={item.image_url} alt={item.name} className="w-full h-full object-cover scale-95 origin-bottom" />
            </div>
            
            {/* Text details */}
            <div className="pt-2 w-full px-1 text-center">
              <h4 className="text-[12px] text-gray-400 truncate mb-0.5">{series.name}</h4>
              <p className="text-[13px] font-bold leading-tight text-white mb-1.5 break-words line-clamp-2">
                {series.name} 歡迎來到月球表面系列 {item.name}
              </p>
              <div className="text-[11px] text-gray-400 font-medium flex items-center justify-center gap-1">
                {item.wants > 0 && <span>{item.wants} 人想要</span>}
                {item.id === "i1" && <span className="ml-2">1 人在賣</span>}
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
