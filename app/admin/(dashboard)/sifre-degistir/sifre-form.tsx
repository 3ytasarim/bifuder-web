"use client";

import { useState, useTransition } from "react";
import { Shield, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { sifreDegistir } from "./actions";

export function SifreForm() {
  const [yeni, setYeni] = useState("");
  const [tekrar, setTekrar] = useState("");
  const [isPending, startTransition] = useTransition();
  const [mesaj, setMesaj] = useState<{ tip: "success" | "destructive"; metin: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMesaj(null);

    if (yeni.length < 6) {
      setMesaj({ tip: "destructive", metin: "Yeni şifre en az 6 karakter olmalıdır." });
      return;
    }
    if (yeni !== tekrar) {
      setMesaj({ tip: "destructive", metin: "Şifreler eşleşmiyor." });
      return;
    }

    startTransition(async () => {
      const sonuc = await sifreDegistir(yeni);
      if (sonuc.basarili) {
        setMesaj({ tip: "success", metin: "Şifreniz başarıyla güncellendi." });
        setYeni("");
        setTekrar("");
        toast.success("Şifre güncellendi.");
      } else {
        setMesaj({ tip: "destructive", metin: sonuc.hata ?? "Şifre değiştirilemedi." });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mesaj && (
        <Alert variant={mesaj.tip}>
          <AlertDescription>{mesaj.metin}</AlertDescription>
        </Alert>
      )}

      <div>
        <Label htmlFor="yeni">Yeni Şifre <span className="text-red-500">*</span> <span className="text-xs text-gray-500 font-normal">(en az 6 karakter)</span></Label>
        <Input id="yeni" type="password" minLength={6} required value={yeni} onChange={(e) => setYeni(e.target.value)} className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="tekrar">Yeni Şifre (Tekrar) <span className="text-red-500">*</span></Label>
        <Input id="tekrar" type="password" minLength={6} required value={tekrar} onChange={(e) => setTekrar(e.target.value)} className="mt-1.5" />
      </div>

      <div className="pt-3 border-t">
        <Button type="submit" disabled={isPending}>
          <ShieldCheck className="mr-1" />
          {isPending ? "Güncelleniyor..." : "Şifreyi Güncelle"}
        </Button>
      </div>

      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription className="text-xs">
          Supabase Auth ile güvenli şekilde şifre değiştirilir. Mevcut şifreyi doğrulamak için bir önceki giriş oturumu kullanılır.
        </AlertDescription>
      </Alert>
    </form>
  );
}
