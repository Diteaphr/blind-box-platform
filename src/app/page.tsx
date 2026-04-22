import mockData from "@/lib/mock.json";
import Link from "next/link";
import { Search, Hash } from "lucide-react";

export default function Home() {
  const { brands, series } = mockData;

  // For demonstration, we assume "探索星球" style layout is implemented here
  // But to stick closer to "泡泡瑪特 的所有 IP" (Screenshot 2), we will present it as the Explore page.
  return (
    <div className="flex h-screen overflow-hidden text-white pt-safe pb-16">
      {/* Left Sidebar (Categories) */}
      <div className="w-[85px] bg-[#121212] overflow-y-auto no-scrollbar border-r border-[#ffffff10] shrink-0">
        <div className="flex flex-col mb-4">
          <div className="py-4 text-center cursor-pointer text-xs text-[#FF4D94] border-l-2 border-[#FF4D94] font-bold bg-[#1e1e1e]">
            所有星球
          </div>
          <div className="py-4 text-center cursor-pointer text-xs text-muted-foreground hover:bg-[#1a1a1a]">
            KPOP
          </div>
          <div className="py-4 text-center cursor-pointer text-xs text-muted-foreground hover:bg-[#1a1a1a]">
            日系 IP
          </div>
          <div className="py-4 text-center cursor-pointer text-xs text-muted-foreground hover:bg-[#1a1a1a]">
            潮玩/玩偶
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 bg-[#0f0f0f] overflow-y-auto w-full p-4 relative">
        <header className="sticky top-0 z-10 bg-[#0f0f0f] pb-4">
          {/* Search bar mock */}
          <div className="flex items-center gap-2 px-3 py-2 bg-[#2a2a2a] rounded-full text-sm text-muted-foreground mb-4">
            <Search className="w-4 h-4" />
            <input 
              type="text" 
              placeholder="搜尋藝人或團體" 
              className="bg-transparent border-none outline-none w-full text-white placeholder-muted-foreground"
            />
          </div>
        </header>

        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2 items-center">
              <span className="bg-[#FF4D94] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">潮玩</span>
              <h2 className="font-bold text-lg">泡泡瑪特 (POP MART)</h2>
            </div>
            <Link href={`/brands/b1`} className="text-xs text-muted-foreground">查看更多</Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {series.slice(0, 6).map((s) => (
              <Link key={s.id} href={`/series/${s.id}`} className="flex flex-col items-center group">
                <div className="w-full aspect-square bg-[#222222] rounded-xl overflow-hidden mb-2 transition-transform group-hover:scale-95">
                  <img src={s.cover_image} alt={s.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-[11px] font-bold uppercase truncate w-full text-center">{s.name}</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">{(s.total_roles * 2.1).toFixed(1)}k 個關注</p>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
