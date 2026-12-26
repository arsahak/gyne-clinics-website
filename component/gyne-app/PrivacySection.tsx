import { ScrollMotion } from "@/component/motion";
import { ArrowRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { privacyPoints } from "./data";
import SectionHeading from "./SectionHeading";

// Same primary gradient + glow treatment as the main site's PageCTA.
const PrivacySection = () => (
  <section
    id="privacy"
    className="scroll-mt-24 relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-primary via-primary to-primary-700 text-white"
  >
    <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
    <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

    <div className="relative container mx-auto px-4 grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
      <div>
        <span className="mb-8 grid size-16 place-items-center rounded-2xl bg-white/10 text-white">
          <LockKeyhole className="size-7" />
        </span>
        <SectionHeading
          light
          align="left"
          eyebrow="Your information is yours"
          title="Private"
          highlight="feels better."
          description="Women’s health is personal. Gyne is designed around clarity, choice and respectful data practices, so you stay in control of what you share."
        />
        <ScrollMotion animation="fadeInUp" duration={0.5} delay={0.1}>
          <Link
            href="/privacy-policy"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-bold text-primary shadow-xl transition-all hover:bg-gray-100 hover:scale-105"
          >
            Read our privacy approach
            <ArrowRight className="size-4" />
          </Link>
        </ScrollMotion>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {privacyPoints.map(({ icon: Icon, title, text }, index) => (
          <ScrollMotion
            key={title}
            animation="fadeInUp"
            duration={0.5}
            delay={index * 0.08}
            className={index % 2 ? "sm:translate-y-8" : ""}
          >
            <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-7 backdrop-blur-sm transition-colors hover:bg-white/15">
              <Icon className="size-7 text-accent-200" />
              <h3 className="mt-8 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{text}</p>
            </div>
          </ScrollMotion>
        ))}
      </div>
    </div>
  </section>
);

export default PrivacySection;
