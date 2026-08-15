import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { MevzuatForm } from "../mevzuat-form";

export const metadata = { title: "Mevzuat Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MevzuatDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.mevzuat.findUnique({ where: { id: Number(id) } });
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Mevzuat Düzenle" geriHref="/admin/mevzuat" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <MevzuatForm
          mevzuat={{
            ...data,
            yayim_tarihi: data.yayim_tarihi ? data.yayim_tarihi.toISOString().slice(0, 10) : null,
          }}
        />
      </div>
    </div>
  );
}
