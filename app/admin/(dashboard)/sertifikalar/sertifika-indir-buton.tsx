"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SertifikaPreview } from "@/components/admin/sertifika-preview";

interface Props {
  sertifikaNo: string;
  firmaAdi: string;
  tarih: string;
}

function formatTarihTR(t: string) {
  if (!t) return "";
  const [yil, ay, gun] = t.split("-");
  if (!yil || !ay || !gun) return t;
  return `${gun}.${ay}.${yil}`;
}

export function SertifikaIndirButton({ sertifikaNo, firmaAdi, tarih }: Props) {
  const [uretiliyor, setUretiliyor] = useState(false);
  const [render, setRender] = useState(false);

  async function handleGoruntule() {
    setUretiliyor(true);
    setRender(true);

    try {
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      if (typeof document !== "undefined" && document.fonts?.ready) {
        await document.fonts.ready;
      }
      await new Promise((r) => setTimeout(r, 200));

      const element = document.querySelector<HTMLElement>(
        `[data-sertifika-id="${sertifikaNo}"]`
      );
      if (!element) {
        toast.error("Önizleme bulunamadı.");
        return;
      }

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

      const blob = pdf.output("blob");
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (e) {
      console.error("PDF üretim hatası:", e);
      toast.error("PDF üretilemedi.");
    } finally {
      setUretiliyor(false);
      setTimeout(() => setRender(false), 1500);
    }
  }

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        className="h-8"
        onClick={handleGoruntule}
        disabled={uretiliyor}
      >
        <ExternalLink className="h-3.5 w-3.5 mr-1" />
        {uretiliyor ? "Hazırlanıyor..." : "Görüntüle"}
      </Button>

      {render && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            zIndex: -1,
            opacity: 0,
            pointerEvents: "none",
            width: 1123,
          }}
        >
          <div data-sertifika-id={sertifikaNo}>
            <SertifikaPreview
              firmaAdi={firmaAdi}
              sertifikaNo={sertifikaNo}
              tarih={formatTarihTR(tarih)}
            />
          </div>
        </div>
      )}
    </>
  );
}
