"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Save, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RichEditor } from "@/components/admin/rich-editor";
import { haberKaydet } from "./actions";
import { gorselSikistir } from "@/lib/image-compress";
import { clientDosyaYukle } from "@/lib/storage/client-upload";
import type { Haber } from "@/types/database";

interface Props {
  haber?: Haber | null;
}

export function HaberForm({ haber }: Props) {
  const [icerik, setIcerik] = useState(haber?.icerik ?? "");
  const [kategori, setKategori] = useState(haber?.kategori ?? "Haber");
  const [gorselSil, setGorselSil] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    formData.set("icerik", icerik);
    formData.set("kategori", kategori);
    if (gorselSil) formData.set("gorsel_sil", "on");
    if (haber?.gorsel_url) formData.set("eski_gorsel_url", haber.gorsel_url);

    const gorsel = formData.get("gorsel") as File | null;
    if (gorsel && gorsel.size > 0) {
      const yuklenecek = gorsel.type.startsWith("image/") ? await gorselSikistir(gorsel) : gorsel;
      const url = await clientDosyaYukle(yuklenecek, "haberler");
      formData.delete("gorsel");
      if (url) formData.set("gorsel_url_yuklenen", url);
    } else {
      formData.delete("gorsel");
    }

    startTransition(async () => {
      const sonuc = await haberKaydet(haber?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) {
        toast.error(sonuc.hata ?? "Kayıt sırasında bir hata oluştu.");
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <Label htmlFor="baslik">Başlık <span className="text-red-500">*</span></Label>
          <Input id="baslik" name="baslik" defaultValue={haber?.baslik} required className="mt-1.5" />
        </div>
        <div className="md:col-span-3">
          <Label>Kategori</Label>
          <Select value={kategori} onValueChange={setKategori}>
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Haber">Haber</SelectItem>
              <SelectItem value="Blog">Blog</SelectItem>
              <SelectItem value="Duyuru">Duyuru</SelectItem>
              <SelectItem value="Etkinlik">Etkinlik</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-3">
          <Label htmlFor="tarih">Tarih</Label>
          <Input id="tarih" name="tarih" type="date" defaultValue={haber?.tarih ?? new Date().toISOString().slice(0, 10)} className="mt-1.5" />
        </div>
      </div>

      <div>
        <Label htmlFor="ozet">Özet</Label>
        <Textarea id="ozet" name="ozet" defaultValue={haber?.ozet ?? ""} rows={2} className="mt-1.5" />
      </div>

      <div>
        <Label>İçerik</Label>
        <div className="mt-1.5">
          <RichEditor value={icerik} onChange={setIcerik} />
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-9">
          <Label htmlFor="gorsel">Görsel (jpg, png, webp)</Label>
          <Input id="gorsel" name="gorsel" type="file" accept="image/*" className="mt-1.5" />
          {haber?.gorsel_url && !gorselSil && (
            <div className="mt-2 flex items-center gap-3">
              <div className="relative w-20 h-14 rounded overflow-hidden">
                <Image src={haber.gorsel_url} alt="Mevcut" fill className="object-cover" sizes="80px" />
              </div>
              <button type="button" onClick={() => setGorselSil(true)} className="text-red-600 hover:text-red-700 text-xs inline-flex items-center gap-0.5">
                <X className="h-3 w-3" /> Görseli sil
              </button>
            </div>
          )}
          {gorselSil && (
            <p className="text-xs text-red-600 mt-2">
              Mevcut görsel kayıt sırasında silinecek.{" "}
              <button type="button" onClick={() => setGorselSil(false)} className="underline">
                Vazgeç
              </button>
            </p>
          )}
        </div>
        <div className="md:col-span-3 flex items-center gap-2 pb-2">
          <Checkbox id="aktif" name="aktif" defaultChecked={haber?.aktif ?? true} />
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
