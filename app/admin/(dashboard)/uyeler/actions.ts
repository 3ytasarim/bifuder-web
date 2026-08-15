"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function uyeKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  const firma_adi = String(formData.get("firma_adi") || "").trim();
  if (!firma_adi) return { basarili: false, hata: "Firma adı zorunludur." };

  const uyelikTarihiStr = String(formData.get("uyelik_tarihi") || "") || null;

  const veri = {
    firma_adi,
    yetkili_ad_soyad: String(formData.get("yetkili_ad_soyad") || "").trim() || null,
    sehir: String(formData.get("sehir") || "").trim() || null,
    telefon: String(formData.get("telefon") || "").trim() || null,
    email: String(formData.get("email") || "").trim() || null,
    web_sitesi: String(formData.get("web_sitesi") || "").trim() || null,
    uyelik_tarihi: uyelikTarihiStr ? new Date(uyelikTarihiStr) : null,
    aktif: formData.get("aktif") === "on",
  };

  try {
    if (id) {
      await prisma.uye.update({ where: { id }, data: veri });
    } else {
      await prisma.uye.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/uyeler");
  revalidatePath("/uyeler");
  redirect("/admin/uyeler");
}

export async function uyeSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    await prisma.uye.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }
  revalidatePath("/admin/uyeler");
  revalidatePath("/uyeler");
  return { basarili: true };
}
