import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AyarlarForm } from "./ayarlar-form";
import type { SiteAyar } from "@/types/database";

export const metadata = { title: "Site Ayarları - Admin" };

export default async function AyarlarAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("site_ayarlar").select("*");
  const ayarlar: Record<string, string> = {};
  (data as SiteAyar[] | null)?.forEach((a) => {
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
