"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function duyuruKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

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

  const veri = { baslik, ozet, icerik, tarih: new Date(tarih), aktif, dosya_url };

  try {
    if (id) {
      await prisma.duyuru.update({ where: { id }, data: veri });
    } else {
      await prisma.duyuru.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/duyurular");
  revalidatePath("/duyurular");
  revalidatePath("/");
  redirect("/admin/duyurular");
}

export async function duyuruSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    const data = await prisma.duyuru.findUnique({ where: { id }, select: { dosya_url: true } });
    if (data?.dosya_url) await dosyaSil(data.dosya_url, "duyurular");

    await prisma.duyuru.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/duyurular");
  revalidatePath("/duyurular");
  return { basarili: true };
}
