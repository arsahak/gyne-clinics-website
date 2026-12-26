import { Apple, ChevronRight, Globe2, Play } from "lucide-react";
import Link from "next/link";

const storeBase =
  "group inline-flex min-h-14 items-center gap-3 rounded-2xl px-4 py-2.5 transition-all duration-300 hover:-translate-y-0.5";

const StoreButtons = ({ light = false }: { light?: boolean }) => (
  <div className="flex flex-wrap gap-3">
    <a
      href="#download"
      aria-label="Download for iPhone"
      className={`${storeBase} bg-gray-900 text-white shadow-lg hover:bg-primary-800`}
    >
      <Apple className="size-6 shrink-0" fill="currentColor" />
      <span className="text-left leading-none">
        <span className="block text-[10px] font-medium uppercase tracking-widest text-white/60">
          Download for
        </span>
        <span className="mt-1 block text-sm font-bold">iPhone</span>
      </span>
    </a>

    <a
      href="#download"
      aria-label="Get it for Android"
      className={`${storeBase} bg-gray-900 text-white shadow-lg hover:bg-primary-800`}
    >
      <Play className="size-6 shrink-0" fill="currentColor" />
      <span className="text-left leading-none">
        <span className="block text-[10px] font-medium uppercase tracking-widest text-white/60">
          Get it for
        </span>
        <span className="mt-1 block text-sm font-bold">Android</span>
      </span>
    </a>

    <Link
      href="/sign-in"
      className={`${storeBase} border-2 ${
        light
          ? "border-white/30 text-white hover:bg-white/10"
          : "border-primary/20 bg-white text-primary shadow-sm hover:border-primary"
      }`}
    >
      <Globe2 className={`size-6 shrink-0 ${light ? "text-white" : "text-primary"}`} />
      <span className="text-left leading-none">
        <span
          className={`block text-[10px] font-medium uppercase tracking-widest ${
            light ? "text-white/60" : "text-gray-500"
          }`}
        >
          No download
        </span>
        <span className="mt-1 block text-sm font-bold">Use on the web</span>
      </span>
      <ChevronRight className="size-4 opacity-50 transition group-hover:translate-x-0.5" />
    </Link>
  </div>
);

export default StoreButtons;
