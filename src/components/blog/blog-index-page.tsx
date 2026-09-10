"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Logo } from "@/components/home/logo";
import { PageIntro } from "@/components/home/page-intro";
import { blogPosts } from "@/data/blog-posts";

const easeCurve = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeCurve } },
};

export function BlogIndexPage() {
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
            href="/"
            className="text-xs font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
          >
            ← Нүүр хуудас
          </Link>
        </motion.header>

        <motion.section
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl pt-14 lg:pt-20"
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-accent">
              ЗӨВЛӨГӨӨ &amp; САНАА
            </p>
          </motion.div>
          <motion.h1
            variants={item}
            className="mt-6 text-balance font-display text-[2.6rem] leading-[0.98] tracking-tight sm:text-[3.8rem] lg:text-[4.6rem]"
          >
            Event төлөвлөлтийн зөвлөгөө, санаанууд.
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg"
          >
            Төсөв төлөвлөхөөс эхлээд venue сонгох хүртэл — бидний туршлагаас
            бодит зөвлөгөөг цуглуулав.
          </motion.p>
        </motion.section>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.slug} variants={item}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-line/70 bg-white/70 p-3 shadow-[0_18px_60px_rgba(17,20,24,0.06)] transition-shadow duration-300 hover:shadow-[0_24px_80px_rgba(17,20,24,0.12)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(min-width: 1024px) 30vw, 100vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  <h2 className="font-display text-xl italic leading-tight tracking-tight text-foreground sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-muted">
                    <span>{post.date}</span>
                    <span>{post.readTime} унших</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: easeCurve }}
          className="mt-20 rounded-[1.8rem] bg-dark-surface px-6 py-12 text-center text-white sm:px-10 sm:py-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
            Event төлөвлөж байна уу?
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

        <footer className="mt-16 border-t border-line/70 pb-8 pt-12 sm:pt-16">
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
