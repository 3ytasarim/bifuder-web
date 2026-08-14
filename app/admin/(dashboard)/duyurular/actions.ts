"use server";

import { createClient } from "@/lib/supabase/server";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function duyuruKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const baslik = String(formData.get("baslik") || "").trim();
  const ozet = String(formData.get("ozet") || "").trim() || null;
  const icerik = String(formData.get("icerik") || "") || null;
  const tarih = String(formData.get("tarih") || "");
  const aktif = formData.get("aktif") === "on";
  const eskiDosyaUrl = String(formData.get("eski_dosya_url") || "") || null;
  const dosyaSilFlag = formData.get("dosya_sil") === "on";

  if (!baslik) return { basarili: false, hata: "Başlık zorunludur." };

  let dosya_url: string | null = eskiDosyaUrl;

  const yuklenenUrl = String(formData.get("dosya_url_yuklenen") || "") || null;
  if (yuklenenUrl) {
    if (eskiDosyaUrl) await dosyaSil(eskiDosyaUrl, "duyurular");
    dosya_url = yuklenenUrl;
  } else if (dosyaSilFlag && eskiDosyaUrl) {
    await dosyaSil(eskiDosyaUrl, "duyurular");
    dosya_url = null;
  }

  const supabase = await createClient();
  const veri = { baslik, ozet, icerik, tarih, aktif, dosya_url };

  if (id) {
    const { error } = await supabase.from("duyurular").update(veri).eq("id", id);
    if (error) return { basarili: false, hata: error.message };
  } else {
    const { error } = await supabase.from("duyurular").insert(veri);
    if (error) return { basarili: false, hata: error.message };
  }

  revalidatePath("/admin/duyurular");
  revalidatePath("/duyurular");
  revalidatePath("/");
  redirect("/admin/duyurular");
}

export async function duyuruSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const supabase = await createClient();
  const { data } = await supabase.from("duyurular").select("dosya_url").eq("id", id).single();
  if (data?.dosya_url) await dosyaSil(data.dosya_url, "duyurular");

  const { error } = await supabase.from("duyurular").delete().eq("id", id);
  if (error) return { basarili: false, hata: error.message };

  revalidatePath("/admin/duyurular");
  revalidatePath("/duyurular");
  return { basarili: true };
}
