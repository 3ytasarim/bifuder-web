"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Save, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { sliderKaydet } from "./actions";
import { gorselSikistir } from "@/lib/image-compress";
import { clientDosyaYukle } from "@/lib/storage/client-upload";
import type { SliderSlide } from "@/types/database";

export function SliderForm({ slide }: { slide?: SliderSlide | null }) {
  const [gorselUrl, setGorselUrl] = useState<string | null>(slide?.gorsel_url ?? null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function dosyaSec(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Sadece görsel dosya yükleyebilirsiniz.");
      return;
    }
    setYukleniyor(true);
    try {
      const sikistirilmis = await gorselSikistir(file);
      const url = await clientDosyaYukle(sikistirilmis, "haberler");
      if (!url) {
        toast.error("Yükleme başarısız.");
        return;
      }
      setGorselUrl(url);
    } finally {
      setYukleniyor(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(formData: FormData) {
    if (!gorselUrl) {
      toast.error("Slide görseli zorunludur.");
      return;
    }
    if (slide?.gorsel_url) formData.set("eski_gorsel_url", slide.gorsel_url);
    if (gorselUrl !== slide?.gorsel_url) formData.set("gorsel_url_yuklenen", gorselUrl);

    startTransition(async () => {
      const sonuc = await sliderKaydet(slide?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div>
        <Label>Slide Görseli <span className="text-red-500">*</span></Label>
        <p className="text-xs text-gray-500 mt-1 mb-2">
          Önerilen boyut: 1920×1080 (16:9). JPG / PNG / WebP — otomatik sıkıştırılır.
        </p>

        {gorselUrl ? (
          <div className="space-y-3">
            <div className="relative w-full aspect-[16/9] max-h-80 rounded-lg overflow-hidden border bg-gray-100">
              <Image src={gorselUrl} alt="Önizleme" fill className="object-cover" sizes="(max-width:768px) 100vw, 800px" unoptimized />
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="gorsel-degistir" className="cursor-pointer">
                <Button asChild variant="outline" size="sm" disabled={yukleniyor}>
                  <span>
                    <Upload className="mr-1 h-4 w-4" />
                    {yukleniyor ? "Yükleniyor..." : "Görseli Değiştir"}
                  </span>
                </Button>
              </Label>
              <button
                type="button"
                onClick={() => setGorselUrl(null)}
                className="text-red-600 hover:text-red-700 text-xs inline-flex items-center gap-0.5"
                disabled={yukleniyor}
              >
                <X className="h-3 w-3" /> Görseli kaldır
              </button>
              <input id="gorsel-degistir" type="file" accept="image/*" onChange={dosyaSec} className="hidden" disabled={yukleniyor} />
            </div>
          </div>
        ) : (
          <Label htmlFor="gorsel-yukle" className="block cursor-pointer">
            <div className="border-2 border-dashed border-gray-300 hover:border-bifuder-green hover:bg-bifuder-cream rounded-lg p-8 text-center transition-colors">
              <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">
                {yukleniyor ? "Yükleniyor..." : "Görsel yüklemek için tıklayın"}
              </p>
            </div>
            <input id="gorsel-yukle" type="file" accept="image/*" onChange={dosyaSec} className="hidden" disabled={yukleniyor} />
          </Label>
        )}
      </div>

      <div className="grid md:grid-cols-12 gap-4 pt-3 border-t">
        <p className="md:col-span-12 text-xs text-gray-500 -mb-2">
          Başlık, alt metin ve buton opsiyoneldir. Boş bırakılan alanlar slide üzerinde gösterilmez.
        </p>

        <div className="md:col-span-9">
          <Label htmlFor="baslik">Başlık</Label>
          <Input id="baslik" name="baslik" defaultValue={slide?.baslik ?? ""} maxLength={200} className="mt-1.5" />
        </div>
        <div className="md:col-span-3">
          <Label htmlFor="sira">Sıra</Label>
          <Input id="sira" name="sira" type="number" defaultValue={slide?.sira ?? 0} className="mt-1.5" />
        </div>

        <div className="md:col-span-12">
          <Label htmlFor="alt_metin">Alt Metin</Label>
          <Input id="alt_metin" name="alt_metin" defaultValue={slide?.alt_metin ?? ""} maxLength={300} className="mt-1.5" />
        </div>

        <div className="md:col-span-4">
          <Label htmlFor="buton_metni">Buton Metni</Label>
          <Input id="buton_metni" name="buton_metni" defaultValue={slide?.buton_metni ?? ""} placeholder="Üye Ol, Detay..." maxLength={50} className="mt-1.5" />
        </div>
        <div className="md:col-span-8">
          <Label htmlFor="buton_link">Buton Linki</Label>
          <Input id="buton_link" name="buton_link" defaultValue={slide?.buton_link ?? ""} placeholder="/iletisim veya https://..." maxLength={255} className="mt-1.5" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox id="aktif" name="aktif" defaultChecked={slide?.aktif ?? true} />
        <Label htmlFor="aktif" className="cursor-pointer">Aktif (slider&apos;da gösterilsin)</Label>
      </div>

      <div className="pt-3 border-t flex gap-2">
        <Button type="submit" disabled={isPending || yukleniyor || !gorselUrl}>
          <Save className="mr-1" />
          {isPending ? "Kaydediliyor..." : "Kaydet"}
        </Button>
      </div>
    </form>
  );
}
