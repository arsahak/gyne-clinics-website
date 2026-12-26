import { Instagram, Linkedin, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const exploreLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "For doctors", href: "#for-doctors" },
  { label: "Download", href: "#download" },
];

const companyLinks = [
  { label: "GyneClinics home", href: "/" },
  { label: "Book a consultation", href: "/book-appointment" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

const socials = [
  { label: "YouTube", href: "https://youtube.com/@gyneclinics?si=7H7Z50gLhaAZB-yX", icon: Youtube },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mygyneclinics?igsh=MWR0aXpxZ2xneXV6Nw==",
    icon: Instagram,
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/gyneclinicsltd/", icon: Linkedin },
];

const FooterLink = ({ href, label }: { href: string; label: string }) => {
  const content = (
    <>
      <span className="block h-1.5 w-1.5 rounded-full bg-teal-500/50 group-hover:bg-teal-400 transition-colors" />
      <span className="text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
        {label}
      </span>
    </>
  );
  return (
    <li>
      {href.startsWith("#") ? (
        <a href={href} className="group flex items-center gap-2 w-fit">
          {content}
        </a>
      ) : (
        <Link href={href} className="group flex items-center gap-2 w-fit">
          {content}
        </Link>
      )}
    </li>
  );
};

// Mirrors the main site footer (slate background, teal accents) for the app landing page.
const Footer = () => (
  <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-slate-800">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6 lg:col-span-2">
          <Link href="/gyne-app" className="inline-block">
            <Image
              src="/assets/logo/gyneclinics-logo.webp"
              alt="GyneClinics"
              width={500}
              height={169}
              className="w-56 h-auto object-contain"
            />
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            The Gyne App is a calmer, clearer way to understand your body and stay connected to
            trusted women’s health care—on iPhone, Android and the web.
          </p>
          <div className="flex gap-3 pt-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:bg-teal-500 hover:text-white hover:-translate-y-1 transition-all duration-300 border border-slate-700 hover:border-teal-500"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-white font-serif font-semibold text-lg mb-6 relative inline-block">
            Explore the app
            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-teal-500 rounded-full" />
          </h3>
          <ul className="space-y-3 text-sm">
            {exploreLinks.map((link) => (
              <FooterLink key={link.href} {...link} />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-serif font-semibold text-lg mb-6 relative inline-block">
            GyneClinics
            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-teal-500 rounded-full" />
          </h3>
          <ul className="space-y-3 text-sm">
            {companyLinks.map((link) => (
              <FooterLink key={link.href} {...link} />
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-8 pb-8">
        <h4 className="text-slate-300 text-sm font-bold uppercase tracking-widest mb-3">
          Medical Disclaimer
        </h4>
        <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
          The Gyne App helps you organise and understand your health information. It does not
          diagnose conditions and is not a replacement for professional medical advice or
          emergency care.
        </p>
      </div>

      <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-300 text-sm">
          © {new Date().getFullYear()} GyneClinics. All Rights Reserved.
        </p>
        <div className="flex gap-6 text-sm text-slate-300 font-medium">
          <Link href="/privacy-policy" className="hover:text-teal-400 transition">
            Privacy Policy
          </Link>
          <Link href="/terms-conditions" className="hover:text-teal-400 transition">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
