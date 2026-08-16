import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SliderForm } from "../slider-form";

export const metadata = { title: "Yeni Slide" };

export default function YeniSlidePage() {
  return (
    <div>
      <AdminPageHeader title="Yeni Slide Ekle" geriHref="/admin/slider" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <SliderForm />
      </div>
    </div>
  );
}
