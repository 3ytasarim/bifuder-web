import { getAyarlar } from "@/lib/ayarlar";
import { PageBanner } from "@/components/public/page-banner";
import { MapPin, Phone, Smartphone, Mail, UserCircle } from "lucide-react";
import { IletisimForm } from "./iletisim-form";

export const metadata = { title: "İletişim" };
export const revalidate = 60;

export default async function IletisimPage() {
  const ayarlar = await getAyarlar();

  return (
    <>
      <PageBanner title="İletişim" crumbs={[{ label: "İletişim" }]} />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <div className="bg-white p-8 rounded-lg border shadow-sm h-full">
                <h4 className="text-xl font-bold text-bifuder-navy-dark mb-2">İletişim Bilgileri</h4>
                <p className="text-gray-600 mb-6">Bize her zaman aşağıdaki kanallardan ulaşabilirsiniz.</p>

                <div className="space-y-5">
                  {[
                    { icon: MapPin, label: "Adres", value: ayarlar.iletisim_adres },
                    { icon: Phone, label: "Telefon", value: ayarlar.iletisim_tel },
                    { icon: Smartphone, label: "Cep Telefonu", value: ayarlar.iletisim_cep },
                    { icon: Mail, label: "E-Posta", value: ayarlar.iletisim_email },
                    { icon: UserCircle, label: ayarlar.baskan_unvan, value: ayarlar.baskan_ad },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-11 h-11 bg-bifuder-cream text-bifuder-navy rounded flex items-center justify-center shrink-0">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-bifuder-navy-dark">{item.label}</p>
                        <p className="text-sm text-gray-600 break-all">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white p-6 md:p-8 rounded-lg border shadow-sm">
                <h4 className="text-xl font-bold text-bifuder-navy-dark mb-2">Bize Yazın</h4>
                <p className="text-gray-600 mb-6">Sorularınız, görüş ve önerileriniz için aşağıdaki formu kullanabilirsiniz.</p>
                <IletisimForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
