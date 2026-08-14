"use client";

import { useState, useTransition } from "react";
import { LogIn, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { girisYap } from "./actions";

export function LoginForm() {
  const [hata, setHata] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    setHata("");
    startTransition(async () => {
      const sonuc = await girisYap(formData);
      if (sonuc?.hata) setHata(sonuc.hata);
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      {hata && (
        <div className="bg-red-50 border border-red-200 text-red-900 p-3 rounded-md text-sm flex items-start gap-2">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          {hata}
        </div>
      )}
      <div>
        <Label htmlFor="email">E-Posta</Label>
        <Input id="email" name="email" type="email" required autoFocus className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="password">Şifre</Label>
        <Input id="password" name="password" type="password" required className="mt-1.5" />
      </div>
      <Button type="submit" disabled={isPending} className="w-full" size="lg">
        <LogIn className="mr-1" />
        {isPending ? "Giriş yapılıyor..." : "Giriş Yap"}
      </Button>
    </form>
  );
}
