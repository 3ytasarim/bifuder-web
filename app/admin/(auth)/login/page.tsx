import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "./login-form";

export const metadata = { title: "Admin Girişi" };

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bifuder-navy-dark to-bifuder-navy flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 md:p-10 w-full max-w-md border-t-4 border-bifuder-green">
        <div className="text-center mb-6">
          <Image src="/images/logo.png" alt="BİFUDER" width={120} height={120} className="h-24 w-auto mx-auto" />
        </div>
        <h3 className="text-center text-bifuder-navy-dark text-xl font-bold mb-1">Yönetim Paneli</h3>
        <p className="text-center text-gray-500 text-xs mb-6">BİFUDER · Admin Girişi</p>

        <LoginForm />

        <div className="mt-6 pt-4 border-t text-center">
          <Link href="/" className="text-sm text-gray-500 hover:text-bifuder-navy inline-flex items-center gap-1">
            <ArrowLeft className="h-3 w-3" /> Siteye Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
