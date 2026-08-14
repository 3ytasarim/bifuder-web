import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Info } from "lucide-react";
import { trTarih } from "@/lib/utils";
import type { ResmiYazisma } from "@/types/database";

export const metadata = { title: "Resmi Yazışmalar" };

export default async function ResmiYazismalarPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("resmi_yazismalar")
    .select("*")
    .eq("aktif", true)
    .order("yazi_tarihi", { ascending: false });

  const yazismalar = (data ?? []) as ResmiYazisma[];

  return (
    <>
      <PageBanner title="Resmi Yazışmalar" crumbs={[{ label: "Resmi Yazışmalar" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white p-5 rounded-lg border shadow-sm mb-6 flex items-start gap-3">
            <Info className="h-5 w-5 text-bifuder-green-dark shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              Bu sayfada derneğimizin kamu kurum ve kuruluşları ile gerçekleştirdiği resmi yazışmaların kamuya açık örnekleri yer almaktadır.
            </p>
          </div>

          {yazismalar.length === 0 ? (
            <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-6 text-center">
              Henüz yayınlanmış resmi yazışma bulunmamaktadır.
            </div>
          ) : (
            <div className="space-y-3">
              {yazismalar.map((y) => (
                <div key={y.id} className="bg-white p-4 md:p-5 rounded-r-md border border-l-4 border-l-bifuder-green hover:border-l-bifuder-navy hover:shadow-sm transition-all flex flex-col sm:flex-row items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 text-bifuder-green-dark rounded flex items-center justify-center shrink-0">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h6 className="font-semibold text-bifuder-navy-dark mb-1.5">{y.baslik}</h6>
                    <div className="text-xs text-gray-600 flex flex-wrap items-center gap-2">
                      {y.kurum && <Badge variant="secondary">{y.kurum}</Badge>}
                      {y.yazi_tarihi && <span>· {trTarih(y.yazi_tarihi)}</span>}
                    </div>
                    {y.aciklama && <p className="text-sm text-gray-600 mt-2">{y.aciklama}</p>}
                  </div>
                  {y.dosya_url && (
                    <a href={y.dosya_url} target="_blank" rel="noreferrer" className="bg-bifuder-navy hover:bg-bifuder-navy-dark text-white px-4 py-2 rounded text-sm font-semibold flex items-center gap-1 shrink-0">
                      <Download className="h-4 w-4" /> Görüntüle
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
