import { ScrollMotion } from "@/component/motion";
import { features, toneClasses } from "./data";
import SectionHeading from "./SectionHeading";

const FeaturesSection = () => (
  <section id="features" className="scroll-mt-24 py-16 md:py-24 bg-white">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Everything together"
        title="More than a tracker."
        highlight="A home for your health."
        description="Gyne turns scattered notes, dates and questions into a clear picture you can use every day—and bring into every care conversation."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <ScrollMotion key={feature.title} animation="fadeInUp" duration={0.5} delay={index * 0.06}>
              <article className="group h-full rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span
                  className={`grid size-14 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${toneClasses[feature.tone].tile}`}
                >
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-8 text-xl font-bold text-primary">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-500">{feature.description}</p>
              </article>
            </ScrollMotion>
          );
        })}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
