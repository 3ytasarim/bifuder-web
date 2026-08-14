import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FirmaForm } from "../firma-form";
import type { Firma } from "@/types/database";

export const metadata = { title: "Biyosidal Firması Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function FirmaDuzenlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("firmalar_biyosidal").select("*").eq("id", id).single();
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Biyosidal Firması Düzenle" geriHref="/admin/firmalar-biyosidal" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <FirmaForm firma={data as Firma} />
      </div>
    </div>
  );
}
