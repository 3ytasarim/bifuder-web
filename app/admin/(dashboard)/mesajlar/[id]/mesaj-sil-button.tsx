"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { mesajSil } from "../actions";

export function MesajSilButton({ id }: { id: number }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    startTransition(async () => {
      const sonuc = await mesajSil(id);
      if (sonuc.basarili) {
        toast.success("Mesaj silindi.");
        router.push("/admin/mesajlar");
      } else {
        toast.error(sonuc.hata ?? "Silme başarısız.");
      }
    });
  }

  return (
    <Button variant="destructive" onClick={handleClick} disabled={isPending}>
      <Trash2 className="mr-1" />
      {isPending ? "Siliniyor..." : "Sil"}
    </Button>
  );
}
