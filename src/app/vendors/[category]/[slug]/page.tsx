import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vendors, getVendorCategoryBySlug, getVendorBySlug } from "@/data/vendors";
import { VendorProfilePage } from "@/components/vendors/vendor-profile-page";

type PageProps = {
  params: Promise<{ category: string; slug: string }>;
};

export function generateStaticParams() {
  return vendors.map((vendor) => ({
    category: vendor.categorySlug,
    slug: vendor.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: categorySlug, slug } = await params;
  const vendor = getVendorBySlug(categorySlug, slug);

  if (!vendor) {
    return { title: "Vendor олдсонгүй | Benord House" };
  }

  return {
    title: `${vendor.name} | Benord House`,
    description: vendor.tagline,
  };
}

export default async function Page({ params }: PageProps) {
  const { category: categorySlug, slug } = await params;
  const category = getVendorCategoryBySlug(categorySlug);
  const vendor = getVendorBySlug(categorySlug, slug);

  if (!category || !vendor) {
    notFound();
  }

  return <VendorProfilePage vendor={vendor} category={category} />;
}
