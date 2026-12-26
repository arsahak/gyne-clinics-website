import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Apple,
  Bell,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Globe2,
  Heart,
  MessageCircle,
  Play,
  ShieldCheck,
  Stethoscope,
  Users,
  Video,
  Wallet,
} from "lucide-react";

export type BrandTone = "primary" | "secondary" | "accent";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "For doctors", href: "#for-doctors" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQ", href: "#questions" },
];

export const heroHighlights = ["Cycle predictions", "Verified specialists", "iOS, Android & web"];

export const stats: Array<{ value: string; label: string; tone: BrandTone }> = [
  { value: "5 core spaces", label: "Home, Learn, Help, Insights & Settings", tone: "primary" },
  { value: "2 care roles", label: "Built for patients and doctors", tone: "secondary" },
  { value: "3 platforms", label: "iPhone, Android and the web", tone: "accent" },
];

export const features: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  tone: BrandTone;
}> = [
  {
    icon: Activity,
    title: "Period tracking & predictions",
    description:
      "Log period dates, edit past entries, and see your predicted next cycle on a clear monthly calendar.",
    tone: "accent",
  },
  {
    icon: CalendarDays,
    title: "Cycle insights & history",
    description:
      "See your current cycle day, average cycle length, average period length, and recent tracking history.",
    tone: "primary",
  },
  {
    icon: Bell,
    title: "Smart cycle reminders",
    description:
      "Turn reminders on or off and get notified when a predicted period is approaching or overdue.",
    tone: "secondary",
  },
  {
    icon: Stethoscope,
    title: "Find verified specialists",
    description:
      "Search gynaecologists, compare ratings and experience, and choose online or in-person care.",
    tone: "primary",
  },
  {
    icon: Video,
    title: "Chat & video consultations",
    description:
      "Start a paid consultation, then continue with your doctor by secure chat or a scheduled video call.",
    tone: "accent",
  },
  {
    icon: BookOpen,
    title: "Learn, save & share",
    description:
      "Explore health articles and real stories, bookmark what helps, and submit your own story for review.",
    tone: "secondary",
  },
];

export const journey = [
  {
    number: "01",
    title: "Track your cycle",
    description: "Add or edit period dates and let Gyne build a clear calendar history.",
  },
  {
    number: "02",
    title: "Understand your pattern",
    description: "Review predictions, averages, recent history and reminders in one dashboard.",
  },
  {
    number: "03",
    title: "Connect to care",
    description:
      "Find a specialist and move from profile to payment and consultation chat smoothly.",
  },
];

export const consultationSteps: Array<{ icon: LucideIcon; label: string; done: boolean }> = [
  { icon: Stethoscope, label: "Choose a verified specialist", done: true },
  { icon: ShieldCheck, label: "Confirm and pay securely", done: true },
  { icon: MessageCircle, label: "Continue by chat or video call", done: false },
];

export const doctorFeatures: Array<{ icon: LucideIcon; title: string; description: string }> = [
  {
    icon: CalendarClock,
    title: "Your day at a glance",
    description: "See today’s appointments, upcoming consultations and completed visits on one home screen.",
  },
  {
    icon: Video,
    title: "Join video consultations",
    description: "Start the video call when the appointment window opens, then mark the visit complete.",
  },
  {
    icon: Wallet,
    title: "Schedule & regional pricing",
    description: "Set weekly opening hours and consultation fees for each region you serve.",
  },
  {
    icon: Users,
    title: "Patients & chat",
    description: "Keep assigned patients and their consultation conversations organised in one place.",
  },
];

export const privacyPoints: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: ShieldCheck,
    title: "Protected access",
    text: "Phone verification and encrypted data handling help keep account access secure.",
  },
  {
    icon: Users,
    title: "Share with purpose",
    text: "Choose the information that helps your care conversation—and keep the rest private.",
  },
  {
    icon: Stethoscope,
    title: "Care-aware design",
    text: "Built to support professional care, never to replace medical judgement.",
  },
  {
    icon: Heart,
    title: "No judgement",
    text: "A calm, inclusive space for sensitive questions and everyday health changes.",
  },
];

export const platforms: Array<{
  id: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
  tone: BrandTone;
}> = [
  {
    id: "ios",
    icon: Apple,
    eyebrow: "For iPhone",
    title: "Gyne for iOS",
    description: "Fast check-ins, gentle reminders and your care timeline in your pocket.",
    cta: { label: "App availability", href: "#questions" },
    tone: "secondary",
  },
  {
    id: "android",
    icon: Play,
    eyebrow: "For Android",
    title: "Gyne for Android",
    description: "The same thoughtful experience, designed to feel natural on Android.",
    cta: { label: "App availability", href: "#questions" },
    tone: "accent",
  },
  {
    id: "web-access",
    icon: Globe2,
    eyebrow: "For every browser",
    title: "Gyne on the web",
    description: "No download needed. Sign in securely from desktop, tablet or mobile web.",
    cta: { label: "Open the web app", href: "/sign-in" },
    tone: "primary",
  },
];

export const faqs = [
  {
    question: "What can I use the Gyne App for?",
    answer:
      "Gyne brings period tracking, cycle predictions, insights, reminders, verified specialist search, consultations, chat and health learning into one experience.",
  },
  {
    question: "Can I use Gyne without downloading an app?",
    answer:
      "Yes. Gyne is designed for iPhone, Android and the web, so you can move between devices and continue from where you left off.",
  },
  {
    question: "How are specialists verified?",
    answer:
      "Every doctor submits their qualifications and registration details, and the GyneClinics team reviews and approves each profile before it appears in search.",
  },
  {
    question: "Can I see a doctor by video?",
    answer:
      "Yes. After booking and paying for a consultation you can message your doctor, and scheduled consultations can continue as a secure video call.",
  },
  {
    question: "Is Gyne only for period tracking?",
    answer:
      "No. Period tracking is one part of Gyne. You can also discover health content, manage your profile and reminders, find specialists, pay for consultations and chat with doctors.",
  },
  {
    question: "Does Gyne replace a doctor?",
    answer:
      "No. Gyne helps you understand and organise your health information, but it does not diagnose conditions or replace professional medical advice or emergency care.",
  },
];

// Literal class strings per brand tone so Tailwind can detect them.
export const toneClasses: Record<BrandTone, { tile: string; soft: string; text: string; solid: string }> = {
  primary: {
    tile: "bg-primary-50 text-primary-600",
    soft: "bg-primary-50",
    text: "text-primary-600",
    solid: "bg-primary-500 text-white",
  },
  secondary: {
    tile: "bg-secondary-100 text-secondary-600",
    soft: "bg-secondary-50",
    text: "text-secondary-600",
    solid: "bg-secondary-500 text-white",
  },
  accent: {
    tile: "bg-accent-100 text-accent-600",
    soft: "bg-accent-50",
    text: "text-accent-600",
    solid: "bg-accent-500 text-white",
  },
};
