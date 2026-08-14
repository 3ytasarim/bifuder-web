import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BİFUDER - Biyosidal ve Fumigasyon Uygulayıcıları Derneği",
    template: "%s | BİFUDER",
  },
  description: "Biyosidal ve Fumigasyon Uygulayıcıları Derneği - Sektörün resmi sivil toplum kuruluşu.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
