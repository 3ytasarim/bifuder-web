"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export type HeroSlide = {
  image: string;
  baslik?: string | null;
  alt_metin?: string | null;
  buton_metni?: string | null;
  buton_link?: string | null;
};

const FALLBACK_SLIDES: HeroSlide[] = [
  {
    image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1600&q=80",
    baslik: "Halk Sağlığının Korunmasında Güvenilir Çatı Kuruluş",
    alt_metin: "Biyosidal ve fumigasyon sektörünün ruhsatlı firmalarını ortak çatı altında toplayan resmi sivil toplum kuruluşu.",
    buton_metni: "Hakkımızda",
    buton_link: "/kurulus",
  },
  {
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1600&q=80",
    baslik: "Ruhsatlı, Sertifikalı, Mevzuata Uygun Uygulamalar",
    alt_metin: "Tüm üye firmalarımız Sağlık Bakanlığı tarafından ruhsatlandırılmış, yetkin uygulayıcılardır.",
    buton_metni: "Üyelerimiz",
    buton_link: "/uyeler",
  },
  {
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80",
    baslik: "Türkiye Genelinde Güçlü Üye Ağımız",
    alt_metin: "Sektörün öncü firmaları derneğimiz çatısı altında dayanışma ve mesleki gelişim için bir araya geliyor.",
    buton_metni: "İletişim",
    buton_link: "/iletisim",
  },
];

interface Props {
  slides?: HeroSlide[];
}

export function HeroSlider({ slides: slidesProp }: Props) {
  const slides = slidesProp && slidesProp.length > 0 ? slidesProp : FALLBACK_SLIDES;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-[420px] md:h-[600px] overflow-hidden bg-bifuder-navy-dark">
      {slides.map((slide, i) => {
        const buton = slide.buton_metni && slide.buton_link;
        return (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.baslik ?? "Slide"}
              fill
              priority={i === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-bifuder-navy-dark via-bifuder-navy-dark/95 to-bifuder-navy-dark/70 md:from-bifuder-navy-dark/95 md:via-bifuder-navy/85 md:to-bifuder-navy-dark/40" />
            {(slide.baslik || slide.alt_metin || buton) && (
              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-4">
                  <div className="max-w-3xl text-white pt-8 md:pt-0 [text-shadow:_0_2px_8px_rgb(0_0_0_/_60%)] md:[text-shadow:none]">
                    {slide.baslik && (
                      <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5">
                        {slide.baslik}
                      </h2>
                    )}
                    {slide.alt_metin && (
                      <p className="text-base md:text-lg text-gray-200 mb-8 leading-relaxed max-w-2xl">
                        {slide.alt_metin}
                      </p>
                    )}
                    {buton && (
                      <div className="flex flex-wrap gap-3 md:gap-4 mt-6 md:mt-8">
                        <Button asChild size="lg" className="bg-bifuder-green hover:bg-bifuder-green-dark">
                          <Link href={slide.buton_link!}>{slide.buton_metni}</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {slides.length > 1 && (
        <>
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
        </>
      )}
    </section>
  );
}
