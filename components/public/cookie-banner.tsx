"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "true") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function kabulEt() {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* private mode vb. — banner kapansın yine de */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[90] animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-bifuder-navy-dark text-white rounded-lg shadow-2xl border border-bifuder-green/40 p-5">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-bifuder-green/20 flex items-center justify-center shrink-0">
            <Cookie className="h-5 w-5 text-bifuder-green-light" />
          </div>
          <div className="flex-1">
            <h6 className="font-semibold text-sm mb-1">Çerez kullanımı hakkında</h6>
            <p className="text-xs text-gray-300 leading-relaxed">
              Bu site deneyiminizi geliştirmek için zorunlu çerezler kullanır. Sitemizi kullanarak Çerez Politikamızı ve{" "}
              <Link href="/kvkk" className="text-bifuder-green-light underline hover:text-white">
                KVKK Aydınlatma Metnimizi
              </Link>{" "}
              kabul etmiş sayılırsınız.
            </p>
          </div>
          <button
            onClick={kabulEt}
            aria-label="Kapat"
            className="text-white/50 hover:text-white shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <Button
          onClick={kabulEt}
          size="sm"
          className="w-full bg-bifuder-green hover:bg-bifuder-green-dark"
        >
          Kabul Ediyorum
        </Button>
      </div>
    </div>
  );
}
