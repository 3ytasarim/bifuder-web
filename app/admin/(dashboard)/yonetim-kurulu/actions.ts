"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function ykKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  const ad_soyad = String(formData.get("ad_soyad") || "").trim();
  if (!ad_soyad) return { basarili: false, hata: "Ad Soyad zorunludur." };
  const gorev = String(formData.get("gorev") || "").trim();
  if (!gorev) return { basarili: false, hata: "Görev zorunludur." };

  const veri = {
    ad_soyad,
    gorev,
    grup: String(formData.get("grup") || "YK Asil"),
    sira: Number(formData.get("sira") || 0),
    aktif: formData.get("aktif") === "on",
  };

  try {
    if (id) {
      await prisma.yonetimKuruluUyesi.update({ where: { id }, data: veri });
    } else {
      await prisma.yonetimKuruluUyesi.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/yonetim-kurulu");
  revalidatePath("/yonetim-kurulu");
  redirect("/admin/yonetim-kurulu");
}

export async function ykSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    await prisma.yonetimKuruluUyesi.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/yonetim-kurulu");
  revalidatePath("/yonetim-kurulu");
  return { basarili: true };
}
