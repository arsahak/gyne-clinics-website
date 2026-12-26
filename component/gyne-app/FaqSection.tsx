import { Plus } from "lucide-react";
import { faqs } from "./data";
import SectionHeading from "./SectionHeading";

const FaqSection = () => (
  <section id="questions" className="scroll-mt-24 py-16 md:py-24 bg-gray-50">
    <div className="container mx-auto px-4 grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 max-w-6xl">
      <SectionHeading
        align="left"
        eyebrow="Good to know"
        title="Questions,"
        highlight="answered."
        description="A few useful things to know before you begin with Gyne."
      />

      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl bg-white px-6 shadow-sm open:shadow-md transition-shadow"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold text-primary marker:content-none [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary-100 text-secondary transition-transform duration-300 group-open:rotate-45">
                <Plus className="size-4" />
              </span>
            </summary>
            <p className="pb-6 pr-12 leading-relaxed text-gray-500">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FaqSection;
