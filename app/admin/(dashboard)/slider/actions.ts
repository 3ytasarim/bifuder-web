"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function sliderKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  const eskiGorselUrl = String(formData.get("eski_gorsel_url") || "") || null;
  const yuklenenUrl = String(formData.get("gorsel_url_yuklenen") || "") || null;

  let gorsel_url: string | null = eskiGorselUrl;
  if (yuklenenUrl) {
    if (eskiGorselUrl) await dosyaSil(eskiGorselUrl, "haberler");
    gorsel_url = yuklenenUrl;
  }

  if (!gorsel_url) return { basarili: false, hata: "Slide görseli zorunludur." };

  const veri = {
    gorsel_url,
    baslik: String(formData.get("baslik") || "").trim() || null,
    alt_metin: String(formData.get("alt_metin") || "").trim() || null,
    buton_metni: String(formData.get("buton_metni") || "").trim() || null,
    buton_link: String(formData.get("buton_link") || "").trim() || null,
    sira: Number(formData.get("sira") || 0),
    aktif: formData.get("aktif") === "on",
  };

  try {
    if (id) {
      await prisma.sliderSlide.update({ where: { id }, data: veri });
    } else {
      await prisma.sliderSlide.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/slider");
  revalidatePath("/");
  redirect("/admin/slider");
}

export async function sliderSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    const data = await prisma.sliderSlide.findUnique({ where: { id }, select: { gorsel_url: true } });
    if (data?.gorsel_url) await dosyaSil(data.gorsel_url, "haberler");

    await prisma.sliderSlide.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/slider");
  revalidatePath("/");
  return { basarili: true };
}
