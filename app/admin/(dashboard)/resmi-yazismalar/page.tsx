import Link from "next/link";
import { Pencil, FileText } from "lucide-react";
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
import { yazismaSil } from "./actions";
import type { ResmiYazisma } from "@/types/database";

export const metadata = { title: "Resmi Yazışmalar - Admin" };

export default async function YazismalarAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("resmi_yazismalar").select("*").order("yazi_tarihi", { ascending: false });
  const yazismalar = (data ?? []) as ResmiYazisma[];

  return (
    <div>
      <AdminPageHeader title="Resmi Yazışmalar" yeniHref="/admin/resmi-yazismalar/yeni" yeniLabel="Yeni Yazışma" count={yazismalar.length} />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {yazismalar.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz kayıt yok.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Başlık</TableHead>
                <TableHead>Kurum</TableHead>
                <TableHead>Tarih</TableHead>
                <TableHead className="w-16">Dosya</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {yazismalar.map((y) => (
                <TableRow key={y.id}>
                  <TableCell className="text-gray-500">{y.id}</TableCell>
                  <TableCell className="font-semibold">{y.baslik}</TableCell>
                  <TableCell>{y.kurum}</TableCell>
                  <TableCell className="text-sm text-gray-600">{trTarih(y.yazi_tarihi)}</TableCell>
                  <TableCell>
                    {y.dosya_url ? (
                      <a href={y.dosya_url} target="_blank" rel="noreferrer">
                        <FileText className="h-4 w-4 text-bifuder-navy" />
                      </a>
                    ) : (
                      <span className="text-gray-300">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {y.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/resmi-yazismalar/${y.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={yazismaSil} id={y.id} />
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
