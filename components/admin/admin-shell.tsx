"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Globe, UserCircle, LogOut } from "lucide-react";
import { cikisYap } from "@/app/admin/(auth)/login/actions";
import { AdminSidebar } from "./sidebar";

export function AdminShell({
  children,
  email,
  baslik,
}: {
  children: React.ReactNode;
  email: string;
  baslik: string;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-bifuder-cream">
      <AdminSidebar open={sidebarOpen} />

      {/* Mobil overlay */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="bg-white border-b px-4 md:px-6 py-3.5 flex justify-between items-center sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-1.5 rounded hover:bg-gray-100"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <h4 className="text-base md:text-lg font-semibold text-bifuder-navy-dark">{baslik}</h4>
          </div>
          <div className="flex items-center gap-3 md:gap-5 text-sm">
            <Link
              href="/"
              target="_blank"
              className="hidden md:inline-flex items-center gap-1 text-gray-700 hover:text-bifuder-navy"
            >
              <Globe className="h-4 w-4" /> Siteyi Görüntüle
            </Link>
            <span className="hidden md:inline text-gray-300">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-gray-700">
              <UserCircle className="h-4 w-4" /> {email}
            </span>
            <form action={cikisYap}>
              <button type="submit" className="text-red-600 hover:text-red-700 flex items-center gap-1">
                <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Çıkış</span>
              </button>
            </form>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
