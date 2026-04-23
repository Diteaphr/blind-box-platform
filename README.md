## 盲盒交易助手（Blind Box Trading Platform）

一個專注於解決盲盒二級市場資訊不透明的 **Mobile-first PWA**：提供「圖鑑（品牌 → 系列 → 角色）」與「行情追蹤」的基礎架構，並支援 **離線瀏覽已快取內容**。

### 技術棧

- **Next.js App Router**（目前專案版本：Next `16.x`）
- **Tailwind CSS v4**
- **Serwist（`@serwist/next`）**：PWA/Service Worker
- **Supabase**：資料庫 + Auth（後續 Phase 2/7）
- **Recharts**：行情折線圖（Phase 6）

### 已完成（本階段）

- **PWA 基礎**
  - `src/app/manifest.ts`：Web App Manifest（主題色 `#FF4D94`）
  - `src/app/sw.ts`：Service Worker（HTML / 圖片 / JSON 快取策略 + `/~offline` fallback）
  - `public/pwa/*`：PWA icons（目前為 SVG）
  - `next.config.ts`：Serwist build 整合，產出 `public/sw.js`
- **全局 UI**
  - `src/app/globals.css`：潮流黑 + 電粉色 design tokens（shadcn 風格）
  - `src/components/layout/BottomNav.tsx`：底部導覽（Home / Search / Inventory / Profile）
- **Handbook/行情骨架**
  - `/brands`、`/series/[id]`、`/items/[id]` 路由已建立
  - `src/components/market/PriceChart.tsx`：Recharts 行情圖（目前用 mock points）
- **Supabase Migration 骨架**
  - `supabase/migrations/0000_initial_schema.sql`
- **Mock Data**
  - `src/lib/mock.json`
  - `supabase/seed/0000_mock_data.sql`
  - `public/mock/**`：示例用圖鑑封面/商品圖片（自製 SVG，無授權風險）

### 開發啟動

安裝依賴：

```bash
npm i
```

啟動開發（Next 16 預設 Turbopack，但 Serwist classic 需要 webpack，所以這裡強制使用 webpack）：

```bash
npm run dev
```

建置（強制 webpack，Serwist 會在 build 期間產出 `public/sw.js`）：

```bash
npm run build
```

### PWA 驗證（重要）

- **安裝提示（Add to Home Screen）**：通常需要 HTTPS；本機 `localhost` 多數瀏覽器視為安全來源。
- **Service Worker 只在 production 啟用**：本專案設定 `NODE_ENV !== "production"` 時停用 SW 註冊。
- **離線頁**：若離線且頁面未快取，會回到 `/~offline`。

建議流程：

```bash
npm run build
npm run start
```

然後用瀏覽器 DevTools → Application：
- 檢查 **Service Workers** 是否註冊 `sw.js`
- 勾選 **Offline** 測試已瀏覽過的頁面是否可讀

### 專案路由（目前）

- **`/`**：首頁（快速入口）
- **`/brands`**：品牌
- **`/series/[id]`**：系列（mock）
- **`/items/[id]`**：角色詳情（含行情圖 mock）
- **`/search`**：搜尋頁骨架 + Skeleton
- **`/inventory`**：清單頁骨架（延後登入策略）
- **`/profile`**：個人頁骨架
- **`/~offline`**：離線 fallback

### 下一步（對照你的 Phase）

- **Phase 2**：把 `supabase/migrations/0000_initial_schema.sql` 拆細 + RLS policies + 匯入 `mock.json`
- **Mock 匯入（Supabase）**：先執行 migration，再在 SQL editor 執行 `supabase/seed/0000_mock_data.sql`
- **Phase 4**：用 TanStack Query 串 Supabase，並配合 SW 做圖鑑離線瀏覽
- **Phase 5/6**：Autocomplete 搜尋/篩選 + 行情統計（平均、溢價率、24H 變動）
- **Phase 7**：Supabase Auth（延後登入）+ Inventory 實作
