import Link from "next/link";
import {
  Megaphone,
  Newspaper,
  Users,
  MessageSquare,
  ClipboardCheck,
  Droplet,
  BookOpen,
  Globe,
  Plus,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { trTarih, kisalt } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata = { title: "Gösterge Paneli - Admin" };

async function sayim(table: string, sadeceAktif = true) {
  const supabase = await createClient();
  const q = supabase.from(table).select("*", { count: "exact", head: true });
  if (sadeceAktif) q.eq("aktif", true);
  const { count } = await q;
  return count ?? 0;
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const [
    duyuru,
    haber,
    uye,
    fum,
    bio,
    mevzuat,
    okunmamis,
    sonMesajlar,
  ] = await Promise.all([
    sayim("duyurular"),
    sayim("haberler"),
    sayim("uyeler"),
    sayim("firmalar_fumigasyon"),
    sayim("firmalar_biyosidal"),
    sayim("mevzuat"),
    (async () => {
      const { count } = await supabase
        .from("iletisim_mesajlari")
        .select("*", { count: "exact", head: true })
        .eq("okundu", false);
      return count ?? 0;
    })(),
    (async () => {
      const { data } = await supabase
        .from("iletisim_mesajlari")
        .select("*")
        .order("olusturma_tarihi", { ascending: false })
        .limit(5);
      return data ?? [];
    })(),
  ]);

  const stats = [
    { icon: Megaphone, baslik: "Aktif Duyuru", deger: duyuru, color: "bg-bifuder-navy" },
    { icon: Newspaper, baslik: "Haber & Blog", deger: haber, color: "bg-bifuder-green" },
    { icon: Users, baslik: "Üye Firma", deger: uye, color: "bg-bifuder-navy-light" },
    { icon: MessageSquare, baslik: "Okunmamış Mesaj", deger: okunmamis, color: "bg-red-600" },
    { icon: ClipboardCheck, baslik: "Ruhs. Fumigasyon", deger: fum, color: "bg-bifuder-navy" },
    { icon: Droplet, baslik: "Ruhs. Biyosidal", deger: bio, color: "bg-bifuder-green" },
    { icon: BookOpen, baslik: "Mevzuat", deger: mevzuat, color: "bg-bifuder-navy-light" },
    { icon: Globe, baslik: "Site Durumu", deger: "Aktif", color: "bg-bifuder-navy-dark" },
  ];

  const hizliIslemler = [
    { label: "Yeni Duyuru Ekle", href: "/admin/duyurular/yeni" },
    { label: "Yeni Haber Ekle", href: "/admin/haberler/yeni" },
    { label: "Yeni Üye Ekle", href: "/admin/uyeler/yeni" },
    { label: "Ruhs. Fumigasyon Firması Ekle", href: "/admin/firmalar-fumigasyon/yeni" },
    { label: "Ruhs. Biyosidal Firması Ekle", href: "/admin/firmalar-biyosidal/yeni" },
  ];

  return (
    <div className="space-y-6">
      {/* İstatistikler */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.baslik} className="bg-white rounded-lg p-4 md:p-5 shadow-sm border-l-4 border-bifuder-green hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-4">
            <div className={`w-12 h-12 ${s.color} text-white rounded-md flex items-center justify-center shrink-0`}>
              <s.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xl md:text-2xl font-bold text-bifuder-navy-dark leading-tight">{s.deger}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{s.baslik}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Son mesajlar */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b flex justify-between items-center">
              <h5 className="font-semibold text-bifuder-navy-dark flex items-center gap-2">
                <MessageSquare className="h-4 w-4" /> Son Gelen Mesajlar
              </h5>
              <Link href="/admin/mesajlar" className="text-xs text-bifuder-green-dark font-semibold hover:underline">
                Tümünü Gör →
              </Link>
            </div>
            {sonMesajlar.length === 0 ? (
              <p className="text-gray-500 text-center py-8 text-sm">Henüz mesaj yok.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-bifuder-navy">
                    <TableHead>Ad Soyad</TableHead>
                    <TableHead>Konu</TableHead>
                    <TableHead>Tarih</TableHead>
                    <TableHead>Durum</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sonMesajlar.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell className="font-semibold">{m.ad_soyad}</TableCell>
                      <TableCell className="text-sm">{kisalt(m.konu || m.mesaj, 40)}</TableCell>
                      <TableCell className="text-xs">{trTarih(m.olusturma_tarihi)}</TableCell>
                      <TableCell>
                        {m.okundu ? (
                          <Badge variant="success">Okundu</Badge>
                        ) : (
                          <Badge variant="warning">Yeni</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </div>

        {/* Hızlı işlemler */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b">
              <h5 className="font-semibold text-bifuder-navy-dark">Hızlı İşlemler</h5>
            </div>
            <div className="p-4 space-y-2">
              {hizliIslemler.map((h) => (
                <Link
                  key={h.href}
                  href={h.href}
                  className="flex items-center gap-2 bg-bifuder-navy text-white px-4 py-2.5 rounded text-sm hover:bg-bifuder-navy-dark transition-colors"
                >
                  <Plus className="h-4 w-4" /> {h.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
