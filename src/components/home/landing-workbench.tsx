"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { Logo } from "./logo";

const categories = [
  {
    index: "01",
    title: "Төрсөн өдөр",
    subtitle: "Таны хэв маягийг илэрхийлэх онцгой үдэш.",
    image: "/images/dinner-editorial.jpg",
  },
  {
    index: "02",
    title: "Хурим",
    subtitle: "Амьдралын хамгийн нандин өдрийг хүссэнээр тань.",
    image: "/images/dinner-detail.jpg",
  },
  {
    index: "03",
    title: "Байгууллагын арга хэмжээ",
    subtitle: "Баг, хамт олон, харилцагчдад зориулсан мэргэжлийн event.",
    image: "/images/corporate-stage.jpg",
  },
  {
    index: "04",
    title: "Хүүхдийн баяр",
    subtitle: "Бяцхан зочдод зориулсан өнгөлөг, хөгжилтэй мөчүүд.",
    image: "/images/graduation.jpg",
  },
  {
    index: "05",
    title: "Private Event",
    subtitle: "Таны хүссэн хүрээнд, таны хүссэн мэдрэмжээр.",
    image: "/images/corporate-audience.jpg",
  },
];

const showcaseSlides = [
  {
    title: "Оройн зоогийн уур амьсгал",
    copy: "Урт ширээний зохиомж, зөөлөн гэрэлтүүлэг, зочдын урсгал бүгд дулаан мэдрэмжид зориулан төлөвлөгдөнө.",
    image: "/images/dinner-editorial.jpg",
  },
  {
    title: "Ёслолын хэмнэл",
    copy: "Агшин бүрийг тайван шилжилт, төвлөрсөн гол visual-тэйгээр уялдуулан зохион байгуулна.",
    image: "/images/dinner-detail.jpg",
  },
  {
    title: "Тайзны илэрхийлэл",
    copy: "Тайзны зохион байгуулалт, зочны үйлчилгээ, камерын мэдрэмжтэй продакшны хэмнэл нэг цэгт нийцнэ.",
    image: "/images/corporate-audience.jpg",
  },
];

const serviceVisuals = [
  {
    title: "Event төлөвлөлт",
    description: "Санаанаас эхлээд event-ийн ерөнхий төлөвлөгөөг хамт гаргана.",
    image: "/images/corporate-stage.jpg",
  },
  {
    title: "Venue",
    description:
      "Таны зочдын тоо, event-ийн хэв маягт тохирох байршлыг сонгоход тусална.",
    image: "/images/dinner-detail.jpg",
  },
  {
    title: "Decoration",
    description: "Таны хүссэн өнгө төрх, уур амьсгалд тохирсон засал чимэглэл.",
    image: "/images/dinner-editorial.jpg",
  },
  {
    title: "Photo & Video",
    description: "Онцгой мөчүүдийг тань дурсамж болгон үлдээнэ.",
    image: "/images/corporate-audience.jpg",
  },
  {
    title: "Catering",
    description: "Event-ийн төрөл, зочдын тоонд тохирсон хоол, үйлчилгээ.",
    image: "/images/graduation.jpg",
  },
  {
    title: "Host & Entertainment",
    description: "Хөтлөгч, DJ болон entertainment шийдлүүд.",
    image: "/images/corporate-stage.jpg",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Хүсэлтээ үлдээнэ",
    description: "Ямар event хийх гэж байгаагаа бидэнд товчхон хэлээрэй.",
  },
  {
    number: "02",
    title: "Бид тантай холбогдоно",
    description:
      "Таны хүсэл, төсөв, хэрэгцээг ярилцаж тохирох шийдлүүдийг санал болгоно.",
  },
  {
    number: "03",
    title: "Хамтдаа төлөвлөнө",
    description: "Үйлчилгээ, байршил, дизайн болон бусад зүйлсээ сонгоно.",
  },
  {
    number: "04",
    title: "Мөчөө мэдэр",
    description:
      "Та зочидтойгоо цагийг өнгөрөө. Зохион байгуулалтыг бидэнд үлдээгээрэй.",
  },
];

const faqItems = [
  {
    question: "Зөвлөгөө авахад төлбөртэй юу?",
    answer: "Үгүй. Анхан шатны зөвлөгөө үнэ төлбөргүй.",
  },
  {
    question: "Үнийн санал хэрхэн гардаг вэ?",
    answer:
      "Event-ийн төрөл, зочдын тоо, сонгосон үйлчилгээ болон таны хүсэлтээс хамаарч санал гарна.",
  },
  {
    question: "Бүх үйлчилгээг заавал авах шаардлагатай юу?",
    answer: "Үгүй. Та зөвхөн өөрт хэрэгтэй үйлчилгээгээ сонгож болно.",
  },
  {
    question: "Event болох газар сонгогдоогүй байвал яах вэ?",
    answer: "Асуудалгүй. Таны хэрэгцээнд тохирох venue сонгоход тусалж болно.",
  },
  {
    question: "Хэр эрт холбогдох хэрэгтэй вэ?",
    answer:
      "Аль болох эрт холбогдвол сонголт илүү өргөн байна. Гэхдээ ойрын хугацааны event-ийн хүсэлтийг мөн ярилцаж болно.",
  },
];

const consultationQuestions = [
  {
    id: "eventType",
    title: "Ямар төрлийн event төлөвлөж байна вэ?",
    type: "single" as const,
    options: ["Төрсөн өдөр", "Хурим", "Байгууллагын event", "Төгсөлт"],
  },
  {
    id: "timeframe",
    title: "Хэзээ хийхээр төлөвлөж байна вэ?",
    type: "single" as const,
    options: [
      "1 сарын дотор",
      "1-3 сарын дотор",
      "3-6 сарын дараа",
      "Огноо уян хатан",
    ],
  },
  {
    id: "guestCount",
    title: "Ойролцоогоор хэдэн зочинтой байх вэ?",
    type: "single" as const,
    options: ["10-30", "30-80", "80-150", "150+"],
  },
  {
    id: "venueStatus",
    title: "Байршлын хувьд аль шатанд явж байна вэ?",
    type: "single" as const,
    options: [
      "Байршлаа сонгосон",
      "Байршил хайж байгаа",
      "2-3 сонголттой",
      "Зөвлөгөө хэрэгтэй",
    ],
  },
  {
    id: "services",
    title: "Ямар үйлчилгээ илүү хэрэгтэй вэ?",
    type: "multi" as const,
    options: ["Байршил", "Декор", "Зураг авалт", "Продакшн"],
  },
  {
    id: "budget",
    title: "Төсвийн ойролцоо хүрээ?",
    type: "single" as const,
    options: ["5 сая хүртэл", "5-15 сая", "15-30 сая", "30 сая+"],
  },
];

const navItems = [
  { id: "services", label: "Үйлчилгээ" },
  { id: "categories", label: "Ажлууд" },
  { id: "process", label: "Үйл явц" },
  { id: "faq", label: "FAQ" },
];

const easeCurve = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easeCurve },
  },
};

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}

function CursorFollower() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 400, damping: 40, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 400, damping: 40, mass: 0.4 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    function handleMove(event: MouseEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    }

    function handleOver(event: MouseEvent) {
      const target = event.target as HTMLElement;
      setHovering(Boolean(target.closest("a, button, summary")));
    }

    function handleLeave() {
      setVisible(false);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden mix-blend-difference lg:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="rounded-full bg-white"
        animate={{
          width: hovering ? 56 : 10,
          height: hovering ? 56 : 10,
        }}
        transition={{ duration: 0.25, ease: easeCurve }}
      />
    </motion.div>
  );
}

function PageIntro() {
  const reduceMotion = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduceMotion) return;
    const timeout = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(timeout);
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-dark-surface"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.7, ease: easeCurve },
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeCurve }}
          >
            <Logo inverted />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

type ActionButtonProps = {
  href: string;
  label: string;
  className?: string;
};

function ActionButton({ href, label, className = "" }: ActionButtonProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.5 });

  function handleMouseMove(event: ReactMouseEvent<HTMLAnchorElement>) {
    if (reduceMotion || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.35);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduceMotion ? undefined : { x: springX, y: springY }}
      className={[
        "inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium tracking-tight",
        className,
      ].join(" ")}
      whileHover={reduceMotion ? undefined : "hover"}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.35, ease: easeCurve }}
    >
      <span>{label}</span>
      <motion.span
        variants={{ hover: { x: 3 } }}
        transition={{ duration: 0.35, ease: easeCurve }}
        aria-hidden="true"
      >
        →
      </motion.span>
    </motion.a>
  );
}

function HeroVisual({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <motion.div
      ref={ref}
      className={`group relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_80px_rgba(17,20,24,0.14)] sm:aspect-square lg:aspect-[4.3/5] ${className}`}
      initial={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
      animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: easeCurve }}
    >
      <motion.div
        className="absolute -inset-y-10 inset-x-0"
        style={reduceMotion ? undefined : { y: parallaxY }}
        initial={reduceMotion ? undefined : { scale: 1.04 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={{ duration: 1.2, ease: easeCurve }}
      >
        <Image
          src="/images/hero.png"
          alt="Онцгой event-ийн дүрслэл"
          fill
          priority
          unoptimized
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent_45%,rgba(17,20,24,0.12))]" />
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-full border border-white/25 bg-black/25 px-4 py-2.5 text-white backdrop-blur-md">
        <span className="font-display text-sm italic">Benord House</span>
        <span className="editorial-index text-[0.65rem] uppercase tracking-[0.28em] text-white/70">
          Est. 2024
        </span>
      </div>
    </motion.div>
  );
}

type RevealSectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

function RevealSection({ id, className = "", children }: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.section>
  );
}

function TiltCard({
  index,
  title,
  subtitle,
  image,
}: {
  index: string;
  title: string;
  subtitle: string;
  image: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 260, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 260, damping: 22 });

  function handleMouseMove(event: ReactMouseEvent<HTMLElement>) {
    if (reduceMotion || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(px * 12);
    rotateX.set(py * -12);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.article
      ref={ref}
      variants={item}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reduceMotion
          ? undefined
          : {
              rotateX: springRotateX,
              rotateY: springRotateY,
              transformPerspective: 800,
            }
      }
      className="group rounded-[1.4rem] border border-line/70 bg-white/70 p-3 shadow-[0_18px_60px_rgba(17,20,24,0.07)]"
      whileHover={
        reduceMotion
          ? undefined
          : { y: -5, boxShadow: "0 26px 80px rgba(17,20,24,0.12)" }
      }
      transition={{ duration: 0.4, ease: easeCurve }}
    >
      <div className="relative overflow-hidden rounded-[1.05rem]">
        <div className="relative aspect-[4/5]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 28vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(17,20,24,0.35))]" />
        </div>
        <span className="editorial-index absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[0.62rem] tracking-[0.2em] text-foreground backdrop-blur">
          {index}
        </span>
      </div>
      <div className="px-2 pb-2 pt-5">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-accent">
          {subtitle}
        </p>
        <h3 className="mt-3 font-display text-2xl italic leading-tight tracking-tight text-foreground">
          {title}
        </h3>
      </div>
    </motion.article>
  );
}

function ServiceReveal() {
  const [active, setActive] = useState(serviceVisuals[0].title);

  const current =
    serviceVisuals.find((service) => service.title === active) ??
    serviceVisuals[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
      <motion.div
        variants={item}
        className="divide-y divide-line/70 border-y border-line/70"
      >
        {serviceVisuals.map((service, serviceIndex) => (
          <button
            key={service.title}
            type="button"
            onMouseEnter={() => setActive(service.title)}
            onFocus={() => setActive(service.title)}
            onClick={() => setActive(service.title)}
            className={[
              "flex w-full items-baseline gap-4 px-2 py-5 text-left transition-colors duration-200",
              active === service.title
                ? "text-foreground"
                : "text-muted hover:text-foreground",
            ].join(" ")}
          >
            <span className="editorial-index text-xs text-accent">
              0{serviceIndex + 1}
            </span>
            <span>
              <span className="block font-display text-2xl italic leading-none tracking-tight sm:text-3xl">
                {service.title}
              </span>
              <span
                className={[
                  "mt-2 block max-w-lg text-sm leading-7 transition-opacity duration-200",
                  active === service.title ? "opacity-100" : "opacity-0",
                ].join(" ")}
              >
                {service.description}
              </span>
            </span>
          </button>
        ))}
      </motion.div>

      <motion.div
        variants={item}
        className="relative overflow-hidden rounded-[1.5rem] border border-line/70 bg-white/70 p-3 shadow-[0_18px_60px_rgba(17,20,24,0.07)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] sm:aspect-[5/4]">
          {serviceVisuals.map((service) => (
            <motion.div
              key={service.title}
              className="absolute inset-0 overflow-hidden"
              initial={false}
              animate={{
                opacity: active === service.title ? 1 : 0,
                scale: active === service.title ? 1 : 1.02,
              }}
              transition={{ duration: 0.35, ease: easeCurve }}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,20,24,0.05),rgba(17,20,24,0.32))]" />
            </motion.div>
          ))}
        </div>
        <div className="absolute bottom-6 left-6 right-6 rounded-[1.1rem] border border-white/20 bg-black/35 p-5 text-white backdrop-blur-sm">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/65">
            Идэвхтэй үйлчилгээ
          </p>
          <p className="mt-2 font-display text-xl italic tracking-tight">
            {current.title}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function InquiryControls() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({
    eventType: "Хурим",
    timeframe: "1-3 сарын дотор",
    guestCount: "30-80",
    venueStatus: "Зөвлөгөө хэрэгтэй",
    services: ["Байршил"],
    budget: "5-15 сая",
  });
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = consultationQuestions[step];
  const isPhoneStep = step === consultationQuestions.length;
  const progressCount = consultationQuestions.length + 1;

  function setSingleAnswer(questionId: string, option: string) {
    setAnswers((current) => ({
      ...current,
      [questionId]: option,
    }));
  }

  function toggleMultiAnswer(questionId: string, option: string) {
    setAnswers((current) => {
      const existing = Array.isArray(current[questionId])
        ? current[questionId]
        : [];
      const next = existing.includes(option)
        ? existing.filter((entry) => entry !== option)
        : [...existing, option];

      return {
        ...current,
        [questionId]: next,
      };
    });
  }

  function goNext() {
    if (isPhoneStep) {
      if (!phone.trim()) return;
      setSubmitted(true);
      return;
    }

    setStep((current) => Math.min(current + 1, consultationQuestions.length));
  }

  function goBack() {
    if (submitted) {
      setSubmitted(false);
      return;
    }

    setStep((current) => Math.max(current - 1, 0));
  }

  if (submitted) {
    return (
      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[1.4rem] border border-white/12 bg-white/[0.06] p-6">
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/55">
            Хүсэлт хүлээн авлаа
          </p>
          <h3 className="mt-4 font-display text-3xl italic tracking-tight text-white sm:text-4xl">
            Баярлалаа. Дараагийн алхам тодорхой боллоо.
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/72 sm:text-base">
            Таны үлдээсэн мэдээлэл дээр үндэслээд манай баг холбогдож, хэрэгцээг
            тань тодруулсны дараа тохирсон үнийн санал бэлтгэнэ.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <motion.button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(0);
                setPhone("");
              }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
            >
              Дахин бөглөх
            </motion.button>
          </div>
        </div>

        <div className="grid gap-3">
          {["Танай талаас холбогдох", "Хэрэгцээг тодруулах", "Үнийн санал"].map(
            (label, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08,
                  ease: easeCurve,
                }}
                className="rounded-[1.2rem] border border-white/12 bg-white/[0.06] p-5"
              >
                <p className="editorial-index text-[0.65rem] uppercase tracking-[0.28em] text-white/50">
                  0{index + 1}
                </p>
                <p className="mt-3 font-display text-xl italic text-white">
                  {label}
                </p>
              </motion.div>
            ),
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
      <div className="rounded-[1.4rem] border border-white/12 bg-white/[0.06] p-5">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/55">
          Зөвлөгөөний явц
        </p>
        <div className="mt-5 space-y-3">
          {[
            "5-6 асуулт",
            "Утасны дугаар",
            "Танай талаас холбогдох",
            "Хэрэгцээг тодруулах",
            "Үнийн санал",
          ].map((label, index) => {
            const active = index === Math.min(step, 4);

            return (
              <motion.div
                key={label}
                animate={{
                  backgroundColor: active
                    ? "rgba(79,107,255,0.14)"
                    : "rgba(255,255,255,0.04)",
                  borderColor: active
                    ? "rgba(79,107,255,0.4)"
                    : "rgba(255,255,255,0.12)",
                  x: active ? 2 : 0,
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="rounded-[1.05rem] border px-4 py-4"
              >
                <p className="editorial-index text-[0.65rem] uppercase tracking-[0.26em] text-white/50">
                  0{index + 1}
                </p>
                <p className="mt-2 text-sm font-medium text-white/90">
                  {label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="rounded-[1.4rem] border border-white/12 bg-white/[0.06] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/55">
              {isPhoneStep ? "Холбоо барих" : `Асуулт ${step + 1}`}
            </p>
            <p className="mt-2 text-sm text-white/55">
              Алхам {Math.min(step + 1, progressCount)} / {progressCount}
            </p>
          </div>
          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={false}
              animate={{
                width: `${(Math.min(step + 1, progressCount) / progressCount) * 100}%`,
              }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            />
          </div>
        </div>

        {!isPhoneStep ? (
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mt-6"
          >
            <h3 className="font-display text-2xl italic tracking-tight text-white sm:text-3xl">
              {currentQuestion.title}
            </h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {currentQuestion.options.map((option) => {
                const active =
                  currentQuestion.type === "multi"
                    ? Array.isArray(answers[currentQuestion.id]) &&
                      answers[currentQuestion.id].includes(option)
                    : answers[currentQuestion.id] === option;

                return (
                  <motion.button
                    key={option}
                    type="button"
                    onClick={() =>
                      currentQuestion.type === "multi"
                        ? toggleMultiAnswer(currentQuestion.id, option)
                        : setSingleAnswer(currentQuestion.id, option)
                    }
                    whileTap={{ scale: 0.98 }}
                    animate={{
                      backgroundColor: active
                        ? "rgba(79,107,255,0.22)"
                        : "rgba(255,255,255,0.04)",
                      borderColor: active
                        ? "rgba(79,107,255,0.48)"
                        : "rgba(255,255,255,0.12)",
                      y: active ? -1 : 0,
                    }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="inline-flex items-center gap-3 rounded-full border px-4 py-3 text-sm text-white/90"
                  >
                    <motion.span
                      animate={{
                        scale: active ? 1 : 0.92,
                        backgroundColor: active
                          ? "rgba(79,107,255,1)"
                          : "rgba(255,255,255,0.1)",
                      }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="flex h-5 w-5 items-center justify-center rounded-md text-[0.65rem] font-semibold text-white"
                    >
                      {active ? "✓" : ""}
                    </motion.span>
                    {option}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="phone-step"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mt-6"
          >
            <h3 className="font-display text-2xl italic tracking-tight text-white sm:text-3xl">
              Утасны дугаараа үлдээгээрэй
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Манай баг таны хэрэгцээнд тохирсон шийдлийн талаар зөвлөгөө өгч
              холбогдоно.
            </p>
            <motion.input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              whileFocus={{ scale: 1.01 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              placeholder="+976 9911 2233"
              className="mt-5 w-full rounded-[1.1rem] border border-white/12 bg-[#0d0f13] px-4 py-4 text-base text-white outline-none placeholder:text-white/30"
            />
          </motion.div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <motion.button
            type="button"
            onClick={goBack}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/[0.08]"
          >
            Буцах
          </motion.button>

          <motion.button
            type="button"
            onClick={goNext}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
          >
            {isPhoneStep ? "Илгээх" : "Дараах"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export function LandingWorkbench() {
  const reduceMotion = useReducedMotion();
  const [ctaActive, setCtaActive] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const ctaGlow = useMotionTemplate`radial-gradient(circle at 20% 10%, rgba(79,107,255,${ctaActive ? 0.26 : 0.09}), transparent 32%), linear-gradient(180deg, rgba(17,20,24,1), rgba(9,11,15,1))`;

  useEffect(() => {
    const sections = navItems
      .map((navItem) => document.getElementById(navItem.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageIntro />
      <ScrollProgressBar />
      <CursorFollower />
      <div className="mx-auto max-w-[92rem] px-5 pb-20 pt-5 sm:px-8 lg:px-10">
        <motion.header
          className="sticky top-4 z-40 rounded-full border border-line/70 bg-white/80 px-4 py-3 shadow-[0_18px_50px_rgba(17,20,24,0.06)] backdrop-blur-xl sm:px-6"
          initial={reduceMotion ? undefined : { opacity: 0, y: -12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          <div className="flex items-center justify-between gap-4">
            <Logo />
            <div className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.2em] text-muted md:flex">
              {navItems.map((navItem) => (
                <a
                  key={navItem.id}
                  href={`#${navItem.id}`}
                  className={[
                    "relative pb-1 transition-colors",
                    activeSection === navItem.id
                      ? "text-foreground"
                      : "hover:text-foreground",
                  ].join(" ")}
                >
                  {navItem.label}
                  {activeSection === navItem.id ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-accent"
                      transition={{ duration: 0.3, ease: easeCurve }}
                    />
                  ) : null}
                </a>
              ))}
            </div>
            <ActionButton
              href="#quote"
              label="Зөвлөгөө авах"
              className="bg-accent !text-white hover:bg-accent-strong hover:!text-white"
            />
          </div>
        </motion.header>

        <section className="grid min-h-[calc(100svh-6rem)] items-center gap-10 pb-8 pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pt-20">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="relative z-10 max-w-4xl"
          >
            <motion.div variants={item} className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-accent">
                ТАНЫ ОНЦГОЙ МӨЧ
              </p>
            </motion.div>

            <div className="mt-6 space-y-1">
              {["Таны онцгой мөчийг", "бид хамтдаа бүтээнэ."].map(
                (line, index) => (
                  <div key={line} className="overflow-hidden">
                    <motion.h1
                      className={`font-display text-[3rem] leading-[0.96] tracking-tight sm:text-[4.4rem] lg:text-[5.6rem] ${index === 1 ? "italic text-accent" : ""}`}
                      initial={reduceMotion ? undefined : { y: "110%" }}
                      animate={reduceMotion ? undefined : { y: 0 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.08 + index * 0.1,
                        ease: easeCurve,
                      }}
                    >
                      {line}
                    </motion.h1>
                  </div>
                ),
              )}
            </div>

            <motion.p
              variants={item}
              className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg"
            >
              Төрсөн өдөр, хурим, байгууллагын арга хэмжээ болон таны тэмдэглэлт
              мөчид хэрэгтэй үйлчилгээг нэг дороос.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col items-start gap-5"
            >
              <ActionButton
                href="#quote"
                label="Үнэгүй зөвлөгөө авах"
                className="bg-accent !text-white hover:bg-accent-strong hover:!text-white"
              />
              <a
                href="#categories"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
              >
                Жишээ ажлуудыг үзэх
                <span
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-14 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line/70 pt-6 sm:grid-cols-4"
            >
              {["Төрсөн өдөр", "Хурим", "Байгууллага", "Private Event"].map(
                (eventType) => (
                  <span
                    key={eventType}
                    className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted"
                  >
                    {eventType}
                  </span>
                ),
              )}
            </motion.div>
          </motion.div>

          <HeroVisual className="lg:justify-self-end" />
        </section>

        <RevealSection
          id="about"
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div
            variants={item}
            className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end"
          >
            <div className="max-w-4xl">
              <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
                01 — БИДНИЙ ТУХАЙ
              </p>
              <h2 className="mt-4 text-balance font-display text-[2.4rem] leading-[0.98] tracking-tight sm:text-[3.8rem] lg:text-[5rem]">
                Зүгээр нэг арга хэмжээ биш.{" "}
                <span className="italic text-accent">Дурсамж бүтээе.</span>
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                Таны төсөөлж буй мөчийг бодит болгохын тулд төлөвлөлтөөс эхлээд
                тохирох үйлчилгээг сонгох хүртэл бид хамт байна.
              </p>
            </div>
            <p className="max-w-sm font-display text-2xl italic leading-tight tracking-tight text-foreground sm:text-3xl">
              Та санаагаа хэл. Үлдсэнийг хамтдаа төлөвлөе.
            </p>
          </motion.div>
        </RevealSection>

        <RevealSection
          id="services"
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              02 — БИД ЮУГААР ТУСЛАХ ВЭ?
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Таны event-д хэрэгтэй бүхнийг нэг дороос.
            </h2>
          </motion.div>

          <div className="mt-10">
            <ServiceReveal />
          </div>
        </RevealSection>

        <RevealSection
          id="categories"
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              03 — EVENT ТӨРЛҮҮД
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Ямар мөчийг тэмдэглэх гэж байна?
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5"
          >
            {categories.map((category) => (
              <TiltCard key={category.title} {...category} />
            ))}
          </motion.div>
        </RevealSection>

        <RevealSection
          id="showcase"
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              04 — БИДНИЙ БҮТЭЭСЭН МӨЧҮҮД
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Санаа бүхэн өөр. Event бүр онцгой.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Төрөл бүрийн хэв маяг, орчин, шийдлээс санаа аваарай.
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="gallery-scroll -mx-5 mt-10 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
          >
            <div className="flex w-max gap-5">
              {showcaseSlides.map((slide) => (
                <article
                  key={slide.title}
                  className="w-[88vw] snap-center overflow-hidden rounded-[1.6rem] border border-line/70 bg-white/70 p-3 shadow-[0_24px_80px_rgba(17,20,24,0.09)] sm:w-[46rem] lg:w-[58rem]"
                >
                  <div className="overflow-hidden rounded-[1.2rem]">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 58rem, 88vw"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,20,24,0.02),rgba(17,20,24,0.34))]" />
                    </div>
                  </div>
                  <h3 className="px-2 pb-2 pt-5 font-display text-2xl italic tracking-tight text-foreground sm:text-3xl">
                    {slide.title}
                  </h3>
                </article>
              ))}
            </div>
          </motion.div>

          <motion.a
            variants={item}
            href="#quote"
            className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
          >
            Бүх ажлыг үзэх
            <span
              className="transition-transform duration-300 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </motion.a>
        </RevealSection>

        <RevealSection
          id="process"
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              05 — БИД ХЭРХЭН АЖИЛЛАДАГ
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Event зохион байгуулах амархан байж болно.
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            className="mt-10 grid gap-0 divide-y divide-line/70 border-t border-line/70 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
          >
            {processSteps.map((step) => (
              <motion.article
                key={step.number}
                variants={item}
                className="px-1 py-8 lg:px-6"
              >
                <p className="editorial-index text-xs uppercase tracking-[0.28em] text-accent">
                  {step.number}
                </p>
                <h3 className="mt-6 font-display text-2xl italic leading-tight tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </RevealSection>

        <motion.section
          id="quote"
          className="border-t border-line/70 py-20 sm:py-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          onViewportEnter={() => setCtaActive(true)}
          onViewportLeave={() => setCtaActive(false)}
        >
          <motion.div
            style={{ backgroundImage: ctaGlow }}
            className="overflow-hidden rounded-[1.8rem] border border-white/10 px-6 py-10 text-white shadow-[0_30px_110px_rgba(17,20,24,0.22)] sm:px-8 sm:py-12 lg:px-10"
            variants={container}
          >
            <motion.p
              variants={item}
              className="text-xs uppercase tracking-[0.32em] text-white/55"
            >
              Зөвлөгөө авах
            </motion.p>
            <motion.h2
              variants={item}
              className="mt-4 max-w-5xl text-balance font-display text-[2.4rem] italic leading-[0.96] tracking-tight sm:text-[3.8rem] lg:text-[5rem]"
            >
              Таны event-ийг хамтдаа төлөвлөе
            </motion.h2>
            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base leading-8 text-white/72 sm:text-lg"
            >
              Хэдхэн мэдээлэл үлдээгээрэй. Манай баг таны хэрэгцээнд тохирсон
              шийдлийн талаар зөвлөгөө өгч холбогдоно.
            </motion.p>

            <motion.div variants={item} className="mt-8">
              <InquiryControls />
            </motion.div>

            <motion.div variants={item} className="mt-8">
              <p className="text-sm leading-7 text-white/52">
                Асуултуудыг бөглөсний дараа утасны дугаар үлдээнэ. Дараа нь бид
                холбогдож, хэрэгцээг тодруулан, тохирсон үнийн санал илгээнэ.
              </p>
            </motion.div>
          </motion.div>
        </motion.section>

        <RevealSection
          id="faq"
          className="border-t border-line/70 py-20 sm:py-24"
        >
          <motion.div variants={item} className="max-w-3xl">
            <p className="editorial-index text-xs font-semibold tracking-[0.14em] text-accent">
              06 — FAQ
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Түгээмэл асуултууд
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            className="mt-10 divide-y divide-line border-y border-line"
          >
            {faqItems.map((faq, faqIndex) => {
              const isOpen = openFaq === faqIndex;

              return (
                <motion.div key={faq.question} variants={item} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faqIndex)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="editorial-index text-xs text-accent">
                        0{faqIndex + 1}
                      </span>
                      <span className="font-display text-lg italic tracking-tight text-foreground sm:text-xl">
                        {faq.question}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: easeCurve }}
                      className="text-2xl font-light text-muted"
                      aria-hidden="true"
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: easeCurve }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pl-9 pr-12 text-sm leading-7 text-muted sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </RevealSection>

        <RevealSection className="border-t border-line/70 py-20 sm:py-24">
          <motion.div
            variants={item}
            className="rounded-[1.8rem] bg-foreground px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14 lg:py-20"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-white/55">
              ТАНЫ ДАРААГИЙН АЛХАМ
            </p>
            <h2 className="mt-5 max-w-5xl text-balance font-display text-[2.6rem] italic leading-[0.94] tracking-tight sm:text-[4.2rem] lg:text-[5.6rem]">
              Таны дараагийн онцгой мөч эндээс эхэлнэ.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
              Санаа байгаа ч хаанаас эхлэхээ мэдэхгүй байна уу? Бидэнтэй
              ярилцаарай.
            </p>
            <div className="mt-9">
              <ActionButton
                href="#quote"
                label="Үнэгүй зөвлөгөө авах"
                className="bg-white !text-foreground hover:bg-white/90 hover:!text-foreground"
              />
            </div>
          </motion.div>
        </RevealSection>

        <footer className="border-t border-line/70 pb-8 pt-12 sm:pt-16">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr_0.75fr]">
            <div>
              <Logo />
              <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
                Улаанбаатар хотод байрлах эвент менежментийн студи. Таны онцгой
                мөчийг санаанаас эхлээд бодит болгох хүртэл хамт байна.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-muted">
                СОШИАЛ
              </p>
              <div className="mt-4 flex flex-col items-start gap-3 text-sm font-semibold text-foreground">
                <a
                  href="#"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  Facebook
                </a>
                <a
                  href="#"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  TikTok
                </a>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-muted">
                ХЭСГҮҮД
              </p>
              <div className="mt-4 flex flex-col items-start gap-3 text-sm font-semibold text-foreground">
                <a
                  href="#services"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  Үйлчилгээ
                </a>
                <a
                  href="#showcase"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  Жишээ ажлууд
                </a>
                <a
                  href="#about"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  Бидний тухай
                </a>
                <a
                  href="#quote"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  Холбоо барих
                </a>
              </div>
            </div>
          </div>
          <p className="mt-16 text-xs font-medium tracking-[0.08em] text-muted">
            © 2026 Benord House
          </p>
        </footer>
      </div>
    </main>
  );
}
