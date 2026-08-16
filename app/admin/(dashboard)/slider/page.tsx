import Link from "next/link";
import Image from "next/image";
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
import { sliderSil } from "./actions";

export const metadata = { title: "Slider - Admin" };

export default async function SliderAdminPage() {
  const slides = await prisma.sliderSlide.findMany({
    orderBy: { sira: "asc" },
  });
  const aktifSayisi = slides.filter((s) => s.aktif).length;

  return (
    <div>
      <AdminPageHeader
        title="Slider"
        yeniHref="/admin/slider/yeni"
        yeniLabel="Yeni Slide"
        count={slides.length}
      />

      <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg px-4 py-3 mb-5 text-sm">
        Anasayfa slider&apos;ında şu an <strong>{aktifSayisi}</strong> aktif görsel gösteriliyor. Hiç aktif slide yoksa varsayılan görseller gösterilir.
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        {slides.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">Henüz slide eklenmemiş.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-bifuder-navy">
                <TableHead className="w-16">#</TableHead>
                <TableHead className="w-32">Önizleme</TableHead>
                <TableHead>Başlık</TableHead>
                <TableHead className="w-20">Sıra</TableHead>
                <TableHead className="w-24">Durum</TableHead>
                <TableHead className="w-32">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {slides.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="text-gray-500">{s.id}</TableCell>
                  <TableCell>
                    <div className="relative w-24 h-14 rounded overflow-hidden border bg-gray-100">
                      <Image src={s.gorsel_url} alt={s.baslik ?? "Slide"} fill className="object-cover" sizes="96px" unoptimized />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {s.baslik || <span className="text-gray-400 italic">Başlıksız</span>}
                    {s.alt_metin && (
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{s.alt_metin}</p>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-500">{s.sira ?? 0}</TableCell>
                  <TableCell>
                    {s.aktif ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Button size="icon" variant="outline" asChild className="h-8 w-8">
                        <Link href={`/admin/slider/${s.id}`} title="Düzenle">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <SilButton silAction={sliderSil} id={s.id} />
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
