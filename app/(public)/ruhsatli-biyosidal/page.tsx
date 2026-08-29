import { prisma } from "@/lib/prisma";
import { PageBanner } from "@/components/public/page-banner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata = { title: "Ruhsatlı Genel Biyosidal Firmaları" };
export const revalidate = 60;

export default async function BiyosidalPage() {
  const firmalar = await prisma.firmaBiyosidal.findMany({ where: { aktif: true } });
  // Postgres'in varsayılan sıralaması Türkçe harfleri doğru sıraya koymuyor.
  firmalar.sort((a, b) => a.firma_adi.localeCompare(b.firma_adi, "tr"));

  return (
    <>
      <PageBanner
        title="Ruhsatlı Firmalar - Genel Biyosidal"
        crumbs={[{ label: "Ruhsatlı Firmalar" }, { label: "Genel Biyosidal" }]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white p-6 md:p-8 rounded-lg border shadow-sm">
            <p className="text-gray-700 mb-6">
              Aşağıda Sağlık Bakanlığı tarafından halk sağlığı alanında biyosidal ürün uygulaması için ruhsatlandırılmış firmalarımızın listesi yer almaktadır.
            </p>

            {firmalar.length === 0 ? (
              <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-4">
                Ruhsatlı biyosidal firma listesi yönetim paneli üzerinden güncellenmektedir.
              </div>
            ) : (
              <div className="overflow-hidden rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-bifuder-navy">
                      <TableHead className="w-16">#</TableHead>
                      <TableHead>Firma Adı</TableHead>
                      <TableHead>Ruhsat No</TableHead>
                      <TableHead>Şehir</TableHead>
                      <TableHead>Telefon</TableHead>
                      <TableHead>E-Posta</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {firmalar.map((f, i) => (
                      <TableRow key={f.id}>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell className="font-semibold">{f.firma_adi}</TableCell>
                        <TableCell>{f.ruhsat_no}</TableCell>
                        <TableCell>{f.sehir}</TableCell>
                        <TableCell>{f.telefon}</TableCell>
                        <TableCell className="break-all">{f.email}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
