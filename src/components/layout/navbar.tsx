"use client";

import { useEffect, useState } from "react";

import dynamic from "next/dynamic";

import { Menu, X } from "lucide-react";

import { Container } from "./container";

const ThemeToggle = dynamic(
  () => import("../ui/theme-toggle").then((mod) => mod.ThemeToggle),
  {
    ssr: false,
  },
);

const links = [
  {
    label: "About",
    href: "#about",
  },

  {
    label: "Projects",
    href: "#projects",
  },

  {
    label: "Focus",
    href: "#focus",
  },

  {
    label: "Experience",
    href: "#experience",
  },

  {
    label: "Contact",
    href: "#contact",
  },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = links.map((link) => {
      const element = document.querySelector(link.href);

      return {
        href: link.href,
        element,
      };
    });

    const handleScroll = () => {
      const scrollY = window.scrollY;

      const viewportHeight = window.innerHeight;

      const fullHeight = document.documentElement.scrollHeight;

      if (scrollY + viewportHeight >= fullHeight - 100) {
        setActiveSection("#contact");

        return;
      }

      let currentSection = "";

      sections.forEach((section) => {
        if (!section.element) return;

        const htmlSection = section.element as HTMLElement;

        const sectionTop = htmlSection.offsetTop - 120;

        if (scrollY >= sectionTop) {
          currentSection = section.href;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
        <Container className="flex h-16 items-center justify-between">
          <p className="text-sm font-semibold tracking-wide">Lucas Menossi</p>

          <nav className="flex items-center gap-3">
            <ul className="hidden items-center gap-2 md:flex">
              {links.map((link) => {
                const isActive = activeSection === link.href;

                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none 
                        ${
                          isActive
                            ? "border-border bg-muted text-foreground"
                            : "border-transparent text-muted-foreground hover:border-border hover:bg-muted"
                        }
                        `}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <ThemeToggle />

            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-all duration-300 hover:bg-zinc-800 md:hidden ${
                mobileMenuOpen ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <Menu size={18} />
            </button>
          </nav>
        </Container>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-50 flex flex-col bg-background p-6 transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border pb-6">
          <p className="text-sm font-semibold tracking-wide">Navigation</p>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-colors hover:bg-zinc-800"
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex flex-1 items-center">
          <ul className="w-full space-y-4">
            {links.map((link) => {
              const isActive = activeSection === link.href;

              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-full px-5 py-4 text-2xl font-medium transition-all duration-300 hover:bg-zinc-800/50 hover:text-foreground ${
                      isActive
                        ? "border border-border bg-muted text-foreground"
                        : "border border-transparent text-muted-foreground hover:border-border hover:bg-muted"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
