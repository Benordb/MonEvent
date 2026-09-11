import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vendorCategories, getVendorCategoryBySlug } from "@/data/vendors";
import { VendorCategoryPage } from "@/components/vendors/vendor-category-page";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return vendorCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getVendorCategoryBySlug(categorySlug);

  if (!category) {
    return { title: "Category олдсонгүй | Benord House" };
  }

  return {
    title: `${category.title} | Vendor-ууд | Benord House`,
    description: category.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { category: categorySlug } = await params;
  const category = getVendorCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  return <VendorCategoryPage category={category} />;
}
