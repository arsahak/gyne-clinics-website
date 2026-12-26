import { blogs, getBlog } from "@/component/blog/blogs";
import { notFound } from "next/navigation";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogs.map(({ slug }) => ({ slug }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = getBlog(slug);

  if (!blog) {
    return {
      title: "Article Not Found | GyneClinics",
    };
  }

  return {
    title: `${blog.title} | Blog | GyneClinics`,
    description: blog.excerpt,
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.excerpt,
      url: `/blog/${blog.slug}`,
      images: [blog.image],
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = getBlog(slug);

  if (!blog) {
    notFound();
  }

  // Each blog's own page lives in component/blog/<slug>/Blog.tsx
  const { default: Blog } = await import(`@/component/blog/${blog.slug}/Blog`);

  return <Blog />;
}
