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
  MapPin,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { HeroSlider, type HeroSlide } from "@/components/public/hero-slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { tarihParcala, kisalt } from "@/lib/utils";

export const revalidate = 60;

export default async function HomePage() {
  const [duyurular, haberler, uyeler, uyeSayisi, sliderData] = await Promise.all([
    prisma.duyuru.findMany({
      where: { aktif: true },
      orderBy: { tarih: "desc" },
      take: 5,
    }),
    prisma.haber.findMany({
      where: { aktif: true },
      orderBy: { tarih: "desc" },
      take: 3,
    }),
    prisma.uye.findMany({ where: { aktif: true } }),
    prisma.uye.count({ where: { aktif: true } }),
    prisma.sliderSlide.findMany({ where: { aktif: true }, orderBy: { sira: "asc" } }),
  ]);
  // Postgres'in varsayılan sıralaması Türkçe harfleri (İ, Ş, Ğ...) doğru
  // alfabetik sıraya koymuyor — bu yüzden sıralama uygulama tarafında yapılıyor.
  uyeler.sort((a, b) => a.firma_adi.localeCompare(b.firma_adi, "tr"));
  uyeler.splice(12);

  const heroSlides: HeroSlide[] = sliderData.map((s) => ({
    image: s.gorsel_url,
    baslik: s.baslik,
    alt_metin: s.alt_metin,
    buton_metni: s.buton_metni,
    buton_link: s.buton_link,
  }));

  return (
    <>
      <HeroSlider slides={heroSlides} />

      {/* İstatistik bandı */}
      <section className="bg-bifuder-navy-dark text-white">
        <div className="container mx-auto px-4 py-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-bifuder-green-light leading-none">
                {uyeSayisi}+
              </div>
              <div className="text-xs md:text-sm uppercase tracking-wider text-white/80 mt-1.5">
                Üye Firma
              </div>
            </div>
            <div className="md:border-l md:border-white/15">
              <div className="text-3xl md:text-4xl font-bold text-bifuder-green-light leading-none">
                5
              </div>
              <div className="text-xs md:text-sm uppercase tracking-wider text-white/80 mt-1.5">
                Üyelik Kategorisi
              </div>
            </div>
            <div className="md:border-l md:border-white/15">
              <div className="text-base md:text-lg font-bold text-bifuder-green-light leading-tight pt-1">
                Ruhsatlı &<br className="md:hidden" /> Sertifikalı
              </div>
              <div className="text-xs md:text-sm uppercase tracking-wider text-white/80 mt-1.5">
                Yetkili Firmalar
              </div>
            </div>
            <div className="md:border-l md:border-white/15">
              <div className="text-base md:text-lg font-bold text-bifuder-green-light leading-tight pt-1">
                Mevzuata<br className="md:hidden" /> Uygun
              </div>
              <div className="text-xs md:text-sm uppercase tracking-wider text-white/80 mt-1.5">
                Standart Uygulama
              </div>
            </div>
          </div>
        </div>
      </section>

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
                  {duyurular.map((d) => {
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
                  {haberler.map((h) => {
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

      {/* Üyelerimiz */}
      {uyeler.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-bifuder-navy-dark mb-3 inline-block relative pb-3">
                Üyelerimiz
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-bifuder-green rounded-full" />
              </h3>
              <p className="text-gray-600 max-w-xl mx-auto">
                BİFUDER çatısı altında {uyeSayisi}+ ruhsatlı firma birlikte hareket ediyor.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {uyeler.map((u) => (
                <div
                  key={u.id}
                  className="bg-white rounded-lg p-5 border hover:border-bifuder-green hover:shadow-md hover:-translate-y-1 transition-all"
                >
                  <h5 className="font-bold text-sm text-bifuder-navy-dark leading-snug mb-2 line-clamp-2 min-h-[2.5rem]">
                    {u.firma_adi}
                  </h5>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-gray-500 flex items-center gap-1 truncate">
                      {u.sehir && <><MapPin className="h-3 w-3 text-bifuder-green shrink-0" /> {u.sehir}</>}
                    </span>
                    {u.kategori && (
                      <Badge variant="secondary" className="text-[10px] py-0 px-1.5 shrink-0">
                        {u.kategori}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Button asChild size="lg">
                <Link href="/uyeler">
                  Tüm Üyelerimizi Görün <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
