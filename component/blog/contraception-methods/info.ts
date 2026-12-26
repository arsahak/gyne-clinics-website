import { Baby } from "lucide-react";
import type { BlogInfo } from "../shared/types";

export const info: BlogInfo = {
  id: 1,
  slug: "contraception-methods", // same as the folder name
  title: "Understanding Modern Contraception Methods",
  excerpt:
    "Prevention and avoidance of unwanted pregnancy while maintaining a healthy lifestyle. Explore the latest options available.",
  image:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
  category: "Family Planning",
  categoryColor: "from-blue-500 to-cyan-500",
  icon: Baby,
  date: "Oct 24, 2025",
  readTime: "8 min read",
  author: {
    name: "Dr. Sarah Mitchell",
    role: "Consultant Gynaecologist",
    bio:
      "Expert in family planning with years of experience helping women achieve optimal health and wellbeing.",
  },
  services: [
    { label: "Contraception Or Fertility", href: "/general-gynaecology" },
    { label: "Family Planning Services", href: "/general-gynaecology" },
    { label: "Sexual Health Screening", href: "/general-gynaecology" },
  ],
  tags: [
    "Contraception",
    "Family Planning",
    "LARC",
    "Birth Control",
    "Women's Health",
  ],
};
