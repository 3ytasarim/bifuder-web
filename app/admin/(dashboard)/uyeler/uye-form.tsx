"use client";

import { useTransition } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { uyeKaydet } from "./actions";
import type { Uye } from "@/types/database";

export function UyeForm({ uye }: { uye?: Uye | null }) {
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const sonuc = await uyeKaydet(uye?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-8">
          <Label htmlFor="firma_adi">Firma Adı <span className="text-red-500">*</span></Label>
          <Input id="firma_adi" name="firma_adi" defaultValue={uye?.firma_adi} required className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="uyelik_tarihi">Üyelik Tarihi</Label>
          <Input id="uyelik_tarihi" name="uyelik_tarihi" type="date" defaultValue={uye?.uyelik_tarihi ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-6">
          <Label htmlFor="yetkili_ad_soyad">Yetkili Ad Soyad</Label>
          <Input id="yetkili_ad_soyad" name="yetkili_ad_soyad" defaultValue={uye?.yetkili_ad_soyad ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-6">
          <Label htmlFor="sehir">Şehir</Label>
          <Input id="sehir" name="sehir" defaultValue={uye?.sehir ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="telefon">Telefon</Label>
          <Input id="telefon" name="telefon" defaultValue={uye?.telefon ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="email">E-Posta</Label>
          <Input id="email" name="email" type="email" defaultValue={uye?.email ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="web_sitesi">Web Sitesi</Label>
          <Input id="web_sitesi" name="web_sitesi" type="url" defaultValue={uye?.web_sitesi ?? ""} placeholder="https://..." className="mt-1.5" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox id="aktif" name="aktif" defaultChecked={uye?.aktif ?? true} />
        <Label htmlFor="aktif" className="cursor-pointer">Aktif (sitede görünsün)</Label>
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
