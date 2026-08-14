"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { iletisimGonder } from "./actions";

export function IletisimForm() {
  const [isPending, startTransition] = useTransition();
  const [basarili, setBasarili] = useState(false);

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const sonuc = await iletisimGonder(formData);
      if (sonuc.basarili) {
        setBasarili(true);
        toast.success("Mesajınız başarıyla iletildi!");
      } else {
        toast.error(sonuc.hata);
      }
    });
  }

  if (basarili) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-3" />
        <h5 className="font-semibold text-green-900 mb-2">Mesajınız İletildi</h5>
        <p className="text-sm text-green-800">En kısa sürede sizinle iletişime geçeceğiz. Teşekkür ederiz.</p>
        <Button onClick={() => setBasarili(false)} variant="outline" className="mt-4">
          Yeni Mesaj Gönder
        </Button>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="ad_soyad">Ad Soyad <span className="text-red-500">*</span></Label>
          <Input id="ad_soyad" name="ad_soyad" required className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="email">E-Posta <span className="text-red-500">*</span></Label>
          <Input id="email" name="email" type="email" required className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="telefon">Telefon</Label>
          <Input id="telefon" name="telefon" type="tel" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="konu">Konu</Label>
          <Input id="konu" name="konu" className="mt-1.5" />
        </div>
      </div>
      <div>
        <Label htmlFor="mesaj">Mesaj <span className="text-red-500">*</span></Label>
        <Textarea id="mesaj" name="mesaj" rows={6} required className="mt-1.5" />
      </div>
      <Button type="submit" disabled={isPending} size="lg">
        <Send className="mr-1" />
        {isPending ? "Gönderiliyor..." : "Mesajı Gönder"}
      </Button>
    </form>
  );
}
