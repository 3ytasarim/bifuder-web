import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { UyeForm } from "../uye-form";

export const metadata = { title: "Üye Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function UyeDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.uye.findUnique({ where: { id: Number(id) } });
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Üye Düzenle" geriHref="/admin/uyeler" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <UyeForm
          uye={{
            ...data,
            uyelik_tarihi: data.uyelik_tarihi ? data.uyelik_tarihi.toISOString().slice(0, 10) : null,
          }}
        />
      </div>
    </div>
  );
}
