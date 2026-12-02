"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { categories, formatDate, posts, type Category } from "@/lib/blog";

const tint: Record<Category, string> = {
  "General Health": "from-sage-500 to-sage-700",
  "Men's Health": "from-charcoal-700 to-ink",
  "Women's Health": "from-lime-400 to-sage-600",
  "Chronic Conditions": "from-sage-700 to-charcoal-900",
  "Preventative Healthcare": "from-lime-500 to-lime-600",
  "Wellness and Lifestyle": "from-sage-400 to-lime-500",
};

export default function BlogIndex() {
  const [cat, setCat] = useState<Category | "All">("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              cat === c ? "bg-sage-700 text-white" : "bg-white text-charcoal-700 ring-1 ring-sage-100 hover:ring-sage-400"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-sage-100 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(63,93,74,0.5)]">
                <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${tint[p.category]}`}>
                  <div className="tri-band absolute bottom-0 left-0 right-0 opacity-40" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-sage-800">{p.category}</span>
                  <span className="absolute bottom-6 right-5 font-display text-7xl italic text-white/20">{p.title.charAt(0)}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl leading-snug text-charcoal-900 group-hover:text-sage-700">{p.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-700/85">{p.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between pt-5 text-xs text-charcoal-700/60">
                    <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {p.readMinutes} min read · {formatDate(p.date)}</span>
                    <ArrowUpRight className="h-4 w-4 text-sage-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && (
        <p className="mt-10 rounded-2xl bg-white p-8 text-center text-charcoal-700 ring-1 ring-sage-100">
          New articles in <strong>{cat}</strong> are on the way. Browse <button className="font-semibold text-sage-700 underline" onClick={() => setCat("All")}>all articles</button> in the meantime.
        </p>
      )}
    </>
  );
}
