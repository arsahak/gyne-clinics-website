import { ScrollMotion } from "@/component/motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { platforms, toneClasses } from "./data";
import SectionHeading from "./SectionHeading";

const DownloadSection = () => (
  <section id="download" className="scroll-mt-24 py-16 md:py-24 bg-white">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Gyne goes where you go"
        title="One experience."
        highlight="Three ways in."
        description="Start on your laptop, check in from your phone, and keep your health story connected across devices."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {platforms.map((platform, index) => {
          const Icon = platform.icon;
          const tone = toneClasses[platform.tone];
          const isInternal = platform.cta.href.startsWith("/");
          const ctaClass = `mt-8 inline-flex items-center gap-2 text-sm font-bold ${tone.text} transition-all hover:gap-3`;

          return (
            <ScrollMotion key={platform.id} animation="fadeInUp" duration={0.5} delay={index * 0.08}>
              <article
                id={platform.id}
                className={`h-full rounded-2xl p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${tone.soft}`}
              >
                <span className={`grid size-14 place-items-center rounded-xl shadow-lg ${tone.solid}`}>
                  <Icon className="size-7" fill={platform.id === "web-access" ? "none" : "currentColor"} />
                </span>
                <p className="mt-12 text-xs font-bold uppercase tracking-widest text-gray-500">{platform.eyebrow}</p>
                <h3 className="mt-2 text-2xl md:text-3xl font-bold text-primary">{platform.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-500">{platform.description}</p>
                {isInternal ? (
                  <Link href={platform.cta.href} className={ctaClass}>
                    {platform.cta.label}
                    <ArrowRight className="size-4" />
                  </Link>
                ) : (
                  <a href={platform.cta.href} className={ctaClass}>
                    {platform.cta.label}
                    <ArrowRight className="size-4" />
                  </a>
                )}
              </article>
            </ScrollMotion>
          );
        })}
      </div>
    </div>
  </section>
);

export default DownloadSection;
