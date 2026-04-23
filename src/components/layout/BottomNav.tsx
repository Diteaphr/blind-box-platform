"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Search, Box, User } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "首頁", icon: BookOpen },
  { href: "/search", label: "搜尋", icon: Search },
  { href: "/inventory", label: "清單", icon: Box },
  { href: "/profile", label: "我的", icon: User },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70"
      aria-label="底部導覽列"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-4 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs text-muted-foreground transition-colors",
                active && "text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-2xl border border-transparent",
                  active && "bg-primary/10 text-primary border-primary/20",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className={cn(active && "font-medium")}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

