import { Sparkles } from "lucide-react";
import type { BlogInfo } from "../shared/types";

export const info: BlogInfo = {
  id: 5,
  slug: "labiaplasty-guide", // same as the folder name
  title:
    "Labiaplasty: When It's Medically Worth It, What Surgery Involves, and How to Choose Safely",
  excerpt:
    "When labiaplasty is medically worth it, what surgery and recovery involve, the risks to weigh up, and how to choose a safe provider.",
  image: "/assets/blog/labiaplasty-guide/woman-in-clinic.webp",
  imagePosition: "80% center",
  category: "Aesthetic Gynaecology",
  categoryColor: "from-primary to-secondary",
  icon: Sparkles,
  date: "Dec 27, 2026",
  updated: "December 2026",
  readTime: "9 min read",
  author: {
    name: "GyneClinics",
    role: "Reviewed by our GMC-registered gynaecologists",
    bio:
      "We are a gynaecology clinic rather than a cosmetic surgery chain, and our job is to give you an honest answer about your own anatomy, not a package.",
  },
  services: [
    {
      label: "Surgical Aesthetic Gynaecology",
      href: "/aesthetic-gynaecology/surgical",
    },
    {
      label: "Non-Surgical Treatments",
      href: "/aesthetic-gynaecology/non-surgical",
    },
    { label: "General Gynaecology", href: "/general-gynaecology" },
  ],
  tags: [
    "Labiaplasty",
    "Vulval Health",
    "Aesthetic Gynaecology",
    "Women's Health",
  ],
};
