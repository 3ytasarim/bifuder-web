import Link from "next/link";
import { Pencil } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SilButton } from "@/components/admin/sil-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ykSil } from "./actions";

export const metadata = { title: "Yönetim Kurulu - Admin" };

const GRUP_LABEL: Record<string, string> = {
  "YK Asil": "YK Asil",
  "YK Yedek": "YK Yedek",
  "Denetim Asil": "Denetim Asil",
  "Denetim Yedek": "Denetim Yedek",
};

const GRUP_SIRASI = ["YK Asil", "YK Yedek", "Denetim Asil", "Denetim Yedek"];

export default async function YonetimKuruluAdminPage() {
  const kisiler = await prisma.yonetimKuruluUyesi.findMany({
    orderBy: { sira: "asc" },
  });

  const sirali = [...kisiler].sort((a, b) => {
    const ga = GRUP_SIRASI.indexOf(a.grup);
    const gb = GRUP_SIRASI.indexOf(b.grup);
    if (ga !== gb) return ga - gb;
    return (a.sira ?? 0) - (b.sira ?? 0);
  });

  return (
    <div>
      <AdminPageHeader
        title="Yönetim Kurulu"
        yeniHref="/admin/yonetim-kurulu/yeni"
        yeniLabel="Yeni Kişi"
        count={kisiler.length}
      />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {sirali.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz kişi eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Ad Soyad</TableHead>
                <TableHead>Görev</TableHead>
                <TableHead className="w-44">Grup</TableHead>
                <TableHead className="w-20">Sıra</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sirali.map((k) => (
                <TableRow key={k.id}>
                  <TableCell className="text-gray-500">{k.id}</TableCell>
                  <TableCell className="font-semibold">{k.ad_soyad}</TableCell>
                  <TableCell>{k.gorev}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{GRUP_LABEL[k.grup] ?? k.grup}</Badge>
                  </TableCell>
                  <TableCell className="text-gray-500">{k.sira ?? 0}</TableCell>
                  <TableCell>
                    {k.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/yonetim-kurulu/${k.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={ykSil} id={k.id} />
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
