import { createClient } from "@/lib/supabase/server";
import type { SiteAyar } from "@/types/database";

// Cache'lenmiş site ayarları
let ayarlarCache: Record<string, string> | null = null;
let cacheTime = 0;
const CACHE_TTL = 60 * 1000; // 1 dakika

export async function getAyarlar(): Promise<Record<string, string>> {
  const now = Date.now();
  if (ayarlarCache && now - cacheTime < CACHE_TTL) {
    return ayarlarCache;
  }
  const supabase = await createClient();
  const { data } = await supabase.from("site_ayarlar").select("*");
  const ayarlar: Record<string, string> = {};
  (data as SiteAyar[] | null)?.forEach((a) => {
    ayarlar[a.anahtar] = a.deger ?? "";
  });
  ayarlarCache = ayarlar;
  cacheTime = now;
  return ayarlar;
}

export async function getAyar(anahtar: string, varsayilan = ""): Promise<string> {
  const ayarlar = await getAyarlar();
  return ayarlar[anahtar] ?? varsayilan;
}

export function invalidateAyarCache() {
  ayarlarCache = null;
  cacheTime = 0;
}
