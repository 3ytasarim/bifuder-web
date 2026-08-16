import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AidatForm } from "../aidat-form";

export const metadata = { title: "Yeni Aidat Kaydı" };

export default async function YeniAidatPage() {
  const uyeler = await prisma.uye.findMany({
    where: { aktif: true },
    select: { id: true, firma_adi: true },
    orderBy: { firma_adi: "asc" },
  });

  return (
    <div>
      <AdminPageHeader title="Yeni Aidat Kaydı" geriHref="/admin/aidatlar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <AidatForm uyeler={uyeler} />
      </div>
    </div>
  );
}
