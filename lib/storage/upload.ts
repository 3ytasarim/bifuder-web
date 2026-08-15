import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.CLOUDFLARE_R2_BUCKET_NAME!;
const PUBLIC_URL = process.env.CLOUDFLARE_R2_PUBLIC_URL!;

// Dosya adını temizle (Türkçe karakter, boşluk vb.)
const TR_MAP: Record<string, string> = {
  ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
  ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
};

function sanitize(str: string) {
  return str
    .split("")
    .map((c) => TR_MAP[c] || c)
    .join("")
    .replace(/[^a-zA-Z0-9._-]/g, "");
}

export type StorageBucket = "duyurular" | "haberler" | "mevzuat" | "yazismalar";

/**
 * Cloudflare R2'ye dosya yükler.
 * Tek bucket + klasör-prefix (bucket adı) ile eski 4-bucket yapısını taklit eder.
 * @param file - File objesi (FormData'dan gelen)
 * @param bucket - Klasör/kategori adı (duyurular, haberler, mevzuat, yazismalar)
 * @returns Public URL veya null
 */
export async function dosyaYukle(file: File, bucket: StorageBucket): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const yeniAd = `${bucket}/${Date.now()}_${sanitize(file.name)}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    await r2.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: yeniAd,
        Body: buffer,
        ContentType: file.type || "application/octet-stream",
        CacheControl: "public, max-age=31536000",
      })
    );
  } catch (e) {
    console.error("R2 upload error:", e);
    return null;
  }

  return `${PUBLIC_URL}/${yeniAd}`;
}

/**
 * R2'den dosya siler (public URL'den key çıkararak).
 */
export async function dosyaSil(url: string | null, _bucket: string): Promise<void> {
  if (!url) return;
  try {
    const prefix = `${PUBLIC_URL}/`;
    if (!url.startsWith(prefix)) return;
    const key = url.slice(prefix.length);
    await r2.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
  } catch (e) {
    console.error("R2 delete error:", e);
  }
}
