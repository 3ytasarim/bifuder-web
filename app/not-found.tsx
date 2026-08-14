import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bifuder-cream px-4">
      <div className="text-center max-w-md">
        <div className="text-bifuder-green text-9xl font-bold mb-4">404</div>
        <h1 className="text-2xl font-bold text-bifuder-navy-dark mb-3">Sayfa Bulunamadı</h1>
        <p className="text-gray-600 mb-6">
          Aradığınız sayfa kaldırılmış, taşınmış veya hiç var olmamış olabilir.
        </p>
        <Button asChild size="lg">
          <Link href="/">
            <Home className="mr-1" /> Anasayfaya Dön
          </Link>
        </Button>
      </div>
    </div>
  );
}
