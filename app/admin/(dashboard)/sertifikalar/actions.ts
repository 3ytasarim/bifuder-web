"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomKod(uzunluk = 6): string {
  let s = "";
  for (let i = 0; i < uzunluk; i++) {
    s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return s;
}

export async function generateSertifikaNo(): Promise<string> {
  const yil = new Date().getFullYear();
  for (let deneme = 0; deneme < 12; deneme++) {
    const no = `${yil}-${randomKod(6)}`;
    const existing = await prisma.sertifika.findUnique({ where: { sertifika_no: no } });
    if (!existing) return no;
  }
  return `${yil}-${randomKod(8)}`;
}

export interface SertifikaInput {
  uye_id: number | null;
  firma_adi: string;
  ad_soyad: string | null;
  tarih: string;
  aciklama: string | null;
}

export async function createSertifika(
  input: SertifikaInput
): Promise<{ basarili: boolean; hata?: string; sertifika_no?: string; id?: number }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  if (!input.firma_adi.trim()) return { basarili: false, hata: "Firma adı zorunludur." };
  if (!input.tarih) return { basarili: false, hata: "Tarih zorunludur." };

  const sertifika_no = await generateSertifikaNo();

  try {
    const data = await prisma.sertifika.create({
      data: {
        sertifika_no,
        uye_id: input.uye_id,
        firma_adi: input.firma_adi.trim(),
        ad_soyad: input.ad_soyad?.trim() || "",
        tarih: new Date(input.tarih),
        aciklama: input.aciklama?.trim() || null,
      },
    });

    revalidatePath("/admin/sertifikalar");
    return { basarili: true, sertifika_no: data.sertifika_no, id: data.id };
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }
}

export async function deleteSertifika(id: number): Promise<{ basarili: boolean; hata?: string }> {
  const session = await auth();
  if (!session?.user) return { basarili: false, hata: "Yetkisiz erişim." };

  try {
    await prisma.sertifika.delete({ where: { id } });
  } catch (e) {
    return { basarili: false, hata: e instanceof Error ? e.message : "Bilinmeyen hata" };
  }

  revalidatePath("/admin/sertifikalar");
  return { basarili: true };
}
