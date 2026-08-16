import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SliderForm } from "../slider-form";

export const metadata = { title: "Slide Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function SlideDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.sliderSlide.findUnique({ where: { id: Number(id) } });
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Slide Düzenle" geriHref="/admin/slider" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <SliderForm slide={data} />
      </div>
    </div>
  );
}
