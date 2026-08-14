import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { YazismaForm } from "../yazisma-form";

export const metadata = { title: "Yeni Yazışma" };

export default function YeniYazismaPage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Resmi Yazışma Ekle" geriHref="/admin/resmi-yazismalar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <YazismaForm />
      </div>
    </div>
  );
}
