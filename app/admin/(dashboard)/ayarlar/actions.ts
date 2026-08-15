"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { invalidateAyarCache } from "@/lib/ayarlar";
import { revalidatePath } from "next/cache";

export async function ayarlariKaydet(
  ayarlar: Record<string, string>
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    for (const [anahtar, deger] of Object.entries(ayarlar)) {
      await prisma.siteAyar.update({
        where: { anahtar },
        data: { deger: deger.trim(), guncelleme_tarihi: new Date() },
      });
    }
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  invalidateAyarCache();
  revalidatePath("/", "layout");
  return { basarili: true };
}
