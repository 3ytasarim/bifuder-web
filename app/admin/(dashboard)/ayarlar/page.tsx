import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AyarlarForm } from "./ayarlar-form";

export const metadata = { title: "Site Ayarları - Admin" };

export default async function AyarlarAdminPage() {
  const data = await prisma.siteAyar.findMany();
  const ayarlar: Record<string, string> = {};
  data.forEach((a) => {
    ayarlar[a.anahtar] = a.deger ?? "";
  });

  return (
    <div>
      <AdminPageHeader title="Site Ayarları" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <p className="text-sm text-gray-600 mb-5">
          Buradaki bilgiler sitenin başlığında, alt bilgisinde ve iletişim sayfasında gösterilir.
        </p>
        <AyarlarForm ayarlar={ayarlar} />
      </div>
    </div>
  );
}
