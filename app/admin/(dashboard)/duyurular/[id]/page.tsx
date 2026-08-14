import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DuyuruForm } from "../duyuru-form";
import type { Duyuru } from "@/types/database";

export const metadata = { title: "Duyuru Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DuyuruDuzenlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("duyurular").select("*").eq("id", id).single();

  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Duyuru Düzenle" geriHref="/admin/duyurular" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <DuyuruForm duyuru={data as Duyuru} />
      </div>
    </div>
  );
}
