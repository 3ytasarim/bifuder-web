import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import { Badge } from "@/components/ui/badge";
import { trTarih, kisalt } from "@/lib/utils";
import type { Haber } from "@/types/database";

export const metadata = { title: "Haberler ve Blog" };

export default async function HaberlerPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("haberler")
    .select("*")
    .eq("aktif", true)
    .order("tarih", { ascending: false });

  const haberler = (data ?? []) as Haber[];

  return (
    <>
      <PageBanner title="Haberler ve Blog" crumbs={[{ label: "Haberler ve Blog" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {haberler.length === 0 ? (
            <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-6 text-center">
              Henüz haber bulunmamaktadır.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {haberler.map((h) => (
                <Link key={h.id} href={`/haberler/${h.id}`} className="group">
                  <article className="bg-white rounded-lg border overflow-hidden hover:shadow-lg hover:-translate-y-1 hover:border-bifuder-green-light transition-all h-full flex flex-col">
                    <div className="relative h-48 bg-bifuder-cream overflow-hidden">
                      {h.gorsel_url ? (
                        <Image
                          src={h.gorsel_url}
                          alt={h.baslik}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-bifuder-navy-dark to-bifuder-navy flex items-center justify-center">
                          <Newspaper className="h-16 w-16 text-bifuder-blue opacity-70" />
                        </div>
                      )}
                      <Badge className="absolute top-3 left-3">{h.kategori}</Badge>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="text-xs text-bifuder-green-dark font-semibold flex items-center gap-1 mb-2">
                        <Calendar className="h-3 w-3" /> {trTarih(h.tarih)}
                      </div>
                      <h5 className="font-semibold text-bifuder-navy-dark mb-2 leading-snug group-hover:text-bifuder-navy">
                        {h.baslik}
                      </h5>
                      <p className="text-sm text-gray-600 flex-1">{kisalt(h.ozet || h.icerik, 130)}</p>
                      <span className="text-bifuder-green-dark font-semibold text-sm mt-3 flex items-center gap-1 group-hover:gap-2 transition-all">
                        Devamını Oku <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
