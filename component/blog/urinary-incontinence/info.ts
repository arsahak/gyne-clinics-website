import { Activity } from "lucide-react";
import type { BlogInfo } from "../shared/types";

export const info: BlogInfo = {
  id: 2,
  slug: "urinary-incontinence", // same as the folder name
  title: "Managing Female Urinary Incontinence",
  excerpt:
    "Incontinence is an involuntary leaking of urine. It is very common, but many women suffer in silence. Here is how we help.",
  image:
    "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&q=80&w=800",
  category: "Urology",
  categoryColor: "from-purple-500 to-pink-500",
  icon: Activity,
  date: "Oct 18, 2025",
  readTime: "10 min read",
  author: {
    name: "Dr. Emma Thompson",
    role: "Urogynaecology Specialist",
    bio:
      "Expert in urology with years of experience helping women achieve optimal health and wellbeing.",
  },
  services: [
    { label: "Pelvic Floor Therapy", href: "/general-gynaecology" },
    { label: "Urogynaecology Services", href: "/general-gynaecology" },
    { label: "Women's Health Screening", href: "/general-gynaecology" },
  ],
  tags: [
    "Urinary Incontinence",
    "Urogynaecology",
    "Pelvic Floor",
    "Women's Health",
    "Bladder Control",
  ],
};
