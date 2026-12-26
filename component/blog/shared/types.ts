import type { LucideIcon } from "lucide-react";

/** Details of one blog, kept in that blog's info.ts */
export interface BlogInfo {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imagePosition?: string; // CSS object-position used when cards crop the image
  category: string;
  categoryColor: string;
  icon: LucideIcon;
  date: string;
  updated?: string;
  readTime: string;
  author: { name: string; role: string; bio: string };
  services: { label: string; href: string }[];
  tags: string[];
}
