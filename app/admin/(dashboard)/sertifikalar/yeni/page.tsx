import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SertifikaForm } from "./sertifika-form";

export const metadata = { title: "Yeni Sertifika" };

export default async function YeniSertifikaPage() {
  const uyeler = await prisma.uye.findMany({
    where: { aktif: true },
    select: { id: true, firma_adi: true, yetkili_ad_soyad: true },
    orderBy: { firma_adi: "asc" },
  });

  return (
    <div>
      <AdminPageHeader title="Yeni Üyelik Sertifikası" geriHref="/admin/sertifikalar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <SertifikaForm uyeler={uyeler} />
      </div>
    </div>
  );
}
