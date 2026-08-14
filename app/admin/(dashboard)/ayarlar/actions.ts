"use server";

import { createClient } from "@/lib/supabase/server";
import { invalidateAyarCache } from "@/lib/ayarlar";
import { revalidatePath } from "next/cache";

export async function ayarlariKaydet(
  ayarlar: Record<string, string>
): Promise<{ basarili: boolean; hata?: string }> {
  const supabase = await createClient();

  for (const [anahtar, deger] of Object.entries(ayarlar)) {
    const { error } = await supabase
      .from("site_ayarlar")
      .update({ deger: deger.trim(), guncelleme_tarihi: new Date().toISOString() })
      .eq("anahtar", anahtar);
    if (error) return { basarili: false, hata: error.message };
  }

  invalidateAyarCache();
  revalidatePath("/", "layout");
  return { basarili: true };
}
