import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { TOPICS } from "@/lib/explore";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const t = TOPICS.find((x) => x.slug === slug);
  return { title: t?.name, description: t?.text };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const t = TOPICS.find((x) => x.slug === slug);
  if (!t) notFound();
  const related = TOPICS.filter((x) => x.kind === t.kind && x.slug !== t.slug).slice(0, 8);

  return (
    <>
      <PageHeader index="/" label={t.name} title={t.name} lede={t.text} crumbs={[{ label: t.name }]} />
      <div className="detail">
        {t.points.length > 0 && (
          <>
            <h2 className="h-display">What it includes</h2>
            <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </>
        )}
        <h2 className="h-display">More in {t.kind.toLowerCase()}</h2>
        <div className="chips">
          {related.map((r) => <Link key={r.slug} href={`/explore/${r.slug}`}>{r.name}</Link>)}
        </div>
      </div>
      <ContactBand title={`Ask us about ${t.name}`} body="Tell us what you need and we will reply with an approach." />
    </>
  );
}
