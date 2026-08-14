"use client";

import { useTransition } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { firmaKaydet } from "./actions";
import type { Firma } from "@/types/database";

export function FirmaForm({ firma }: { firma?: Firma | null }) {
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const sonuc = await firmaKaydet(firma?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-8">
          <Label htmlFor="firma_adi">Firma Adı <span className="text-red-500">*</span></Label>
          <Input id="firma_adi" name="firma_adi" defaultValue={firma?.firma_adi} required className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="ruhsat_no">Ruhsat No</Label>
          <Input id="ruhsat_no" name="ruhsat_no" defaultValue={firma?.ruhsat_no ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="sehir">Şehir</Label>
          <Input id="sehir" name="sehir" defaultValue={firma?.sehir ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="telefon">Telefon</Label>
          <Input id="telefon" name="telefon" defaultValue={firma?.telefon ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="email">E-Posta</Label>
          <Input id="email" name="email" type="email" defaultValue={firma?.email ?? ""} className="mt-1.5" />
        </div>
        <div className="md:col-span-12">
          <Label htmlFor="adres">Adres</Label>
          <Textarea id="adres" name="adres" defaultValue={firma?.adres ?? ""} rows={2} className="mt-1.5" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox id="aktif" name="aktif" defaultChecked={firma?.aktif ?? true} />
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
