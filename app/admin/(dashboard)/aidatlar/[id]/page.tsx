import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AidatForm } from "../aidat-form";
import type { Aidat } from "@/types/database";

export const metadata = { title: "Aidat Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AidatDuzenlePage({ params }: Props) {
  const { id } = await params;

  const [aidat, uyeler] = await Promise.all([
    prisma.aidat.findUnique({ where: { id: Number(id) } }),
    prisma.uye.findMany({
      where: { aktif: true },
      select: { id: true, firma_adi: true },
      orderBy: { firma_adi: "asc" },
    }),
  ]);

  if (!aidat) notFound();

  const aidatFormData: Aidat = {
    ...aidat,
    donem_tipi: aidat.donem_tipi as "Yillik" | "Aylik",
    tutar: Number(aidat.tutar),
    odeme_tarihi: aidat.odeme_tarihi ? aidat.odeme_tarihi.toISOString().slice(0, 10) : null,
  };

  return (
    <div>
      <AdminPageHeader title="Aidat Düzenle" geriHref="/admin/aidatlar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <AidatForm aidat={aidatFormData} uyeler={uyeler} />
      </div>
    </div>
  );
}
