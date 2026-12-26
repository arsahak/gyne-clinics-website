import { Shield } from "lucide-react";
import type { BlogInfo } from "../shared/types";

export const info: BlogInfo = {
  id: 3,
  slug: "regular-screening", // same as the folder name
  title: "The Importance of Regular Screening",
  excerpt:
    "Why your annual well-woman exam is the most important appointment of the year for preventative health.",
  image:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
  category: "Wellness",
  categoryColor: "from-green-500 to-emerald-500",
  icon: Shield,
  date: "Oct 10, 2025",
  readTime: "7 min read",
  author: {
    name: "Dr. Rachel Chen",
    role: "Preventative Health Specialist",
    bio:
      "Expert in wellness with years of experience helping women achieve optimal health and wellbeing.",
  },
  services: [
    { label: "Screening & Prevention", href: "/general-gynaecology" },
    { label: "Cervical Screening", href: "/general-gynaecology" },
    { label: "Sexual Health Testing", href: "/general-gynaecology" },
  ],
  tags: [
    "Preventative Health",
    "Screening",
    "Cervical Cancer",
    "Well-Woman Exam",
    "Early Detection",
  ],
};
