import { Heart } from "lucide-react";
import type { BlogInfo } from "../shared/types";

export const info: BlogInfo = {
  id: 4,
  slug: "perimenopause", // same as the folder name
  title: "Navigating Perimenopause Symptoms",
  excerpt:
    "Understanding the changes in your body and how HRT can improve your quality of life during transition.",
  image:
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
  category: "Hormonal Health",
  categoryColor: "from-rose-500 to-pink-500",
  icon: Heart,
  date: "Sep 28, 2025",
  readTime: "12 min read",
  author: {
    name: "Dr. Jennifer Williams",
    role: "Menopause Specialist",
    bio:
      "Expert in hormonal health with years of experience helping women achieve optimal health and wellbeing.",
  },
  services: [
    { label: "Menopause Management", href: "/general-gynaecology" },
    { label: "Hormone Replacement Therapy", href: "/general-gynaecology" },
    { label: "Women's Wellness", href: "/general-gynaecology" },
  ],
  tags: [
    "Perimenopause",
    "Menopause",
    "HRT",
    "Hormonal Health",
    "Women's Health",
  ],
};
