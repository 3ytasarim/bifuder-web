import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, AlertTriangle, XCircle, Mail, Globe } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export const revalidate = 60;

interface Props {
  params: Promise<{ no: string }>;
}

function tarihFormatTR(t: Date | string) {
  try {
    return new Date(t).toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return String(t);
  }
}

export async function generateMetadata({ params }: Props) {
  const { no } = await params;
  return {
    title: `Sertifika Doğrulama: ${no}`,
    description: `BİFUDER üyelik sertifikası ${no} doğrulama sayfası.`,
  };
}

type SertifikaRow = {
  sertifika_no: string;
  firma_adi: string;
  tarih: Date;
  aktif: boolean | null;
};

export default async function SertifikaDogrulamaPage({ params }: Props) {
  const { no } = await params;
  const sertifika = await prisma.sertifika.findUnique({
    where: { sertifika_no: no },
    select: { sertifika_no: true, firma_adi: true, tarih: true, aktif: true },
  });

  return (
    <section className="py-10 md:py-16 bg-gradient-to-b from-bifuder-cream/40 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          <div className="flex flex-col items-center mb-6">
            <Image
              src="/images/logo.png"
              alt="BİFUDER"
              width={70}
              height={70}
              className="h-16 w-auto"
            />
            <h1 className="mt-3 text-lg font-bold text-bifuder-navy-dark tracking-wide">
              BİFUDER
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-gray-500">
              Sertifika Doğrulama
            </p>
          </div>

          {sertifika && sertifika.aktif ? (
            <DurumGecerli sertifika={sertifika} />
          ) : sertifika && !sertifika.aktif ? (
            <DurumPasif sertifika={sertifika} />
          ) : (
            <DurumBulunamadi no={no} />
          )}

          <div className="mt-6 text-center text-xs text-gray-500">
            <Link
              href="https://bifuder.org"
              className="inline-flex items-center gap-1 hover:text-bifuder-navy-dark"
            >
              <Globe className="h-3.5 w-3.5" />
              www.bifuder.org
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function DurumGecerli({ sertifika }: { sertifika: SertifikaRow }) {
  return (
    <Card className="overflow-hidden border-green-200">
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 px-6 py-8 text-center border-b border-green-200">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-3">
          <CheckCircle2 className="h-10 w-10 text-green-600" strokeWidth={1.75} />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-green-800 tracking-wide">
          SERTİFİKA DOĞRULANDI
        </h2>
        <p className="text-xs text-green-700 mt-1 italic">Certificate verified</p>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="text-center">
          <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">Üye Firma</div>
          <div className="text-lg md:text-xl font-bold text-bifuder-navy-dark leading-tight">
            {sertifika.firma_adi}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Sertifika No</div>
            <div className="font-mono text-sm font-semibold text-bifuder-navy-dark mt-0.5">
              {sertifika.sertifika_no}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Veriliş Tarihi</div>
            <div className="text-sm font-semibold text-bifuder-navy-dark mt-0.5">
              {tarihFormatTR(sertifika.tarih)}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Tip</div>
            <div className="text-sm font-semibold text-bifuder-navy-dark mt-0.5">Üyelik</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Durum</div>
            <Badge variant="success" className="mt-0.5">
              AKTİF
            </Badge>
          </div>
        </div>

        <div className="pt-4 border-t text-xs text-gray-600 leading-relaxed">
          Bu sertifika{" "}
          <strong className="text-bifuder-navy-dark">
            Biyosidal ve Fumigasyon Uygulayıcıları Derneği (BİFUDER)
          </strong>{" "}
          tarafından resmi olarak verilmiştir. İçeriği elektronik olarak doğrulanmıştır.
        </div>
      </div>
    </Card>
  );
}

function DurumPasif({ sertifika }: { sertifika: SertifikaRow }) {
  return (
    <Card className="overflow-hidden border-amber-200">
      <div className="bg-gradient-to-br from-amber-50 to-yellow-50 px-6 py-8 text-center border-b border-amber-200">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-amber-100 mb-3">
          <AlertTriangle className="h-10 w-10 text-amber-600" strokeWidth={1.75} />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-amber-800 tracking-wide">
          SERTİFİKA GEÇERSİZ
        </h2>
        <p className="text-xs text-amber-700 mt-1 italic">Certificate no longer valid</p>
      </div>

      <div className="px-6 py-6 space-y-4">
        <p className="text-sm text-gray-700 leading-relaxed">
          Bu sertifika daha önce verilmiş ancak şu anda <strong>geçerliliği bulunmamaktadır</strong>.
        </p>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Firma</div>
            <div className="text-sm font-semibold text-bifuder-navy-dark mt-0.5">
              {sertifika.firma_adi}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Sertifika No</div>
            <div className="font-mono text-sm font-semibold text-bifuder-navy-dark mt-0.5">
              {sertifika.sertifika_no}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Veriliş Tarihi</div>
            <div className="text-sm font-semibold text-bifuder-navy-dark mt-0.5">
              {tarihFormatTR(sertifika.tarih)}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">Durum</div>
            <Badge variant="destructive" className="mt-0.5">
              PASİF
            </Badge>
          </div>
        </div>

        <div className="pt-4 border-t text-xs text-gray-600 leading-relaxed">
          Doğrulama ve detaylı bilgi için BİFUDER ile iletişime geçebilirsiniz:{" "}
          <a
            href="mailto:info@bifuder.org"
            className="inline-flex items-center gap-1 text-bifuder-navy-dark font-semibold hover:underline"
          >
            <Mail className="h-3 w-3" />
            info@bifuder.org
          </a>
        </div>
      </div>
    </Card>
  );
}

function DurumBulunamadi({ no }: { no: string }) {
  return (
    <Card className="overflow-hidden border-red-200">
      <div className="bg-gradient-to-br from-red-50 to-rose-50 px-6 py-8 text-center border-b border-red-200">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-3">
          <XCircle className="h-10 w-10 text-red-600" strokeWidth={1.75} />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-red-800 tracking-wide">
          SERTİFİKA BULUNAMADI
        </h2>
        <p className="text-xs text-red-700 mt-1 italic">Certificate not found</p>
      </div>

      <div className="px-6 py-6 space-y-4">
        <p className="text-sm text-gray-700 leading-relaxed">
          <span className="font-mono font-semibold text-bifuder-navy-dark">&apos;{no}&apos;</span>{" "}
          numaralı bir sertifika sistemimizde <strong>kayıtlı değildir</strong>.
        </p>

        <div className="rounded-md bg-red-50 border border-red-200 p-3 text-xs text-red-800">
          <strong className="block mb-1">Dikkat</strong>
          Elinizdeki belge sahte veya değiştirilmiş bir sertifika olabilir. BİFUDER, yalnızca bu
          sayfada doğrulanan sertifikaları tanımaktadır.
        </div>

        <div className="pt-3 border-t text-xs text-gray-600 leading-relaxed">
          Şüpheli sertifika bildirimi için:{" "}
          <a
            href="mailto:info@bifuder.org"
            className="inline-flex items-center gap-1 text-bifuder-navy-dark font-semibold hover:underline"
          >
            <Mail className="h-3 w-3" />
            info@bifuder.org
          </a>
        </div>
      </div>
    </Card>
  );
}
