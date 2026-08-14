import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { HaberForm } from "../haber-form";
import type { Haber } from "@/types/database";

export const metadata = { title: "Haber Düzenle" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function HaberDuzenlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("haberler").select("*").eq("id", id).single();

  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Haber Düzenle" geriHref="/admin/haberler" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <HaberForm haber={data as Haber} />
      </div>
    </div>
  );
}
