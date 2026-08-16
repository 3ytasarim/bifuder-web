"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Megaphone,
  Newspaper,
  FileText,
  GalleryHorizontal,
  Users,
  UserCog,
  Wallet,
  ClipboardCheck,
  Droplet,
  BookOpen,
  FileSignature,
  MessageSquare,
  Settings,
  Key,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";

type MenuItem = {
  section?: string;
  items: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[];
};

const menu: MenuItem[] = [
  {
    items: [{ label: "Gösterge Paneli", href: "/admin/dashboard", icon: LayoutDashboard }],
  },
  {
    section: "İçerik",
    items: [
      { label: "Slider", href: "/admin/slider", icon: GalleryHorizontal },
      { label: "Duyurular", href: "/admin/duyurular", icon: Megaphone },
      { label: "Haberler & Blog", href: "/admin/haberler", icon: Newspaper },
      { label: "Sayfalar", href: "/admin/sayfalar", icon: FileText },
    ],
  },
  {
    section: "Üyeler & Firmalar",
    items: [
      { label: "Yönetim Kurulu", href: "/admin/yonetim-kurulu", icon: UserCog },
      { label: "Üyeler", href: "/admin/uyeler", icon: Users },
      { label: "Ruhs. Fumigasyon", href: "/admin/firmalar-fumigasyon", icon: ClipboardCheck },
      { label: "Ruhs. Biyosidal", href: "/admin/firmalar-biyosidal", icon: Droplet },
      { label: "Sertifikalar", href: "/admin/sertifikalar", icon: Award },
    ],
  },
  {
    section: "Mali İşler",
    items: [
      { label: "Aidatlar", href: "/admin/aidatlar", icon: Wallet },
    ],
  },
  {
    section: "Belgeler",
    items: [
      { label: "Mevzuat", href: "/admin/mevzuat", icon: BookOpen },
      { label: "Resmi Yazışmalar", href: "/admin/resmi-yazismalar", icon: FileSignature },
    ],
  },
  {
    section: "İletişim",
    items: [{ label: "Gelen Mesajlar", href: "/admin/mesajlar", icon: MessageSquare }],
  },
  {
    section: "Sistem",
    items: [
      { label: "Site Ayarları", href: "/admin/ayarlar", icon: Settings },
      { label: "Şifre Değiştir", href: "/admin/sifre-degistir", icon: Key },
    ],
  },
];

export function AdminSidebar({ open }: { open: boolean }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed md:sticky top-0 left-0 h-screen w-64 bg-bifuder-navy-dark text-white z-40 transition-transform overflow-y-auto shrink-0",
        open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}
    >
      <div className="p-5 text-center bg-black/15 border-b border-white/10">
        <Image src="/images/logo.png" alt="BİFUDER" width={80} height={80} className="h-16 w-auto mx-auto" />
        <h5 className="text-white mt-2 font-semibold tracking-wide">BİFUDER</h5>
        <small className="text-bifuder-blue text-[10px] uppercase tracking-widest">Yönetim Paneli</small>
      </div>

      <nav className="py-3">
        {menu.map((group, idx) => (
          <div key={idx}>
            {group.section && (
              <div className="px-5 pt-4 pb-1 text-[10px] uppercase tracking-widest text-white/40">
                {group.section}
              </div>
            )}
            <ul>
              {group.items.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-5 py-2.5 text-sm border-l-4 border-transparent transition-all",
                        active
                          ? "bg-bifuder-navy text-white border-bifuder-green"
                          : "text-gray-300 hover:bg-bifuder-navy hover:text-white"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
