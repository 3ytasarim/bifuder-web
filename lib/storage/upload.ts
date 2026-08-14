import { createClient } from "@/lib/supabase/server";

/**
 * Supabase Storage'a dosya yükler.
 * @param file - File objesi (FormData'dan gelen)
 * @param bucket - Bucket adı (duyurular, haberler, mevzuat, yazismalar)
 * @returns Public URL veya null
 */
export async function dosyaYukle(
  file: File,
  bucket: "duyurular" | "haberler" | "mevzuat" | "yazismalar"
): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const supabase = await createClient();

  // Dosya adını temizle (Türkçe karakter, boşluk vb.)
  const sanitize = (str: string) => {
    const tr: Record<string, string> = {
      ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
      ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
    };
    return str
      .split("")
      .map((c) => tr[c] || c)
      .join("")
      .replace(/[^a-zA-Z0-9._-]/g, "");
  };

  const yeniAd = `${Date.now()}_${sanitize(file.name)}`;
  const { error } = await supabase.storage.from(bucket).upload(yeniAd, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    console.error("Storage upload error:", error);
    return null;
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(yeniAd);
  return data.publicUrl;
}

/**
 * Storage'dan dosya siler (URL'den dosya yolunu çıkararak).
 */
export async function dosyaSil(url: string | null, bucket: string): Promise<void> {
  if (!url) return;
  const supabase = await createClient();
  try {
    // URL'den dosya yolunu çıkar: .../object/public/{bucket}/{path}
    const m = url.match(/\/object\/public\/([^/]+)\/(.+)$/);
    if (!m) return;
    await supabase.storage.from(bucket).remove([m[2]]);
  } catch (e) {
    console.error("Storage delete error:", e);
  }
}
