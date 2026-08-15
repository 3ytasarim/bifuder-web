"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function mesajOkunduIsaretle(id: number): Promise<void> {
  const session = await auth();
  if (!session?.user) return;

  await prisma.iletisimMesaji.update({ where: { id }, data: { okundu: true } });
  revalidatePath("/admin/mesajlar");
  revalidatePath("/admin/dashboard");
}

export async function mesajSil(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    await prisma.iletisimMesaji.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }
  revalidatePath("/admin/mesajlar");
  revalidatePath("/admin/dashboard");
  return { basarili: true };
}
