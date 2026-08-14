"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1600&q=80",
    title: "Halk Sağlığının Korunmasında",
    highlight: "Güvenilir Çatı Kuruluş",
    description: "Biyosidal ve fumigasyon sektörünün ruhsatlı firmalarını ortak çatı altında toplayan resmi sivil toplum kuruluşu.",
  },
  {
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1600&q=80",
    title: "Ruhsatlı, Sertifikalı,",
    highlight: "Mevzuata Uygun Uygulamalar",
    description: "Tüm üye firmalarımız Sağlık Bakanlığı tarafından ruhsatlandırılmış, yetkin uygulayıcılardır.",
  },
  {
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80",
    title: "Türkiye Genelinde",
    highlight: "Güçlü Üye Ağımız",
    description: "Sektörün öncü firmaları derneğimiz çatısı altında dayanışma ve mesleki gelişim için bir araya geliyor.",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[420px] md:h-[600px] overflow-hidden bg-bifuder-navy-dark">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bifuder-navy-dark via-bifuder-navy-dark/95 to-bifuder-navy-dark/70 md:from-bifuder-navy-dark/95 md:via-bifuder-navy/85 md:to-bifuder-navy-dark/40" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl text-white pt-8 md:pt-0 [text-shadow:_0_2px_8px_rgb(0_0_0_/_60%)] md:[text-shadow:none]">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5">
                  {slide.title}
                  <br />
                  <span className="text-bifuder-green-light">{slide.highlight}</span>
                </h2>
                <p className="text-base md:text-lg text-gray-200 mb-8 leading-relaxed max-w-2xl">
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-3 md:gap-4 mt-6 md:mt-8">
                  <Button asChild size="lg" className="bg-bifuder-green hover:bg-bifuder-green-dark">
                    <Link href="/kurulus">
                      <Info className="mr-1" /> Hakkımızda
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-bifuder-navy-dark">
                    <Link href="/iletisim">İletişim</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur items-center justify-center text-white transition-colors z-10"
        aria-label="Önceki"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => setCurrent((current + 1) % slides.length)}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur items-center justify-center text-white transition-colors z-10"
        aria-label="Sonraki"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === current ? "w-8 bg-bifuder-green-light" : "w-2 bg-white/40"
            }`}
            aria-label={`Slayt ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
