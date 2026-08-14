"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function mesajOkunduIsaretle(id: number): Promise<void> {
  const supabase = await createClient();
  await supabase.from("iletisim_mesajlari").update({ okundu: true }).eq("id", id);
  revalidatePath("/admin/mesajlar");
  revalidatePath("/admin/dashboard");
}

export async function mesajSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("iletisim_mesajlari").delete().eq("id", id);
  if (error) return { basarili: false, hata: error.message };
  revalidatePath("/admin/mesajlar");
  revalidatePath("/admin/dashboard");
  return { basarili: true };
}
