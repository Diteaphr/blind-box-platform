import mockData from "@/lib/mock.json";
import Link from "next/link";
import { Search, ChevronLeft } from "lucide-react";

export default async function BrandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brand = mockData.brands.find((b) => b.id === id);
  const seriesList = mockData.series.filter((s) => s.brand_id === id);

  if (!brand) return <div className="p-4 text-white text-center">找不到品牌</div>;

  return (
    <div className="bg-[#121212] min-h-screen text-white p-4">
      <header className="flex items-center justify-between mb-4 sticky top-0 bg-[#121212] z-10 py-2">
        <Link href="/" className="p-2 -ml-2 text-white/90">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-[17px] font-bold tracking-widest">{brand.name} 的所有IP</h1>
        <div className="w-10"></div>{/* Placeholder for centering */}
      </header>

      {/* Search Input */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1e1e1e] rounded-full text-sm text-muted-foreground mb-6">
        <Search className="w-4 h-4 opacity-50" />
        <input 
          type="text" 
          placeholder="搜尋IP" 
          className="bg-transparent border-none outline-none w-full text-white placeholder:text-muted-foreground opacity-70"
        />
      </div>

      {/* Screenshot 2 grid layout (4 columns) */}
      <div className="grid grid-cols-4 gap-x-3 gap-y-6 px-1">
        {seriesList.map((series) => (
          <Link key={series.id} href={`/series/${series.id}`} className="flex flex-col items-center group">
            <div className="w-full aspect-square bg-[#2a2a2a] rounded-[16px] overflow-hidden mb-2 relative">
               <img src={series.cover_image} alt={series.name} className="w-full h-full object-cover grayscale-[0.2] transition-transform group-hover:scale-105" />
            </div>
            <h3 className="text-xs font-bold uppercase truncate max-w-full tracking-tighter text-[#e0e0e0]">{series.name}</h3>
          </Link>
        ))}
        {/* Placeholder for "其他 IP" logic */}
        <div className="flex flex-col items-center">
            <div className="w-full aspect-square bg-white rounded-[16px] overflow-hidden mb-2 relative flex items-center justify-center">
              <span className="text-[#FF0000] font-extrabold text-[10px]">POP MART</span>
            </div>
            <h3 className="text-xs font-bold uppercase truncate max-w-[50px] tracking-tighter text-[#e0e0e0]">其他 IP</h3>
        </div>
      </div>
    </div>
  );
}
