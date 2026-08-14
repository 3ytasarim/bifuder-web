"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

type SilSonuc = { basarili: boolean; hata?: string };

interface Props {
  silAction: (id: number) => Promise<SilSonuc>;
  id: number;
  mesaj?: string;
}

export function SilButton({ silAction, id, mesaj = "Bu kaydı silmek istediğinize emin misiniz?" }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(mesaj)) return;
    startTransition(async () => {
      const sonuc = await silAction(id);
      if (sonuc.basarili) {
        toast.success("Kayıt silindi.");
        router.refresh();
      } else {
        toast.error(sonuc.hata ?? "Silme işlemi başarısız.");
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="inline-flex items-center justify-center h-8 w-8 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors disabled:opacity-50"
      title="Sil"
      aria-label="Sil"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}
