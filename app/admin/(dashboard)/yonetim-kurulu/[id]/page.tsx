import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { YkForm } from "../yk-form";

export const metadata = { title: "YK Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function YkDuzenlePage({ params }: Props) {
  const { id } = await params;
  const data = await prisma.yonetimKuruluUyesi.findUnique({ where: { id: Number(id) } });
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Kişi Düzenle" geriHref="/admin/yonetim-kurulu" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <YkForm kisi={data} />
      </div>
    </div>
  );
}
