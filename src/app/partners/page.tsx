import type { Metadata } from "next";
import { PartnersPage } from "@/components/partners/partners-page";

export const metadata: Metadata = {
  title: "Бидэнтэй хамтрах | Benord House",
  description:
    "Venue, decor, catering, photo & video, entertainment зэрэг үйлчилгээ үзүүлдэг vendor компаниуд Benord House-тэй гэрээт хамтран ажиллах боломжтой.",
};

export default function Page() {
  return <PartnersPage />;
}
