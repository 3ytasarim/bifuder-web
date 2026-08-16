import { PageBanner } from "@/components/public/page-banner";

export const metadata = { title: "KVKK Aydınlatma Metni" };

export default function KvkkPage() {
  return (
    <>
      <PageBanner
        title="KVKK Aydınlatma Metni"
        crumbs={[{ label: "Hukuki" }, { label: "KVKK Aydınlatma Metni" }]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <article className="bg-white rounded-lg border shadow-sm p-6 md:p-10 prose-content text-gray-700 leading-relaxed">
            <h2 className="text-2xl md:text-3xl font-bold text-bifuder-navy-dark mb-6 leading-snug">
              BİFUDER (Biyosidal ve Fumigasyon Uygulayıcıları Derneği) 6698 Sayılı KVKK Uyarınca Aydınlatma Metni
            </h2>

            <p className="mb-6">
              Değerli Üyelerimiz, Ziyaretçilerimiz ve Paydaşlarımız;
            </p>
            <p className="mb-8">
              BİFUDER olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca, veri sorumlusu sıfatıyla, kişisel verilerinizin güvenliğine ve gizliliğine büyük önem veriyoruz. Bu metin, verilerinizin hangi amaçla işleneceği, kimlere aktarılabileceği ve haklarınız konusunda sizleri bilgilendirmek amacıyla hazırlanmıştır.
            </p>

            <h3 className="text-xl font-bold text-bifuder-navy-dark mt-8 mb-3">1. Veri Sorumlusu</h3>
            <p className="mb-2"><strong>Veri Sorumlusu:</strong> Biyosidal ve Fumigasyon Uygulayıcıları Derneği (BİFUDER)</p>
            <p className="mb-2"><strong>Adres:</strong> İstasyon Mahallesi Yedigöl Sokak No:4 Daire 27 Tuzla, İstanbul</p>
            <p className="mb-6"><strong>E-posta:</strong> <a href="mailto:info@bifuder.org" className="text-bifuder-navy hover:underline">info@bifuder.org</a></p>

            <h3 className="text-xl font-bold text-bifuder-navy-dark mt-8 mb-3">2. İşlenen Kişisel Verileriniz</h3>
            <p className="mb-3">
              Derneğimize üyelik başvurusu, iletişim formları veya projeler kapsamında paylaştığınız şu veriler işlenebilmektedir:
            </p>
            <ul className="list-disc pl-6 space-y-1 mb-6">
              <li><strong>Kimlik Bilgileri</strong> (Ad, soyad, TC kimlik no, doğum tarihi vb.)</li>
              <li><strong>İletişim Bilgileri</strong> (Adres, cep telefonu, e-posta adresi)</li>
              <li><strong>Mesleki ve Kurumsal Bilgiler</strong> (Çalıştığı kurum, unvan, yetki belgeleri, sertifikalar)</li>
              <li><strong>Görsel ve İşitsel Kayıtlar</strong> (Dernek etkinliklerinde çekilen fotoğraf ve videolar)</li>
            </ul>

            <h3 className="text-xl font-bold text-bifuder-navy-dark mt-8 mb-3">3. Kişisel Verilerin İşlenme Amaçları</h3>
            <ul className="list-disc pl-6 space-y-1 mb-6">
              <li>Dernek üyelik kayıtlarının yapılması ve üyelik yükümlülüklerinin yerine getirilmesi,</li>
              <li>Dernek tüzüğünde belirtilen amaçlar doğrultusunda faaliyetlerin yürütülmesi,</li>
              <li>Resmi kurumlar nezdindeki yasal bildirimlerin yapılması,</li>
              <li>Üyelere yönelik bilgilendirme, duyuru ve sektörel haberlerin iletilmesi,</li>
              <li>Sektörel standartların geliştirilmesi ve teknik çalışmaların yürütülmesi.</li>
            </ul>

            <h3 className="text-xl font-bold text-bifuder-navy-dark mt-8 mb-3">4. Kişisel Verilerin Aktarımı</h3>
            <p className="mb-6">
              Kişisel verileriniz yalnızca ilgili mevzuattan kaynaklanan yasal yükümlülüklerin yerine getirilmesi amacıyla; İçişleri Bakanlığı Sivil Toplumla İlişkiler Genel Müdürlüğü, adli makamlar ve yetkili kamu kurum ve kuruluşları ile paylaşılabilecektir. Bunun dışında kişisel verileriniz açık rızanız olmaksızın üçüncü kişilerle paylaşılmaz.
            </p>

            <h3 className="text-xl font-bold text-bifuder-navy-dark mt-8 mb-3">5. Kişisel Verilerin Saklama Süresi</h3>
            <p className="mb-6">
              Kişisel verileriniz, ilgili mevzuatta öngörülen süreler saklı kalmak kaydıyla, üyelik ve başvuru süreçlerinin yürütülmesi amacıyla en fazla <strong>2 yıl</strong> süreyle saklanacak; sürenin sonunda silinecek, yok edilecek veya anonim hale getirilecektir.
            </p>

            <h3 className="text-xl font-bold text-bifuder-navy-dark mt-8 mb-3">6. İlgili Kişi Olarak Haklarınız</h3>
            <p className="mb-3">
              KVKK&apos;nın 11. maddesi uyarınca derneğimize başvurarak;
            </p>
            <ul className="list-disc pl-6 space-y-1 mb-6">
              <li>Verilerinizin işlenip işlenmediğini öğrenme,</li>
              <li>İşlenmişse bilgi talep etme,</li>
              <li>Eksik veya yanlış işlenen verilerin düzeltilmesini isteme,</li>
              <li>Verilerin silinmesini veya yok edilmesini talep etme haklarına sahipsiniz.</li>
            </ul>

            <div className="mt-10 p-5 bg-bifuder-cream border-l-4 border-bifuder-green rounded-r-md">
              <p className="text-sm text-bifuder-navy-dark">
                <strong>Başvuru:</strong> KVKK kapsamındaki başvurularınızı{" "}
                <a href="mailto:info@bifuder.org" className="text-bifuder-navy underline font-semibold">
                  info@bifuder.org
                </a>{" "}
                adresine iletebilirsiniz.
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
