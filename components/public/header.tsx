import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { getAyarlar } from "@/lib/ayarlar";
import { PublicNav } from "./public-nav";

export async function PublicHeader() {
  const ayarlar = await getAyarlar();

  return (
    <>
      {/* Üst Bar */}
      <div className="bg-bifuder-navy-dark text-gray-200 text-xs border-b-2 border-bifuder-green">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-2">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-bifuder-blue shrink-0" />
              <span>T.C. İçişleri Bakanlığı&apos;na kayıtlıdır</span>
            </span>
            <div className="flex items-center gap-3 md:gap-4 text-[10px] md:text-xs">
              <a href={`tel:${ayarlar.iletisim_tel}`} className="flex items-center gap-1 hover:text-bifuder-blue">
                <Phone className="h-3 w-3 text-bifuder-blue" />
                {ayarlar.iletisim_tel}
              </a>
              <a href={`mailto:${ayarlar.iletisim_email}`} className="hidden sm:flex items-center gap-1 hover:text-bifuder-blue">
                <Mail className="h-3 w-3 text-bifuder-blue" />
                {ayarlar.iletisim_email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Ana Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 md:gap-4 group">
              <Image
                src="/images/logo.png"
                alt="BİFUDER Logo"
                width={120}
                height={120}
                priority
                className="h-16 md:h-24 w-auto"
              />
              <div className="block">
                <h1 className="text-sm md:text-xl font-bold text-bifuder-navy-dark leading-tight line-clamp-2">
                  {ayarlar.site_tam_adi}
                </h1>
                <p className="text-[10px] md:text-xs text-bifuder-green-dark uppercase tracking-wider mt-0.5 md:mt-1">
                  BİFUDER · Resmi Web Sitesi
                </p>
              </div>
            </Link>
            <div className="hidden md:block text-right">
              <p className="text-xs text-gray-500">{ayarlar.baskan_unvan}</p>
              <p className="text-sm font-bold text-bifuder-navy">{ayarlar.baskan_ad}</p>
            </div>
          </div>
        </div>
      </header>

      <PublicNav />
    </>
  );
}
