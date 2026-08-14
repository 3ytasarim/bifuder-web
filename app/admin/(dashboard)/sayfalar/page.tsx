import Link from "next/link";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { trTarih } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Sayfa } from "@/types/database";

export const metadata = { title: "Sayfalar - Admin" };

export default async function SayfalarAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("sayfalar").select("*").order("id");
  const sayfalar = (data ?? []) as Sayfa[];

  return (
    <div>
      <AdminPageHeader title="Statik Sayfa İçerikleri" />

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden mb-4">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-bifuder-navy">
              <TableHead className="w-16">#</TableHead>
              <TableHead>Sayfa Başlığı</TableHead>
              <TableHead>URL Adı (slug)</TableHead>
              <TableHead className="w-48">Son Güncelleme</TableHead>
              <TableHead className="w-32">İşlem</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sayfalar.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="text-gray-500">{s.id}</TableCell>
                <TableCell className="font-semibold">{s.baslik}</TableCell>
                <TableCell><code className="text-xs bg-gray-100 px-2 py-1 rounded">{s.slug}</code></TableCell>
                <TableCell className="text-sm text-gray-600">{trTarih(s.guncelleme_tarihi)}</TableCell>
                <TableCell>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/admin/sayfalar/${s.slug}`}>
                      <Pencil className="h-3 w-3 mr-1" /> Düzenle
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Bu sayfalar (Kuruluş, Misyon &amp; Vizyon) menüde sabit yer aldığından silinemez. Yalnızca içerikleri güncellenebilir.
        </AlertDescription>
      </Alert>
    </div>
  );
}
