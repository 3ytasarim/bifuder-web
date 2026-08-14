import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import Link from "next/link";
import type { Sayfa } from "@/types/database";

export const metadata = { title: "Misyon ve Vizyon" };

export default async function MisyonVizyonPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("sayfalar").select("*").eq("slug", "misyon-vizyon").single();
  const sayfa = data as Sayfa | null;

  return (
    <>
      <PageBanner
        title={sayfa?.baslik ?? "Misyon ve Vizyon"}
        crumbs={[{ label: "Kurumsal" }, { label: "Misyon ve Vizyon" }]}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="prose-content" dangerouslySetInnerHTML={{ __html: sayfa?.icerik ?? "<p>İçerik hazırlanıyor.</p>" }} />
              </div>
            </div>

            <aside>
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
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
