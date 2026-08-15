import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { dosyaYukle, type StorageBucket } from "@/lib/storage/upload";

const GECERLI_BUCKETLAR: StorageBucket[] = ["duyurular", "haberler", "mevzuat", "yazismalar"];

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const bucket = formData.get("bucket");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 400 });
  }
  if (typeof bucket !== "string" || !GECERLI_BUCKETLAR.includes(bucket as StorageBucket)) {
    return NextResponse.json({ error: "Geçersiz bucket." }, { status: 400 });
  }

  const url = await dosyaYukle(file, bucket as StorageBucket);
  if (!url) {
    return NextResponse.json({ error: "Yükleme başarısız." }, { status: 500 });
  }

  return NextResponse.json({ url });
}
