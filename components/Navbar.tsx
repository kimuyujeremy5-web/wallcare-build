 "use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Wallcare Building Contractors"
            width={45}
            height={45}
          />

          <div>
            <h1 className="text-xl font-bold text-amber-400">
              Wallcare
            </h1>
            <p className="text-xs text-slate-300">
              Building Contractors
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden gap-8 text-white md:flex">
          <a href="#services" className="transition hover:text-amber-400">
            Services
          </a>

          <a href="#projects" className="transition hover:text-amber-400">
            Projects
          </a>

          <a href="#reviews" className="transition hover:text-amber-400">
            Reviews
          </a>

          <a href="#contact" className="transition hover:text-amber-400">
            Contact
          </a>
        </nav>

        {/* Quote Button */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-amber-500 px-5 py-2 font-semibold text-black transition hover:bg-amber-600 md:block"
        >
          Get Quote
        </a>

        {/* Mobile Button */}
        <button
          className="text-3xl text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-slate-900 md:hidden">
          <nav className="flex flex-col px-6 py-4 text-white">
            <a
              href="#services"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </a>

            <a
              href="#projects"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>

            <a
              href="#reviews"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Reviews
            </a>

            <a
              href="#contact"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}