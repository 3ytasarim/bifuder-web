import { prisma } from "@/lib/prisma";
import { PageBanner } from "@/components/public/page-banner";
import { User, MapPin, Phone, Mail, Globe } from "lucide-react";
import type { Uye } from "@prisma/client";

export const metadata = { title: "Üyelerimiz" };
export const revalidate = 60;

// Bilinen kategoriler için gösterim sırası + çoğul başlık.
// Sırada olmayan (gelecekte eklenebilecek) kategoriler alfabetik olarak sonda gösterilir.
const KATEGORI_SIRASI = ["Firma", "Uygulayıcı"];
const KATEGORI_BASLIK: Record<string, string> = {
  Firma: "Firmalar",
  Uygulayıcı: "Uygulayıcılar",
};

function grupla(uyeler: Uye[]) {
  const gruplar = new Map<string, Uye[]>();
  for (const u of uyeler) {
    const kategori = u.kategori || "Firma";
    if (!gruplar.has(kategori)) gruplar.set(kategori, []);
    gruplar.get(kategori)!.push(u);
  }
  return [...gruplar.entries()].sort(([a], [b]) => {
    const ia = KATEGORI_SIRASI.indexOf(a);
    const ib = KATEGORI_SIRASI.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b, "tr");
  });
}

export default async function UyelerPage() {
  const uyeler = await prisma.uye.findMany({ where: { aktif: true } });
  // Postgres'in varsayılan sıralaması Türkçe harfleri (İ, Ş, Ğ...) doğru
  // alfabetik sıraya koymuyor — bu yüzden sıralama uygulama tarafında yapılıyor.
  uyeler.sort((a, b) => a.firma_adi.localeCompare(b.firma_adi, "tr"));
  const gruplar = grupla(uyeler);

  return (
    <>
      <PageBanner title="Üyelerimiz" crumbs={[{ label: "Kurumsal" }, { label: "Üyelerimiz" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-bifuder-navy-dark mb-2">Dernek Üyelerimiz</h3>
            <p className="text-gray-600">BİFUDER çatısı altında faaliyet gösteren üyelerimiz.</p>
          </div>

          {uyeler.length === 0 ? (
            <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-6 text-center">
              Üye firma listesi yönetim paneli üzerinden güncellenmektedir.
            </div>
          ) : (
            gruplar.map(([kategori, grup]) => (
              <div key={kategori} className="mb-12 last:mb-0">
                <div className="mb-6 flex items-center gap-3 border-b-2 border-bifuder-green pb-2">
                  <h4 className="text-lg font-bold text-bifuder-navy-dark">
                    {KATEGORI_BASLIK[kategori] ?? kategori}
                  </h4>
                  <span className="text-bifuder-green-dark text-sm font-semibold">({grup.length})</span>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {grup.map((u) => (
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
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
