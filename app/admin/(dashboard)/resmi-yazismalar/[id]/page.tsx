import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { YazismaForm } from "../yazisma-form";
import type { ResmiYazisma } from "@/types/database";

export const metadata = { title: "Yazışma Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function YazismaDuzenlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("resmi_yazismalar").select("*").eq("id", id).single();
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Yazışma Düzenle" geriHref="/admin/resmi-yazismalar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <YazismaForm yazisma={data as ResmiYazisma} />
      </div>
    </div>
  );
}
