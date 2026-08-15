import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FirmaForm } from "../firma-form";

export const metadata = { title: "Biyosidal Firması Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function FirmaDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.firmaBiyosidal.findUnique({ where: { id: Number(id) } });
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Biyosidal Firması Düzenle" geriHref="/admin/firmalar-biyosidal" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <FirmaForm firma={data} />
      </div>
    </div>
  );
}
