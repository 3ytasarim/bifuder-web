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
import { uyeSil } from "./actions";
import type { Uye } from "@/types/database";

export const metadata = { title: "Üyeler - Admin" };

export default async function UyelerAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("uyeler").select("*").order("firma_adi");
  const uyeler = (data ?? []) as Uye[];

  return (
    <div>
      <AdminPageHeader title="Üyeler" yeniHref="/admin/uyeler/yeni" yeniLabel="Yeni Üye" count={uyeler.length} />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {uyeler.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz üye eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Firma Adı</TableHead>
                <TableHead>Yetkili</TableHead>
                <TableHead>Şehir</TableHead>
                <TableHead>Telefon</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {uyeler.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="text-gray-500">{u.id}</TableCell>
                  <TableCell className="font-semibold">{u.firma_adi}</TableCell>
                  <TableCell>{u.yetkili_ad_soyad}</TableCell>
                  <TableCell>{u.sehir}</TableCell>
                  <TableCell>{u.telefon}</TableCell>
                  <TableCell>
                    {u.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/uyeler/${u.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={uyeSil} id={u.id} />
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
