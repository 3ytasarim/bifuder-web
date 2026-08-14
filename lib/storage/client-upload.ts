"use client";

import { createClient } from "@/lib/supabase/client";

const TR_MAP: Record<string, string> = {
  ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
  ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
};

function temizle(str: string) {
  return str
    .split("")
    .map((c) => TR_MAP[c] || c)
    .join("")
    .replace(/[^a-zA-Z0-9._-]/g, "");
}

export async function clientDosyaYukle(
  file: File,
  bucket: "duyurular" | "haberler" | "mevzuat" | "yazismalar"
): Promise<string | null> {
  if (!file || file.size === 0) return null;
  const supabase = createClient();
  const yeniAd = `${Date.now()}_${temizle(file.name)}`;
  const { error } = await supabase.storage.from(bucket).upload(yeniAd, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) {
    console.error("Client upload error:", error);
    return null;
  }
  const { data } = supabase.storage.from(bucket).getPublicUrl(yeniAd);
  return data.publicUrl;
}
