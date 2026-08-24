"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/home/logo";
import { SectionHeading } from "@/components/home/section-heading";
import {
  brand,
  faqs,
  gallery,
  heroHighlights,
  navLinks,
  partners,
  portfolio,
  services,
  statement,
  statistics,
  testimonial,
  workflow,
} from "@/data/site";

const easing = [0.16, 1, 0.3, 1] as const;

export function HomePage() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, delay, ease: easing },
        };

  const imageReveal = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: {
            opacity: 0,
            scale: 1.04,
            clipPath: "inset(12% 0 0 0 round 2rem)",
          },
          whileInView: {
            opacity: 1,
            scale: 1,
            clipPath: "inset(0% 0 0 0 round 2rem)",
          },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 1, delay, ease: easing },
        };

  return (
    <motion.main
      className="relative overflow-hidden"
      initial={reduceMotion ? undefined : { opacity: 0 }}
      animate={reduceMotion ? undefined : { opacity: 1 }}
      transition={reduceMotion ? undefined : { duration: 0.7, ease: easing }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_transparent_28%),radial-gradient(circle_at_right_center,_rgba(180,160,137,0.18),_transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[linear-gradient(180deg,_rgba(17,17,17,0.04),_transparent)]" />

      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-10">
        <header className="sticky top-4 z-50 py-4">
          <motion.div
            className="flex items-center justify-between rounded-full border border-line/80 bg-white/78 px-4 py-3 shadow-[0_20px_60px_rgba(22,22,22,0.06)] backdrop-blur-xl sm:px-6"
            {...reveal()}
          >
            <a href="#top" aria-label={brand.name}>
              <Logo compact />
            </a>

            <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors duration-200 hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="rounded-full border border-line bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform duration-200 hover:-translate-y-0.5"
            >
              Холбогдох
            </a>
          </motion.div>
        </header>

        <section
          id="top"
          className="grid min-h-[100svh] items-center gap-12 pb-20 pt-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:pb-28"
        >
          <motion.div className="max-w-3xl" {...reveal(0.05)}>
            <p className="text-xs font-medium uppercase tracking-[0.34em] text-muted">
              Хувийн баярыг тэмдэглэх эвент менежмент
            </p>

            <h1 className="mt-6 font-display text-[3.25rem] leading-[0.88] tracking-[-0.05em] text-foreground sm:text-[4.8rem] lg:text-[7rem]">
              Итгэлийг тань дааж, дурсамжийг тань бүтээнэ
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Selene House нь завгүй хүмүүсийн үнэ цэнтэй мөч бүрийг санаа
              зовнилгүйгээр төгс зохион байгуулах зорилготой эвент менежментийн
              үйлчилгээний түр танилцуулга юм. Бид хувийн болон гэр бүлийн арга
              хэмжээг хүсэл, төсөвт нийцүүлэн бүтээлчээр төлөвлөж, эхнээс нь
              дуустал хэрэгжүүлдэг.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-foreground px-6 py-3.5 text-center text-sm font-medium text-background transition-transform duration-200 hover:-translate-y-0.5"
              >
                Арга хэмжээ захиалах
              </a>
              <a
                href="#selected-events"
                className="rounded-full border border-line bg-white/70 px-6 py-3.5 text-center text-sm font-medium text-foreground transition-colors duration-200 hover:bg-white"
              >
                Үйлчилгээ үзэх
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-white/60 px-4 py-2 text-sm text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative lg:ml-auto lg:w-[min(46rem,100%)]"
            {...imageReveal(0.12)}
          >
            <div className="absolute -left-6 top-8 hidden w-44 rounded-[1.75rem] border border-line/80 bg-white/82 p-4 shadow-[0_20px_60px_rgba(22,22,22,0.08)] backdrop-blur md:block">
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-muted">
                Үйлчилгээний амлалт
              </p>
              <p className="mt-3 text-sm leading-7 text-foreground">
                Амласнаа биелүүлдэг, цаг баримталдаг, хэрэглэгчийн хүсэлд
                нийцүүлэн ажилладаг үйлчилгээ.
              </p>
            </div>

            <div className="image-frame overflow-hidden rounded-[2.25rem] border border-white/70 bg-[#dad1c6] shadow-[0_34px_120px_rgba(28,25,20,0.18)]">
              <div className="relative aspect-[4/5] sm:aspect-[5/4]">
                <Image
                  src="/images/hero-wedding.jpg"
                  alt="Хуримын арга хэмжээний зураг"
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 46rem, 100vw"
                />
              </div>
            </div>

            <motion.div
              className="absolute bottom-5 left-5 right-5 rounded-[1.75rem] border border-white/20 bg-black/45 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-auto sm:w-72"
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 0.6, delay: 0.35, ease: easing }
              }
            >
              <p className="text-[0.68rem] uppercase tracking-[0.28em] text-white/60">
                Эрхэм зорилго
              </p>
              <p className="mt-3 font-display text-2xl leading-none">
                Үнэ цэнтэй мөч бүрийг итгэлтэй зохион байгуулна
              </p>
              <p className="mt-3 text-sm leading-7 text-white/78">
                Цаг хугацаа болон санаа зовнилыг тань хэмнэж, мартагдашгүй
                дурсамжийг бүтээхэд төвлөрсөн бүрэн үйлчилгээтэй зохион
                байгуулалт.
              </p>
            </motion.div>
          </motion.div>
        </section>

        <motion.section
          className="border-t border-line/80 py-20 sm:py-28"
          {...reveal()}
        >
          <p className="mx-auto max-w-5xl text-center font-display text-[2.5rem] leading-[0.95] tracking-[-0.05em] text-foreground sm:text-[4rem] lg:text-[5.5rem]">
            {statement}
          </p>
        </motion.section>

        <section
          id="selected-events"
          className="border-t border-line/80 py-20 sm:py-28"
        >
          <motion.div {...reveal()}>
            <SectionHeading
              eyebrow="Сонгомол чиглэлүүд"
              title="Танай хуучин сайтаас авсан үндсэн агуулгыг энд нэгтгэлээ."
              description="Доорх блокууд нь хүүхдийн ёслол, гэр бүлийн арга хэмжээ болон тусгай захиалгат эвентийн copy-г шинэ хэлбэрээр байршуулсан хувилбар юм."
            />
          </motion.div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {portfolio.map((item, index) => (
              <motion.article
                key={item.title}
                className="group rounded-[2rem] border border-line/80 bg-white/72 p-4 shadow-[0_22px_80px_rgba(18,18,18,0.05)] backdrop-blur"
                {...reveal(index * 0.08)}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 0.3, ease: easing }
                }
              >
                <div className="image-frame overflow-hidden rounded-[1.5rem]">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(min-width: 1024px) 30vw, 100vw"
                    />
                  </div>
                </div>

                <div className="px-2 pb-2 pt-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-muted">
                    {item.category}
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-none text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {item.summary}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="services" className="border-t border-line/80 py-20 sm:py-28">
          <motion.div {...reveal()}>
            <SectionHeading
              eyebrow="Үйлчилгээ"
              title="Дөрвөн үндсэн төрлийн арга хэмжээнд зориулсан үйлчилгээ."
              description="Төрсөн өдөр, хурим, байгууллагын эвент, төгсөлтийн баярт зориулсан танилцуулгыг хуучин сайтын агуулгад тулгуурлан шинэчилсэн."
            />
          </motion.div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-line/80 bg-line/80 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className="bg-white/78 p-7"
                {...reveal(index * 0.06)}
              >
                <p className="text-[0.7rem] uppercase tracking-[0.28em] text-muted">
                  Үйлчилгээ
                </p>
                <h3 className="mt-6 font-display text-3xl leading-none text-foreground">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {service.description}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      </div>

      <section className="full-bleed border-y border-line/80 bg-[#111111] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-[96rem] px-5 sm:px-8 lg:px-10">
          <motion.div
            className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end"
            {...reveal()}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-white/50">
                Онцлох хэсэг
              </p>
              <h2 className="mt-4 font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
                Таны онцгой мөчийг бидэнд даатгаарай.
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-8 text-white/68 sm:text-base">
              Бид бүх дэлгэрэнгүй зүйлийг хариуцаж, танд зөвхөн аз жаргалтай
              дурсамж үлдээх болно. Энэ хэсэгт дараа нь танай бодит video эсвэл
              showcase контентыг төвөггүй сольж болно.
            </p>
          </motion.div>

          <motion.div
            className="image-frame mt-10 overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#1c1c1c]"
            {...imageReveal(0.1)}
          >
            <div className="relative aspect-[21/9] min-h-[22rem]">
              <Image
                src="/images/corporate-stage.jpg"
                alt="Байгууллагын арга хэмжээний зураг"
                fill
                className="object-cover opacity-80"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.08),rgba(10,10,10,0.62))]" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:p-10">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                    Онцлох мессеж
                  </p>
                  <p className="mt-3 font-display text-3xl sm:text-4xl">
                    Бүх төрлийн арга хэмжээг нэг дороос.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm uppercase tracking-[0.2em]">
                    View
                  </div>
                  <div className="h-px w-28 bg-white/20 sm:w-44" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-10">
        <section
          id="how-we-work"
          className="border-b border-line/80 py-20 sm:py-28"
        >
          <motion.div {...reveal()}>
            <SectionHeading
              eyebrow="Хэрхэн ажилладаг вэ"
              title="Танилцах, төлөвлөх, бэлтгэх, хэрэгжүүлэх."
              description="Хуучин сайтын итгэл, чанар, бүтээлч байдал, мэргэжлийн зарчмуудыг энэ дөрвөн алхамд шингээж оруулсан."
            />
          </motion.div>

          <div className="mt-12 grid gap-4 lg:grid-cols-4">
            {workflow.map((item, index) => (
              <motion.article
                key={item.step}
                className="rounded-[1.75rem] border border-line/80 bg-white/72 p-6"
                {...reveal(index * 0.07)}
              >
                <p className="text-[0.7rem] uppercase tracking-[0.28em] text-muted">
                  0{index + 1}
                </p>
                <h3 className="mt-6 font-display text-3xl leading-none text-foreground">
                  {item.step}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[0.7fr_1.3fr]">
          <motion.div {...reveal()}>
            <SectionHeading
              eyebrow="Товч үзүүлэлт"
              title="Итгэл төрүүлэхэд хангалттай, илүүдэлгүй."
              description="Эдгээр тоонууд нь жишээ утга хэвээр боловч хуудсыг илүү найдвартай харагдуулах бүтэцтэй."
            />
          </motion.div>

          <div className="grid gap-px overflow-hidden rounded-[2rem] border border-line/80 bg-line/80 sm:grid-cols-2">
            {statistics.map((item, index) => (
              <motion.div
                key={item.label}
                className="bg-white/78 p-7 sm:p-8"
                {...reveal(index * 0.05)}
              >
                <p className="font-display text-5xl leading-none tracking-tight text-foreground sm:text-6xl">
                  {item.value}
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.22em] text-muted">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="border-t border-line/80 py-20 sm:py-28">
          <motion.div
            className="rounded-[2.5rem] border border-line/80 bg-[#151515] px-6 py-10 text-white sm:px-10 sm:py-12"
            {...reveal()}
          >
            <p className="text-xs uppercase tracking-[0.32em] text-white/50">
              Брэндийн амлалт
            </p>
            <blockquote className="mt-6 max-w-5xl font-display text-[2.2rem] leading-[0.98] tracking-[-0.04em] sm:text-[3.3rem] lg:text-[4.5rem]">
              “{testimonial.quote}”
            </blockquote>
            <div className="mt-8 flex flex-col gap-1 text-sm text-white/65 sm:flex-row sm:items-center sm:gap-3">
              <span>{testimonial.author}</span>
              <span className="hidden sm:block">/</span>
              <span>{testimonial.role}</span>
            </div>
          </motion.div>
        </section>

        <section className="border-t border-line/80 py-20 sm:py-28">
          <motion.div {...reveal()}>
            <SectionHeading
              eyebrow="Зургийн урсгал"
              title="Арга хэмжээний төрөл бүрийн мөчийг хэвтээ gallery-д үзүүлэв."
              description="Хурим, хувийн баяр, деталь шийдэл, байгууллагын эвент, төгсөлтийн баярын агуулгыг хуучин сайтын чиглэлтэй уялдуулан байршуулсан."
            />
          </motion.div>

          <div className="gallery-scroll -mx-5 mt-12 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
            <div className="flex w-max gap-4">
              {gallery.map((item, index) => (
                <motion.figure
                  key={item.title}
                  className="group w-[18rem] snap-start rounded-[2rem] border border-line/80 bg-white/74 p-3 shadow-[0_20px_80px_rgba(18,18,18,0.05)] sm:w-[22rem] lg:w-[26rem]"
                  {...reveal(index * 0.05)}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  transition={
                    reduceMotion
                      ? undefined
                      : { duration: 0.3, ease: easing }
                  }
                >
                  <div className="image-frame overflow-hidden rounded-[1.5rem]">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        sizes="(min-width: 1024px) 26rem, 22rem"
                      />
                    </div>
                  </div>
                  <figcaption className="px-2 pb-2 pt-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-muted">
                      {item.title}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line/80 py-20 sm:py-28">
          <motion.div {...reveal()}>
            <SectionHeading
              eyebrow="Хамтын ажиллагаа"
              title="Ирээдүйд түншүүд, venue, ивээн тэтгэгчдээр солих боломжтой хэсэг."
              description="Одоогоор жишээ wordmark-уудыг үлдээсэн бөгөөд дараа нь бодит түншүүдийн logo-оор шууд сольж болно."
              align="center"
            />
          </motion.div>

          <motion.div
            className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-line/80 bg-line/80 md:grid-cols-3"
            {...reveal(0.08)}
          >
            {partners.map((partner) => (
              <div
                key={partner}
                className="flex min-h-28 items-center justify-center bg-white/72 px-6 py-8"
              >
                <span className="font-display text-3xl tracking-[0.18em] text-foreground sm:text-4xl">
                  {partner}
                </span>
              </div>
            ))}
          </motion.div>
        </section>

        <section id="faq" className="border-t border-line/80 py-20 sm:py-28">
          <motion.div {...reveal()}>
            <SectionHeading
              eyebrow="Түгээмэл асуулт"
              title="Хэрэглэгчдийн ихэвчлэн асуудаг зүйлсийн товч хариултууд."
              description="Хуучин сайтын агуулга дээр тулгуурлан, хамгийн хэрэгтэй асуултуудыг энд орууллаа."
            />
          </motion.div>

          <div className="mt-12 space-y-3">
            {faqs.map((item, index) => (
              <motion.details
                key={item.question}
                className="group rounded-[1.5rem] border border-line/80 bg-white/72 px-5 py-5 open:bg-white"
                {...reveal(index * 0.04)}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-medium text-foreground">
                  <span>{item.question}</span>
                  <span className="text-sm uppercase tracking-[0.22em] text-muted transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pt-4 text-sm leading-7 text-muted">
                  {item.answer}
                </p>
              </motion.details>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-line/80 py-20 sm:py-28"
        >
          <motion.div
            className="rounded-[2.5rem] border border-line/80 bg-white/78 px-6 py-10 shadow-[0_22px_80px_rgba(18,18,18,0.05)] sm:px-10 sm:py-12"
            {...reveal()}
          >
            <p className="text-xs uppercase tracking-[0.32em] text-muted">
              Холбоо барих
            </p>
            <h2 className="mt-5 max-w-4xl font-display text-[2.6rem] leading-[0.92] tracking-[-0.05em] text-foreground sm:text-[4rem] lg:text-[5.5rem]">
              Арга хэмжээний талаар зөвлөгөө авах, үнийн санал хүсэх бол бидэнтэй холбогдоно уу.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Таны онцгой мөчийг бидэнд даатгаарай. Бид бүх дэлгэрэнгүй
              мэдээллийг хариуцаж, танд зөвхөн аз жаргалтай дурсамж үлдээх
              болно.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] border border-line/80 bg-white px-5 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  Утас
                </p>
                <p className="mt-3 text-base font-medium text-foreground">
                  {brand.phone}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-line/80 bg-white px-5 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  Имэйл
                </p>
                <p className="mt-3 text-base font-medium text-foreground">
                  {brand.email}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-line/80 bg-white px-5 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  Байршил
                </p>
                <p className="mt-3 text-base font-medium text-foreground">
                  {brand.location}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${brand.email}`}
                className="rounded-full bg-foreground px-6 py-3.5 text-center text-sm font-medium text-background transition-transform duration-200 hover:-translate-y-0.5"
              >
                {brand.email}
              </a>
              <a
                href="#top"
                className="rounded-full border border-line bg-white px-6 py-3.5 text-center text-sm font-medium text-foreground transition-colors duration-200 hover:bg-background"
              >
                Дээш буцах
              </a>
            </div>
          </motion.div>
        </section>
      </div>

      <footer className="full-bleed border-t border-line/80 bg-[#111111] text-white">
        <div className="mx-auto max-w-[96rem] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <motion.div
            className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
            {...reveal()}
          >
            <div>
              <Logo inverted />
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/62">
                {brand.description}
              </p>
            </div>

            <div className="max-w-4xl">
              <p className="font-display text-[3.3rem] leading-[0.86] tracking-[-0.06em] text-white sm:text-[5.2rem] lg:text-[7.5rem]">
                {brand.wordmark}
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </motion.main>
  );
}
