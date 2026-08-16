"use client";

import { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { aidatKaydet } from "./actions";
import type { Aidat } from "@/types/database";

const AYLAR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];

interface Props {
  aidat?: Aidat | null;
  uyeler: { id: number; firma_adi: string }[];
}

export function AidatForm({ aidat, uyeler }: Props) {
  const [uyeId, setUyeId] = useState(aidat?.uye_id ? String(aidat.uye_id) : "");
  const [donemTipi, setDonemTipi] = useState<"Yillik" | "Aylik">(aidat?.donem_tipi ?? "Yillik");
  const [ay, setAy] = useState(aidat?.ay ? String(aidat.ay) : "1");
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    formData.set("uye_id", uyeId);
    formData.set("donem_tipi", donemTipi);
    if (donemTipi === "Aylik") formData.set("ay", ay);
    else formData.delete("ay");

    startTransition(async () => {
      const sonuc = await aidatKaydet(aidat?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-8">
          <Label>Üye <span className="text-red-500">*</span></Label>
          <Select value={uyeId} onValueChange={setUyeId}>
            <SelectTrigger className="mt-1.5"><SelectValue placeholder="Üye seçiniz..." /></SelectTrigger>
            <SelectContent>
              {uyeler.map((u) => (
                <SelectItem key={u.id} value={String(u.id)}>{u.firma_adi}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-4">
          <Label>Dönem Tipi <span className="text-red-500">*</span></Label>
          <Select value={donemTipi} onValueChange={(v) => setDonemTipi(v as "Yillik" | "Aylik")}>
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Yillik">Yıllık</SelectItem>
              <SelectItem value="Aylik">Aylık</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className={donemTipi === "Aylik" ? "md:col-span-3" : "md:col-span-4"}>
          <Label htmlFor="yil">Yıl <span className="text-red-500">*</span></Label>
          <Input id="yil" name="yil" type="number" min={2000} max={2100} defaultValue={aidat?.yil ?? new Date().getFullYear()} required className="mt-1.5" />
        </div>

        {donemTipi === "Aylik" && (
          <div className="md:col-span-3">
            <Label>Ay <span className="text-red-500">*</span></Label>
            <Select value={ay} onValueChange={setAy}>
              <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
              <SelectContent>
                {AYLAR.map((isim, idx) => (
                  <SelectItem key={idx + 1} value={String(idx + 1)}>{isim}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className={donemTipi === "Aylik" ? "md:col-span-3" : "md:col-span-4"}>
          <Label htmlFor="tutar">Tutar (TL) <span className="text-red-500">*</span></Label>
          <Input id="tutar" name="tutar" type="number" step="0.01" min="0" defaultValue={aidat?.tutar ?? ""} required className="mt-1.5" />
        </div>

        <div className={donemTipi === "Aylik" ? "md:col-span-3" : "md:col-span-4"}>
          <Label htmlFor="odeme_tarihi">Ödeme Tarihi</Label>
          <Input id="odeme_tarihi" name="odeme_tarihi" type="date" defaultValue={aidat?.odeme_tarihi ?? ""} className="mt-1.5" />
        </div>

        <div className="md:col-span-12">
          <Label htmlFor="aciklama">Açıklama</Label>
          <Input id="aciklama" name="aciklama" defaultValue={aidat?.aciklama ?? ""} placeholder="Opsiyonel not..." className="mt-1.5" />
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
