export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  coverImage: string;
  gallery: string[];
  location: string;
  guestCount: string;
  date: string;
  services: string[];
  body: string[];
  quote?: {
    text: string;
    author: string;
  };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "oroin-zoog",
    title: "Оройн зоогийн уур амьсгал",
    category: "Private Event",
    summary:
      "Урт ширээний зохиомж, зөөлөн гэрэлтүүлэг, зочдын урсгал бүгд дулаан мэдрэмжид зориулан төлөвлөгдөнө.",
    coverImage: "/images/dinner-editorial.jpg",
    gallery: [
      "/images/dinner-editorial.jpg",
      "/images/dinner-detail.jpg",
      "/images/corporate-audience.jpg",
    ],
    location: "Хувийн резиденц, Улаанбаатар",
    guestCount: "18 зочин",
    date: "2025 оны 11 сар",
    services: ["Concept & дизайн", "Decoration", "Catering", "Гэрэлтүүлэг"],
    body: [
      "Захиалагч тодорхой тооны дотно зочидтойгоо жилийн эцсийг тэмдэглэх нам гүм, гэхдээ нарийн боловсруулсан оройн зоог хүсэж бидэнд хандсан.",
      "Бид урт нэг ширээний зохиомжийг сонгож, лаа болон зөөлөн шар гэрэлтүүлгээр орон зайг бүрхэв. Хоолны course бүрийн хооронд зочдын анхаарлыг барих жижиг детальд (сандлын нэр, картын дизайн, цэцгийн зохиомж) онцгой анхаарал хандуулсан.",
      "Үр дүнд нь захиалагч болон зочид бүгд орой дуустал утсаа хараагүй, зөвхөн ярилцаж, цагийг мэдрэлгүй өнгөрөөсөн гэдгээ бидэнд хуваалцсан.",
    ],
    quote: {
      text: "Ширээн дэх маргад нэг дэлгэрэнгүй нь ч санаанд нийцсэн. Ийм анхааралтай баг ховор байдаг.",
      author: "Захиалагч, Private Dinner",
    },
  },
  {
    slug: "yesloliin-khemnel",
    title: "Ёслолын хэмнэл",
    category: "Хурим",
    summary:
      "Агшин бүрийг тайван шилжилт, төвлөрсөн гол visual-тэйгээр уялдуулан зохион байгуулна.",
    coverImage: "/images/dinner-detail.jpg",
    gallery: [
      "/images/dinner-detail.jpg",
      "/images/dinner-editorial.jpg",
      "/images/graduation.jpg",
    ],
    location: "Зочид буудлын танхим, Улаанбаатар",
    guestCount: "120 зочин",
    date: "2025 оны 8 сар",
    services: [
      "Event төлөвлөлт",
      "Venue coordination",
      "Decoration",
      "Photo & Video",
    ],
    body: [
      "Хос хоёрын хамгийн чухал өдрийг цаг хугацааны дарамтгүй, гэхдээ нэг ч мөч алдалгүй хэмнэлтэй өрнүүлэхийг зорьсон.",
      "Бэлтгэл шатанд бид цагийн хуваарь, зочдын урсгал, тайзны шилжилтийг минут тутамд төлөвлөж, өдрийн турш гарч болзошгүй асуудлыг урьдчилан шийдвэрлэсэн.",
      "Ёслолын үеэр хос, гэр бүл, зочид бүгд зөвхөн мөчид анхаарлаа хандуулж, зохион байгуулалтын ажлыг бид бүрэн хариуцсан.",
    ],
    quote: {
      text: "Бид ганц ч зохион байгуулалтын асуудал шийдэх шаардлагагүй байсан. Зөвхөн баярлаж, дурсамжаа мэдэрсэн.",
      author: "Сая гэрлэсэн хос",
    },
  },
  {
    slug: "taizniy-ilerhiilel",
    title: "Тайзны илэрхийлэл",
    category: "Байгууллагын арга хэмжээ",
    summary:
      "Тайзны зохион байгуулалт, зочны үйлчилгээ, камерын мэдрэмжтэй продакшны хэмнэл нэг цэгт нийцнэ.",
    coverImage: "/images/corporate-audience.jpg",
    gallery: [
      "/images/corporate-audience.jpg",
      "/images/corporate-stage.jpg",
      "/images/graduation.jpg",
    ],
    location: "Конференц танхим, Улаанбаатар",
    guestCount: "300+ зочин",
    date: "2025 оны 3 сар",
    services: [
      "Event производство",
      "Тайзны дизайн",
      "Хөтлөгч, Host",
      "Livestream production",
    ],
    body: [
      "Компанийн жилийн үндсэн танилцуулга арга хэмжээ нь дотоод болон гадаад олон нийтэд зэрэг чиглэсэн байх шаардлагатай байсан.",
      "Бид тайзны зохион байгуулалт, гэрэлтүүлэг, дуу авианы шийдлийг брэндийн мессежтэй нийцүүлж, камерын өнцгийг урьдчилан төлөвлөж бэлдсэн.",
      "Арга хэмжээ амжилттай явагдаж, livestream-ээр 5,000 гаруй хүн үзсэн бөгөөд захиалагч байгууллагын удирдлагаас өндөр үнэлгээ авсан.",
    ],
    quote: {
      text: "Продакшны түвшин манай хүлээлтээс өндөр байсан. Дараагийн бүх томоохон арга хэмжээгээ мөн эднтэй хамт хийхээр шийдсэн.",
      author: "Маркетингийн менежер, байгууллагын харилцагч",
    },
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((entry) => entry.slug === slug);
}
