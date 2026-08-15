"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function haberKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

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

  const veri = { baslik, ozet, icerik, tarih: new Date(tarih), kategori, aktif, gorsel_url };

  try {
    if (id) {
      await prisma.haber.update({ where: { id }, data: veri });
    } else {
      await prisma.haber.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/haberler");
  revalidatePath("/haberler");
  revalidatePath("/");
  redirect("/admin/haberler");
}

export async function haberSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    const data = await prisma.haber.findUnique({ where: { id }, select: { gorsel_url: true } });
    if (data?.gorsel_url) await dosyaSil(data.gorsel_url, "haberler");

    await prisma.haber.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/haberler");
  revalidatePath("/haberler");
  return { basarili: true };
}
