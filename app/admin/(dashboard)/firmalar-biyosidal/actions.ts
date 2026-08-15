"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function firmaKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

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

  try {
    if (id) {
      await prisma.firmaBiyosidal.update({ where: { id }, data: veri });
    } else {
      await prisma.firmaBiyosidal.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/firmalar-biyosidal");
  revalidatePath("/ruhsatli-biyosidal");
  redirect("/admin/firmalar-biyosidal");
}

export async function firmaSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    await prisma.firmaBiyosidal.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }
  revalidatePath("/admin/firmalar-biyosidal");
  revalidatePath("/ruhsatli-biyosidal");
  return { basarili: true };
}
