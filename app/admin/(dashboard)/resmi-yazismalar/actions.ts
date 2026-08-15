"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function yazismaKaydet(
  id: number | null,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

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

  const yaziTarihiStr = String(formData.get("yazi_tarihi") || "") || null;

  const veri = {
    baslik,
    aciklama: String(formData.get("aciklama") || "").trim() || null,
    kurum: String(formData.get("kurum") || "").trim() || null,
    dosya_url,
    yazi_tarihi: yaziTarihiStr ? new Date(yaziTarihiStr) : null,
    aktif: formData.get("aktif") === "on",
  };

  try {
    if (id) {
      await prisma.resmiYazisma.update({ where: { id }, data: veri });
    } else {
      await prisma.resmiYazisma.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/resmi-yazismalar");
  revalidatePath("/resmi-yazismalar");
  redirect("/admin/resmi-yazismalar");
}

export async function yazismaSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    const data = await prisma.resmiYazisma.findUnique({ where: { id }, select: { dosya_url: true } });
    if (data?.dosya_url) await dosyaSil(data.dosya_url, "yazismalar");

    await prisma.resmiYazisma.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }
  revalidatePath("/admin/resmi-yazismalar");
  revalidatePath("/resmi-yazismalar");
  return { basarili: true };
}
