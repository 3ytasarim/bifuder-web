import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, ExternalLink } from "lucide-react";
import { trTarih } from "@/lib/utils";
import type { Mevzuat } from "@/types/database";

export const metadata = { title: "Mevzuat" };

export default async function MevzuatPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("mevzuat")
    .select("*")
    .eq("aktif", true)
    .order("yayim_tarihi", { ascending: false });

  const mevzuatlar = (data ?? []) as Mevzuat[];

  const disLinkler = [
    { label: "Mevzuat Bilgi Sistemi", href: "https://www.mevzuat.gov.tr" },
    { label: "Resmî Gazete", href: "https://www.resmigazete.gov.tr" },
    { label: "Sağlık Bakanlığı", href: "https://www.saglik.gov.tr" },
    { label: "Tarım ve Orman Bakanlığı", href: "https://www.tarimorman.gov.tr" },
  ];

  return (
    <>
      <PageBanner title="Mevzuat" crumbs={[{ label: "Mevzuat" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <h4 className="text-xl font-bold text-bifuder-navy-dark mb-6 flex items-center gap-2">
                <FileText className="h-5 w-5 text-bifuder-green-dark" />
                Yönetmelikler ve Mevzuat Listesi
              </h4>

              {mevzuatlar.length === 0 ? (
                <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-4">
                  Henüz eklenmiş mevzuat bulunmamaktadır.
                </div>
              ) : (
                <div className="space-y-3">
                  {mevzuatlar.map((m) => (
                    <div key={m.id} className="bg-white p-4 md:p-5 rounded-r-md border border-l-4 border-l-bifuder-green hover:border-l-bifuder-navy hover:shadow-sm transition-all flex flex-col sm:flex-row items-start gap-4">
                      <div className="w-12 h-12 bg-bifuder-cream text-bifuder-navy rounded flex items-center justify-center text-xl shrink-0">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h6 className="font-semibold text-bifuder-navy-dark mb-1.5">{m.baslik}</h6>
                        <div className="text-xs text-gray-600 flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">{m.kategori}</Badge>
                          {m.yayim_tarihi && <span>· {trTarih(m.yayim_tarihi)}</span>}
                        </div>
                        {m.aciklama && <p className="text-sm text-gray-600 mt-2">{m.aciklama}</p>}
                      </div>
                      {m.dosya_url ? (
                        <a href={m.dosya_url} target="_blank" rel="noreferrer" className="bg-bifuder-navy hover:bg-bifuder-navy-dark text-white px-4 py-2 rounded text-sm font-semibold flex items-center gap-1 shrink-0">
                          <Download className="h-4 w-4" /> İndir
                        </a>
                      ) : m.dis_link ? (
                        <a href={m.dis_link} target="_blank" rel="noreferrer" className="bg-bifuder-navy hover:bg-bifuder-navy-dark text-white px-4 py-2 rounded text-sm font-semibold flex items-center gap-1 shrink-0">
                          <ExternalLink className="h-4 w-4" /> Görüntüle
                        </a>
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <aside>
              <div className="bg-white rounded-lg border overflow-hidden">
                <h5 className="bg-bifuder-navy text-white px-5 py-3.5 font-semibold border-b-4 border-bifuder-green text-base">
                  Dış Bağlantılar
                </h5>
                <ul className="p-4">
                  {disLinkler.map((l) => (
                    <li key={l.href} className="border-b last:border-0">
                      <a href={l.href} target="_blank" rel="noreferrer" className="block py-2.5 text-sm hover:text-bifuder-navy hover:pl-2 transition-all">
                        <span className="text-bifuder-green mr-2 font-bold">›</span>
                        {l.label}
                      </a>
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
