import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FirmaForm } from "../firma-form";

export const metadata = { title: "Yeni Biyosidal Firması" };

export default function YeniFirmaPage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Biyosidal Firması Ekle" geriHref="/admin/firmalar-biyosidal" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <FirmaForm />
      </div>
    </div>
  );
}
