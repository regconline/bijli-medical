import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BlogIndex from "@/components/BlogIndex";

export const metadata: Metadata = {
  title: "Health Blog",
  description: "Practical, medically responsible health information from Bijli Medical Centre — general health, men's and women's health, chronic conditions, prevention and wellness.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Health blog" title="Health information you can trust." intro="Clear, practical articles to help you and your family stay well. This information is general and does not replace a consultation with a doctor." />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-6">
        <BlogIndex />
      </section>
    </>
  );
}
