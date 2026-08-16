"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function aidatKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  const uye_id = Number(formData.get("uye_id") || 0);
  if (!uye_id) return { basarili: false, hata: "Üye seçilmelidir." };

  const donem_tipi = String(formData.get("donem_tipi") || "Yillik");
  if (donem_tipi !== "Yillik" && donem_tipi !== "Aylik") {
    return { basarili: false, hata: "Dönem tipi geçersiz." };
  }

  const yil = Number(formData.get("yil") || 0);
  if (!yil || yil < 1900 || yil > 2200) return { basarili: false, hata: "Geçerli bir yıl giriniz." };

  let ay: number | null = null;
  if (donem_tipi === "Aylik") {
    ay = Number(formData.get("ay") || 0);
    if (!ay || ay < 1 || ay > 12) return { basarili: false, hata: "Ay 1-12 arasında olmalıdır." };
  }

  const tutar = Number(formData.get("tutar") || 0);
  if (tutar < 0) return { basarili: false, hata: "Tutar negatif olamaz." };

  const odemeTarihiStr = String(formData.get("odeme_tarihi") || "") || null;

  const veri = {
    uye_id,
    donem_tipi,
    yil,
    ay,
    tutar,
    odeme_tarihi: odemeTarihiStr ? new Date(odemeTarihiStr) : null,
    aciklama: String(formData.get("aciklama") || "").trim() || null,
  };

  try {
    if (id) {
      await prisma.aidat.update({ where: { id }, data: veri });
    } else {
      await prisma.aidat.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/aidatlar");
  redirect("/admin/aidatlar");
}

export async function aidatSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    await prisma.aidat.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/aidatlar");
  return { basarili: true };
}
