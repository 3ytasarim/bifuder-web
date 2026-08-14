import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DuyuruForm } from "../duyuru-form";

export const metadata = { title: "Yeni Duyuru" };

export default function YeniDuyuruPage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Duyuru Ekle" geriHref="/admin/duyurular" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <DuyuruForm />
      </div>
    </div>
  );
}
