import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-6 py-2">
      <header className="flex items-center justify-between">
        <div className="flex flex-col">
          <p className="text-sm text-muted-foreground">盲盒交易助手</p>
          <h1 className="text-xl font-semibold tracking-tight">圖鑑與行情追蹤</h1>
        </div>
        <Link
          href="/brands"
          className="rounded-[var(--radius)] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          逛圖鑑
        </Link>
      </header>

      <div className="rounded-[calc(var(--radius)+8px)] border bg-card p-4">
        <p className="text-sm text-muted-foreground">快速入口</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Link
            href="/search"
            className="rounded-[var(--radius)] border bg-background px-4 py-3 text-sm font-medium hover:bg-accent"
          >
            搜尋角色 / 系列
          </Link>
          <Link
            href="/items/demo"
            className="rounded-[var(--radius)] border bg-background px-4 py-3 text-sm font-medium hover:bg-accent"
          >
            看一個示範詳情
          </Link>
        </div>
      </div>

      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between">
          <h2 className="text-base font-semibold">熱門系列</h2>
          <Link href="/brands" className="text-sm text-primary hover:underline">
            查看全部
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["LABUBU", "DIMOO", "MOLLY", "CRYBABY"].map((name) => (
            <Link
              key={name}
              href="/brands"
              className="rounded-[var(--radius)] border bg-card px-4 py-4 text-sm font-medium hover:bg-accent"
            >
              {name}
              <p className="mt-1 text-xs font-normal text-muted-foreground">
                點擊進入品牌/系列導覽
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
