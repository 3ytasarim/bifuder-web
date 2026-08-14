import imageCompression from "browser-image-compression";

export async function gorselSikistir(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;

  const options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: "image/jpeg" as const,
  };

  try {
    const compressed = await imageCompression(file, options);
    return new File([compressed], file.name.replace(/\.[^.]+$/, ".jpg"), {
      type: "image/jpeg",
    });
  } catch (e) {
    console.error("Görsel sıkıştırma hatası:", e);
    return file;
  }
}
