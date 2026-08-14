import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SifreForm } from "./sifre-form";

export const metadata = { title: "Şifre Değiştir - Admin" };

export default function SifreDegistirPage() {
  return (
    <div>
      <AdminPageHeader title="Şifre Değiştir" />
      <div className="max-w-2xl">
        <div className="bg-white rounded-lg border shadow-sm p-6">
          <SifreForm />
        </div>
      </div>
    </div>
  );
}
