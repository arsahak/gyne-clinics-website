import BlogList from "@/component/blog/BlogList";
import { CommonHero, PageCTA } from "@/component/shared";

export const metadata = {
  title: "Women's Health Blog | GyneClinics",
  description:
    "Clear, honest articles on gynaecology, menopause, urogynaecology and aesthetic gynaecology from GyneClinics.",
};

const heroImages = [
  "/assets/blog/labiaplasty-guide/consultation.webp",
  "/assets/blog/labiaplasty-guide/consultation-room.webp",
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <CommonHero
        title="Women's Health Blog"
        subtitle="Clear, honest information to help you understand your body and your options."
        images={heroImages}
        breadcrumbs={[{ label: "Blog", href: "/blog" }]}
        compact
      />
      <BlogList />
      <PageCTA
        title="Have Questions About Your Health?"
        description="Book a confidential consultation with our expert team. We're here to provide personalised care and answer all your questions."
        variant="primary"
      />
    </main>
  );
}
