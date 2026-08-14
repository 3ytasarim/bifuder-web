import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { MevzuatForm } from "../mevzuat-form";
import type { Mevzuat } from "@/types/database";

export const metadata = { title: "Mevzuat Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MevzuatDuzenlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("mevzuat").select("*").eq("id", id).single();
  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Mevzuat Düzenle" geriHref="/admin/mevzuat" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <MevzuatForm mevzuat={data as Mevzuat} />
      </div>
    </div>
  );
}
