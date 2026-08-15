import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SayfaForm } from "../sayfa-form";

export const metadata = { title: "Sayfa Düzenle" };

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function SayfaDuzenlePage({ params }: Props) {
  const { slug } = await params;
  const data = await prisma.sayfa.findUnique({ where: { slug } });

  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Sayfa Düzenle" geriHref="/admin/sayfalar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <SayfaForm sayfa={data} />
      </div>
    </div>
  );
}
