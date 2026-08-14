import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  title: string;
  yeniHref?: string;
  yeniLabel?: string;
  geriHref?: string;
  count?: number;
}

export function AdminPageHeader({ title, yeniHref, yeniLabel = "Yeni Ekle", geriHref, count }: Props) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-bifuder-navy-dark">
          {title}
          {count !== undefined && <span className="text-gray-400 ml-2 text-base">({count})</span>}
        </h2>
      </div>
      <div className="flex gap-2">
        {geriHref && (
          <Button variant="outline" size="sm" asChild>
            <Link href={geriHref}>
              <ArrowLeft className="mr-1" /> Listeye Dön
            </Link>
          </Button>
        )}
        {yeniHref && (
          <Button asChild>
            <Link href={yeniHref}>
              <Plus className="mr-1" /> {yeniLabel}
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
