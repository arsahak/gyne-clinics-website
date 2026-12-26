"use client";

import { ScrollMotion } from "@/component/motion";
import { useState } from "react";
import { blogs } from "./blogs";
import BlogCard from "./shared/BlogCard";

const ALL = "All Articles";
const categories = [
  ALL,
  ...new Set(blogs.map((blog) => blog.category)),
];

const BlogList = () => {
  const [active, setActive] = useState(ALL);

  const showAll = active === ALL;
  const [latest, ...older] = blogs;
  const visible = showAll
    ? older
    : blogs.filter((blog) => blog.category === active);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <ScrollMotion animation="fadeInUp" className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary font-bold tracking-wider uppercase text-xs rounded-full mb-4">
            Stay Informed
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4">
            Latest Articles
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </ScrollMotion>

        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                active === category
                  ? "bg-primary border-primary text-white"
                  : "bg-white border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {showAll && (
          <ScrollMotion animation="fadeInUp" className="mb-8">
            <BlogCard blog={latest} featured />
          </ScrollMotion>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {visible.map((blog, index) => (
            <ScrollMotion
              key={blog.id}
              animation="fadeInUp"
              delay={(index % 2) * 0.1}
            >
              <BlogCard blog={blog} />
            </ScrollMotion>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogList;
