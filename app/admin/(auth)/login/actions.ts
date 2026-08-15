"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

export async function girisYap(formData: FormData): Promise<{ hata: string } | void> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { hata: "E-posta ve şifre zorunludur." };
  }

  try {
    await signIn("credentials", { email, password, redirectTo: "/admin/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) {
      return { hata: "Giriş başarısız: Kullanıcı adı veya şifre hatalı." };
    }
    throw error;
  }
}

export async function cikisYap(): Promise<void> {
  await signOut({ redirectTo: "/admin/login" });
}
