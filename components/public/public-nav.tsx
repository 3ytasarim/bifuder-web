"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X, Home } from "lucide-react";
import { cn } from "@/lib/utils";

type MenuItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  children?: { label: string; href: string }[];
};

const menu: MenuItem[] = [
  { label: "Anasayfa", href: "/", icon: <Home className="h-4 w-4" /> },
  {
    label: "Kurumsal",
    children: [
      { label: "Kuruluş ve Kurucular", href: "/kurulus" },
      { label: "Misyon ve Vizyon", href: "/misyon-vizyon" },
      { label: "Yönetim Kurulu", href: "/yonetim-kurulu" },
    ],
  },
  { label: "Üyelerimiz", href: "/uyeler" },
  { label: "Duyurular", href: "/duyurular" },
  {
    label: "Ruhsatlı Firmalar",
    children: [
      { label: "Genel Fumigasyon", href: "/ruhsatli-fumigasyon" },
      { label: "Genel Biyosidal", href: "/ruhsatli-biyosidal" },
    ],
  },
  { label: "Mevzuat", href: "/mevzuat" },
  { label: "Haberler & Blog", href: "/haberler" },
  { label: "Resmi Yazışmalar", href: "/resmi-yazismalar" },
  { label: "İletişim", href: "/iletisim" },
];

export function PublicNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isParentActive = (children?: { href: string }[]) => {
    return children?.some((c) => pathname.startsWith(c.href)) ?? false;
  };

  return (
    <nav className="bg-bifuder-navy border-b-4 border-bifuder-green">
      <div className="container mx-auto px-4">
        {/* Mobile toggle */}
        <button
          className="md:hidden flex items-center justify-between w-full text-white py-3 px-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="flex items-center gap-2 font-medium">
            <Menu className="h-5 w-5" /> Menü
          </span>
          {mobileOpen ? <X className="h-5 w-5" /> : null}
        </button>

        {/* Desktop menu */}
        <ul className="hidden md:flex">
          {menu.map((item) => {
            const active = isActive(item.href) || isParentActive(item.children);
            return (
              <li key={item.label} className="relative group">
                {item.href ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-bifuder-navy-dark hover:text-bifuder-blue",
                      active && "bg-bifuder-navy-dark text-bifuder-blue"
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                ) : (
                  <button
                    className={cn(
                      "flex items-center gap-1 px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-bifuder-navy-dark hover:text-bifuder-blue",
                      active && "bg-bifuder-navy-dark text-bifuder-blue"
                    )}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                )}

                {item.children && (
                  <ul className="absolute left-0 top-full z-50 hidden min-w-[240px] bg-bifuder-navy-dark border-t-2 border-bifuder-green py-1.5 shadow-lg group-hover:block">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="block px-5 py-2.5 text-sm text-white hover:bg-bifuder-navy-light hover:text-bifuder-blue hover:pl-6 transition-all"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        {/* Mobile menu */}
        {mobileOpen && (
          <ul className="md:hidden pb-4 space-y-1">
            {menu.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-sm text-white hover:bg-bifuder-navy-dark rounded"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <div className="px-3 py-2 text-xs uppercase tracking-wider text-bifuder-blue">
                      {item.label}
                    </div>
                    {item.children?.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-6 py-2 text-sm text-white hover:bg-bifuder-navy-dark rounded"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
