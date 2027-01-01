import Link from "next/link";
import { photo } from "@/lib/photos";

const TILES = [
  { id: 1181467, title: "Software", href: "/services" },
  { id: 1181316, title: "Cloud & infrastructure", href: "/cloud-solutions" },
  { id: 574077, title: "Web & mobile", href: "/web-development" },
  { id: 7439138, title: "Delivery", href: "/about" },
];

export function PhotoStory() {
  return (
    <section className="mx-auto w-full max-w-[1560px] px-5 py-14 sm:px-8 lg:px-12" aria-label="What we work on">
      <h2 className="h-display text-3xl text-ink sm:text-4xl">What we work on.</h2>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TILES.map((t) => (
          <Link key={t.title} href={t.href} className="tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo(t.id, 800)} alt="" loading="lazy" />
            <span>{t.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
