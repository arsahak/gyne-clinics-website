import { ArrowRight, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogInfo } from "./types";

interface BlogCardProps {
  blog: BlogInfo;
  featured?: boolean;
}

const BlogCard = ({ blog, featured = false }: BlogCardProps) => {
  const Icon = blog.icon;

  return (
    <Link href={`/blog/${blog.slug}`} className="group block h-full">
      <article
        className={`h-full bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col ${
          featured ? "lg:grid lg:grid-cols-2" : ""
        }`}
      >
        <div
          className={`relative overflow-hidden ${
            featured ? "h-64 md:h-80 lg:h-full lg:min-h-[420px]" : "h-56"
          }`}
        >
          <Image
            src={blog.image}
            alt=""
            fill
            priority={featured}
            sizes={
              featured
                ? "(min-width: 1024px) 50vw, 100vw"
                : "(min-width: 768px) 50vw, 100vw"
            }
            style={{ objectPosition: blog.imagePosition }}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm pl-1.5 pr-3 py-1.5 rounded-full text-xs font-bold text-primary uppercase tracking-wide flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full bg-gradient-to-br ${blog.categoryColor} flex items-center justify-center`}
            >
              <Icon size={12} className="text-white" />
            </span>
            {blog.category}
          </div>
        </div>

        <div
          className={`flex flex-col grow ${
            featured ? "p-8 md:p-10 lg:p-12 lg:justify-center" : "p-8"
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-500 text-sm mb-3">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {blog.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {blog.readTime}
            </span>
          </div>
          <h3
            className={`font-bold text-primary mb-3 leading-tight group-hover:text-secondary transition-colors ${
              featured ? "text-2xl md:text-3xl" : "text-xl line-clamp-3"
            }`}
          >
            {blog.title}
          </h3>
          <p
            className={`text-gray-600 leading-relaxed mb-6 ${
              featured ? "md:text-lg" : "line-clamp-3 grow"
            }`}
          >
            {blog.excerpt}
          </p>
          <span className="flex items-center text-primary font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform duration-300">
            Read Article
            <ArrowRight size={16} className="ml-2" />
          </span>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
