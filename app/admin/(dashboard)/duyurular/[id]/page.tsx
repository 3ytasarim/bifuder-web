import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DuyuruForm } from "../duyuru-form";

export const metadata = { title: "Duyuru Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DuyuruDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.duyuru.findUnique({ where: { id: Number(id) } });

  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Duyuru Düzenle" geriHref="/admin/duyurular" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <DuyuruForm duyuru={{ ...data, tarih: data.tarih.toISOString().slice(0, 10) }} />
      </div>
    </div>
  );
}
