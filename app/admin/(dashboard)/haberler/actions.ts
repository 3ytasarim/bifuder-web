"use server";

import { createClient } from "@/lib/supabase/server";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function haberKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const baslik = String(formData.get("baslik") || "").trim();
  const ozet = String(formData.get("ozet") || "").trim() || null;
  const icerik = String(formData.get("icerik") || "") || null;
  const tarih = String(formData.get("tarih") || "");
  const kategori = String(formData.get("kategori") || "Haber");
  const aktif = formData.get("aktif") === "on";
  const eskiGorselUrl = String(formData.get("eski_gorsel_url") || "") || null;
  const gorselSilFlag = formData.get("gorsel_sil") === "on";

  if (!baslik) return { basarili: false, hata: "Başlık zorunludur." };

  let gorsel_url: string | null = eskiGorselUrl;

  const yuklenenUrl = String(formData.get("gorsel_url_yuklenen") || "") || null;
  if (yuklenenUrl) {
    if (eskiGorselUrl) await dosyaSil(eskiGorselUrl, "haberler");
    gorsel_url = yuklenenUrl;
  } else if (gorselSilFlag && eskiGorselUrl) {
    await dosyaSil(eskiGorselUrl, "haberler");
    gorsel_url = null;
  }

  const supabase = await createClient();
  const veri = { baslik, ozet, icerik, tarih, kategori, aktif, gorsel_url };

  if (id) {
    const { error } = await supabase.from("haberler").update(veri).eq("id", id);
    if (error) return { basarili: false, hata: error.message };
  } else {
    const { error } = await supabase.from("haberler").insert(veri);
    if (error) return { basarili: false, hata: error.message };
  }

  revalidatePath("/admin/haberler");
  revalidatePath("/haberler");
  revalidatePath("/");
  redirect("/admin/haberler");
}

export async function haberSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const supabase = await createClient();
  const { data } = await supabase.from("haberler").select("gorsel_url").eq("id", id).single();
  if (data?.gorsel_url) await dosyaSil(data.gorsel_url, "haberler");

  const { error } = await supabase.from("haberler").delete().eq("id", id);
  if (error) return { basarili: false, hata: error.message };

  revalidatePath("/admin/haberler");
  revalidatePath("/haberler");
  return { basarili: true };
}
