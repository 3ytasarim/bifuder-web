import { createClient } from "@/lib/supabase/server";
import { getAyarlar } from "@/lib/ayarlar";
import { PageBanner } from "@/components/public/page-banner";
import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";
import type { Sayfa } from "@/types/database";

export const metadata = { title: "Kuruluş ve Kurucular" };

export default async function KurulusPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("sayfalar").select("*").eq("slug", "kurulus").single();
  const sayfa = data as Sayfa | null;
  const ayarlar = await getAyarlar();

  return (
    <>
      <PageBanner
        title={sayfa?.baslik ?? "Kuruluş ve Kurucular"}
        crumbs={[{ label: "Kurumsal" }, { label: "Kuruluş ve Kurucular" }]}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="prose-content" dangerouslySetInnerHTML={{ __html: sayfa?.icerik ?? "<p>İçerik hazırlanıyor.</p>" }} />
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-white rounded-lg border overflow-hidden">
                <h5 className="bg-bifuder-navy text-white px-5 py-3.5 font-semibold border-b-4 border-bifuder-green text-base">
                  Kurumsal
                </h5>
                <ul className="p-4">
                  {[
                    { label: "Kuruluş ve Kurucular", href: "/kurulus" },
                    { label: "Misyon ve Vizyon", href: "/misyon-vizyon" },
                    { label: "Üyelerimiz", href: "/uyeler" },
                    { label: "İletişim", href: "/iletisim" },
                  ].map((l) => (
                    <li key={l.href} className="border-b last:border-0">
                      <Link href={l.href} className="block py-2.5 text-sm hover:text-bifuder-navy hover:pl-2 transition-all">
                        <span className="text-bifuder-green mr-2 font-bold">›</span>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-lg border overflow-hidden">
                <h5 className="bg-bifuder-navy text-white px-5 py-3.5 font-semibold border-b-4 border-bifuder-green text-base">
                  İletişim
                </h5>
                <div className="p-5 space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-bifuder-green mt-0.5 shrink-0" />
                    <span>{ayarlar.iletisim_adres}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-bifuder-green" />
                    {ayarlar.iletisim_tel}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-bifuder-green" />
                    <a href={`mailto:${ayarlar.iletisim_email}`} className="break-all hover:text-bifuder-navy">
                      {ayarlar.iletisim_email}
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
