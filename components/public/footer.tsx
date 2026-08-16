import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MapPin, Phone, Smartphone, Mail } from "lucide-react";
import { getAyarlar } from "@/lib/ayarlar";

export async function PublicFooter() {
  const ayarlar = await getAyarlar();

  const hizliErisim = [
    { label: "Kuruluş ve Kurucular", href: "/kurulus" },
    { label: "Misyon & Vizyon", href: "/misyon-vizyon" },
    { label: "Duyurular", href: "/duyurular" },
    { label: "Mevzuat", href: "/mevzuat" },
    { label: "İletişim", href: "/iletisim" },
  ];

  const ruhsatli = [
    { label: "Genel Fumigasyon", href: "/ruhsatli-fumigasyon" },
    { label: "Genel Biyosidal", href: "/ruhsatli-biyosidal" },
    { label: "Üyelerimiz", href: "/uyeler" },
    { label: "Resmi Yazışmalar", href: "/resmi-yazismalar" },
    { label: "Haberler & Blog", href: "/haberler" },
  ];

  return (
    <footer className="bg-bifuder-navy-dark text-gray-300 mt-16 border-t-4 border-bifuder-green">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <Image src="/images/logo.png" alt="BİFUDER" width={100} height={100} className="h-20 w-auto mb-4" />
            <p className="text-sm leading-relaxed">
              {ayarlar.site_tam_adi}, sektörde halk sağlığının korunması ve mesleki standartların yükseltilmesi amacıyla faaliyet gösteren resmi bir sivil toplum kuruluşudur.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-white font-semibold mb-4 pb-2 border-b-2 border-bifuder-green inline-block">
              Hızlı Erişim
            </h5>
            <ul className="space-y-2 text-sm">
              {hizliErisim.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center gap-2 hover:text-bifuder-blue">
                    <ChevronRight className="h-3 w-3 text-bifuder-blue" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-white font-semibold mb-4 pb-2 border-b-2 border-bifuder-green inline-block">
              Ruhsatlı Firmalar
            </h5>
            <ul className="space-y-2 text-sm">
              {ruhsatli.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-center gap-2 hover:text-bifuder-blue">
                    <ChevronRight className="h-3 w-3 text-bifuder-blue" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-white font-semibold mb-4 pb-2 border-b-2 border-bifuder-green inline-block">
              İletişim
            </h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-bifuder-blue mt-0.5 shrink-0" />
                <span>{ayarlar.iletisim_adres}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-bifuder-blue" />
                {ayarlar.iletisim_tel}
              </li>
              <li className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-bifuder-blue" />
                {ayarlar.iletisim_cep}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-bifuder-blue" />
                <a href={`mailto:${ayarlar.iletisim_email}`} className="hover:text-bifuder-blue break-all">
                  {ayarlar.iletisim_email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h5 className="text-white font-semibold mb-4 pb-2 border-b-2 border-bifuder-green inline-block">
              Önerilen Yazılım
            </h5>
            <a href="https://pestshield.com.tr/" target="_blank" rel="noreferrer" className="block bg-white/5 hover:bg-white/10 rounded-lg p-4 transition-colors group">
              <div className="bg-white rounded p-3 mb-3 inline-block">
                <Image
                  src="/images/pestshield-logo.png"
                  alt="PestShield"
                  width={140}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-xs text-gray-300 leading-relaxed mb-2">
                Biyosidal uygulayıcılar için saha servis ve müşteri yönetim yazılımı
              </p>
              <span className="text-bifuder-green-light text-xs font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                pestshield.com.tr →
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="border-t border-white/10 mt-8 pt-6 mb-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
            <div className="flex items-center gap-3 text-xs text-gray-300">
              <Image
                src="/images/tc-logo.jpeg"
                alt="Türkiye Cumhuriyeti"
                width={120}
                height={120}
                unoptimized
                className="h-14 w-auto rounded"
              />
              <div className="text-left">
                <p className="font-semibold text-white text-sm">T.C. İçişleri Bakanlığı</p>
                <p className="text-[11px]">Sivil Toplumla İlişkiler Genel Müdürlüğü&apos;ne kayıtlıdır</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-white/15" />

            <div className="flex items-center gap-3 text-xs text-gray-300">
              <Image
                src="/images/sivil-toplum.png"
                alt="Sivil Toplum"
                width={120}
                height={120}
                unoptimized
                className="h-14 w-auto rounded"
              />
              <div className="text-left">
                <p className="font-semibold text-white text-sm">Resmi Sivil Toplum</p>
                <p className="text-[11px]">Kuruluşu (STK)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black/25 py-4 text-center text-xs">
        <p>
          © {new Date().getFullYear()} {ayarlar.site_tam_adi} · Tüm hakları saklıdır
        </p>
        <p className="mt-1.5">
          <Link href="/kvkk" className="text-bifuder-green-light hover:text-white hover:underline">
            KVKK Aydınlatma Metni
          </Link>
        </p>
      </div>
    </footer>
  );
}
