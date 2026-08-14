"use server";

import { createClient } from "@/lib/supabase/server";

export async function sifreDegistir(
  yeniSifre: string
): Promise<{ basarili: boolean; hata?: string }> {
  if (yeniSifre.length < 6) {
    return { basarili: false, hata: "Yeni şifre en az 6 karakter olmalıdır." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: yeniSifre });

  if (error) {
    return { basarili: false, hata: "Şifre değiştirilemedi: " + error.message };
  }

  return { basarili: true };
}
