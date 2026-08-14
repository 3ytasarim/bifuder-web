import Link from "next/link";
import { Eye } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { trTarih, kisalt } from "@/lib/utils";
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
import { mesajSil } from "./actions";
import type { IletisimMesaji } from "@/types/database";

export const metadata = { title: "Gelen Mesajlar - Admin" };

export default async function MesajlarAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("iletisim_mesajlari")
    .select("*")
    .order("olusturma_tarihi", { ascending: false });
  const mesajlar = (data ?? []) as IletisimMesaji[];

  return (
    <div>
      <AdminPageHeader title="İletişim Mesajları" count={mesajlar.length} />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {mesajlar.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz mesaj alınmamış.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Ad Soyad</TableHead>
                <TableHead>E-Posta</TableHead>
                <TableHead>Konu</TableHead>
                <TableHead className="w-32">Tarih</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mesajlar.map((m) => (
                <TableRow key={m.id} className={m.okundu ? "" : "bg-yellow-50/50"}>
                  <TableCell className="text-gray-500">{m.id}</TableCell>
                  <TableCell className="font-semibold">{m.ad_soyad}</TableCell>
                  <TableCell>
                    <a href={`mailto:${m.email}`} className="text-bifuder-navy hover:underline text-sm">
                      {m.email}
                    </a>
                  </TableCell>
                  <TableCell className="text-sm">{kisalt(m.konu || m.mesaj, 40)}</TableCell>
                  <TableCell className="text-sm text-gray-600">{trTarih(m.olusturma_tarihi)}</TableCell>
                  <TableCell>
                    {m.okundu ? <Badge variant="success">Okundu</Badge> : <Badge variant="warning">Yeni</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/admin/mesajlar/${m.id}`}>
                          <Eye className="h-3 w-3 mr-1" /> Aç
                        </Link>
                      </Button>
                      <SilButton silAction={mesajSil} id={m.id} />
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
