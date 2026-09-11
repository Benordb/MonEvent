export type VendorCategory = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export type PriceTier = "Эконом" | "Дунд зэрэг" | "Premium";

export type Vendor = {
  slug: string;
  name: string;
  categorySlug: string;
  tagline: string;
  bio: string;
  location: string;
  priceTier: PriceTier;
  services: string[];
  image: string;
  gallery?: string[];
};

export const vendorCategories: VendorCategory[] = [
  {
    slug: "entertainers",
    title: "Тоглогч урлагийн баг",
    description: "Уран бүжиг, тоглолт, дуучин, циркийн тоглолт зэрэг event-ийн амьд контент.",
    image: "/images/corporate-stage.jpg",
  },
  {
    slug: "speakers",
    title: "Илтгэгч, спикер",
    description: "Байгууллагын арга хэмжээ, сургалт, conference-д зориулсан мэргэжлийн илтгэгчид.",
    image: "/images/corporate-audience.jpg",
  },
  {
    slug: "music",
    title: "DJ & амьд хөгжим",
    description: "DJ, хамтлаг, акустик тоглолт — үдэшлэг, хурим, corporate арга хэмжээнд тохирсон хөгжим.",
    image: "/images/dinner-editorial.jpg",
  },
  {
    slug: "photo-video",
    title: "Зураг & Видео",
    description: "Event-ийн мөчүүдийг мэргэжлийн түвшинд баримтжуулах зураг, видео баг.",
    image: "/images/dinner-detail.jpg",
  },
  {
    slug: "catering",
    title: "Хоол үйлчилгээ",
    description: "Menu зохион байгуулалт, зоогийн үйлчилгээ, тусгай хоолны хэрэгцээнд зориулсан catering.",
    image: "/images/dinner-editorial.jpg",
  },
  {
    slug: "decor",
    title: "Чимэглэл & Дизайн",
    description: "Орон зайн зохиомж, цэцэгс, гэрэлтүүлэг, тематик чимэглэлийн шийдэл.",
    image: "/images/hero.png",
  },
  {
    slug: "host-mc",
    title: "Хөтлөгч / MC",
    description: "Арга хэмжээг зохион байгуулж, урсгалыг барьж явуулах туршлагатай хөтлөгчид.",
    image: "/images/graduation.jpg",
  },
];

// Одоогоор бодит vendor профайл нэмэгдээгүй байна.
// Шинэ vendor нэмэхдээ доорх бүтцийг ашиглана уу (Vendor type-ийг харна уу):
// {
//   slug: "vendor-slug",
//   name: "Vendor-ийн нэр",
//   categorySlug: "entertainers", // vendorCategories-с сонгоно
//   tagline: "Нэг мөр танилцуулга",
//   bio: "2-3 өгүүлбэр тайлбар",
//   location: "Улаанбаатар",
//   priceTier: "Дунд зэрэг",
//   services: ["Үйлчилгээ 1", "Үйлчилгээ 2"],
//   image: "/images/....jpg",
// }
export const vendors: Vendor[] = [];

export function getVendorCategoryBySlug(slug: string) {
  return vendorCategories.find((category) => category.slug === slug);
}

export function getVendorsByCategory(categorySlug: string) {
  return vendors.filter((vendor) => vendor.categorySlug === categorySlug);
}

export function getVendorBySlug(categorySlug: string, slug: string) {
  return vendors.find(
    (vendor) => vendor.categorySlug === categorySlug && vendor.slug === slug,
  );
}
