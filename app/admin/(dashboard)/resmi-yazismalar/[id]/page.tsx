import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { YazismaForm } from "../yazisma-form";

export const metadata = { title: "Yazışma Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function YazismaDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.resmiYazisma.findUnique({ where: { id: Number(id) } });
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Yazışma Düzenle" geriHref="/admin/resmi-yazismalar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <YazismaForm
          yazisma={{
            ...data,
            yazi_tarihi: data.yazi_tarihi ? data.yazi_tarihi.toISOString().slice(0, 10) : null,
          }}
        />
      </div>
    </div>
  );
}
