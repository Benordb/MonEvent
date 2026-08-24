import Image from "next/image";
import Link from "next/link";

const sectionPlan = [
  {
    id: "hero",
    number: "01",
    title: "Hero Section",
    description:
      "Шинэ landing page-ийн гол мессеж, 1 том зураг, 2 CTA, богино positioning copy.",
    status: "Ready to build",
  },
  {
    id: "statement",
    number: "02",
    title: "Statement Section",
    description:
      "Том typography-той брэндийн мессеж эсвэл философи байрлуулах editorial block.",
    status: "Waiting for content",
  },
  {
    id: "portfolio",
    number: "03",
    title: "Selected Events",
    description:
      "3-4 онцлох event story эсвэл case study card-уудаар хүчтэй итгэл төрүүлэх хэсэг.",
    status: "Waiting for content",
  },
  {
    id: "services",
    number: "04",
    title: "Services",
    description:
      "Birthday, Wedding, Corporate, Graduation гэсэн үндсэн service block-ууд.",
    status: "Waiting for content",
  },
  {
    id: "showcase",
    number: "05",
    title: "Showcase / Video",
    description:
      "Full-width cinematic visual эсвэл reel embed хийхэд зориулсан зай.",
    status: "Waiting for content",
  },
  {
    id: "process",
    number: "06",
    title: "How We Work",
    description:
      "Discover, Design, Prepare, Celebrate гэсэн 4 алхамтай process section.",
    status: "Waiting for content",
  },
  {
    id: "proof",
    number: "07",
    title: "Proof Blocks",
    description:
      "Statistics, testimonial, partners зэрэг trust-building section-ууд.",
    status: "Waiting for content",
  },
  {
    id: "faq",
    number: "08",
    title: "FAQ + CTA",
    description: "Түгээмэл асуулт, холбоо барих CTA, footer-тай төгсгөх хэсэг.",
    status: "Waiting for content",
  },
];

export function LandingWorkbench() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-368 px-5 pb-20 pt-5 sm:px-8 lg:px-10">
        <header className="sticky top-4 z-40 rounded-full border border-line/80 bg-white/80 px-4 py-3 shadow-[0_18px_60px_rgba(20,20,20,0.05)] backdrop-blur-xl sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo/transparent.png"
                alt="Mon event logo"
                width={170}
                height={64}
                className="h-9 w-auto"
                priority
              />
              <div className="hidden sm:block">
                <p className="text-[0.68rem] uppercase tracking-[0.34em] text-muted">
                  Мартагдашгүй мөчүүдийг
                </p>
                <p className="mt-1 font-medium tracking-[0.22em]">
                  хамтдаа бүтээе.
                </p>
              </div>
            </div>

            <a
              href="#next-move"
              className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white! transition-transform hover:-translate-y-0.5 hover:bg-accent-strong"
            >
              Зөвлөгөө авах
            </a>
          </div>
        </header>

        <section className="grid min-h-[82svh] items-end gap-10 pb-14 pt-16 lg:grid-cols-[1fr_0.88fr]">
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.32em] text-accent">
              Fresh homepage direction
            </p>
            <h1 className="mt-6 font-display text-[3.4rem] leading-[0.88] tracking-[-0.05em] sm:text-[5rem] lg:text-[7rem]">
              Одоо өнгө төрх нь logo-тойгоо нэг хэлээр ярьдаг боллоо.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              `public/logo` доторх brand board-оос primary blue, charcoal, soft
              silver palette-ийг авч шинэ landing page-ийн суурь өнгө төрхийг
              тодорхойллоо. Одоо section бүрийг энэ visual system дээр
              тулгуурлан build хийж болно.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#section-list"
                className="rounded-full bg-accent px-6 py-3.5 text-center text-sm font-medium text-white transition-transform hover:-translate-y-0.5 hover:bg-accent-strong"
              >
                Хэсгийн жагсаалт
              </a>
              <Link
                href="/old"
                className="rounded-full border border-line bg-white px-6 py-3.5 text-center text-sm font-medium text-foreground transition-colors hover:bg-background"
              >
                Хуучин хувилбар үзэх
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-4">
              <div className="rounded-[1.4rem] border border-line/80 bg-[#4F6BFF] p-4 text-white">
                <p className="text-[0.65rem] uppercase tracking-[0.24em] text-white/70">
                  Primary
                </p>
                <p className="mt-3 text-sm font-medium">#4F6BFF</p>
              </div>
              <div className="rounded-[1.4rem] border border-line/80 bg-[#111418] p-4 text-white">
                <p className="text-[0.65rem] uppercase tracking-[0.24em] text-white/70">
                  Dark
                </p>
                <p className="mt-3 text-sm font-medium">#111418</p>
              </div>
              <div className="rounded-[1.4rem] border border-line/80 bg-[#6B7280] p-4 text-white">
                <p className="text-[0.65rem] uppercase tracking-[0.24em] text-white/70">
                  Neutral
                </p>
                <p className="mt-3 text-sm font-medium">#6B7280</p>
              </div>
              <div className="rounded-[1.4rem] border border-line/80 bg-white p-4 text-foreground">
                <p className="text-[0.65rem] uppercase tracking-[0.24em] text-muted">
                  Base
                </p>
                <p className="mt-3 text-sm font-medium">#F3F4F6</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.25rem] border border-line/80 bg-white/72 p-5 shadow-[0_24px_90px_rgba(18,18,18,0.05)]">
            <div className="brand-grid rounded-[1.8rem] border border-line/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(235,239,248,0.94))] p-4 sm:p-5">
              <div className="overflow-hidden rounded-[1.5rem] border border-line/80 bg-white">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/logo/board.png"
                    alt="Mon event brand board"
                    fill
                    className="object-cover object-top"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.4rem] border border-line/80 bg-white px-5 py-4">
                  <p className="text-[0.65rem] uppercase tracking-[0.24em] text-muted">
                    Visual direction
                  </p>
                  <p className="mt-3 text-sm font-medium text-foreground">
                    Clean, modern, slightly tech-forward, premium but friendly
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-line/80 bg-[#111418] px-5 py-4 text-white">
                  <p className="text-[0.65rem] uppercase tracking-[0.24em] text-white/60">
                    Design note
                  </p>
                  <p className="mt-3 text-sm font-medium">
                    White space + sharp blue accents + calm dark surfaces
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="section-list"
          className="border-t border-line/80 py-16 sm:py-20"
        >
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.32em] text-muted">
              Section map
            </p>
            <h2 className="mt-4 font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Шинэ landing page-ийн бүтэц бэлэн
            </h2>
            <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
              Энд section бүрийг тус тусад нь placeholder байдлаар бэлдсэн.
              Дараагийн turn дээр аль хэсгээс эхлэхээ хэлэхэд би тэр section-ийг
              жинхэнэ дизайн, copy, interaction-тайгаар хөгжүүлнэ.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {sectionPlan.map((section) => (
              <article
                key={section.id}
                className="rounded-[1.8rem] border border-line/80 bg-white/72 p-6 shadow-[0_18px_70px_rgba(18,18,18,0.04)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.7rem] uppercase tracking-[0.28em] text-accent">
                      Section {section.number}
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-none text-foreground">
                      {section.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-accent/20 bg-accent-soft px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-accent">
                    {section.status}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {section.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="next-move"
          className="border-t border-line/80 py-16 sm:py-20"
        >
          <div className="rounded-[2.2rem] border border-line/80 bg-dark-surface px-6 py-10 text-white sm:px-8 sm:py-12">
            <div className="mb-6 flex items-center gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <Image
                  src="/logo/icon-only.png"
                  alt="Mon event icon"
                  width={68}
                  height={68}
                  className="h-14 w-14 rounded-xl object-cover"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.32em] text-white/50">
                Next move
              </p>
            </div>
            <h2 className="mt-4 max-w-4xl font-display text-[2.4rem] leading-[0.92] tracking-[-0.05em] sm:text-[3.8rem] lg:text-[5rem]">
              Дараагийн message дээр “hero-оос эхэлье” гэх мэтээр section-аа
              заагаад шууд үргэлжлүүлж болно.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/68">
              Ингэснээр бид бүтэн page-ийг нэг дор биш, харин чанартайгаар block
              бүрээр нь шийдэж явна.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
