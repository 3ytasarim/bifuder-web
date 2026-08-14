import Link from "next/link";
import { Pencil, FileText, Link2 } from "lucide-react";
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
import { mevzuatSil } from "./actions";
import type { Mevzuat } from "@/types/database";

export const metadata = { title: "Mevzuat - Admin" };

export default async function MevzuatAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("mevzuat").select("*").order("yayim_tarihi", { ascending: false });
  const mevzuatlar = (data ?? []) as Mevzuat[];

  return (
    <div>
      <AdminPageHeader title="Mevzuat" yeniHref="/admin/mevzuat/yeni" yeniLabel="Yeni Mevzuat" count={mevzuatlar.length} />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {mevzuatlar.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz mevzuat eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Başlık</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Yayım</TableHead>
                <TableHead className="w-16">Dosya</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mevzuatlar.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="text-gray-500">{m.id}</TableCell>
                  <TableCell className="font-semibold">{m.baslik}</TableCell>
                  <TableCell><Badge variant="secondary">{m.kategori}</Badge></TableCell>
                  <TableCell className="text-sm text-gray-600">{trTarih(m.yayim_tarihi)}</TableCell>
                  <TableCell>
                    {m.dosya_url ? (
                      <a href={m.dosya_url} target="_blank" rel="noreferrer" title="Dosyayı aç">
                        <FileText className="h-4 w-4 text-bifuder-navy" />
                      </a>
                    ) : m.dis_link ? (
                      <a href={m.dis_link} target="_blank" rel="noreferrer" title="Dış bağlantı">
                        <Link2 className="h-4 w-4 text-bifuder-green-dark" />
                      </a>
                    ) : (
                      <span className="text-gray-300">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {m.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/mevzuat/${m.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={mevzuatSil} id={m.id} />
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
