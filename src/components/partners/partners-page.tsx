"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Logo } from "@/components/home/logo";
import { PageIntro } from "@/components/home/page-intro";

const easeCurve = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeCurve } },
};

const partnerCategories = [
  "Venue / байршил",
  "Decor / чимэглэл",
  "Photo & Video",
  "Catering",
  "Host & Entertainment",
  "Тоног төхөөрөмж, түрээс",
];

const benefits = [
  {
    title: "Тогтмол захиалга",
    description:
      "Манай хэрэглэгчдийн урсгалаас таны үйлчилгээнд тохирсон event-үүдийг тогтмол санал болгоно.",
  },
  {
    title: "Хурдан төлбөр тооцоо",
    description:
      "Ажил дууссаны дараа гэрээнд заасан хугацаанд төлбөрийг тодорхой хийнэ.",
  },
  {
    title: "Маркетингийн дэмжлэг",
    description:
      "Манай platform болон сошиал медиа хуудсууд дээр таны ажлыг харагдуулна.",
  },
  {
    title: "Хялбар бүртгэл",
    description: "Ямар ч урьдчилсан төлбөргүйгээр хэдхэн минутад бүртгүүлнэ.",
  },
];

const steps = [
  {
    number: "01",
    title: "Бүртгүүлэх",
    description: "Компани, үйлчилгээний талаарх мэдээллээ доорх маягтаар илгээнэ.",
  },
  {
    number: "02",
    title: "Баталгаажуулалт",
    description:
      "Манай баг холбогдож, портфолио, үнэ, боломжит цагийн хуваарийг тохирно.",
  },
  {
    number: "03",
    title: "Захиалга хүлээн авах",
    description: "Танд тохирсон event-үүдийг санал болгож, хамтран ажиллаж эхэлнэ.",
  },
];

const partnerFaqs = [
  {
    question: "Бүртгүүлэхэд төлбөртэй юу?",
    answer: "Үгүй. Бүртгүүлэх, анхан шатны ярилцлага үнэ төлбөргүй.",
  },
  {
    question: "Ямар шаардлага тавьдаг вэ?",
    answer:
      "Тухайн чиглэлээр ажилласан туршлага, портфолио эсвэл жишээ ажлын зураг байхыг хүсдэг.",
  },
  {
    question: "Хэр хурдан хариу өгдөг вэ?",
    answer: "Ихэвчлэн 2-3 ажлын өдрийн дотор бид тантай холбогдоно.",
  },
];

function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState(partnerCategories[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      companyName: String(formData.get("companyName") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      category,
      portfolio: String(formData.get("portfolio") ?? "").trim(),
      summary: String(formData.get("summary") ?? "").trim(),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/partners/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        setErrorMessage(
          data?.error ?? "Хүсэлт илгээхэд алдаа гарлаа. Дахин оролдоно уу.",
        );
        return;
      }

      form.reset();
      setCategory(partnerCategories[0]);
      setSubmitted(true);
    } catch {
      setErrorMessage("Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: easeCurve }}
        className="rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-8 text-center"
      >
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/55">
          Хүсэлт хүлээн авлаа
        </p>
        <h3 className="mt-4 font-display text-3xl italic tracking-tight text-white">
          Баярлалаа! Тун удахгүй холбогдоно.
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
          Манай баг таны мэдээллийг хянаад 2-3 ажлын өдрийн дотор утас, имэйлээр
          холбогдож дэлгэрэнгүй ярилцана.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
        >
          Дахин бөглөх
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-white/80">
          Компани / нэр
          <input
            required
            name="companyName"
            type="text"
            placeholder="Жишээ: Aurora Decor"
            className="rounded-[1rem] border border-white/12 bg-[#0d0f13] px-4 py-3 text-white outline-none placeholder:text-white/30"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-white/80">
          Утасны дугаар
          <input
            required
            name="phone"
            type="tel"
            placeholder="+976 9911 2233"
            className="rounded-[1rem] border border-white/12 bg-[#0d0f13] px-4 py-3 text-white outline-none placeholder:text-white/30"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-white/80">
        Үйлчилгээний төрөл
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-[1rem] border border-white/12 bg-[#0d0f13] px-4 py-3 text-white outline-none"
        >
          {partnerCategories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-white/80">
        Портфолио / Instagram холбоос{" "}
        <span className="text-white/40">(заавал биш)</span>
        <input
          type="text"
          name="portfolio"
          placeholder="instagram.com/..."
          className="rounded-[1rem] border border-white/12 bg-[#0d0f13] px-4 py-3 text-white outline-none placeholder:text-white/30"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-white/80">
        Товч танилцуулга
        <textarea
          rows={3}
          name="summary"
          placeholder="Танай үйлчилгээ, туршлагын талаар товч бичнэ үү."
          className="rounded-[1rem] border border-white/12 bg-[#0d0f13] px-4 py-3 text-white outline-none placeholder:text-white/30"
        />
      </label>

      {errorMessage ? (
        <p className="text-sm text-red-400">{errorMessage}</p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Илгээж байна..." : "Хүсэлт илгээх"}
      </button>
    </form>
  );
}

export function PartnersPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageIntro />
      <div className="mx-auto max-w-[92rem] px-5 pb-20 pt-5 sm:px-8 lg:px-10">
        <motion.header
          className="sticky top-4 z-40 flex items-center justify-between gap-4 rounded-full border border-line/70 bg-white/80 px-4 py-3 shadow-[0_18px_50px_rgba(17,20,24,0.06)] backdrop-blur-xl sm:px-6"
          initial={reduceMotion ? undefined : { opacity: 0, y: -12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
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

        <section className="grid min-h-[calc(80svh-6rem)] items-center gap-10 pb-8 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-20">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={item} className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-accent">
                БИДЭНТЭЙ ХАМТРАХ
              </p>
            </motion.div>
            <motion.h1
              variants={item}
              className="mt-6 text-balance font-display text-[2.6rem] leading-[0.98] tracking-tight sm:text-[3.6rem] lg:text-[4.4rem]"
            >
              Venue, decor, catering, photo &amp; video —{" "}
              <span className="italic text-accent">гэрээт vendor</span> болж
              хамтраарай.
            </motion.h1>
            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg"
            >
              Benord House-ийн зохион байгуулдаг event бүрт таны үйлчилгээг
              санал болгож, тогтмол захиалгатай ажиллах боломж олгоно.
            </motion.p>
            <motion.div variants={item} className="mt-9">
              <a
                href="#apply"
                className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
              >
                <span>Одоо бүртгүүлэх</span>
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: easeCurve }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {partnerCategories.map((category) => (
              <div
                key={category}
                className="rounded-[1.2rem] border border-line/70 bg-white/70 px-4 py-5 text-sm font-medium tracking-tight text-foreground shadow-[0_14px_50px_rgba(17,20,24,0.05)]"
              >
                {category}
              </div>
            ))}
          </motion.div>
        </section>

        <motion.section
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              01 — ЯАГААД БИДЭНТЭЙ ХАМТРАХ ВЭ
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Vendor-уудад тохиромжтой ажиллах орчин.
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            className="mt-10 grid gap-0 divide-y divide-line/70 border-t border-line/70 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4"
          >
            {benefits.map((benefit) => (
              <motion.article key={benefit.title} variants={item} className="px-1 py-8 sm:px-6">
                <h3 className="font-display text-2xl italic leading-tight tracking-tight text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {benefit.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              02 — ХЭРХЭН ХАМТРАХ ВЭ
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Гурван алхамаар эхэлнэ.
            </h2>
          </motion.div>

          <motion.div variants={container} className="mt-10 grid gap-5 lg:grid-cols-3">
            {steps.map((step) => (
              <motion.article
                key={step.number}
                variants={item}
                className="rounded-[1.4rem] border border-line/70 bg-white/70 p-6 shadow-[0_18px_60px_rgba(17,20,24,0.06)]"
              >
                <p className="editorial-index text-xs uppercase tracking-[0.28em] text-accent">
                  {step.number}
                </p>
                <h3 className="mt-5 font-display text-2xl italic leading-tight tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="apply"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div
            variants={item}
            className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-dark-surface px-6 py-10 text-white shadow-[0_30px_110px_rgba(17,20,24,0.22)] sm:px-8 sm:py-12 lg:px-10"
          >
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-white/55">
                  Бүртгүүлэх
                </p>
                <h2 className="mt-4 max-w-md text-balance font-display text-[2.2rem] italic leading-[0.98] tracking-tight sm:text-[2.8rem]">
                  Хамтран ажиллах хүсэлтээ илгээгээрэй
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
                  Мэдээллээ үлдээснээр манай баг 2-3 ажлын өдрийн дотор
                  тантай холбогдоно.
                </p>
              </div>
              <ApplicationForm />
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              03 — ТҮГЭЭМЭЛ АСУУЛТ
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Vendor-уудын асуусан зүйлс
            </h2>
          </motion.div>

          <motion.div variants={container} className="mt-10 divide-y divide-line border-y border-line">
            {partnerFaqs.map((faq, faqIndex) => (
              <motion.div key={faq.question} variants={item} className="py-1">
                <div className="flex items-baseline gap-4 py-6">
                  <span className="editorial-index text-xs text-accent">
                    0{faqIndex + 1}
                  </span>
                  <span className="font-display text-lg italic tracking-tight text-foreground sm:text-xl">
                    {faq.question}
                  </span>
                </div>
                <p className="max-w-2xl pb-6 pl-9 pr-12 text-sm leading-7 text-muted sm:text-base">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <footer className="border-t border-line/70 pb-8 pt-12 sm:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Logo />
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/vendors"
                className="text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
              >
                Vendor-уудыг үзэх →
              </Link>
              <Link
                href="/"
                className="text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
              >
                Нүүр хуудас руу буцах →
              </Link>
            </div>
          </div>
          <p className="mt-10 text-xs font-medium tracking-[0.08em] text-muted">
            © 2026 Benord House
          </p>
        </footer>
      </div>
    </main>
  );
}
