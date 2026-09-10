"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Logo } from "@/components/home/logo";
import { PageIntro } from "@/components/home/page-intro";
import { blogPosts, type BlogPost } from "@/data/blog-posts";

const easeCurve = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeCurve } },
};

export function BlogPostPage({ post }: { post: BlogPost }) {
  const related = blogPosts
    .filter((entry) => entry.slug !== post.slug)
    .slice(0, 2);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageIntro />
      <div className="mx-auto max-w-[92rem] px-5 pb-20 pt-5 sm:px-8 lg:px-10">
        <motion.header
          className="sticky top-4 z-40 flex items-center justify-between gap-4 rounded-full border border-line/70 bg-white/80 px-4 py-3 shadow-[0_18px_50px_rgba(17,20,24,0.06)] backdrop-blur-xl sm:px-6"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          <Logo />
          <Link
            href="/blog"
            className="text-xs font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
          >
            ← Бүх нийтлэл
          </Link>
        </motion.header>

        <motion.section
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl pt-14 lg:pt-20"
        >
          <motion.p
            variants={item}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-accent"
          >
            {post.category}
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 text-balance font-display text-[2.4rem] leading-[0.98] tracking-tight sm:text-[3.4rem] lg:text-[4rem]"
          >
            {post.title}
          </motion.h1>
          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium uppercase tracking-[0.14em] text-muted"
          >
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime} унших</span>
          </motion.div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: easeCurve }}
          className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-[1.8rem] bg-white shadow-[0_30px_100px_rgba(17,20,24,0.14)]"
        >
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        <motion.article
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 max-w-2xl space-y-6 border-t border-line/70 py-12 sm:py-16"
        >
          {post.content.map((paragraph, index) => (
            <motion.p
              key={index}
              variants={item}
              className="text-base leading-8 text-muted sm:text-lg"
            >
              {paragraph}
            </motion.p>
          ))}

          <motion.div variants={item} className="flex flex-wrap gap-2 pt-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line/80 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-foreground"
              >
                #{tag}
              </span>
            ))}
          </motion.div>
        </motion.article>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: easeCurve }}
          className="border-t border-line/70 py-16 text-center sm:py-20"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Event төлөвлөхөд туслая
          </p>
          <h2 className="mx-auto mt-4 max-w-xl text-balance font-display text-3xl italic leading-tight tracking-tight sm:text-4xl">
            Санаагаа хэл. Үлдсэнийг хамтдаа төлөвлөе.
          </h2>
          <div className="mt-8">
            <Link
              href="/#quote"
              className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
            >
              Үнэгүй зөвлөгөө авах
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.section>

        {related.length ? (
          <section className="border-t border-line/70 py-16 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Дараагийн уншиж болох нийтлэлүүд
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/blog/${entry.slug}`}
                  className="group block overflow-hidden rounded-[1.4rem] border border-line/70 bg-white/70 p-3"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem]">
                    <Image
                      src={entry.coverImage}
                      alt={entry.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      sizes="(min-width: 640px) 44vw, 100vw"
                    />
                  </div>
                  <h3 className="px-1 pb-1 pt-4 font-display text-xl italic tracking-tight text-foreground">
                    {entry.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <footer className="border-t border-line/70 pb-8 pt-12 sm:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Logo />
            <Link
              href="/"
              className="text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
            >
              Нүүр хуудас руу буцах →
            </Link>
          </div>
          <p className="mt-10 text-xs font-medium tracking-[0.08em] text-muted">
            © 2026 Benord House
          </p>
        </footer>
      </div>
    </main>
  );
}
