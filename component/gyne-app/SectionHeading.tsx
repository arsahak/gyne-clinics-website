import { ScrollMotion } from "@/component/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}

// Matches the main site's section header: secondary eyebrow, primary heading,
// serif secondary highlight and the short accent divider.
const SectionHeading = ({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) => {
  const centered = align === "center";

  return (
    <ScrollMotion
      animation="fadeInUp"
      duration={0.5}
      className={centered ? "text-center max-w-3xl mx-auto" : "max-w-2xl"}
    >
      <h4
        className={`font-bold tracking-widest uppercase text-sm mb-3 ${
          light ? "text-secondary-200" : "text-secondary"
        }`}
      >
        {eyebrow}
      </h4>
      <h2
        className={`text-3xl md:text-5xl font-heading font-bold leading-tight mb-4 ${
          light ? "text-white" : "text-primary"
        }`}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className={`font-serif ${light ? "text-accent-200" : "text-secondary"}`}>
              {highlight}
            </span>
          </>
        )}
      </h2>
      <div
        className={`w-20 h-1 rounded-full mb-6 ${centered ? "mx-auto" : ""} ${
          light ? "bg-accent-300" : "bg-secondary"
        }`}
      />
      {description && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? "text-white/80" : "text-gray-500"}`}>
          {description}
        </p>
      )}
    </ScrollMotion>
  );
};

export default SectionHeading;
