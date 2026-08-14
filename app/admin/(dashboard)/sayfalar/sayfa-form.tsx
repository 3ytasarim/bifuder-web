"use client";

import { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RichEditor } from "@/components/admin/rich-editor";
import { sayfaKaydet } from "./actions";
import type { Sayfa } from "@/types/database";

export function SayfaForm({ sayfa }: { sayfa: Sayfa }) {
  const [icerik, setIcerik] = useState(sayfa.icerik ?? "");
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    formData.set("icerik", icerik);
    startTransition(async () => {
      const sonuc = await sayfaKaydet(sayfa.slug, formData);
      if (sonuc && !sonuc.basarili) {
        toast.error(sonuc.hata ?? "Kayıt sırasında bir hata oluştu.");
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-9">
          <Label htmlFor="baslik">Sayfa Başlığı <span className="text-red-500">*</span></Label>
          <Input id="baslik" name="baslik" defaultValue={sayfa.baslik} required className="mt-1.5" />
        </div>
        <div className="md:col-span-3">
          <Label>URL Adı (sabit)</Label>
          <Input value={sayfa.slug} disabled className="mt-1.5 bg-gray-50" />
        </div>
      </div>

      <div>
        <Label>İçerik</Label>
        <div className="mt-1.5">
          <RichEditor value={icerik} onChange={setIcerik} />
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
