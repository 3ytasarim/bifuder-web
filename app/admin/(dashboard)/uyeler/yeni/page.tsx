import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { UyeForm } from "../uye-form";

export const metadata = { title: "Yeni Üye" };

export default function YeniUyePage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Üye Ekle" geriHref="/admin/uyeler" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <UyeForm />
      </div>
    </div>
  );
}
