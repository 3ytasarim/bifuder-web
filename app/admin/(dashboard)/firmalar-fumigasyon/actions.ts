"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function firmaKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const firma_adi = String(formData.get("firma_adi") || "").trim();
  if (!firma_adi) return { basarili: false, hata: "Firma adı zorunludur." };

  const veri = {
    firma_adi,
    ruhsat_no: String(formData.get("ruhsat_no") || "").trim() || null,
    sehir: String(formData.get("sehir") || "").trim() || null,
    telefon: String(formData.get("telefon") || "").trim() || null,
    email: String(formData.get("email") || "").trim() || null,
    adres: String(formData.get("adres") || "").trim() || null,
    aktif: formData.get("aktif") === "on",
  };

  const supabase = await createClient();
  if (id) {
    const { error } = await supabase.from("firmalar_fumigasyon").update(veri).eq("id", id);
    if (error) return { basarili: false, hata: error.message };
  } else {
    const { error } = await supabase.from("firmalar_fumigasyon").insert(veri);
    if (error) return { basarili: false, hata: error.message };
  }

  revalidatePath("/admin/firmalar-fumigasyon");
  revalidatePath("/ruhsatli-fumigasyon");
  redirect("/admin/firmalar-fumigasyon");
}

export async function firmaSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("firmalar_fumigasyon").delete().eq("id", id);
  if (error) return { basarili: false, hata: error.message };
  revalidatePath("/admin/firmalar-fumigasyon");
  revalidatePath("/ruhsatli-fumigasyon");
  return { basarili: true };
}
