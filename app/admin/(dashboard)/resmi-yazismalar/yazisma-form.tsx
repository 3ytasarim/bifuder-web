"use client";

import { useState, useTransition } from "react";
import { Save, FileText, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { yazismaKaydet } from "./actions";
import { gorselSikistir } from "@/lib/image-compress";
import { clientDosyaYukle } from "@/lib/storage/client-upload";
import type { ResmiYazisma } from "@/types/database";

export function YazismaForm({ yazisma }: { yazisma?: ResmiYazisma | null }) {
  const [dosyaSilFlag, setDosyaSilFlag] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    if (dosyaSilFlag) formData.set("dosya_sil", "on");
    if (yazisma?.dosya_url) formData.set("eski_dosya_url", yazisma.dosya_url);

    const dosya = formData.get("dosya") as File | null;
    if (dosya && dosya.size > 0) {
      const yuklenecek = dosya.type.startsWith("image/") ? await gorselSikistir(dosya) : dosya;
      const url = await clientDosyaYukle(yuklenecek, "yazismalar");
      formData.delete("dosya");
      if (url) formData.set("dosya_url_yuklenen", url);
    } else {
      formData.delete("dosya");
    }

    startTransition(async () => {
      const sonuc = await yazismaKaydet(yazisma?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-8">
          <Label htmlFor="baslik">Başlık <span className="text-red-500">*</span></Label>
          <Input id="baslik" name="baslik" defaultValue={yazisma?.baslik} required className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="yazi_tarihi">Yazı Tarihi</Label>
          <Input id="yazi_tarihi" name="yazi_tarihi" type="date" defaultValue={yazisma?.yazi_tarihi ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-12">
          <Label htmlFor="kurum">Kurum (yazışma yapılan kurum)</Label>
          <Input id="kurum" name="kurum" defaultValue={yazisma?.kurum ?? ""} placeholder="Sağlık Bakanlığı, Tarım ve Orman Bakanlığı vb." className="mt-1.5" />
        </div>
        <div className="md:col-span-12">
          <Label htmlFor="aciklama">Açıklama</Label>
          <Textarea id="aciklama" name="aciklama" defaultValue={yazisma?.aciklama ?? ""} rows={3} className="mt-1.5" />
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-9">
          <Label htmlFor="dosya">Yazışma Dosyası (PDF)</Label>
          <Input id="dosya" name="dosya" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="mt-1.5" />
          {yazisma?.dosya_url && !dosyaSilFlag && (
            <p className="text-xs text-gray-600 mt-2 flex items-center gap-2">
              <FileText className="h-3 w-3" />
              <a href={yazisma.dosya_url} target="_blank" rel="noreferrer" className="hover:text-bifuder-navy underline">
                Mevcut dosyayı görüntüle
              </a>
              <button type="button" onClick={() => setDosyaSilFlag(true)} className="text-red-600 hover:text-red-700 inline-flex items-center gap-0.5">
                <X className="h-3 w-3" /> Sil
              </button>
            </p>
          )}
          {dosyaSilFlag && (
            <p className="text-xs text-red-600 mt-2">
              Mevcut dosya kayıt sırasında silinecek.{" "}
              <button type="button" onClick={() => setDosyaSilFlag(false)} className="underline">
                Vazgeç
              </button>
            </p>
          )}
        </div>
        <div className="md:col-span-3 flex items-center gap-2 pb-2">
          <Checkbox id="aktif" name="aktif" defaultChecked={yazisma?.aktif ?? true} />
          <Label htmlFor="aktif" className="cursor-pointer">Aktif</Label>
        </div>
      </div>

      <div className="pt-3 border-t flex gap-2">
        <Button type="submit" disabled={isPending}>
          <Save className="mr-1" />
          {isPending ? "Kaydediliyor..." : "Kaydet"}
        </Button>
      </div>
    </form>
  );
}
