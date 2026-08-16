"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, Download } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SertifikaPreview } from "@/components/admin/sertifika-preview";
import { createSertifika } from "../actions";

interface UyeOption {
  id: number;
  firma_adi: string;
  yetkili_ad_soyad: string | null;
}

interface Props {
  uyeler: UyeOption[];
}

function bugun(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const gun = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${gun}`;
}

function dosyaIsmi(firmaAdi: string, sertifikaNo: string) {
  const slug = firmaAdi
    .replace(/ı/g, "i")
    .replace(/İ/g, "I")
    .replace(/ş/g, "s")
    .replace(/Ş/g, "S")
    .replace(/ğ/g, "g")
    .replace(/Ğ/g, "G")
    .replace(/ü/g, "u")
    .replace(/Ü/g, "U")
    .replace(/ö/g, "o")
    .replace(/Ö/g, "O")
    .replace(/ç/g, "c")
    .replace(/Ç/g, "C")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return `Sertifika_${slug || "BIFUDER"}_${sertifikaNo}.pdf`;
}

export function SertifikaForm({ uyeler }: Props) {
  const router = useRouter();
  const [uyeId, setUyeId] = useState<string>("");
  const [firmaAdi, setFirmaAdi] = useState("");
  const [adSoyad, setAdSoyad] = useState("");
  const [tarih, setTarih] = useState<string>(bugun());
  const [aciklama, setAciklama] = useState("");
  const [previewing, setPreviewing] = useState(false);
  const [previewNo, setPreviewNo] = useState<string>("ÖNİZLEME");
  const [isPending, startTransition] = useTransition();

  const seciliUye = useMemo(
    () => uyeler.find((u) => String(u.id) === uyeId) ?? null,
    [uyeId, uyeler]
  );

  function handleUyeChange(v: string) {
    setUyeId(v);
    const u = uyeler.find((x) => String(x.id) === v);
    if (u) {
      setFirmaAdi(u.firma_adi);
      setAdSoyad(u.yetkili_ad_soyad ?? "");
    }
  }

  function handleOnizle() {
    if (!firmaAdi.trim()) {
      toast.error("Firma adı zorunludur.");
      return;
    }
    setPreviewNo("ÖNİZLEME");
    setPreviewing(true);
  }

  async function uretPdf() {
    if (!firmaAdi.trim()) {
      toast.error("Firma adı zorunludur.");
      return;
    }

    startTransition(async () => {
      // 1) DB'ye kaydet + gerçek sertifika no al
      const sonuc = await createSertifika({
        uye_id: seciliUye?.id ?? null,
        firma_adi: firmaAdi,
        ad_soyad: adSoyad || null,
        tarih,
        aciklama: aciklama || null,
      });

      if (!sonuc.basarili || !sonuc.sertifika_no) {
        toast.error(sonuc.hata ?? "Sertifika kaydedilemedi.");
        return;
      }

      // 2) Önizlemeyi gerçek sertifika no ile render et
      setPreviewNo(sonuc.sertifika_no);
      setPreviewing(true);

      // 3) React'in DOM'u güncellemesini bekle (2 frame + güvenlik payı)
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      // Web fontların (Inter) yüklenmesini bekle — yoksa fallback fontla PDF üretilir
      if (typeof document !== "undefined" && document.fonts?.ready) {
        await document.fonts.ready;
      }
      await new Promise((r) => setTimeout(r, 200));

      const element = document.querySelector<HTMLElement>(
        "[data-sertifika-preview-form]"
      );
      if (!element) {
        toast.error("Önizleme bulunamadı.");
        return;
      }

      try {
        const [{ default: html2canvas }, jsPDFMod] = await Promise.all([
          import("html2canvas"),
          import("jspdf"),
        ]);
        const jsPDF = jsPDFMod.default;

        const fullHeight = Math.max(element.scrollHeight, 794);
        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          allowTaint: false,
          backgroundColor: "#ffffff",
          logging: false,
          imageTimeout: 15000,
          width: 1123,
          height: fullHeight,
          windowWidth: 1123,
          windowHeight: fullHeight,
        });

        // JPEG quality 0.92 + FAST compression — PNG'ye göre ~10x daha küçük PDF
        const imgData = canvas.toDataURL("image/jpeg", 0.92);
        const pdfWidth = 297;
        const pdfHeight = (canvas.height / canvas.width) * pdfWidth;

        const pdf =
          pdfHeight <= 210.5
            ? new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" })
            : new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: [pdfWidth, pdfHeight],
              });

        const finalH = pdfHeight <= 210.5 ? 210 : pdfHeight;
        pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, finalH, undefined, "FAST");
        pdf.save(dosyaIsmi(firmaAdi, sonuc.sertifika_no));

        toast.success(`Sertifika oluşturuldu: ${sonuc.sertifika_no}`);
        router.push("/admin/sertifikalar");
        router.refresh();
      } catch (e) {
        toast.error("PDF üretimi sırasında hata oluştu.");
        console.error(e);
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <Label>Üye Seçimi</Label>
          <Select value={uyeId} onValueChange={handleUyeChange}>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Üye seçiniz (opsiyonel)..." />
            </SelectTrigger>
            <SelectContent>
              {uyeler.map((u) => (
                <SelectItem key={u.id} value={String(u.id)}>
                  {u.firma_adi}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-gray-500 mt-1">
            Üye seçince firma adı ve yetkili otomatik dolar; elle düzenleyebilirsiniz.
          </p>
        </div>

        <div className="md:col-span-6">
          <Label htmlFor="tarih">Tarih <span className="text-red-500">*</span></Label>
          <Input
            id="tarih"
            type="date"
            value={tarih}
            onChange={(e) => setTarih(e.target.value)}
            required
            className="mt-1.5"
          />
        </div>

        <div className="md:col-span-6">
          <Label htmlFor="firma_adi">Firma Adı <span className="text-red-500">*</span></Label>
          <Input
            id="firma_adi"
            value={firmaAdi}
            onChange={(e) => setFirmaAdi(e.target.value)}
            placeholder="Sertifikada görünecek firma adı"
            required
            className="mt-1.5"
          />
        </div>

        <div className="md:col-span-6">
          <Label htmlFor="ad_soyad">Yetkili Ad Soyad (dahili)</Label>
          <Input
            id="ad_soyad"
            value={adSoyad}
            onChange={(e) => setAdSoyad(e.target.value)}
            placeholder="Üye temsilcisi (sertifikada görünmez)"
            className="mt-1.5"
          />
          <p className="text-xs text-gray-500 mt-1">
            Sertifikayı imzalayan kişi her zaman <strong>Ercan TEZCAN</strong>&apos;dır. Bu alan
            sadece kayıt arşivi içindir.
          </p>
        </div>

        <div className="md:col-span-12">
          <Label htmlFor="aciklama">Açıklama (dahili not)</Label>
          <Textarea
            id="aciklama"
            value={aciklama}
            onChange={(e) => setAciklama(e.target.value)}
            placeholder="Sertifikada görünmez. Sadece arşiv için."
            rows={2}
            className="mt-1.5"
          />
        </div>
      </div>

      <div className="pt-4 border-t flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={handleOnizle}>
          <Eye className="mr-1" /> Önizle
        </Button>
        <Button type="button" onClick={uretPdf} disabled={isPending}>
          <Download className="mr-1" />
          {isPending ? "Oluşturuluyor..." : "PDF Üret ve İndir"}
        </Button>
      </div>

      {previewing && (
        <div className="border rounded-lg bg-gray-50 p-4 overflow-auto">
          <div className="text-xs uppercase tracking-wider text-gray-500 mb-2">
            Önizleme (A4 yatay)
          </div>
          <div data-sertifika-preview-form="true" style={{ transformOrigin: "top left" }}>
            <SertifikaPreview firmaAdi={firmaAdi} sertifikaNo={previewNo} tarih={tarih} />
          </div>
        </div>
      )}
    </div>
  );
}
