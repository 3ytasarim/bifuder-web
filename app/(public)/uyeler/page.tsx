import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/public/page-banner";
import { User, MapPin, Phone, Mail, Globe } from "lucide-react";
import type { Uye } from "@/types/database";

export const metadata = { title: "Üyelerimiz" };

export default async function UyelerPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("uyeler")
    .select("*")
    .eq("aktif", true)
    .order("firma_adi", { ascending: true });

  const uyeler = (data ?? []) as Uye[];

  return (
    <>
      <PageBanner title="Üyelerimiz" crumbs={[{ label: "Kurumsal" }, { label: "Üyelerimiz" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-bifuder-navy-dark mb-2">Dernek Üyemiz Firmalar</h3>
            <p className="text-gray-600">BİFUDER çatısı altında faaliyet gösteren ruhsatlı uygulayıcı firmalarımız.</p>
          </div>

          {uyeler.length === 0 ? (
            <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-6 text-center">
              Üye firma listesi yönetim paneli üzerinden güncellenmektedir.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uyeler.map((u) => (
                <div key={u.id} className="bg-white p-6 rounded-lg border hover:border-bifuder-green hover:shadow-md transition-all">
                  <h5 className="text-bifuder-navy-dark font-bold text-base pb-3 mb-3 border-b">
                    {u.firma_adi}
                  </h5>
                  <div className="space-y-2 text-sm text-gray-700">
                    {u.yetkili_ad_soyad && (
                      <p className="flex items-center gap-2"><User className="h-4 w-4 text-bifuder-green" /> {u.yetkili_ad_soyad}</p>
                    )}
                    {u.sehir && (
                      <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-bifuder-green" /> {u.sehir}</p>
                    )}
                    {u.telefon && (
                      <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-bifuder-green" /> {u.telefon}</p>
                    )}
                    {u.email && (
                      <p className="flex items-center gap-2 break-all"><Mail className="h-4 w-4 text-bifuder-green shrink-0" /> {u.email}</p>
                    )}
                    {u.web_sitesi && (
                      <p className="flex items-center gap-2 break-all">
                        <Globe className="h-4 w-4 text-bifuder-green shrink-0" />
                        <a href={u.web_sitesi} target="_blank" rel="noreferrer" className="hover:text-bifuder-navy">
                          {u.web_sitesi}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
