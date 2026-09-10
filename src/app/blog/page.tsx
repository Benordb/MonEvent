import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/blog/blog-index-page";

export const metadata: Metadata = {
  title: "Зөвлөгөө & санаа | Benord House",
  description:
    "Хурим, төрсөн өдөр, байгууллагын арга хэмжээ төлөвлөхөд хэрэгтэй практик зөвлөгөө, санаанууд.",
};

export default function Page() {
  return <BlogIndexPage />;
}
