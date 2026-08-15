import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) redirect("/admin/login");

  // Sayfa başlığını gönderemediğimiz için Shell içinde dinamik kullanılır
  return (
    <AdminShell email={session.user.email ?? ""} baslik="Yönetim Paneli">
      {children}
    </AdminShell>
  );
}
