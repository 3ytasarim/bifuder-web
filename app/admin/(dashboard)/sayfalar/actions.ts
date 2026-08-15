"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function sayfaKaydet(
  slug: string,
  formData: FormData
): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  const baslik = String(formData.get("baslik") || "").trim();
  const icerik = String(formData.get("icerik") || "");

  if (!baslik) return { basarili: false, hata: "Başlık zorunludur." };

  try {
    await prisma.sayfa.update({
      where: { slug },
      data: { baslik, icerik, guncelleme_tarihi: new Date() },
    });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/sayfalar");
  revalidatePath(`/${slug}`);
  redirect("/admin/sayfalar");
}
