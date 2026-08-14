"use server";

import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  ad_soyad: z.string().min(2, "Ad soyad en az 2 karakter olmalı"),
  email: z.string().email("Geçerli bir e-posta girin"),
  telefon: z.string().optional(),
  konu: z.string().optional(),
  mesaj: z.string().min(5, "Mesaj en az 5 karakter olmalı"),
});

export type IletisimSonuc =
  | { basarili: true }
  | { basarili: false; hata: string };

export async function iletisimGonder(formData: FormData): Promise<IletisimSonuc> {
  const veri = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(veri);

  if (!parsed.success) {
    return {
      basarili: false,
      hata: parsed.error.errors[0]?.message ?? "Form verisi geçersiz",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("iletisim_mesajlari").insert({
    ad_soyad: parsed.data.ad_soyad,
    email: parsed.data.email,
    telefon: parsed.data.telefon || null,
    konu: parsed.data.konu || null,
    mesaj: parsed.data.mesaj,
  });

  if (error) {
    return { basarili: false, hata: "Mesaj kaydedilemedi: " + error.message };
  }

  return { basarili: true };
}
