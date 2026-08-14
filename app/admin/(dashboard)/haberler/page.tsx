import Link from "next/link";
import Image from "next/image";
import { Eye, Pencil, Newspaper } from "lucide-react";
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
import { haberSil } from "./actions";
import type { Haber } from "@/types/database";

export const metadata = { title: "Haberler - Admin" };

export default async function HaberlerAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("haberler")
    .select("*")
    .order("tarih", { ascending: false });

  const haberler = (data ?? []) as Haber[];

  return (
    <div>
      <AdminPageHeader title="Haberler & Blog" yeniHref="/admin/haberler/yeni" yeniLabel="Yeni Haber" count={haberler.length} />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {haberler.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz haber eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead className="w-20">Görsel</TableHead>
                <TableHead>Başlık</TableHead>
                <TableHead className="w-28">Kategori</TableHead>
                <TableHead className="w-32">Tarih</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-40">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {haberler.map((h) => (
                <TableRow key={h.id}>
                  <TableCell className="text-gray-500">{h.id}</TableCell>
                  <TableCell>
                    {h.gorsel_url ? (
                      <div className="relative w-12 h-10 rounded overflow-hidden">
                        <Image src={h.gorsel_url} alt={h.baslik} fill className="object-cover" sizes="60px" />
                      </div>
                    ) : (
                      <div className="w-12 h-10 rounded bg-gray-100 flex items-center justify-center">
                        <Newspaper className="h-4 w-4 text-gray-400" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-semibold">{h.baslik}</TableCell>
                  <TableCell><Badge variant="secondary">{h.kategori}</Badge></TableCell>
                  <TableCell className="text-sm text-gray-600">{trTarih(h.tarih)}</TableCell>
                  <TableCell>
                    {h.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/haberler/${h.id}`} target="_blank" title="Görüntüle">
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/haberler/${h.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={haberSil} id={h.id} />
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
