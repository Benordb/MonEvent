import type { Metadata } from "next";
import { VendorDirectoryPage } from "@/components/vendors/vendor-directory-page";

export const metadata: Metadata = {
  title: "Vendor-ууд | Benord House",
  description:
    "Benord House-ийн хамтардаг гэрээт vendor-уудыг категориор нь үзэж, event-дээ тохирсон баг сонгоорой.",
};

export default function Page() {
  return <VendorDirectoryPage />;
}
