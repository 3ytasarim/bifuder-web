"use client";

import { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ykKaydet } from "./actions";
import type { YonetimKurulu } from "@/types/database";

export function YkForm({ kisi }: { kisi?: YonetimKurulu | null }) {
  const [grup, setGrup] = useState(kisi?.grup ?? "YK Asil");
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    formData.set("grup", grup);
    startTransition(async () => {
      const sonuc = await ykKaydet(kisi?.id ?? null, formData);
      if (sonuc && !sonuc.basarili) toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <Label htmlFor="ad_soyad">Ad Soyad <span className="text-red-500">*</span></Label>
          <Input id="ad_soyad" name="ad_soyad" defaultValue={kisi?.ad_soyad} required className="mt-1.5" />
        </div>
        <div className="md:col-span-6">
          <Label htmlFor="gorev">Görev <span className="text-red-500">*</span></Label>
          <Input id="gorev" name="gorev" defaultValue={kisi?.gorev} required placeholder="Başkan, Genel Sekreter, Üye..." className="mt-1.5" />
        </div>
        <div className="md:col-span-8">
          <Label>Grup <span className="text-red-500">*</span></Label>
          <Select value={grup} onValueChange={setGrup}>
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="YK Asil">Yönetim Kurulu Asil</SelectItem>
              <SelectItem value="YK Yedek">Yönetim Kurulu Yedek</SelectItem>
              <SelectItem value="Denetim Asil">Denetim Kurulu Asil</SelectItem>
              <SelectItem value="Denetim Yedek">Denetim Kurulu Yedek</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-4">
          <Label htmlFor="sira">Sıra</Label>
          <Input id="sira" name="sira" type="number" defaultValue={kisi?.sira ?? 0} className="mt-1.5" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox id="aktif" name="aktif" defaultChecked={kisi?.aktif ?? true} />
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
