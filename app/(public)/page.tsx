import Link from "next/link";
import {
  Award,
  ShieldCheck,
  Users,
  Trees,
  Megaphone,
  Newspaper,
  ArrowRight,
  ClipboardCheck,
  Droplet,
  BookOpen,
  FileText,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { HeroSlider } from "@/components/public/hero-slider";
import { tarihParcala, kisalt } from "@/lib/utils";
import type { Duyuru, Haber } from "@/types/database";

export default async function HomePage() {
  const supabase = await createClient();

  const [{ data: duyurular }, { data: haberler }] = await Promise.all([
    supabase
      .from("duyurular")
      .select("*")
      .eq("aktif", true)
      .order("tarih", { ascending: false })
      .limit(5),
    supabase
      .from("haberler")
      .select("*")
      .eq("aktif", true)
      .order("tarih", { ascending: false })
      .limit(3),
  ]);

  return (
    <>
      <HeroSlider />

      {/* Özellikler */}
      <section className="py-16 md:py-20 bg-bifuder-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-bifuder-navy-dark mb-3 inline-block relative pb-3">
              Derneğimiz Hakkında
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-bifuder-green rounded-full" />
            </h3>
            <p className="text-gray-600 max-w-xl mx-auto">
              BİFUDER olarak sektörde fark yaratan değerlerimiz ile hizmet ediyoruz.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, baslik: "Ruhsatlı Firmalar", aciklama: "Tüm üyelerimiz Sağlık Bakanlığı tarafından ruhsatlandırılmış yetkili firmalardır." },
              { icon: ShieldCheck, baslik: "Mevzuata Uygunluk", aciklama: "Mevzuatın takipçisi, üyelerine güncel bilgi aktaran bir kuruluşuz." },
              { icon: Users, baslik: "Güçlü Üye Ağı", aciklama: "Türkiye genelinde faaliyet gösteren uygulayıcı firmalar arasında dayanışma." },
              { icon: Trees, baslik: "Çevre Bilinci", aciklama: "Çevreye ve halk sağlığına duyarlı uygulama standartlarının yaygınlaştırılması." },
            ].map((f) => (
              <div key={f.baslik} className="bg-white rounded-lg p-6 text-center border-t-2 border-bifuder-green hover:shadow-lg hover:-translate-y-1 transition-all group">
                <div className="w-16 h-16 mx-auto mb-4 bg-bifuder-cream rounded-full flex items-center justify-center border-2 border-bifuder-green-light group-hover:border-bifuder-navy transition-colors">
                  <f.icon className="h-7 w-7 text-bifuder-navy" />
                </div>
                <h5 className="text-base font-semibold text-bifuder-navy-dark mb-2">{f.baslik}</h5>
                <p className="text-sm text-gray-600">{f.aciklama}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Duyurular & Haberler */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-bifuder-navy-dark flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-bifuder-green-dark" /> Duyurular
                </h3>
                <Link href="/duyurular" className="text-bifuder-green-dark font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Tümü <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {!duyurular?.length ? (
                <p className="text-gray-500 text-sm">Henüz duyuru bulunmamaktadır.</p>
              ) : (
                <div className="space-y-3">
                  {(duyurular as Duyuru[]).map((d) => {
                    const t = tarihParcala(d.tarih);
                    return (
                      <Link key={d.id} href={`/duyurular/${d.id}`} className="block group">
                        <div className="bg-white p-4 border-l-4 border-bifuder-green rounded-r-md hover:border-bifuder-navy hover:shadow-md hover:translate-x-1 transition-all flex gap-4">
                          <div className="bg-bifuder-cream text-bifuder-navy-dark rounded p-2 min-w-[64px] text-center shrink-0">
                            <div className="text-2xl font-bold leading-none">{t.gun}</div>
                            <div className="text-[10px] uppercase tracking-wider mt-1 font-semibold">{t.ay}</div>
                            <div className="text-[10px] text-gray-500">{t.yil}</div>
                          </div>
                          <div>
                            <h5 className="font-semibold text-sm text-bifuder-navy-dark group-hover:text-bifuder-navy leading-snug mb-1">
                              {d.baslik}
                            </h5>
                            <p className="text-xs text-gray-500 line-clamp-2">
                              {kisalt(d.ozet || d.icerik, 110)}
                            </p>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-bifuder-navy-dark flex items-center gap-2">
                  <Newspaper className="h-5 w-5 text-bifuder-green-dark" /> Son Haberler
                </h3>
                <Link href="/haberler" className="text-bifuder-green-dark font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Tümü <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {!haberler?.length ? (
                <p className="text-gray-500 text-sm">Henüz haber bulunmamaktadır.</p>
              ) : (
                <div className="space-y-3">
                  {(haberler as Haber[]).map((h) => {
                    const t = tarihParcala(h.tarih);
                    return (
                      <Link key={h.id} href={`/haberler/${h.id}`} className="block group">
                        <div className="bg-white p-4 border-l-4 border-bifuder-green rounded-r-md hover:border-bifuder-navy hover:shadow-md hover:translate-x-1 transition-all flex gap-4">
                          <div className="bg-bifuder-navy text-white rounded p-2 min-w-[64px] text-center shrink-0">
                            <div className="text-2xl font-bold leading-none">{t.gun}</div>
                            <div className="text-[10px] uppercase tracking-wider mt-1 font-semibold text-bifuder-blue">{t.ay}</div>
                            <div className="text-[10px] text-gray-300">{t.yil}</div>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase tracking-wider font-bold text-bifuder-green-dark">
                              {h.kategori}
                            </span>
                            <h5 className="font-semibold text-sm text-bifuder-navy-dark group-hover:text-bifuder-navy leading-snug mt-1 mb-1">
                              {h.baslik}
                            </h5>
                            <p className="text-xs text-gray-500 line-clamp-2">
                              {kisalt(h.ozet || h.icerik, 110)}
                            </p>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Hızlı Erişim */}
      <section className="py-16 md:py-20 bg-bifuder-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-bifuder-navy-dark mb-3 inline-block relative pb-3">
              Hızlı Erişim
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-bifuder-green rounded-full" />
            </h3>
            <p className="text-gray-600">Sektörel bilgi ve belgelere hızlı erişim sağlayın.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ClipboardCheck, baslik: "Ruhsatlı Fumigasyon Firmaları", aciklama: "Genel fumigasyon alanında ruhsatlı firma listesi.", href: "/ruhsatli-fumigasyon" },
              { icon: Droplet, baslik: "Ruhsatlı Biyosidal Firmaları", aciklama: "Genel biyosidal alanında ruhsatlı firma listesi.", href: "/ruhsatli-biyosidal" },
              { icon: BookOpen, baslik: "Mevzuat", aciklama: "Yönetmelikler, genelgeler ve resmi düzenlemeler.", href: "/mevzuat" },
              { icon: FileText, baslik: "Resmi Yazışmalar", aciklama: "Kamu kurumlarıyla yapılan resmi yazışma örnekleri.", href: "/resmi-yazismalar" },
            ].map((f) => (
              <Link key={f.href} href={f.href} className="bg-white rounded-lg p-6 text-center border-t-2 border-bifuder-green hover:shadow-lg hover:-translate-y-1 transition-all group">
                <div className="w-16 h-16 mx-auto mb-4 bg-bifuder-cream rounded-full flex items-center justify-center border-2 border-bifuder-green-light group-hover:border-bifuder-navy transition-colors">
                  <f.icon className="h-7 w-7 text-bifuder-navy" />
                </div>
                <h5 className="text-base font-semibold text-bifuder-navy-dark mb-2">{f.baslik}</h5>
                <p className="text-sm text-gray-600">{f.aciklama}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
