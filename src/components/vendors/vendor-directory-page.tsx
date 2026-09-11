"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Logo } from "@/components/home/logo";
import { PageIntro } from "@/components/home/page-intro";
import { vendorCategories } from "@/data/vendors";

const easeCurve = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeCurve } },
};

export function VendorDirectoryPage() {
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
          <Link href="/">
            <Logo />
          </Link>
          <Link
            href="/partners"
            className="text-xs font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
          >
            Бидэнтэй хамтрах →
          </Link>
        </motion.header>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="mt-14 max-w-3xl"
        >
          <motion.p
            variants={item}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Vendor-ууд
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-4 font-display text-4xl italic tracking-tight sm:text-5xl"
          >
            Бид хамтардаг гэрээт vendor-ууд
          </motion.h1>
          <motion.p variants={item} className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Категориор нь үзэж, event-дээ тохирох vendor-тай холбогдоорой. Тодорхой
            захиалга бүрд бид таны хэрэгцээнд хамгийн тохирсон баг/хамтрагчийг сонгож
            санал болгоно.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {vendorCategories.map((category) => (
            <motion.div key={category.slug} variants={item}>
              <Link
                href={`/vendors/${category.slug}`}
                className="group relative block overflow-hidden rounded-[1.4rem] border border-line/70 bg-white/70"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/70 via-dark-surface/10 to-transparent" />
                </div>
                <div className="p-5">
                  <h2 className="font-display text-xl italic tracking-tight">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Үзэх
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="mt-16 rounded-[1.6rem] border border-line/70 bg-dark-surface px-6 py-10 text-white sm:px-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
            Vendor мөн үү?
          </p>
          <h2 className="mt-4 font-display text-2xl italic tracking-tight sm:text-3xl">
            Манай гэрээт vendor-ын сүлжээнд нэгдээрэй
          </h2>
          <Link
            href="/partners#apply"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            Бүртгүүлэх
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        <footer className="mt-16 border-t border-line/70 pt-8 text-sm text-muted">
          <Link href="/" className="transition-colors hover:text-foreground">
            ← Нүүр хуудас руу буцах
          </Link>
        </footer>
      </div>
    </main>
  );
}
