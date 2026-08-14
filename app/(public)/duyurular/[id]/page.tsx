import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Download } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import { Button } from "@/components/ui/button";
import { trTarih, kisalt } from "@/lib/utils";
import type { Duyuru } from "@/types/database";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("duyurular").select("baslik").eq("id", id).single();
  return { title: data?.baslik ?? "Duyuru" };
}

export default async function DuyuruDetayPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("duyurular")
    .select("*")
    .eq("id", id)
    .eq("aktif", true)
    .single();

  if (!data) notFound();
  const duyuru = data as Duyuru;

  const { data: digerler } = await supabase
    .from("duyurular")
    .select("id, baslik")
    .eq("aktif", true)
    .neq("id", id)
    .order("tarih", { ascending: false })
    .limit(5);

  return (
    <>
      <PageBanner
        title="Duyuru Detayı"
        crumbs={[
          { label: "Duyurular", href: "/duyurular" },
          { label: kisalt(duyuru.baslik, 50) },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <article className="lg:col-span-3">
              <div className="bg-white p-8 rounded-lg border shadow-sm">
                <div className="text-sm text-bifuder-gold-dark font-semibold flex items-center gap-2 mb-3">
                  <Calendar className="h-4 w-4" />
                  {trTarih(duyuru.tarih)}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-bifuder-green-dark mb-5">
                  {duyuru.baslik}
                </h1>
                {duyuru.ozet && (
                  <>
                    <p className="text-lg text-gray-600 leading-relaxed">{duyuru.ozet}</p>
                    <hr className="my-5" />
                  </>
                )}
                {duyuru.icerik && (
                  <div className="prose-content" dangerouslySetInnerHTML={{ __html: duyuru.icerik }} />
                )}
                {duyuru.dosya_url && (
                  <div className="mt-6 pt-6 border-t">
                    <Button asChild>
                      <a href={duyuru.dosya_url} target="_blank" rel="noreferrer">
                        <Download className="mr-1" /> Eki İndir
                      </a>
                    </Button>
                  </div>
                )}
                <div className="mt-8">
                  <Link href="/duyurular" className="text-bifuder-gold-dark font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">
                    <ArrowLeft className="h-4 w-4" /> Tüm Duyurulara Dön
                  </Link>
                </div>
              </div>
            </article>

            <aside>
              <div className="bg-white rounded-lg border overflow-hidden">
                <h5 className="bg-bifuder-green text-white px-5 py-3.5 font-semibold border-b-4 border-bifuder-gold text-base">
                  Diğer Duyurular
                </h5>
                <ul className="p-4">
                  {digerler?.map((d) => (
                    <li key={d.id} className="border-b last:border-0">
                      <Link href={`/duyurular/${d.id}`} className="block py-2.5 text-sm hover:text-bifuder-green hover:pl-2 transition-all">
                        <span className="text-bifuder-gold mr-2 font-bold">›</span>
                        {kisalt(d.baslik, 60)}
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
