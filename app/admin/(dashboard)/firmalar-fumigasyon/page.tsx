import Link from "next/link";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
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
import { firmaSil } from "./actions";
import type { Firma } from "@/types/database";

export const metadata = { title: "Ruhsatlı Fumigasyon Firmaları - Admin" };

export default async function FirmalarAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("firmalar_fumigasyon").select("*").order("firma_adi");
  const firmalar = (data ?? []) as Firma[];

  return (
    <div>
      <AdminPageHeader
        title="Ruhsatlı Fumigasyon Firmaları"
        yeniHref="/admin/firmalar-fumigasyon/yeni"
        yeniLabel="Yeni Firma"
        count={firmalar.length}
      />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {firmalar.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz firma eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Firma Adı</TableHead>
                <TableHead>Ruhsat No</TableHead>
                <TableHead>Şehir</TableHead>
                <TableHead>Telefon</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {firmalar.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="text-gray-500">{f.id}</TableCell>
                  <TableCell className="font-semibold">{f.firma_adi}</TableCell>
                  <TableCell>{f.ruhsat_no}</TableCell>
                  <TableCell>{f.sehir}</TableCell>
                  <TableCell>{f.telefon}</TableCell>
                  <TableCell>
                    {f.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/firmalar-fumigasyon/${f.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={firmaSil} id={f.id} />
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
