import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { YkForm } from "../yk-form";

export const metadata = { title: "Yeni YK Kişisi" };

export default function YeniYkPage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Kişi Ekle" geriHref="/admin/yonetim-kurulu" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <YkForm />
      </div>
    </div>
  );
}
