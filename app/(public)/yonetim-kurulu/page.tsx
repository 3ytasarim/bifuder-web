import { prisma } from "@/lib/prisma";
import { PageBanner } from "@/components/public/page-banner";

export const metadata = { title: "Yönetim Kurulu" };
export const revalidate = 60;

const GRUP_SIRASI: { kod: string; baslik: string }[] = [
  { kod: "YK Asil", baslik: "Yönetim Kurulu" },
  { kod: "YK Yedek", baslik: "Yönetim Kurulu Yedek Üyeler" },
  { kod: "Denetim Asil", baslik: "Denetim Kurulu" },
  { kod: "Denetim Yedek", baslik: "Denetim Kurulu Yedek Üyeler" },
];

export default async function YonetimKuruluPage() {
  const kisiler = await prisma.yonetimKuruluUyesi.findMany({
    where: { aktif: true },
    orderBy: { sira: "asc" },
  });

  const gruplar = GRUP_SIRASI.map((g) => ({
    ...g,
    kisiler: kisiler
      .filter((k) => k.grup === g.kod)
      .sort((a, b) => (a.sira ?? 0) - (b.sira ?? 0)),
  })).filter((g) => g.kisiler.length > 0);

  return (
    <>
      <PageBanner title="Yönetim Kurulu" crumbs={[{ label: "Kurumsal" }, { label: "Yönetim Kurulu" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {gruplar.length === 0 ? (
            <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-6 text-center max-w-2xl mx-auto">
              Yönetim kurulu bilgileri yönetim paneli üzerinden güncellenmektedir.
            </div>
          ) : (
            <div className="space-y-14 max-w-6xl mx-auto">
              {gruplar.map((g) => (
                <div key={g.kod}>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-bifuder-navy-dark">{g.baslik}</h3>
                    <div className="w-16 h-1 bg-bifuder-green mx-auto mt-3 rounded-full" />
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {g.kisiler.map((k) => (
                      <div
                        key={k.id}
                        className="bg-white p-6 rounded-lg border hover:border-bifuder-green hover:shadow-md transition-all text-center"
                      >
                        <h5 className="text-bifuder-navy-dark font-bold text-lg">{k.ad_soyad}</h5>
                        <p className="text-bifuder-green font-semibold text-sm mt-1">{k.gorev}</p>
                      </div>
                    ))}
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
