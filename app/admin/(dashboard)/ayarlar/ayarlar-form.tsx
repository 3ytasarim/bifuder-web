"use client";

import { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ayarlariKaydet } from "./actions";

const ALANLAR: { anahtar: string; etiket: string; tip: "text" | "email" | "textarea"; tamGenislik?: boolean }[] = [
  { anahtar: "site_adi", etiket: "Site Kısaltma", tip: "text" },
  { anahtar: "site_tam_adi", etiket: "Site Tam Adı", tip: "text" },
  { anahtar: "baskan_ad", etiket: "Yön. Kur. Başkanı (Ad Soyad)", tip: "text" },
  { anahtar: "baskan_unvan", etiket: "Başkan Ünvanı", tip: "text" },
  { anahtar: "iletisim_tel", etiket: "Telefon", tip: "text" },
  { anahtar: "iletisim_cep", etiket: "Cep Telefonu", tip: "text" },
  { anahtar: "iletisim_email", etiket: "E-Posta", tip: "email" },
  { anahtar: "iletisim_web", etiket: "Web Sitesi", tip: "text" },
  { anahtar: "iletisim_adres", etiket: "Adres", tip: "textarea", tamGenislik: true },
];

export function AyarlarForm({ ayarlar }: { ayarlar: Record<string, string> }) {
  const [degerler, setDegerler] = useState(ayarlar);
  const [isPending, startTransition] = useTransition();

  function handleChange(anahtar: string, value: string) {
    setDegerler((prev) => ({ ...prev, [anahtar]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const sonuc = await ayarlariKaydet(degerler);
      if (sonuc.basarili) toast.success("Ayarlar güncellendi.");
      else toast.error(sonuc.hata ?? "Kayıt başarısız.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        {ALANLAR.map((alan) => (
          <div key={alan.anahtar} className={alan.tamGenislik ? "md:col-span-2" : ""}>
            <Label htmlFor={alan.anahtar}>{alan.etiket}</Label>
            {alan.tip === "textarea" ? (
              <Textarea
                id={alan.anahtar}
                value={degerler[alan.anahtar] ?? ""}
                onChange={(e) => handleChange(alan.anahtar, e.target.value)}
                rows={2}
                className="mt-1.5"
              />
            ) : (
              <Input
                id={alan.anahtar}
                type={alan.tip}
                value={degerler[alan.anahtar] ?? ""}
                onChange={(e) => handleChange(alan.anahtar, e.target.value)}
                className="mt-1.5"
              />
            )}
          </div>
        ))}
      </div>

      <div className="pt-3 border-t flex gap-2">
        <Button type="submit" disabled={isPending}>
          <Save className="mr-1" />
          {isPending ? "Kaydediliyor..." : "Ayarları Kaydet"}
        </Button>
      </div>
    </form>
  );
}
