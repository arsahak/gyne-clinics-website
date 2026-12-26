import { ScrollMotion } from "@/component/motion";
import { Activity, BadgeCheck, Check, Star, Stethoscope } from "lucide-react";
import { heroHighlights } from "./data";
import PhoneMockup from "./PhoneMockup";
import StoreButtons from "./StoreButtons";

const HeroSection = () => (
  <section className="relative overflow-hidden bg-gradient-to-b from-secondary-50 via-white to-white pt-32 pb-16 md:pt-40 md:pb-24">
    {/* Decorative brand glows */}
    <div className="absolute -left-32 top-24 size-[420px] rounded-full bg-accent-100/70 blur-3xl" />
    <div className="absolute -right-32 bottom-0 size-[460px] rounded-full bg-primary-100/70 blur-3xl" />

    <div className="relative container mx-auto px-4 grid items-center gap-16 lg:grid-cols-2 lg:gap-10">
      <ScrollMotion animation="fadeInLeft" duration={0.6} className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-secondary-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-secondary shadow-sm">
          <BadgeCheck className="size-4" />
          The Gyne App by GyneClinics
        </span>

        <h1 className="mt-7 text-5xl md:text-6xl xl:text-7xl font-heading font-bold leading-[1.05] text-primary">
          Your cycle. <span className="font-serif text-secondary">Your care.</span>
          <br />
          One calm place.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
          Track your period, understand cycle patterns, find verified specialists and manage
          consultations—on your phone or on the web.
        </p>

        <div className="mt-9">
          <StoreButtons />
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-600">
          {heroHighlights.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded-full bg-primary-50 text-primary">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {item}
            </span>
          ))}
        </div>
      </ScrollMotion>

      <ScrollMotion animation="scaleIn" duration={0.6} delay={0.1} className="relative">
        <div className="absolute left-1/2 top-1/2 size-[460px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-secondary-100 via-accent-100 to-primary-100" />

        <div className="relative py-6">
          <PhoneMockup />

          {/* Floating badges — same treatment as the main site's highlight cards */}
          <div className="absolute left-0 top-24 hidden md:block xl:-left-4 bg-white p-4 rounded-xl shadow-xl border-l-4 border-primary max-w-[210px]">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-primary-50 text-primary">
                <Activity className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Insights</p>
                <p className="text-sm font-bold text-primary">Day 12 · Avg. 28 days</p>
              </div>
            </div>
          </div>

          <div className="absolute right-0 bottom-24 hidden md:block xl:-right-4 bg-white p-4 rounded-xl shadow-xl border-l-4 border-secondary max-w-[220px]">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-secondary-100 text-secondary">
                <Stethoscope className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                  Verified specialist
                </p>
                <p className="flex items-center gap-1 text-sm font-bold text-primary">
                  Online · <Star className="size-3 fill-amber-400 text-amber-400" /> 4.9
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollMotion>
    </div>
  </section>
);

export default HeroSection;
