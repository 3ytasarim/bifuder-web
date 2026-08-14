"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function girisYap(formData: FormData): Promise<{ hata: string } | void> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { hata: "E-posta ve şifre zorunludur." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { hata: "Giriş başarısız: " + (error.message === "Invalid login credentials" ? "Kullanıcı adı veya şifre hatalı." : error.message) };
  }

  redirect("/admin/dashboard");
}

export async function cikisYap(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
