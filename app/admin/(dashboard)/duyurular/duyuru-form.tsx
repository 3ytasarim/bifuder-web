"use client";

import { useState, useTransition } from "react";
import { Save, FileText, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RichEditor } from "@/components/admin/rich-editor";
import { duyuruKaydet } from "./actions";
import { gorselSikistir } from "@/lib/image-compress";
import { clientDosyaYukle } from "@/lib/storage/client-upload";
import type { Duyuru } from "@/types/database";

interface Props {
  duyuru?: Duyuru | null;
}

export function DuyuruForm({ duyuru }: Props) {
  const [icerik, setIcerik] = useState(duyuru?.icerik ?? "");
  const [dosyaSil, setDosyaSil] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    formData.set("icerik", icerik);
    if (dosyaSil) formData.set("dosya_sil", "on");
    if (duyuru?.dosya_url) formData.set("eski_dosya_url", duyuru.dosya_url);

    const dosya = formData.get("dosya") as File | null;
    if (dosya && dosya.size > 0) {
      const yuklenecek = dosya.type.startsWith("image/") ? await gorselSikistir(dosya) : dosya;
      const url = await clientDosyaYukle(yuklenecek, "duyurular");
      formData.delete("dosya");
      if (url) formData.set("dosya_url_yuklenen", url);
    } else {
      formData.delete("dosya");
    }

    startTransition(async () => {
      const sonuc = await duyuruKaydet(duyuru?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) {
        toast.error(sonuc.hata ?? "Kayıt sırasında bir hata oluştu.");
      }
      // başarılı ise actions.ts redirect ediyor
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-9">
          <Label htmlFor="baslik">Başlık <span className="text-red-500">*</span></Label>
          <Input id="baslik" name="baslik" defaultValue={duyuru?.baslik} required className="mt-1.5" />
        </div>
        <div className="md:col-span-3">
          <Label htmlFor="tarih">Tarih</Label>
          <Input id="tarih" name="tarih" type="date" defaultValue={duyuru?.tarih ?? new Date().toISOString().slice(0, 10)} className="mt-1.5" />
        </div>
      </div>

      <div>
        <Label htmlFor="ozet">Özet (kısa açıklama)</Label>
        <Textarea id="ozet" name="ozet" defaultValue={duyuru?.ozet ?? ""} rows={2} className="mt-1.5" />
      </div>

      <div>
        <Label>İçerik</Label>
        <div className="mt-1.5">
          <RichEditor value={icerik} onChange={setIcerik} />
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-9">
          <Label htmlFor="dosya">Ek Dosya (PDF, DOC, görsel)</Label>
          <Input id="dosya" name="dosya" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="mt-1.5" />
          {duyuru?.dosya_url && !dosyaSil && (
            <p className="text-xs text-gray-600 mt-2 flex items-center gap-2">
              <FileText className="h-3 w-3" />
              <a href={duyuru.dosya_url} target="_blank" rel="noreferrer" className="hover:text-bifuder-navy underline">
                Mevcut dosyayı görüntüle
              </a>
              <button type="button" onClick={() => setDosyaSil(true)} className="text-red-600 hover:text-red-700 inline-flex items-center gap-0.5">
                <X className="h-3 w-3" /> Sil
              </button>
            </p>
          )}
          {dosyaSil && (
            <p className="text-xs text-red-600 mt-2">
              Mevcut dosya kayıt sırasında silinecek.{" "}
              <button type="button" onClick={() => setDosyaSil(false)} className="underline">
                Vazgeç
              </button>
            </p>
          )}
        </div>
        <div className="md:col-span-3 flex items-center gap-2 pb-2">
          <Checkbox id="aktif" name="aktif" defaultChecked={duyuru?.aktif ?? true} />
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
