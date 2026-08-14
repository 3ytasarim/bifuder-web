"use server";

import { createClient } from "@/lib/supabase/server";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function yazismaKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const baslik = String(formData.get("baslik") || "").trim();
  if (!baslik) return { basarili: false, hata: "Başlık zorunludur." };

  const eskiDosyaUrl = String(formData.get("eski_dosya_url") || "") || null;
  const dosyaSilFlag = formData.get("dosya_sil") === "on";
  let dosya_url: string | null = eskiDosyaUrl;

  const yuklenenUrl = String(formData.get("dosya_url_yuklenen") || "") || null;
  if (yuklenenUrl) {
    if (eskiDosyaUrl) await dosyaSil(eskiDosyaUrl, "yazismalar");
    dosya_url = yuklenenUrl;
  } else if (dosyaSilFlag && eskiDosyaUrl) {
    await dosyaSil(eskiDosyaUrl, "yazismalar");
    dosya_url = null;
  }

  const veri = {
    baslik,
    aciklama: String(formData.get("aciklama") || "").trim() || null,
    kurum: String(formData.get("kurum") || "").trim() || null,
    dosya_url,
    yazi_tarihi: String(formData.get("yazi_tarihi") || "") || null,
    aktif: formData.get("aktif") === "on",
  };

  const supabase = await createClient();
  if (id) {
    const { error } = await supabase.from("resmi_yazismalar").update(veri).eq("id", id);
    if (error) return { basarili: false, hata: error.message };
  } else {
    const { error } = await supabase.from("resmi_yazismalar").insert(veri);
    if (error) return { basarili: false, hata: error.message };
  }

  revalidatePath("/admin/resmi-yazismalar");
  revalidatePath("/resmi-yazismalar");
  redirect("/admin/resmi-yazismalar");
}

export async function yazismaSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const supabase = await createClient();
  const { data } = await supabase.from("resmi_yazismalar").select("dosya_url").eq("id", id).single();
  if (data?.dosya_url) await dosyaSil(data.dosya_url, "yazismalar");

  const { error } = await supabase.from("resmi_yazismalar").delete().eq("id", id);
  if (error) return { basarili: false, hata: error.message };
  revalidatePath("/admin/resmi-yazismalar");
  revalidatePath("/resmi-yazismalar");
  return { basarili: true };
}
