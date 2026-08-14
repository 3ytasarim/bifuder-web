"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function uyeKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const firma_adi = String(formData.get("firma_adi") || "").trim();
  if (!firma_adi) return { basarili: false, hata: "Firma adı zorunludur." };

  const veri = {
    firma_adi,
    yetkili_ad_soyad: String(formData.get("yetkili_ad_soyad") || "").trim() || null,
    sehir: String(formData.get("sehir") || "").trim() || null,
    telefon: String(formData.get("telefon") || "").trim() || null,
    email: String(formData.get("email") || "").trim() || null,
    web_sitesi: String(formData.get("web_sitesi") || "").trim() || null,
    uyelik_tarihi: String(formData.get("uyelik_tarihi") || "") || null,
    aktif: formData.get("aktif") === "on",
  };

  const supabase = await createClient();
  if (id) {
    const { error } = await supabase.from("uyeler").update(veri).eq("id", id);
    if (error) return { basarili: false, hata: error.message };
  } else {
    const { error } = await supabase.from("uyeler").insert(veri);
    if (error) return { basarili: false, hata: error.message };
  }

  revalidatePath("/admin/uyeler");
  revalidatePath("/uyeler");
  redirect("/admin/uyeler");
}

export async function uyeSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("uyeler").delete().eq("id", id);
  if (error) return { basarili: false, hata: error.message };
  revalidatePath("/admin/uyeler");
  revalidatePath("/uyeler");
  return { basarili: true };
}
