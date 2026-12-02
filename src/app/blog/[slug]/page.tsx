import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, Clock } from "lucide-react";
import { formatDate, getPost, posts } from "@/lib/blog";
import { SITE_URL, practice } from "@/lib/site";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: practice.name },
    publisher: { "@type": "Organization", name: practice.name, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/bijli-logo.png` } },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-sage-800 text-white">
          <div className="mx-auto max-w-3xl px-5 pb-16 pt-14 md:px-6">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-lime-300 hover:text-lime-200">
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
            <p className="eyebrow mt-8 text-lime-300">{post.category}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{post.title}</h1>
            <p className="mt-5 flex items-center gap-2 text-sm text-sage-100/80">
              <Clock className="h-4 w-4" /> {post.readMinutes} min read · {formatDate(post.date)} · {practice.name}
            </p>
          </div>
          <div className="tri-band" />
        </header>
        <Reveal className="mx-auto max-w-3xl px-5 py-16 md:px-6">
          <p className="text-xl leading-relaxed text-charcoal-800">{post.excerpt}</p>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-charcoal-700">
            {post.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} className="pt-4 font-display text-3xl text-charcoal-900">{b.text}</h2>;
              if (b.type === "ul")
                return (
                  <ul key={i} className="space-y-3">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-500" />{it}</li>
                    ))}
                  </ul>
                );
              if (b.type === "note")
                return (
                  <p key={i} className="flex gap-3 rounded-2xl bg-lime-50 p-5 text-base text-sage-900 ring-1 ring-lime-200">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-lime-600" />{b.text}
                  </p>
                );
              return <p key={i}>{b.text}</p>;
            })}
          </div>
          <p className="mt-12 border-t border-sage-200 pt-6 text-sm text-charcoal-700/70">
            This article provides general health information only and is not a substitute for professional medical advice,
            diagnosis or treatment. Please consult a doctor about your specific situation.
          </p>
        </Reveal>
      </article>

      <section className="bg-paper py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <h2 className="font-display text-3xl text-charcoal-900">More from our blog</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block h-full rounded-2xl bg-white p-6 ring-1 ring-sage-100 transition hover:-translate-y-1 hover:ring-sage-300">
                  <p className="text-xs font-bold uppercase tracking-wider text-sage-600">{p.category}</p>
                  <p className="mt-2 font-display text-lg text-charcoal-900">{p.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
