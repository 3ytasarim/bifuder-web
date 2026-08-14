"use client";

import { useState, useTransition } from "react";
import { Save, FileText, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mevzuatKaydet } from "./actions";
import { gorselSikistir } from "@/lib/image-compress";
import { clientDosyaYukle } from "@/lib/storage/client-upload";
import type { Mevzuat } from "@/types/database";

const KATEGORILER = ["Yönetmelik", "Genelge", "Kanun", "Tebliğ", "Yönerge", "Diğer"];

export function MevzuatForm({ mevzuat }: { mevzuat?: Mevzuat | null }) {
  const [kategori, setKategori] = useState(mevzuat?.kategori ?? "Yönetmelik");
  const [dosyaSilFlag, setDosyaSilFlag] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    formData.set("kategori", kategori);
    if (dosyaSilFlag) formData.set("dosya_sil", "on");
    if (mevzuat?.dosya_url) formData.set("eski_dosya_url", mevzuat.dosya_url);

    const dosya = formData.get("dosya") as File | null;
    if (dosya && dosya.size > 0) {
      const yuklenecek = dosya.type.startsWith("image/") ? await gorselSikistir(dosya) : dosya;
      const url = await clientDosyaYukle(yuklenecek, "mevzuat");
      formData.delete("dosya");
      if (url) formData.set("dosya_url_yuklenen", url);
    } else {
      formData.delete("dosya");
    }

    startTransition(async () => {
      const sonuc = await mevzuatKaydet(mevzuat?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-8">
          <Label htmlFor="baslik">Başlık <span className="text-red-500">*</span></Label>
          <Input id="baslik" name="baslik" defaultValue={mevzuat?.baslik} required className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="yayim_tarihi">Yayım Tarihi</Label>
          <Input id="yayim_tarihi" name="yayim_tarihi" type="date" defaultValue={mevzuat?.yayim_tarihi ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label>Kategori</Label>
          <Select value={kategori} onValueChange={setKategori}>
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              {KATEGORILER.map((k) => (
                <SelectItem key={k} value={k}>{k}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-8">
          <Label htmlFor="dis_link">Dış Bağlantı (opsiyonel)</Label>
          <Input id="dis_link" name="dis_link" type="url" defaultValue={mevzuat?.dis_link ?? ""} placeholder="https://www.mevzuat.gov.tr/..." className="mt-1.5" />
        </div>
        <div className="md:col-span-12">
          <Label htmlFor="aciklama">Açıklama</Label>
          <Textarea id="aciklama" name="aciklama" defaultValue={mevzuat?.aciklama ?? ""} rows={3} className="mt-1.5" />
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-9">
          <Label htmlFor="dosya">Dosya (PDF, DOC)</Label>
          <Input id="dosya" name="dosya" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="mt-1.5" />
          {mevzuat?.dosya_url && !dosyaSilFlag && (
            <p className="text-xs text-gray-600 mt-2 flex items-center gap-2">
              <FileText className="h-3 w-3" />
              <a href={mevzuat.dosya_url} target="_blank" rel="noreferrer" className="hover:text-bifuder-navy underline">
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
          <Checkbox id="aktif" name="aktif" defaultChecked={mevzuat?.aktif ?? true} />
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
