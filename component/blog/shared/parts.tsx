/** Small building blocks a blog can use inside its Blog.tsx */
import { ScrollMotion } from "@/component/motion";
import { CheckCircle, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface WithChildren {
  children: ReactNode;
}

const bold = "[&_b]:font-bold [&_b]:text-gray-900";

export const sectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Opening paragraphs, slightly larger than the rest */
export const Intro = ({ children }: WithChildren) => (
  <div className="mb-14 space-y-5 [&_p]:text-xl">{children}</div>
);

/** A titled part of the blog. Its title appears in "In this article". */
export const Section = ({
  number,
  title,
  children,
}: WithChildren & { number?: number; title: string }) => (
  <section id={sectionId(title)} className="mb-14 scroll-mt-28">
    <ScrollMotion animation="slideUp" className="space-y-5">
      <h2 className="text-2xl md:text-3xl font-bold text-primary flex items-start gap-3">
        {number && (
          <span className="w-8 h-8 mt-0.5 shrink-0 rounded-lg bg-secondary text-white flex items-center justify-center text-sm font-bold">
            {number}
          </span>
        )}
        {title}
      </h2>
      {children}
    </ScrollMotion>
  </section>
);

export const Text = ({ children }: WithChildren) => (
  <p className={`text-gray-700 text-lg leading-relaxed ${bold}`}>{children}</p>
);

export const TextLink = ({ href, children }: WithChildren & { href: string }) => {
  const className =
    "text-secondary font-semibold underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary transition-colors";

  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
};

export const BlogImage = ({ src, alt }: { src: string; alt: string }) => (
  <Image
    src={src}
    alt={alt}
    width={1792}
    height={1008}
    sizes="(min-width: 1024px) 800px, 100vw"
    className="w-full h-auto rounded-2xl"
  />
);

export const CheckList = ({ children }: WithChildren) => (
  <ul className="space-y-4 md:ml-4">{children}</ul>
);

export const CheckItem = ({ children }: WithChildren) => (
  <li className="flex items-start gap-4">
    <CheckCircle size={24} className="text-secondary shrink-0 mt-0.5" />
    <p className={`text-gray-700 text-lg leading-relaxed ${bold}`}>
      {children}
    </p>
  </li>
);

/** Native <details> keeps every answer in the HTML for search engines */
export const Faq = ({
  question,
  open,
  children,
}: WithChildren & { question: string; open?: boolean }) => (
  <details
    open={open}
    className="group border border-gray-200 bg-white rounded-2xl shadow-sm hover:shadow-md hover:border-primary/20 open:border-primary/30 open:bg-primary/5 transition-all duration-300"
  >
    <summary className="flex items-center justify-between gap-4 p-4 md:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
      <h3 className="text-base md:text-lg font-bold text-gray-700 group-open:text-primary">
        {question}
      </h3>
      <span className="p-2 shrink-0 rounded-full bg-gray-100 text-gray-500 group-open:bg-primary group-open:text-white group-open:rotate-45 transition-all">
        <Plus size={20} />
      </span>
    </summary>
    <p className="mx-4 md:mx-6 py-4 md:py-6 text-gray-600 leading-relaxed border-t border-primary/10">
      {children}
    </p>
  </details>
);

export const Conclusion = ({ children }: WithChildren) => (
  <ScrollMotion animation="fadeInUp">
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12 mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">
        Conclusion
      </h2>
      <p className="text-gray-700 text-lg leading-relaxed">{children}</p>
    </div>
  </ScrollMotion>
);

export const Disclaimer = ({ children }: WithChildren) => (
  <p className="mb-12 rounded-2xl bg-gray-50 p-6 text-sm italic leading-relaxed text-gray-600">
    {children}
  </p>
);
