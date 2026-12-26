"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "./data";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 duration-300 ${scrolled ? "shadow-md" : ""}`}>
      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center gap-6">
          <Link href="/gyne-app" className="flex items-center gap-3 shrink-0" aria-label="Gyne App home">
            <Image
              src="/assets/logo/gyneclinics-logo.webp"
              alt="GyneClinics"
              width={500}
              height={169}
              priority
              className="h-9 w-auto sm:h-11 object-contain"
            />
            <span className="hidden sm:inline-flex rounded-full bg-secondary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-secondary-600">
              App
            </span>
          </Link>

          <div className="hidden lg:flex flex-1 justify-center items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-primary-500 hover:text-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <Link
              href="/"
              className="font-medium text-primary-500 hover:text-secondary transition-colors"
            >
              GyneClinics
            </Link>
            <Link href="/sign-in">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-secondary text-white px-6 py-2.5 rounded-full font-semibold shadow-lg hover:bg-secondary-600 transition-colors"
              >
                Open web app
                <ArrowRight size={16} />
              </motion.span>
            </Link>
          </div>

          <button
            className="lg:hidden text-primary-700"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-200 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-medium text-primary-500 py-2.5 border-b border-gray-100"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="font-medium text-primary-500 py-2.5"
              >
                Back to GyneClinics
              </Link>
              <Link
                href="/sign-in"
                onClick={() => setIsOpen(false)}
                className="mt-3 w-full flex items-center justify-center gap-2 bg-secondary text-white py-3 rounded-full font-bold shadow-md"
              >
                Open web app <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
