import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { HaberForm } from "../haber-form";

export const metadata = { title: "Yeni Haber" };

export default function YeniHaberPage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Haber Ekle" geriHref="/admin/haberler" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <HaberForm />
      </div>
    </div>
  );
}
