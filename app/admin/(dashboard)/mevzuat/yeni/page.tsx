import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { MevzuatForm } from "../mevzuat-form";

export const metadata = { title: "Yeni Mevzuat" };

export default function YeniMevzuatPage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Mevzuat Ekle" geriHref="/admin/mevzuat" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <MevzuatForm />
      </div>
    </div>
  );
}
