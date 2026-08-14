import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FirmaForm } from "../firma-form";

export const metadata = { title: "Yeni Fumigasyon Firması" };

export default function YeniFirmaPage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Fumigasyon Firması Ekle" geriHref="/admin/firmalar-fumigasyon" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <FirmaForm />
      </div>
    </div>
  );
}
