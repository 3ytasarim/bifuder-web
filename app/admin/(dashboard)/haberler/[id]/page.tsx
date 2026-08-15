import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { HaberForm } from "../haber-form";

export const metadata = { title: "Haber Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function HaberDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.haber.findUnique({ where: { id: Number(id) } });

  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Haber Düzenle" geriHref="/admin/haberler" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <HaberForm haber={{ ...data, tarih: data.tarih.toISOString().slice(0, 10) }} />
      </div>
    </div>
  );
}
