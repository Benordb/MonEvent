"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Logo } from "@/components/home/logo";
import { PageIntro } from "@/components/home/page-intro";
import type { Vendor, VendorCategory } from "@/data/vendors";

const easeCurve = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeCurve } },
};

export function VendorProfilePage({
  vendor,
  category,
}: {
  vendor: Vendor;
  category: VendorCategory;
}) {
  const gallery = vendor.gallery && vendor.gallery.length > 0 ? vendor.gallery : [vendor.image];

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
            href={`/vendors/${category.slug}`}
            className="text-xs font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
          >
            ← {category.title}
          </Link>
        </motion.header>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start"
        >
          <motion.div variants={item} className="image-frame relative h-[26rem] overflow-hidden rounded-[1.6rem] sm:h-[32rem]">
            <Image src={vendor.image} alt={vendor.name} fill className="object-cover" priority />
          </motion.div>

          <div>
            <motion.p variants={item} className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {category.title} · {vendor.priceTier}
            </motion.p>
            <motion.h1 variants={item} className="mt-4 font-display text-4xl italic tracking-tight sm:text-5xl">
              {vendor.name}
            </motion.h1>
            <motion.p variants={item} className="mt-4 text-base leading-7 text-muted sm:text-lg">
              {vendor.tagline}
            </motion.p>
            <motion.p variants={item} className="mt-5 text-sm leading-7 text-muted">
              {vendor.bio}
            </motion.p>

            <motion.div variants={item} className="mt-6 flex flex-wrap gap-2 text-xs text-muted">
              <span className="rounded-full border border-line/80 bg-white/70 px-3 py-1.5">
                {vendor.location}
              </span>
            </motion.div>

            <motion.div variants={item} className="mt-6 flex flex-wrap gap-2">
              {vendor.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-line/80 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-foreground"
                >
                  {service}
                </span>
              ))}
            </motion.div>

            <motion.div variants={item} className="mt-8">
              <Link
                href="/#quote"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
              >
                Энэ vendor-оор захиалга хийх
                <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {gallery.length > 1 ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={container}
            className="mt-16 grid gap-4 sm:grid-cols-3"
          >
            {gallery.map((src) => (
              <motion.div
                key={src}
                variants={item}
                className="image-frame relative h-56 overflow-hidden rounded-[1.2rem]"
              >
                <Image src={src} alt={vendor.name} fill className="object-cover" />
              </motion.div>
            ))}
          </motion.div>
        ) : null}

        <footer className="mt-16 border-t border-line/70 pt-8 text-sm text-muted">
          <Link href={`/vendors/${category.slug}`} className="transition-colors hover:text-foreground">
            ← {category.title} руу буцах
          </Link>
        </footer>
      </div>
    </main>
  );
}
