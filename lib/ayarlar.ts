import { prisma } from "@/lib/prisma";

// Cache'lenmiş site ayarları
let ayarlarCache: Record<string, string> | null = null;
let cacheTime = 0;
const CACHE_TTL = 60 * 1000; // 1 dakika

export async function getAyarlar(): Promise<Record<string, string>> {
  const now = Date.now();
  if (ayarlarCache && now - cacheTime < CACHE_TTL) {
    return ayarlarCache;
  }
  const data = await prisma.siteAyar.findMany();
  const ayarlar: Record<string, string> = {};
  data.forEach((a) => {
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
