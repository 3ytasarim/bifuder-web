import Link from "next/link";
import { Pencil, Wallet } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SilButton } from "@/components/admin/sil-button";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { aidatSil } from "./actions";

export const metadata = { title: "Aidatlar - Admin" };

const AYLAR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];

function donemEtiketi(a: { donem_tipi: string; ay: number | null; yil: number }) {
  if (a.donem_tipi === "Aylik" && a.ay) return `${AYLAR[a.ay - 1]} ${a.yil}`;
  return `${a.yil} (Yıllık)`;
}

function tlFormat(n: number) {
  return new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}

function tarihFormat(d: Date | null) {
  if (!d) return "—";
  try {
    return d.toLocaleDateString("tr-TR");
  } catch {
    return String(d);
  }
}

export default async function AidatlarAdminPage() {
  const rows = await prisma.aidat.findMany({
    include: { uye: { select: { firma_adi: true } } },
    orderBy: [{ yil: "desc" }, { ay: "desc" }],
  });

  const sirali = [...rows].sort((a, b) => {
    if (a.yil !== b.yil) return b.yil - a.yil;
    const ayA = a.ay ?? 0;
    const ayB = b.ay ?? 0;
    if (ayA !== ayB) return ayB - ayA;
    return (a.uye?.firma_adi ?? "").localeCompare(b.uye?.firma_adi ?? "", "tr");
  });

  const toplam = sirali.reduce((acc, a) => acc + Number(a.tutar), 0);

  return (
    <div>
      <AdminPageHeader
        title="Aidatlar"
        yeniHref="/admin/aidatlar/yeni"
        yeniLabel="Yeni Aidat Kaydı"
        count={sirali.length}
      />

      <div className="bg-white rounded-lg border shadow-sm p-5 mb-5 flex items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-bifuder-green/10 flex items-center justify-center">
          <Wallet className="h-6 w-6 text-bifuder-green" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-gray-500">Toplam Tahsilat</div>
          <div className="text-2xl font-bold text-bifuder-navy-dark">{tlFormat(toplam)} TL</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {sirali.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz aidat kaydı eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead>Üye</TableHead>
                <TableHead className="w-40">Dönem</TableHead>
                <TableHead className="w-32 text-right">Tutar (TL)</TableHead>
                <TableHead className="w-32">Ödeme Tarihi</TableHead>
                <TableHead>Açıklama</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sirali.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="text-gray-500">{a.id}</TableCell>
                  <TableCell className="font-semibold">{a.uye?.firma_adi ?? "—"}</TableCell>
                  <TableCell>
                    <Badge variant={a.donem_tipi === "Yillik" ? "default" : "secondary"}>
                      {donemEtiketi(a)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">{tlFormat(Number(a.tutar))}</TableCell>
                  <TableCell className="text-gray-600">{tarihFormat(a.odeme_tarihi)}</TableCell>
                  <TableCell className="text-gray-600 text-sm">{a.aciklama ?? "—"}</TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/aidatlar/${a.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={aidatSil} id={a.id} />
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
