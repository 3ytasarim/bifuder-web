"use server";

import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function sifreDegistir(
  yeniSifre: string
): Promise<{ basarili: boolean; hata?: string }> {
  if (yeniSifre.length < 6) {
    return { basarili: false, hata: "Yeni şifre en az 6 karakter olmalıdır." };
  }

  const session = await auth();
  if (!session?.user?.email) {
    return { basarili: false, hata: "Oturum bulunamadı." };
  }

  const passwordHash = await bcrypt.hash(yeniSifre, 12);
  await prisma.adminUser.update({
    where: { email: session.user.email },
    data: { passwordHash },
  });

  return { basarili: true };
}
