import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import { Badge } from "@/components/ui/badge";
import { trTarih, kisalt } from "@/lib/utils";
import type { Haber } from "@/types/database";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("haberler").select("baslik").eq("id", id).single();
  return { title: data?.baslik ?? "Haber" };
}

export default async function HaberDetayPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("haberler")
    .select("*")
    .eq("id", id)
    .eq("aktif", true)
    .single();

  if (!data) notFound();
  const haber = data as Haber;

  const { data: digerler } = await supabase
    .from("haberler")
    .select("id, baslik")
    .eq("aktif", true)
    .neq("id", id)
    .order("tarih", { ascending: false })
    .limit(5);

  return (
    <>
      <PageBanner
        title="Haber Detayı"
        crumbs={[
          { label: "Haberler", href: "/haberler" },
          { label: kisalt(haber.baslik, 50) },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <article className="lg:col-span-3">
              <div className="bg-white p-6 md:p-8 rounded-lg border shadow-sm">
                {haber.gorsel_url && (
                  <div className="relative w-full h-96 mb-6 rounded-lg overflow-hidden">
                    <Image
                      src={haber.gorsel_url}
                      alt={haber.baslik}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 75vw"
                      priority
                    />
                  </div>
                )}
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <Badge variant="secondary">{haber.kategori}</Badge>
                  <span className="text-sm text-bifuder-gold-dark font-semibold flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {trTarih(haber.tarih)}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-bifuder-green-dark mb-4">
                  {haber.baslik}
                </h1>
                {haber.ozet && (
                  <>
                    <p className="text-lg text-gray-600 leading-relaxed">{haber.ozet}</p>
                    <hr className="my-5" />
                  </>
                )}
                {haber.icerik && (
                  <div className="prose-content" dangerouslySetInnerHTML={{ __html: haber.icerik }} />
                )}
                <div className="mt-8">
                  <Link href="/haberler" className="text-bifuder-gold-dark font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">
                    <ArrowLeft className="h-4 w-4" /> Tüm Haberlere Dön
                  </Link>
                </div>
              </div>
            </article>

            <aside>
              <div className="bg-white rounded-lg border overflow-hidden">
                <h5 className="bg-bifuder-green text-white px-5 py-3.5 font-semibold border-b-4 border-bifuder-gold text-base">
                  Son Haberler
                </h5>
                <ul className="p-4">
                  {digerler?.map((d) => (
                    <li key={d.id} className="border-b last:border-0">
                      <Link href={`/haberler/${d.id}`} className="block py-2.5 text-sm hover:text-bifuder-green hover:pl-2 transition-all">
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
