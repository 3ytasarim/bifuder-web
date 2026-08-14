import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  // Sayfa başlığını gönderemediğimiz için Shell içinde dinamik kullanılır
  return (
    <AdminShell email={user.email ?? ""} baslik="Yönetim Paneli">
      {children}
    </AdminShell>
  );
}
