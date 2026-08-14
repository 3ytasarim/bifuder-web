import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { trTarih } from "@/lib/utils";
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
import { duyuruSil } from "./actions";
import type { Duyuru } from "@/types/database";

export const metadata = { title: "Duyurular - Admin" };

export default async function DuyurularAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("duyurular")
    .select("*")
    .order("tarih", { ascending: false });

  const duyurular = (data ?? []) as Duyuru[];

  return (
    <div>
      <AdminPageHeader title="Duyurular" yeniHref="/admin/duyurular/yeni" yeniLabel="Yeni Duyuru" count={duyurular.length} />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {duyurular.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz duyuru eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Başlık</TableHead>
                <TableHead className="w-32">Tarih</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-40">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {duyurular.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="text-gray-500">{d.id}</TableCell>
                  <TableCell className="font-semibold">{d.baslik}</TableCell>
                  <TableCell className="text-sm text-gray-600">{trTarih(d.tarih)}</TableCell>
                  <TableCell>
                    {d.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/duyurular/${d.id}`} target="_blank" title="Görüntüle">
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/duyurular/${d.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={duyuruSil} id={d.id} />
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
