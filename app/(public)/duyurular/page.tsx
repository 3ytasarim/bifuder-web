import Link from "next/link";
import { Paperclip } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import { tarihParcala, kisalt } from "@/lib/utils";
import type { Duyuru } from "@/types/database";

export const metadata = { title: "Duyurular" };

export default async function DuyurularPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("duyurular")
    .select("*")
    .eq("aktif", true)
    .order("tarih", { ascending: false });

  const duyurular = (data ?? []) as Duyuru[];

  return (
    <>
      <PageBanner title="Duyurular" crumbs={[{ label: "Duyurular" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              {duyurular.length === 0 ? (
                <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-4">
                  Henüz aktif duyuru bulunmamaktadır.
                </div>
              ) : (
                <div className="space-y-3">
                  {duyurular.map((d) => {
                    const t = tarihParcala(d.tarih);
                    return (
                      <Link key={d.id} href={`/duyurular/${d.id}`} className="block group">
                        <div className="bg-white p-5 border-l-4 border-bifuder-green rounded-r-md hover:border-bifuder-navy hover:shadow-md hover:translate-x-1 transition-all flex gap-5">
                          <div className="bg-bifuder-cream text-bifuder-navy-dark rounded p-3 min-w-[70px] text-center shrink-0">
                            <div className="text-2xl font-bold leading-none">{t.gun}</div>
                            <div className="text-[11px] uppercase tracking-wider mt-1 font-semibold">{t.ay}</div>
                            <div className="text-[11px] text-gray-500">{t.yil}</div>
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-bifuder-navy-dark group-hover:text-bifuder-navy mb-1.5 leading-snug">
                              {d.baslik}
                            </h5>
                            <p className="text-sm text-gray-600">{kisalt(d.ozet || d.icerik, 200)}</p>
                            {d.dosya_url && (
                              <p className="mt-2 text-xs text-bifuder-green-dark font-semibold flex items-center gap-1">
                                <Paperclip className="h-3 w-3" /> Ek dosya mevcut
                              </p>
                            )}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <aside>
              <div className="bg-white rounded-lg border overflow-hidden">
                <h5 className="bg-bifuder-navy text-white px-5 py-3.5 font-semibold border-b-4 border-bifuder-green text-base">
                  Hızlı Menü
                </h5>
                <ul className="p-4">
                  {[
                    { label: "Tüm Duyurular", href: "/duyurular" },
                    { label: "Haberler & Blog", href: "/haberler" },
                    { label: "Mevzuat", href: "/mevzuat" },
                    { label: "Resmi Yazışmalar", href: "/resmi-yazismalar" },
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
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
