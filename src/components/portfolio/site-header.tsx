import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";

import { navItems, profile } from "@/content/portfolio";

function useActiveSection(): string {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const item of navItems) {
      const section = document.querySelector(`#${item.id}`);
      if (section !== null) {
        observer.observe(section);
      }
    }
    return () => {
      observer.disconnect();
    };
  }, []);

  return activeId;
}

export function SiteHeader(): ReactElement {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection();

  return (
    <header className="sticky top-0 z-50 border-b border-hero-border bg-hero/95 text-hero-foreground backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          to="/"
          hash="home"
          className="font-display text-base font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          onClick={() => {
            setMenuOpen(false);
          }}
        >
          {profile.name}
        </Link>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to="/"
                  hash={item.id}
                  activeOptions={{ includeHash: true }}
                  data-current={activeId === item.id}
                  className="rounded-md px-3 py-2 text-sm text-hero-muted transition-colors hover:text-hero-foreground focus-visible:outline-2 focus-visible:outline-accent data-[current=true]:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md border border-hero-border text-hero-foreground focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => {
            setMenuOpen((open) => !open);
          }}
        >
          {menuOpen ? (
            <X className="size-5" aria-hidden />
          ) : (
            <Menu className="size-5" aria-hidden />
          )}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Sections"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hero-border bg-hero lg:hidden"
        >
          <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-3 sm:grid-cols-2 sm:px-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to="/"
                  hash={item.id}
                  activeOptions={{ includeHash: true }}
                  data-current={activeId === item.id}
                  className="block rounded-md px-3 py-3 text-base text-hero-muted hover:bg-hero-raised hover:text-hero-foreground data-[current=true]:text-accent"
                  onClick={() => {
                    setMenuOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
