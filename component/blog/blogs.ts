/**
 * List of all blogs. The first one is shown big at the top of /blog.
 *
 * Every blog has its own folder, and the folder name is its URL:
 *   component/blog/labiaplasty-guide  ->  /blog/labiaplasty-guide
 *     info.ts   title, image, date, category, author, tags
 *     Blog.tsx  the text and design of that blog only
 *
 * To add a blog: copy a folder, rename it, edit its info.ts and Blog.tsx,
 * then import its info here and add it to the list.
 */
import { info as contraceptionMethods } from "./contraception-methods/info";
import { info as labiaplastyGuide } from "./labiaplasty-guide/info";
import { info as perimenopause } from "./perimenopause/info";
import { info as regularScreening } from "./regular-screening/info";
import type { BlogInfo } from "./shared/types";
import { info as urinaryIncontinence } from "./urinary-incontinence/info";

export const blogs: BlogInfo[] = [
  labiaplastyGuide,
  contraceptionMethods,
  urinaryIncontinence,
  regularScreening,
  perimenopause,
];

export const getBlog = (slug: string) =>
  blogs.find((blog) => blog.slug === slug);

/** Other blogs with the same category or a shared tag */
export const getRelatedBlogs = (current: BlogInfo, limit: number) =>
  blogs
    .filter(
      (blog) =>
        blog.slug !== current.slug &&
        (blog.category === current.category ||
          blog.tags.some((tag) => current.tags.includes(tag))),
    )
    .slice(0, limit);
