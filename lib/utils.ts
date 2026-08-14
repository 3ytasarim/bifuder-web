import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Türkçe tarih formatı
const AYLAR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];

export function trTarih(tarih: string | Date | null | undefined): string {
  if (!tarih) return "";
  const d = typeof tarih === "string" ? new Date(tarih) : tarih;
  if (isNaN(d.getTime())) return "";
  return `${String(d.getDate()).padStart(2, "0")} ${AYLAR[d.getMonth()]} ${d.getFullYear()}`;
}

// Kısa tarih (kart için)
const AY_KISA = ["OCA", "ŞUB", "MAR", "NİS", "MAY", "HAZ", "TEM", "AĞU", "EYL", "EKİ", "KAS", "ARA"];

export function tarihParcala(tarih: string | Date | null | undefined) {
  if (!tarih) return { gun: "", ay: "", yil: "" };
  const d = typeof tarih === "string" ? new Date(tarih) : tarih;
  if (isNaN(d.getTime())) return { gun: "", ay: "", yil: "" };
  return {
    gun: String(d.getDate()).padStart(2, "0"),
    ay: AY_KISA[d.getMonth()],
    yil: String(d.getFullYear()),
  };
}

// Metin kısaltma
export function kisalt(metin: string | null | undefined, uzunluk = 150): string {
  if (!metin) return "";
  const temiz = metin.replace(/<[^>]*>/g, ""); // HTML tag'leri çıkar
  if (temiz.length <= uzunluk) return temiz;
  return temiz.slice(0, uzunluk) + "...";
}

// Slug üretici
export function slug(str: string): string {
  const tr: Record<string, string> = {
    ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
    ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
  };
  return str
    .split("")
    .map((c) => tr[c] || c)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
