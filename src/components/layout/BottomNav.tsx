"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Library, User } from "lucide-react";

export function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "首頁", icon: Home },
    { href: "/search", label: "搜尋", icon: Search },
    { href: "/inventory", label: "清單", icon: Library },
    { href: "/profile", label: "我的", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-[68px] items-center justify-around border-t border-t-[#222] bg-[#121212] px-4 pb-2 sm:hidden">
      {links.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-1 ${
              isActive ? "text-[#FF4D94]" : "text-gray-500"
            }`}
          >
            <Icon size={24} className={isActive ? "fill-current" : ""} />
            <span className="text-[10px] font-extrabold tracking-wide">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
