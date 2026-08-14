import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

export function PageBanner({ title, crumbs = [] }: { title: string; crumbs?: Crumb[] }) {
  return (
    <section className="bg-gradient-to-br from-bifuder-navy-dark to-bifuder-navy text-white py-12 md:py-14 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(197,165,114,0.12),transparent_50%)]" />
      <div className="container mx-auto px-4 relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">{title}</h2>
        <nav className="flex items-center gap-2 text-sm text-gray-200 flex-wrap">
          <Link href="/" className="text-bifuder-blue hover:underline">
            Anasayfa
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-2">
              <ChevronRight className="h-3 w-3 opacity-50" />
              {c.href ? (
                <Link href={c.href} className="text-bifuder-blue hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span>{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
