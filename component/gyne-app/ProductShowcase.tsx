import { ScrollMotion } from "@/component/motion";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  Droplets,
  Lightbulb,
  Pencil,
  Plus,
  Search,
  Star,
  Stethoscope,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const specialists = [
  { initials: "OB", name: "Dr. Olivia Bennett", role: "Consultant Gynaecologist · 15 yrs", rating: "4.9" },
  { initials: "SC", name: "Dr. Sophie Clarke", role: "Maternal-Fetal Medicine · 18 yrs", rating: "4.8" },
];

const Pill = ({ icon: Icon, label, className }: { icon: typeof Search; label: string; className: string }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest ${className}`}
  >
    <Icon className="size-3.5" />
    {label}
  </span>
);

const ProductShowcase = () => (
  <section id="product" className="scroll-mt-24 py-16 md:py-24 bg-gray-50">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Inside the Gyne app"
        title="Your cycle, learning and care—"
        highlight="working together."
        description="Move naturally from everyday cycle tracking to useful health learning and expert support, without losing the context that makes care personal."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Track & predict */}
        <ScrollMotion animation="fadeInLeft" duration={0.5}>
          <article className="h-full rounded-2xl bg-white p-6 shadow-sm sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-md">
                <Pill icon={CalendarDays} label="Home dashboard" className="bg-accent-50 text-accent-600" />
                <h3 className="mt-5 text-2xl md:text-3xl font-bold text-primary">
                  Track and predict with confidence.
                </h3>
                <p className="mt-3 leading-relaxed text-gray-500">
                  Add and edit period entries, move through the calendar, see predicted dates and
                  control cycle reminders.
                </p>
              </div>
              <span className="grid size-12 place-items-center rounded-xl bg-accent-500 text-white">
                <Droplets className="size-6" />
              </span>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-[0.85fr_1.15fr]">
              <div className="rounded-2xl bg-gradient-to-br from-accent-400 to-accent-500 p-6 text-white shadow-lg">
                <p className="text-[11px] font-bold uppercase tracking-widest text-white/75">Period starts in</p>
                <p className="mt-2 text-4xl font-bold tracking-tight">5 Days</p>
                <p className="mt-2 inline-flex rounded-full bg-white/15 px-3 py-1.5 text-[11px]">
                  9 Sep – 13 Sep · Predicted
                </p>
                <div className="mt-8 flex gap-2">
                  <span className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-[11px] font-bold text-accent-500">
                    <Plus className="size-3" /> Add entry
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-[11px] font-bold">
                    <Pencil className="size-3" /> Edit
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 p-5">
                <p className="text-center text-sm font-bold text-primary">September 2026</p>
                <div className="mt-4 grid grid-cols-7 text-center text-[10px] font-semibold text-gray-400">
                  {WEEKDAYS.map((day, index) => (
                    <span key={`${day}-${index}`}>{day}</span>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-y-2 text-center text-[11px] text-gray-600">
                  {Array.from({ length: 28 }, (_, index) => index + 1).map((day) => (
                    <span
                      key={day}
                      className={`mx-auto grid size-7 place-items-center rounded-full ${
                        day === 4
                          ? "bg-accent-500 font-bold text-white"
                          : day >= 9 && day <= 13
                            ? "border border-dashed border-accent-400 bg-accent-50 font-bold text-accent-500"
                            : ""
                      }`}
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ["Day 12", "Current cycle"],
                ["28 days", "Average cycle"],
                ["5 days", "Average length"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl bg-primary-50 px-4 py-4">
                  <p className="font-bold text-primary-700">{value}</p>
                  <p className="mt-1 text-xs text-primary-600/80">{label}</p>
                </div>
              ))}
            </div>
          </article>
        </ScrollMotion>

        <div className="grid gap-6">
          {/* Find a specialist */}
          <ScrollMotion animation="fadeInRight" duration={0.5}>
            <article className="h-full rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Pill icon={Search} label="Find a specialist" className="bg-primary-50 text-primary-600" />
                  <h3 className="mt-5 text-2xl font-bold text-primary">Verified care, easier to find.</h3>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-white">
                  <Stethoscope className="size-5" />
                </span>
              </div>
              <div className="mt-6 space-y-2.5">
                {specialists.map((doctor) => (
                  <div key={doctor.name} className="flex items-center gap-3 rounded-xl border border-gray-100 p-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-50 text-xs font-bold text-primary-600">
                      {doctor.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-gray-900">{doctor.name}</p>
                      <p className="mt-0.5 truncate text-xs text-gray-500">{doctor.role}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-700">
                      <Star className="size-3 fill-amber-400 text-amber-400" />
                      {doctor.rating}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </ScrollMotion>

          {/* Learn & stories */}
          <ScrollMotion animation="fadeInRight" duration={0.5} delay={0.1}>
            <article className="h-full rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Pill icon={Lightbulb} label="Learn & stories" className="bg-secondary-100 text-secondary-600" />
                  <h3 className="mt-5 text-2xl font-bold text-primary">Useful knowledge, saved your way.</h3>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-white">
                  <BookOpen className="size-5" />
                </span>
              </div>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-gray-100 p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent-50 text-xl">🌸</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-accent-600">Cycle health</p>
                  <p className="mt-1 text-sm font-bold text-gray-900">Understanding your cycle patterns</p>
                  <p className="mt-1 text-xs text-gray-500">5 min read</p>
                </div>
                <Bookmark className="size-4 text-secondary" />
              </div>
              <p className="mt-4 flex items-center justify-between text-sm font-semibold text-secondary">
                <span>Articles · Stories · Saved</span>
                <span className="inline-flex items-center gap-1">
                  Explore <ArrowRight className="size-4" />
                </span>
              </p>
            </article>
          </ScrollMotion>
        </div>
      </div>
    </div>
  </section>
);

export default ProductShowcase;
