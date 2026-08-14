import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SayfaForm } from "../sayfa-form";
import type { Sayfa } from "@/types/database";

export const metadata = { title: "Sayfa Düzenle" };

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function SayfaDuzenlePage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("sayfalar").select("*").eq("slug", slug).single();

  if (!data) notFound();

  return (
    <div>
      <AdminPageHeader title="Sayfa Düzenle" geriHref="/admin/sayfalar" />
      <div className="bg-white rounded-lg border shadow-sm p-6">
        <SayfaForm sayfa={data as Sayfa} />
      </div>
    </div>
  );
}
