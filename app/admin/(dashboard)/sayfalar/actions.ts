"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function sayfaKaydet(
  slug: string,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const baslik = String(formData.get("baslik") || "").trim();
  const icerik = String(formData.get("icerik") || "");

  if (!baslik) return { basarili: false, hata: "Başlık zorunludur." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("sayfalar")
    .update({ baslik, icerik, guncelleme_tarihi: new Date().toISOString() })
    .eq("slug", slug);

  if (error) return { basarili: false, hata: error.message };

  revalidatePath("/admin/sayfalar");
  revalidatePath(`/${slug}`);
  redirect("/admin/sayfalar");
}
