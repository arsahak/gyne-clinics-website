/**
 * The standard blog page around a blog's text: hero, "In this article" list,
 * booking box, author, share buttons and related articles.
 * A blog that needs a completely different page can skip this in its Blog.tsx.
 */
import { ScrollMotion } from "@/component/motion";
import { CommonHero, PageCTA } from "@/component/shared";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  Facebook,
  Linkedin,
  Share2,
  Tag,
  Twitter,
  User,
} from "lucide-react";
import Link from "next/link";
import { Children, isValidElement, type ReactNode } from "react";
import { getRelatedBlogs } from "../blogs";
import BlogCard from "./BlogCard";
import { Section, sectionId } from "./parts";
import type { BlogInfo } from "./types";

export default function BlogLayout({
  info,
  children,
}: {
  info: BlogInfo;
  children: ReactNode;
}) {
  const Icon = info.icon;
  const relatedBlogs = getRelatedBlogs(info, 2);

  // "In this article" is built from the titles of the <Section>s
  const contents = Children.toArray(children).flatMap((child) =>
    isValidElement<{ title: string }>(child) && child.type === Section
      ? [{ id: sectionId(child.props.title), label: child.props.title }]
      : [],
  );

  const shareUrl = encodeURIComponent(
    `https://www.gyneclinics.com/blog/${info.slug}`,
  );
  const shareLinks = [
    {
      label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      Icon: Facebook,
    },
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(info.title)}`,
      Icon: Twitter,
    },
    {
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      Icon: Linkedin,
    },
  ];

  const contentsList = (
    <ol>
      {contents.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="block py-1.5 pl-4 border-l-2 border-gray-200 text-sm leading-snug text-gray-600 hover:border-secondary hover:text-secondary transition-colors"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <CommonHero
        title={info.title}
        subtitle={info.excerpt}
        images={[info.image]}
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: info.category, href: `/blog/${info.slug}` },
        ]}
        compact
      />

      {/* Article Metadata Bar */}
      <section className="bg-gradient-to-r from-primary to-secondary py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-white text-sm">
            <div className="flex items-center gap-2">
              <Icon size={18} />
              <span className="font-semibold">{info.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>
                {info.updated
                  ? `Last updated ${info.updated}`
                  : info.date}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>{info.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={18} />
              <span>{info.author.name}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <div className="py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <article className="min-w-0">
            {/* Contents (mobile) */}
            <details className="group lg:hidden mb-10 rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <summary className="flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-primary">
                In this article
                <ChevronDown
                  size={20}
                  className="group-open:rotate-180 transition-transform"
                />
              </summary>
              <nav aria-label="In this article" className="mt-4">
                {contentsList}
              </nav>
            </details>

            {/* The blog itself */}
            {children}

            {/* Author Bio */}
            <ScrollMotion animation="fadeInUp">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 mb-12">
                <div className="flex items-start gap-4 md:gap-6">
                  <div className="shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold">
                    {info.author.name.replace(/^Dr\.\s*/, "").charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary mb-1">
                      {info.author.name}
                    </h3>
                    <p className="text-secondary font-semibold mb-3">
                      {info.author.role}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {info.author.bio}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollMotion>

            {/* Tags and Related Services */}
            <div className="mb-12">
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <Tag size={20} className="text-primary" />
                {info.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {info.services.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-primary mb-4">
                    Related Services:
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {info.services.map(({ label, href }) => (
                      <Link
                        key={label}
                        href={href}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold hover:bg-secondary hover:text-white transition-colors"
                      >
                        {label}
                        <ArrowRight size={14} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Share Section */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-gray-50 rounded-2xl mb-12">
              <div className="flex items-center gap-3">
                <Share2 size={24} className="text-primary" />
                <span className="font-semibold text-gray-700">
                  Share this article
                </span>
              </div>
              <div className="flex gap-3">
                {shareLinks.map(({ label, href, Icon: ShareIcon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <ShareIcon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Back to Blog */}
            <div className="text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary border-2 border-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-all shadow-md hover:shadow-lg"
              >
                <ArrowLeft size={18} />
                Back to All Articles
              </Link>
            </div>
          </article>

          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              <nav aria-label="In this article">
                <h2 className="font-bold text-primary mb-4">In this article</h2>
                {contentsList}
              </nav>
              <div className="rounded-2xl bg-primary p-6 text-white">
                <h2 className="text-lg font-bold mb-2">Talk to a specialist</h2>
                <p className="text-sm text-white/90 leading-relaxed mb-5">
                  Book a confidential consultation with our team.
                </p>
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary hover:bg-gray-100 transition-colors"
                >
                  <Calendar size={16} />
                  Book Appointment
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Related Articles
              </h2>
              <div className="w-20 h-1 bg-secondary rounded-full mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedBlogs.map((related, index) => (
                <ScrollMotion
                  key={related.id}
                  animation="slideUp"
                  delay={index * 0.1}
                >
                  <BlogCard blog={related} />
                </ScrollMotion>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <PageCTA
        title="Have Questions About Your Health?"
        description="Book a confidential consultation with our expert team. We're here to provide personalised care and answer all your questions."
        variant="primary"
      />
    </main>
  );
}
