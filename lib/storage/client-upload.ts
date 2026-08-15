"use client";

export async function clientDosyaYukle(
  file: File,
  bucket: "duyurular" | "haberler" | "mevzuat" | "yazismalar"
): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("bucket", bucket);

  try {
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (!res.ok) {
      console.error("Client upload error:", await res.text());
      return null;
    }
    const data = await res.json();
    return data.url ?? null;
  } catch (e) {
    console.error("Client upload error:", e);
    return null;
  }
}
