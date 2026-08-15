"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { dosyaSil } from "@/lib/storage/upload";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function mevzuatKaydet(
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
    if (eskiDosyaUrl) await dosyaSil(eskiDosyaUrl, "mevzuat");
    dosya_url = yuklenenUrl;
  } else if (dosyaSilFlag && eskiDosyaUrl) {
    await dosyaSil(eskiDosyaUrl, "mevzuat");
    dosya_url = null;
  }

  const yayimTarihiStr = String(formData.get("yayim_tarihi") || "") || null;

  const veri = {
    baslik,
    aciklama: String(formData.get("aciklama") || "").trim() || null,
    kategori: String(formData.get("kategori") || "Yönetmelik"),
    dosya_url,
    dis_link: String(formData.get("dis_link") || "").trim() || null,
    yayim_tarihi: yayimTarihiStr ? new Date(yayimTarihiStr) : null,
    aktif: formData.get("aktif") === "on",
  };

  try {
    if (id) {
      await prisma.mevzuat.update({ where: { id }, data: veri });
    } else {
      await prisma.mevzuat.create({ data: veri });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/mevzuat");
  revalidatePath("/mevzuat");
  redirect("/admin/mevzuat");
}

export async function mevzuatSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    const data = await prisma.mevzuat.findUnique({ where: { id }, select: { dosya_url: true } });
    if (data?.dosya_url) await dosyaSil(data.dosya_url, "mevzuat");

    await prisma.mevzuat.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }
  revalidatePath("/admin/mevzuat");
  revalidatePath("/mevzuat");
  return { basarili: true };
}
