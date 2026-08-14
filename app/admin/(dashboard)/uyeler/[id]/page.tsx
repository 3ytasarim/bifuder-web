import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { UyeForm } from "../uye-form";
import type { Uye } from "@/types/database";

export const metadata = { title: "Üye Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function UyeDuzenlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("uyeler").select("*").eq("id", id).single();
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Üye Düzenle" geriHref="/admin/uyeler" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <UyeForm uye={data as Uye} />
      </div>
    </div>
  );
}
