import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SilButton } from "@/components/admin/sil-button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteSertifika } from "./actions";
import { SertifikaIndirButton } from "./sertifika-indir-buton";

export const metadata = { title: "Sertifikalar - Admin" };

function tarihFormat(d: string) {
  try {
    return new Date(d).toLocaleDateString("tr-TR");
  } catch {
    return d;
  }
}

export default async function SertifikalarAdminPage() {
  const rows = await prisma.sertifika.findMany({
    include: { uye: { select: { firma_adi: true } } },
    orderBy: { olusturma_tarihi: "desc" },
  });

  const sertifikalar = rows.map((s) => ({
    ...s,
    tarih: s.tarih.toISOString().slice(0, 10),
  }));

  return (
    <div>
      <AdminPageHeader
        title="Üyelik Sertifikaları"
        yeniHref="/admin/sertifikalar/yeni"
        yeniLabel="Yeni Sertifika"
        count={sertifikalar.length}
      />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {sertifikalar.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz sertifika oluşturulmamış.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-40">Sertifika No</TableHead>
                <TableHead>Firma</TableHead>
                <TableHead>Yetkili</TableHead>
                <TableHead className="w-32">Tarih</TableHead>
                <TableHead className="w-40">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sertifikalar.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono">{s.sertifika_no}</Badge>
                  </TableCell>
                  <TableCell className="font-semibold">{s.firma_adi}</TableCell>
                  <TableCell className="text-gray-600">{s.ad_soyad || "—"}</TableCell>
                  <TableCell className="text-gray-600">{tarihFormat(s.tarih)}</TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <SertifikaIndirButton
                        sertifikaNo={s.sertifika_no}
                        firmaAdi={s.firma_adi}
                        tarih={s.tarih}
                      />
                      <SilButton silAction={deleteSertifika} id={s.id} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
