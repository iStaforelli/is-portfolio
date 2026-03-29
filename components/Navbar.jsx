"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Inicio", href: "#" },
  { name: "Sobre mí", href: "#about" },
  { name: "Habilidades", href: "#skills" },
  { name: "Proyectos", href: "#projects" },
  { name: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("#");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) =>
        document.getElementById(link.href.replace("#", ""))
      );

      const scrollY = window.scrollY + 100;

      sections.forEach((section) => {
        if (!section) return;
        if (
          scrollY >= section.offsetTop &&
          scrollY < section.offsetTop + section.offsetHeight
        ) {
          setActive("#" + section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-0 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-foreground font-bold text-lg">
          Ignacio<span className="text-[#00ff99]">.</span>
        </Link>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) =>
            link.name === "Contacto" ? (
              <Link
                key={link.name}
                href={link.href}
                className="bg-[#00ff99] hover:bg-[#00e187] text-black text-sm font-semibold px-4 py-2 rounded-full transition-colors"
              >
                {link.name}
              </Link>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm transition-colors relative pb-1 ${
                  active === link.href
                    ? "text-[#00ff99]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
                {active === link.href && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00ff99] rounded-full" />
                )}
              </Link>
            )
          )}
        </nav>

      </div>
    </header>
  );
}